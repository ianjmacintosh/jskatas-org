import {describe, it} from '../test.js';
import {assertThat, hasProperties, throws} from '../hamjest.js';
import {Kata} from './Kata.js';

/**
 * @typedef {import('./KataBundle').RawKataBundleFromMetadata} RawKataBundleFromMetadata
 * @typedef {import('./Kata').RawKataFromMetadata} RawKataFromMetadata
 */

/**
 * @param partial {Partial<RawKataFromMetadata>}
 * @return {RawKataFromMetadata}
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

describe('The Kata', () => {
  it('WHEN `name` is missing THEN throw', () => {
    const kataItem = oneRawKataObject();
    delete kataItem.name;
    assertThat(() => { Kata.fromRawMetadataObject(kataItem); },
      throws(hasProperties({message: 'Missing props in kata object: name'}))
    );
  });
});
