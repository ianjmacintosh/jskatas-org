import {describe, it} from '../test.js';
import {assertThat, contains, hasProperties, hasProperty, instanceOf} from '../hamjest.js';
import {forTestingOnly, KataBundle} from './KataBundle.js';
import {forTestingOnly as forTestingKataOnly, Kata} from './Kata.js';

/**
 * @typedef {import('./KataBundle').RawKataBundleFromMetadata} RawKataBundleFromMetadata
 * @typedef {import('./Kata').RawKataFromMetadata} RawKataFromMetadata
 */

const { oneRawKataBundleObject } = forTestingOnly.fixtures;
const { oneRawKataObject } = forTestingKataOnly.fixtures;

const findRelatedKatas = (bundles, kata) => {
  return bundles[0].katas.filter(k => k.isEqual(kata) === false);
}

describe('Find related katas for one kata', () => {
  it('WHEN one bundle given THEN find all its katas but the one searched for', () => {
    const kataItems = [
      oneRawKataObject({name: 'kata1', groupName: 'one'}),
      oneRawKataObject({name: 'kata2', groupName: 'one'}),
      oneRawKataObject({name: 'kata3', groupName: 'one'}),
    ];
    const bundles = [KataBundle.fromRawMetadataObject(oneRawKataBundleObject({ items: kataItems }))];
    const kata = Kata.fromRawMetadataObject(oneRawKataObject(kataItems[0]));
    const relatedKatas = findRelatedKatas(bundles, kata);
    assertThat(relatedKatas, contains(
      hasProperties({ name: 'kata2' }),
      hasProperties({ name: 'kata3' }),
    ))
  });
});
