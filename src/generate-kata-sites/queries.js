/**
 * @typedef {import('./KataBundle').KataBundle} KataBundle
 * @typedef {import('./Kata').Kata} Kata
 */

/**
 * @param bundles {KataBundle[]}
 * @param kata {Kata}
 * @return kata {Kata[]}
 */
export const findKatasWithSameGroupName = (bundles, kata) => {
  const groupNameToFind = kata.groupName;
  /** @type {function(Kata): boolean} */
  const isSameGroup = (kata) => kata.groupName === groupNameToFind;
  return bundles
    .map((bundle) => { return bundle.katas.filter(isSameGroup); })
    .flat()
    .filter((k) => { return k.isEqual(kata) === false; });
};
