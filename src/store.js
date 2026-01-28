import { createPersist } from "./persist";

export function createStore(
  initialState = {},
  persist = false,
  persistKey = "standy-store"
) {
  let state = initialState;
  const listeners = new Set();

  const persistAPI = persist
    ? createPersist(persistKey, state)
    : null;

  if (persistAPI) {
    const restored = persistAPI.load();
    if (restored) state = restored;
  }

  let scheduled = false;

  function notify() {
    scheduled = false;
    listeners.forEach((l) => l(state));
  }

  function scheduleNotify() {
    if (!scheduled) {
      scheduled = true;
      queueMicrotask(notify);
    }
  }

  function getState() {
    return state;
  }

  function setState(partial) {
    if (typeof partial !== "object" || partial === null) {
      throw new Error("store.set(...) only accepts an object");
    }

    state = { ...state, ...partial };

    if (persistAPI) {
      persistAPI.save(state);
    }

    scheduleNotify();
  }

  function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }

  return {
    get: getState,
    set: setState,
    subscribe,
  };
}
