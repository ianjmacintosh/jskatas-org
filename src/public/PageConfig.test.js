import {assertThat} from 'hamjest';

import {describe, it} from '../test.js';
import {PageConfig} from "./PageConfig.js";

/**
 * @type {IStorage}
 */
const storage = {
  getItem: () => null,
  setItem: () => null,
};

const defaultValues = new Map([
  ['autoOpenFirstKata', true],
  ['autoOpenNextKata', true],
]);

describe('Page configuration', () => {
  describe('WHEN loading the PageConfig from a storage', () => {
    describe('AND the storage values are not "usable"', () => {
      it('AND storage has no values yet THEN set it to the default values', () => {
        storage.getItem = () => null;
        const pageConfig = new PageConfig({storage});
        assertThat(pageConfig.values, defaultValues);
      });
      it('AND storage has an empty object THEN use the defaults', () => {
        storage.getItem = () => ('{}');
        const pageConfig = new PageConfig({storage});
        assertThat(pageConfig.values, defaultValues);
      });
      it('AND storage is NOT a valid object (e.g. someone "hacked it") THEN use the defaults', () => {
        storage.getItem = () => '0';
        const pageConfig = new PageConfig({storage});
        assertThat(pageConfig.values, defaultValues);
      });
      it('AND the storage provides other values as needed THEN ignore them', () => {
        storage.getItem = () => ('{"randomValue": "random value"}');
        const pageConfig = new PageConfig({storage});
        assertThat(pageConfig.values, defaultValues);
      });
      it('AND the storage provides invalid JSON THEN return the defaults', () => {
        storage.getItem = () => ('invalid JSON');
        const pageConfig = new PageConfig({storage});
        assertThat(pageConfig.values, defaultValues);
      });
    });

    describe('AND the storage values are "usable"', () => {
      it('AND only one of the known values is provided THEN use it and default for the rest', () => {
        storage.getItem = () => JSON.stringify({autoOpenFirstKata: false});
        const pageConfig = new PageConfig({storage});
        const mergedValues = new Map(defaultValues);
        mergedValues.set('autoOpenFirstKata', false);
        assertThat(pageConfig.values, mergedValues);
      });
      it('AND if all values are provided THEN use them', () => {
        storage.getItem = () => JSON.stringify({autoOpenFirstKata: false, autoOpenNextKata: false});
        const pageConfig = new PageConfig({storage});

        const expected = new Map();
        expected.set('autoOpenFirstKata', false);
        expected.set('autoOpenNextKata', false);
        assertThat(pageConfig.values, expected);
      });
    });
  });
  
  xdescribe('GIVEN setting a page-config value', () => {
    it('WHEN setting a valid value THEN store it AND provide it as new value', () => {
      const setCalls = [];
      storage.setItem = (...args) => setCalls.push(...args);
      const pageConfig = new PageConfig({storage});
      
      pageConfig.setValue('autoOpenFirstKata', false);
      assertThat(setCalls[0], ['pageConfig', JSON.stringify({autoOpenFirstKata: false, autoOpenNextKata: true})]);
    });
  });
});
