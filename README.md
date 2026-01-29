# Standy

Stand + Handy = Standy


# About Standy

standy Tiny, simple global state manager for React and Next. standy is a lightweight state manager designed for small to medium projects that need shared state without the complexity of Redux or the annoying nested functional patterns of Zustand. If you just want a clean global store with minimal API and fast learning curve — standy is for you.


# Features

✨ Features
- 🧠 Simple API (get, set)
- ⚡️ Selector-based re-render optimization
- 💾 Optional persistence (disabled by default)
- 📦 Tiny and dependency-free
- 🚀 Learn in under 10 minutes
- 🔥 Perfect for small and medium projects

---

## Installation

```bash
npm install standy
```

or

```bash
yarn add standy
```

---

## Quick Start — Basic Store

```js
import { createStore } from "standy";

// simple store
export const store = createStore({
  count: 0,
  name: "John"
});
```

---

### Set and Get State

```js
// update state
store.set({ count: 10 });

// read state
const state = store.get();
console.log(state.count);
```

---

### React Usage

```js
import React from "react";
import { useStore } from "standy";
import { store } from "./store.js";

function Counter() {
  const states = useStore(store); // ALTERNATIVE: const states = store.get();

  return (
    <div>
      <h1>{states.count}</h1>
      <button onClick={() => store.set({ count: count + 1 })}>
        Increment
      </button>
    </div>
  );
}

export default Counter;
```

---

This was the whole Quick Start for getting started with, but if you are
looking for more advanced features, so next following explanation is for you ---

## Quick Start — Selector (Prevent Unnecessary Re-renders)

## CountView Component
```js
import React from "react";
import { useStore } from "standy";
import { store } from "./store.js";

function CountView() {
  const count = useStore(store, s => s.count);
  return <h2>Count: {count}</h2>;
}

export default CounterView;
```

## NameView Component
```js
import React from "react";
import { useStore } from "standy";
import { store } from "./store.js";

function NameView() {
  const name = useStore(store, s => s.name);
  return <h2>Name: {name}</h2>;
}

export default NameView;
```

- Components only re-render when the selected value changes.
- Avoids unnecessary updates when other parts of the state change.
- Ideal for performance-sensitive components.

---

## Quick Start — Persisted Store

```js
import { createStore } from "standy";

// persisted store
export const persistedStore = createStore(
  { count: 0, name: "John" },
  true
  // you can add a string name for persistance key (OPTIONAL) but (NECCESSARY FOR MULTIPLE STORES)
);
```

### Usage

```js
import { useStore } from "standy";
import { persistedStore } from "./persistedStore.js"

function SetName() {

  const name = useStore(persistedStore, s => s.name);

  return (
    <>
      <h1>Name is: {name}</h1>
      <button onClick={() => persistedStore.set({ name: "Donald" })}></button>
    </>
  );
}

export default SetName;
```

- State is automatically saved to `localStorage`.
- Restores state on page reload using the provided key.
- Useful for auth data, user preferences, and cached state.

---

## API

### createStore(initialState, persist, persistKey)

Creates a store instance.

- `initialState` → Object
- `persist` → Boolean (false by default)
- `persistKey` → String (required when persist is true)

### Returns:

```js
{
  get(): State
  set(partialState): void
  subscribe(listener): unsubscribe
  useStore(store, selector): State (varriable if selector is set)
}
```

---

## Features

- Extremely simple API
- No nested functions
- Selector support for performance
- Optional persistence
- Tiny footprint
- Designed for small to medium projects

---

## License

MIT