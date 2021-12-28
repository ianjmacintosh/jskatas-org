import {describe, it} from './test.js';
import hamjest from 'hamjest';
const {assertThat, equalTo, hasProperties, throws, instanceOf} = hamjest;
import {Kata, KataBundle} from './KataBundle.js';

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
    groupNameSlug: '',
    publishDateRfc822: 'Sun, 28 Jul 2019 22:55:00 GMT',
    id: 42,
    ...partial,
  };
};

describe('The KataBundle object', () => {
  describe('initialized with a metadata object (`KataBundle.fromMetadataObject()`)', () => {
    it('WHEN an empty object is given THEN throw', () => {
      assertThat(() => { KataBundle.fromRawMetadataObject({}); },
        throws(hasProperties({message: 'Missing props in kata-bundle object: name, nameSlug, items'}))
      );
    });
    it('WHEN name+nameSlug given THEN provide them', () => {
      const bundle = KataBundle.fromRawMetadataObject({ name: 'ES10', nameSlug: 'es10', items: [] });
      assertThat(bundle, hasProperties({ name: 'ES10', nameSlug: 'es10', katas: [] }))
    });

    it('WHEN one kata (in `items`) given THEN provide a `Kata` instance AND name and description', () => {
      const kataItem = oneRawKataObject({name: 'kata', description: ''});
      const bundle = KataBundle.fromRawMetadataObject(oneRawMetadataObject({ items: [kataItem] }));
      assertThat(bundle.katas[0], instanceOf(Kata))
      assertThat(bundle.katas[0], hasProperties({ name: 'kata', description: '' }))
    });
  });
});
