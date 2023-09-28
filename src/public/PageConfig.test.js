import {assertThat} from 'hamjest';

import {describe, it} from '../test.js';
import {PageConfig} from "./PageConfig.js";

const storage = {
  /**
   * @returns {unknown}
   */
  getItem: () => null,
  setItem: () => null,
};

describe('Page configuration', () => {
  describe('WHEN loading the PageConfig from a storage', () => {
    it('AND storage has no values yet THEN set it to the default values', () => {
      storage.getItem = () => null;
      const pageConfig = new PageConfig({storage});
      const defaultValues = {
        autoOpenFirstKata: true,
        autoOpenNextKata: true,
      };
      assertThat(pageConfig.values, defaultValues);
    });
    it('AND storage has an empty object THEN use the defaults', () => {
      storage.getItem = () => ({});
      const pageConfig = new PageConfig({storage});
      const defaultValues = {
        autoOpenFirstKata: true,
        autoOpenNextKata: true,
      };
      assertThat(pageConfig.values, defaultValues);
    });
    it('AND storage is NOT a valid object (e.g. someone "hacked it") THEN use the defaults', () => {
      storage.getItem = () => 0;
      const pageConfig = new PageConfig({storage});
      const defaultValues = {
        autoOpenFirstKata: true,
        autoOpenNextKata: true,
      };
      assertThat(pageConfig.values, defaultValues);
    });
    it('AND the storage provides other values as needed THEN ignore them', () => {
      storage.getItem = () => ({randomValue: 'random value'});
      const pageConfig = new PageConfig({storage});
      const defaultValues = {
        autoOpenFirstKata: true,
        autoOpenNextKata: true,
      };
      assertThat(pageConfig.values, defaultValues);
    });

    xit('AND only one of the known values is provided THEN use it and default for the rest', () => {
      storage.getItem = () => ({autoOpenFirstKata: false});
      const pageConfig = new PageConfig({storage});
      const defaultValues = {
        autoOpenFirstKata: false,
        autoOpenNextKata: true,
      };
      assertThat(pageConfig.values, defaultValues);
    });
  });
});