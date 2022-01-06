import {describe, it} from '../test.js';
import {assertThat, contains, hasProperties} from '../hamjest.js';
import {forTestingOnly, KataBundle} from './KataBundle.js';
import {forTestingOnly as forTestingKataOnly, Kata} from './Kata.js';

/**
 * @typedef {import('./KataBundle').RawKataBundleFromMetadata} RawKataBundleFromMetadata
 * @typedef {import('./Kata').RawKataFromMetadata} RawKataFromMetadata
 */

const { oneRawKataBundleObject } = forTestingOnly.fixtures;
const { oneRawKataObject } = forTestingKataOnly.fixtures;

const findKatasWithSameGroupName = (bundles, kata) => {
  const groupNameToFind = kata.groupName;
  const isSameGroup = (kata) => kata.groupName === groupNameToFind;
  return bundles
    .map((bundle) => { return bundle.katas.filter(isSameGroup); })
    .flat()
    .filter((k) => { return k.isEqual(kata) === false; });
}

describe('Find katas with same group name, given one kata', () => {
  it('WHEN one bundle given THEN find all its katas but the one searched for', () => {
    const kataItems = [
      oneRawKataObject({name: 'kata1', groupName: 'one'}),
      oneRawKataObject({name: 'kata2', groupName: 'one'}),
      oneRawKataObject({name: 'kata3', groupName: 'one'}),
    ];
    const bundles = [KataBundle.fromRawMetadataObject(oneRawKataBundleObject({ items: kataItems }))];
    const kata = Kata.fromRawMetadataObject(oneRawKataObject(kataItems[0]));
    const relatedKatas = findKatasWithSameGroupName(bundles, kata);
    assertThat(relatedKatas, contains(
      hasProperties({ name: 'kata2' }),
      hasProperties({ name: 'kata3' }),
    ));
  });
  it('WHEN the kata we are searching for is the only one in its group THEN return empty list', () => {
    const kataItems = [
      oneRawKataObject({name: 'kata1', groupName: 'one'}),
      oneRawKataObject({name: 'kata2', groupName: 'two'}),
      oneRawKataObject({name: 'kata3', groupName: 'three'}),
    ];
    const bundles = [KataBundle.fromRawMetadataObject(oneRawKataBundleObject({ items: kataItems }))];
    const kata = Kata.fromRawMetadataObject(oneRawKataObject(kataItems[2]));
    assertThat(findKatasWithSameGroupName(bundles, kata), []);
  });
  it('WHEN there are katas in multiple bundles THEN return all with the same groupName', () => {
    const kataItems1 = [
      oneRawKataObject({name: 'kata1.1', groupName: 'one'}),
      oneRawKataObject({name: 'kata1.2', groupName: 'two'}),
      oneRawKataObject({name: 'kata1.3', groupName: 'three'}),
      oneRawKataObject({name: 'kata1.4', groupName: 'three'}), // we will search for this one
    ];
    const kataItems2 = [
      oneRawKataObject({name: 'kata2.1', groupName: 'one'}),
      oneRawKataObject({name: 'kata2.2', groupName: 'two'}),
      oneRawKataObject({name: 'kata2.3', groupName: 'three'}),
    ];
    const bundles = [
      KataBundle.fromRawMetadataObject(oneRawKataBundleObject({ items: kataItems1 })),
      KataBundle.fromRawMetadataObject(oneRawKataBundleObject({ items: kataItems2 })),
    ];
    const kata = Kata.fromRawMetadataObject(oneRawKataObject(kataItems1[3]));
    assertThat(findKatasWithSameGroupName(bundles, kata), contains(
      hasProperties({ name: 'kata1.3' }),
      hasProperties({ name: 'kata2.3' }),
    ));
  });
});
