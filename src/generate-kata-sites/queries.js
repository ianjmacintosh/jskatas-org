/**
 * @typedef {import('./KataBundle').RawKataBundleFromMetadata} RawKataBundleFromMetadata
 * @typedef {import('./Kata').RawKataFromMetadata} RawKataFromMetadata
 */

export const findKatasWithSameGroupName = (bundles, kata) => {
  const groupNameToFind = kata.groupName;
  const isSameGroup = (kata) => kata.groupName === groupNameToFind;
  return bundles
    .map((bundle) => { return bundle.katas.filter(isSameGroup); })
    .flat()
    .filter((k) => { return k.isEqual(kata) === false; });
};
