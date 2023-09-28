const STORAGE_KEY = 'pageConfig';

/**
 * @typedef {{getItem: (key: string) => unknown, setItem: (item: unknown) => void}} IStorage 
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
    const storedValues = this.#storage.getItem(STORAGE_KEY);
    const areValidValues = storedValues && typeof storedValues === 'object';
    if (false === areValidValues) {
      return Object.fromEntries(this.#defaultValues);
    }
    
    return Object.fromEntries(this.#defaultValues);
  }
}
