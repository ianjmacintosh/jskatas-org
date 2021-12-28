import {describe, it} from '../test.js';
import {assertThat, containsString, hasProperties, throws} from '../hamjest.js';
import {Kata, forTestingOnly} from './Kata.js';

const oneRawKataObject = forTestingOnly.fixtures.oneRawKataObject;

/**
 * @typedef {import('./KataBundle').RawKataBundleFromMetadata} RawKataBundleFromMetadata
 * @typedef {import('./Kata').RawKataFromMetadata} RawKataFromMetadata
 */

describe('The Kata', () => {
  it('WHEN `name` is missing THEN throw', () => {
    const kataItem = oneRawKataObject();
    delete kataItem.name;
    assertThat(() => { Kata.fromRawMetadataObject(kataItem); },
      throws(hasProperties({message: 'Missing props in kata object: name'}))
    );
  });
  it('WHEN all props are missing THEN throw and list all props', () => {
    let errorMessage;
    try {
      Kata.fromRawMetadataObject({});
    } catch (error) {
      errorMessage = /** @type {Error} */(error).message;
    }
    assertThat(errorMessage, containsString('name'));
    assertThat(errorMessage, containsString('description'));
    assertThat(errorMessage, containsString('path'));
    assertThat(errorMessage, containsString('level'));
    assertThat(errorMessage, containsString('requiresKnowledgeFrom'));
    assertThat(errorMessage, containsString('links'));
    assertThat(errorMessage, containsString('groupName'));
    assertThat(errorMessage, containsString('groupNameSlug'));
    assertThat(errorMessage, containsString('publishDateRfc822'));
    assertThat(errorMessage, containsString('id'));
  });
});
