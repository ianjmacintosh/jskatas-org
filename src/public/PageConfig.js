const STORAGE_KEY = 'pageConfig';

/**
 * @typedef {{getItem: (key: string) => string | null, setItem: (key: string, item: unknown) => void}} IStorage 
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

  /**
   * @returns {Map<string, unknown>}
   */
  get values() {
    return this.#values;
  }
  
  setValue(key, value) {
    if (false === this.#defaultValues.has(key)) {
      return;
    }
    this.#values.set(key, value);
    this.#storage.setItem(STORAGE_KEY, JSON.stringify(Object.fromEntries(this.#values)));
  }
}

const safeJsonParse = (maybeJson) => {
  try {
    return JSON.parse(maybeJson);
  } catch (e) {
    return {};
  }
}
