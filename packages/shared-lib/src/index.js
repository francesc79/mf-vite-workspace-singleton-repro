// A workspace package shared as a SINGLETON, exposing a NAMED FUNCTION export.
// This mimics e.g. @reduxjs/toolkit's `configureStore` living inside a
// workspace package (`@flex4/core`) that is shared as a singleton.

export function makeStore(initialValue) {
  return {
    value: initialValue ?? 0,
    increment() {
      this.value += 1;
      return this.value;
    },
  };
}

export const LABEL = 'shared-lib';
