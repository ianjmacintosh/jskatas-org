const STORAGE_KEY = 'pageConfig';

/**
 * @typedef {{getItem: (key: string) => string | null, setItem: (item: unknown) => void}} IStorage 
 */

export class PageConfig {
  #values = new Map();
  #storage;
  #defaultValues = new Map([
    ['autoOpenFirstKata', true],
    ['autoOpenNextKata', true],
  ]);

  /**
   * @param {{storage: IStorage}} deps
   */
  constructor({storage}) {
    this.#storage = storage;
    this.#initValuesFromStorage();
  }

  #initValuesFromStorage() {
    this.#values = this.#defaultValues;
    
    const rawStoredValues = this.#storage.getItem(STORAGE_KEY);
    if (rawStoredValues === null) {
      return;
    }
    
    const storedValues = safeJsonParse(rawStoredValues);
    if (typeof storedValues !== 'object') {
      return;
    }
    
    this.#defaultValues.forEach((_, key) => {
      if (key in storedValues) {
        this.#values.set(key, storedValues[key]);
      }
    });
  }
  
  get values() {
    return this.#values;
  }
  
  setValue(key, value) {
    this.#storage.setItem(Object.fromEntries(this.#values));
  }
}

const safeJsonParse = (maybeJson) => {
  try {
    return JSON.parse(maybeJson);
  } catch (e) {
    return {};
  }
}
