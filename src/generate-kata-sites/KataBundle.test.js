import {describe, it} from '../test.js';
import {assertThat, hasProperties, throws, instanceOf, Matcher} from '../hamjest.js';
import {KataBundle} from './KataBundle.js';
import {Kata} from './Kata.js';

/**
 * @typedef {import('./KataBundle').UnvalidatedKataBundleObjectFromMetadata} UnvalidatedKataBundleObjectFromMetadata
 * @typedef {import('./Kata').RawKataObjectFromMetadata} UnvalidatedKataObjectFromMetadata
 */

/**
 * @param partial {Partial<UnvalidatedKataBundleObjectFromMetadata>}
 * @return {UnvalidatedKataBundleObjectFromMetadata}
 */
const oneRawMetadataObject = (partial = {}) => {
  return {
    name: '',
    nameSlug: '',
    items: [],
    ...partial,
  };
};

/**
 * @param partial {Partial<UnvalidatedKataObjectFromMetadata>}
 * @return {UnvalidatedKataObjectFromMetadata}
 */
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

/**
 * @param partial {Partial<Kata>}
 * @return {import('hamjest').Matcher}
 */
const isKataWithProps = (partial) => new Matcher({
  /**
   * @param maybeKata {any}
   * @return {true}
   * @throws
   */
  matches: function(maybeKata) {
    assertThat(maybeKata, instanceOf(Kata));
    assertThat(maybeKata, hasProperties(partial));
    return true; // the above throw otherwise
  },
  /**
   * @param description {import('hamjest').Description}
   */
  describeTo: function(description) {
    // irrelevant, since the matchers in `matches()` throw with the according message, on failure
  },
});

/**
 * @param partial {Partial<KataBundle>}
 * @return {import('hamjest').Matcher}
 */
const isKataBundleWithProps = (partial) => new Matcher({
  /**
   * @param maybeKata {any}
   * @return {true}
   * @throws
   */
  matches: function(maybeKata) {
    assertThat(maybeKata, instanceOf(KataBundle));
    assertThat(maybeKata, hasProperties(partial));
    return true; // the above throw otherwise
  },
  /**
   * @param description {import('hamjest').Description}
   */
  describeTo: function(description) {
    // irrelevant, since the matchers in `matches()` throw with the according message, on failure
  },
});

describe('The KataBundle object', () => {
  describe('initialized with a metadata object (`KataBundle.fromRawMetadataObject()`)', () => {
    it('WHEN an empty object is given THEN throw', () => {
      assertThat(() => { KataBundle.fromRawMetadataObject({}); },
        throws(hasProperties({message: 'Missing props in kata-bundle object: name, nameSlug, items'}))
      );
    });
    it('WHEN name+nameSlug given THEN provide them', () => {
      const bundle = KataBundle.fromRawMetadataObject({ name: 'ES10', nameSlug: 'es10', items: [] });
      assertThat(bundle, isKataBundleWithProps({ name: 'ES10', nameSlug: 'es10', katas: [] }))
    });
  });

  describe('verify the Katas given (provided in `items`)', () => {
    it('WHEN one kata given THEN provide a `Kata` instance AND name and description', () => {
      const kataItem = oneRawKataObject({name: 'kata', description: ''});
      const bundle = KataBundle.fromRawMetadataObject(oneRawMetadataObject({ items: [kataItem] }));
      assertThat(bundle.katas[0], isKataWithProps({ name: 'kata', description: '' }))
    });
    it('WHEN `name` is missing THEN throw', () => {
      const kataItem = oneRawKataObject();
      delete kataItem.name;
      assertThat(() => { Kata.fromRawMetadataObject(kataItem); },
        throws(hasProperties({message: 'Missing props in kata object: name'}))
      );
    });
  });
});
