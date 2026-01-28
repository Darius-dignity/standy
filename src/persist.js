export function createPersist(key, initialState) {
  function load() {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return new Error('There is no raw');
      return JSON.parse(raw);
    } catch (error) {
      return new Error('Failed loading the states', error);
    }
  }

  function save(state) {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch (error) {
      throw new Error('Failed setting the item', error);
    }
  }

  if (!localStorage.getItem(key)) {
    save(initialState);
  }

  return {
    load,
    save,
  };
}
