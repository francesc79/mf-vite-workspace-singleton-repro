// @repro/core is a workspace package shared as a SINGLETON.
// It depends on ANOTHER workspace-singleton (@repro/shared-lib) and calls one
// of its NAMED EXPORTS synchronously at module-evaluation time.
//
// This mirrors the real-world setup that triggers the bug: @flex4/core (shared
// singleton) builds its Redux store at module top level using helpers from
// other shared singletons. When the MF runtime resolves `@repro/core` BEFORE
// `@repro/shared-lib`, evaluating this module imports shared-lib's loadShare
// wrapper while shared-lib's share cache is still empty -> the 1.16.6 wrapper
// returns `makeStore === undefined` -> "makeStore is not a function".
import { makeStore } from '@repro/shared-lib';

export const store = makeStore(41);

export function getValue() {
  return store.value;
}
