import {describe, it} from './test.js';
import hamjest from 'hamjest';
const {assertThat, equalTo, hasProperties, throws} = hamjest;
import {KataBundle} from './KataBundle.js';

const requiredProps = ['name', 'nameSlug', 'items'];
const findMissingJsonProps = (json) => {
  return requiredProps.filter(prop => Reflect.has(json, prop) === false);
};

const oneRawMetadataObject = (partial = {}) => {
  return {
    name: '',
    nameSlug: '',
    items: [],
    ...partial,
  };
};

const oneRawKataObject = (partial = {}) => {
  return {
    name: '',
    description: '',
    path: '',
    level: '',
    requiresKnowledgeFrom: [],
    links: [],
    groupName: '',
    groupNameSlug: 'object-api',
    publishDateRfc822: "Sun, 28 Jul 2019 22:55:00 GMT",
    id: 1,
    ...partial,
  };
};

describe('The KataBundle object', () => {
  describe('initialized with a metadata object (`KataBundle.fromMetadataObject()`)', () => {
    it('WHEN an empty object is given THEN throw', () => {
      assertThat(() => { KataBundle.fromMetadataObject({}); },
        throws(hasProperties({message: 'Missing props in kata-bundle object: name, nameSlug, items'}))
      );
    });
    it('WHEN name+nameSlug given THEN provide them', () => {
      const bundle = KataBundle.fromMetadataObject({ name: 'ES10', nameSlug: 'es10', items: [] });
      assertThat(bundle, hasProperties({ name: 'ES10', nameSlug: 'es10', katas: [] }))
    });

    it('WHEN one kata (in `items`) given THEN provide a `Kata` instance', () => {
      const kataItem = oneRawKataObject({name: 'kata', description: ''});
      const bundle = KataBundle.fromMetadataObject(oneRawMetadataObject({ items: [kataItem] }));
      assertThat(bundle.katas[0], hasProperties({ name: '', description: '' }))
    });
  });
});
