export function toCommandError(error: unknown, commandId?: string): Error {
  if (error instanceof Error && commandId === undefined) {
    return error;
  }
  try {
    return annotateCommandError(error, commandId);
  } catch {
    // Unreadable diagnostics must not hide the failure or its command identity.
    return Object.assign(
      new Error('Command transport failed', {cause: error}),
      commandId === undefined ? {} : {commandId}
    );
  }
}

function annotateCommandError(error: unknown, commandId?: string): Error {
  const diagnostics =
    typeof error === 'object' && error !== null
      ? Object.getOwnPropertyDescriptors(error)
      : {};
  // Status diagnostics can be non-enumerable; retain them without invoking getters.
  delete diagnostics.cause;
  if (commandId !== undefined) {
    delete diagnostics.commandId;
    if (error instanceof Error) {
      delete diagnostics.name;
    }
  }
  return Object.assign<Error, object>(
    Object.defineProperties(
      new Error(
        error instanceof Error ? error.message : 'Command transport failed',
        {cause: error}
      ),
      diagnostics
    ),
    commandId === undefined
      ? {}
      : {
          ...(error instanceof Error && {name: error.name}),
          commandId,
        }
  );
}
