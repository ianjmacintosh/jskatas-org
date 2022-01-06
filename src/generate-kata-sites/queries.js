/**
 * @typedef {import('./KataBundle').KataBundle} KataBundle
 * @typedef {import('./Kata').Kata} Kata
 */

/**
 * @param bundles {KataBundle[]}
 * @param kata {Kata}
 * @param options {{ including: boolean }}
 * @return kata {Kata[]}
 */
export const findKatasWithSameGroupName = (bundles, kata, options = { including: true }) => {
  const groupNameToFind = kata.groupName;
  /** @type {function(Kata): boolean} */
  const isSameGroup = (kata) => kata.groupName === groupNameToFind;
  const katas = bundles
    .map((bundle) => { return bundle.katas.filter(isSameGroup); })
    .flat();
  return options.including ? katas : katas.filter((k) => { return k.isEqual(kata) === false; });
};

/**
 * @param bundles {KataBundle[]}
 * @param kata {Kata}
 * @return kata {Kata[]}
 */
export const findRequiredKnowledgeKatas = (bundles, kata) => {
  return [];
};
