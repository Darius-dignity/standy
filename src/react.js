import { useSyncExternalStore, useRef } from "react";

export function useStore(store, selector = (s) => s) {
  const lastSelectedRef = useRef();

  return useSyncExternalStore(
    store.subscribe,
    () => {
      const next = selector(store.get());

      if (Object.is(next, lastSelectedRef.current)) {
        return lastSelectedRef.current;
      }

      lastSelectedRef.current = next;
      return next;
    },
    () => selector(store.get())
  );
}
