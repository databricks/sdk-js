import {describe, expect, it} from 'vitest';

import {toCommandError} from '../../src/v1/command-error';
import {errorProperties} from './error-properties';

describe('toCommandError browser compatibility', () => {
  const failure = Object.assign(new Error('failed'), {name: 'TransportError'});
  const plainFailure = new Error('failed');
  const status = {code: 14, details: 'unavailable'};
  const nestedStatus = {...status, cause: new Error('connection lost')};

  it.each([
    {
      name: 'retains an unannotated native error',
      failure,
      commandId: undefined,
      want: failure,
    },
    {
      name: 'annotates a named native error',
      failure,
      commandId: 'cmd-1',
      want: Object.assign(new Error('failed', {cause: failure}), {
        name: 'TransportError',
        commandId: 'cmd-1',
      }),
    },
    {
      name: 'copies status diagnostics without a command',
      failure: status,
      commandId: undefined,
      want: Object.assign(
        new Error('Command transport failed', {cause: status}),
        {code: 14, details: 'unavailable'}
      ),
    },
    {
      name: 'wraps a non-error failure with a command',
      failure: null,
      commandId: 'cmd-1',
      want: Object.assign(
        new Error('Command transport failed', {cause: null}),
        {
          commandId: 'cmd-1',
        }
      ),
    },
    {
      name: 'annotates an unnamed native error',
      failure: plainFailure,
      commandId: 'cmd-1',
      want: Object.assign(new Error('failed', {cause: plainFailure}), {
        name: 'Error',
        commandId: 'cmd-1',
      }),
    },
    {
      name: 'copies status diagnostics with a command',
      failure: status,
      commandId: 'cmd-1',
      want: Object.assign(
        new Error('Command transport failed', {cause: status}),
        {code: 14, details: 'unavailable', commandId: 'cmd-1'}
      ),
    },
    {
      name: 'wraps a primitive failure with a command',
      failure: 'unavailable',
      commandId: 'cmd-1',
      want: Object.assign(
        new Error('Command transport failed', {cause: 'unavailable'}),
        {commandId: 'cmd-1'}
      ),
    },
    {
      name: 'retains a nested status cause without a command',
      failure: nestedStatus,
      commandId: undefined,
      want: Object.assign(
        new Error('Command transport failed', {cause: nestedStatus}),
        status
      ),
    },
    {
      name: 'retains a nested status cause with a command',
      failure: nestedStatus,
      commandId: 'cmd-1',
      want: Object.assign(
        new Error('Command transport failed', {cause: nestedStatus}),
        status,
        {commandId: 'cmd-1'}
      ),
    },
  ])('$name', ({failure, commandId, want}) => {
    const error = toCommandError(failure, commandId);
    expect(error).toBeInstanceOf(Error);
    expect({
      constructor: error.constructor,
      properties: errorProperties(error),
    }).toEqual({
      constructor: want.constructor,
      properties: errorProperties(want),
    });
    if (want === failure) {
      expect(error).toBe(failure);
    }
    if (failure instanceof Error) {
      expect(toCommandError(failure)).toBe(failure);
    }
    if (failure === nestedStatus) {
      expect(error.cause).toBe(failure);
    }
  });
});

describe('toCommandError diagnostic descriptors', () => {
  it.each(
    [false, true].flatMap(native =>
      [undefined, 'requested-id'].flatMap(commandId =>
        [false, true].flatMap(enumerable =>
          [false, true].map(accessor => ({
            native,
            commandId,
            enumerable,
            accessor,
          }))
        )
      )
    )
  )(
    'preserves native=$native command=$commandId enumerable=$enumerable accessor=$accessor',
    ({native, commandId, enumerable, accessor}) => {
      const diagnostic = Symbol('diagnostic');
      const nested = new Error('socket failed');
      const failure = native ? new Error('unavailable') : {};
      let reads = 0;
      const code: PropertyDescriptor = accessor
        ? {
            get: () => {
              reads++;
              return 14;
            },
            enumerable,
            configurable: false,
          }
        : {value: 14, enumerable, writable: false, configurable: false};
      const details = {
        value: 'unavailable',
        enumerable,
        writable: false,
        configurable: false,
      };
      const metadata = {
        value: {retryAfter: 1},
        enumerable,
        writable: false,
        configurable: false,
      };
      const identifier = {
        value: 'stale-id',
        enumerable,
        writable: false,
        configurable: false,
      };
      Object.defineProperties(failure, {
        code,
        details,
        [diagnostic]: metadata,
        cause: {value: nested, configurable: false},
        commandId: identifier,
      });
      const received = toCommandError(failure, commandId);
      const unchanged = native && commandId === undefined;
      const want =
        unchanged && failure instanceof Error
          ? failure
          : Object.defineProperties(
              Object.assign(
                new Error(native ? 'unavailable' : 'Command transport failed', {
                  cause: failure,
                }),
                commandId === undefined
                  ? {}
                  : {...(native && {name: 'Error'}), commandId}
              ),
              {
                code,
                details,
                [diagnostic]: metadata,
                ...(commandId === undefined && {
                  commandId: identifier,
                }),
              }
            );
      expect({
        constructor: received.constructor,
        properties: errorProperties(received),
        reads,
        originalIdentity: received === failure,
        originalCause: received.cause === (unchanged ? nested : failure),
      }).toEqual({
        constructor: Error,
        properties: errorProperties(want),
        reads: 0,
        originalIdentity: unchanged,
        originalCause: true,
      });
      expect(Reflect.get(received, 'code')).toBe(14);
      expect(reads).toBe(accessor ? 1 : 0);
    }
  );
});

describe('toCommandError unreadable annotations', () => {
  it.each(
    (['name', 'message'] as const).flatMap(field =>
      [false, true].map(inherited => ({field, inherited}))
    )
  )(
    'retains the cause and command when $field is unreadable with inherited=$inherited',
    ({field, inherited}) => {
      const failure = new Error('unavailable');
      const inspectionFailure = new Error('diagnostic inspection failed');
      const holder = inherited ? {} : failure;
      if (inherited) {
        Object.setPrototypeOf(holder, Error.prototype);
      }
      Object.defineProperty(holder, field, {
        get: () => {
          throw inspectionFailure;
        },
      });
      if (inherited) {
        if (field === 'message') {
          Reflect.deleteProperty(failure, 'message');
        }
        Object.setPrototypeOf(failure, holder);
      }
      const received = toCommandError(failure, 'requested-id');
      const want = Object.assign(
        new Error('Command transport failed', {cause: failure}),
        {commandId: 'requested-id'}
      );
      expect({
        constructor: received.constructor,
        properties: errorProperties(received),
        originalCause: received.cause === failure,
        unchangedWithoutCommand: toCommandError(failure) === failure,
      }).toEqual({
        constructor: Error,
        properties: errorProperties(want),
        originalCause: true,
        unchangedWithoutCommand: true,
      });
    }
  );
});
