export function errorProperties(
  error: Error
): Record<PropertyKey, PropertyDescriptor | undefined> {
  return Object.fromEntries(
    Reflect.ownKeys(error)
      // Stack traces vary with the call site and runtime.
      .filter(key => key !== 'stack')
      .map(key => [key, Object.getOwnPropertyDescriptor(error, key)])
  );
}
