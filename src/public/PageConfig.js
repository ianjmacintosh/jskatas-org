const STORAGE_KEY = 'pageConfig';

/**
 * @typedef {{getItem: (key: string) => string | null, setItem: (item: unknown) => void}} IStorage 
 */

export class PageConfig {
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
  }

  get values() {
    const rawStoredValues = this.#storage.getItem(STORAGE_KEY);
    if (rawStoredValues === null) {
      return this.#defaultValues;
    }
    
    const storedValues = safeJsonParse(rawStoredValues);
    if (typeof storedValues !== 'object') {
      return this.#defaultValues;
    }
    
    const values = new Map(this.#defaultValues);
    this.#defaultValues.forEach((_, key) => {
      if (key in storedValues) {
        values.set(key, storedValues[key]);
      }
    });
    
    return values;
  }
}

const safeJsonParse = (maybeJson) => {
  try {
    return JSON.parse(maybeJson);
  } catch (e) {
    return {};
  }
}
