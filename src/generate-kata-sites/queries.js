/**
 * @typedef {import('./KataBundle').KataBundle} KataBundle
 * @typedef {import('./KataBundle').KataGroup} KataGroup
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
  const requiredIds = kata.requiresKnowledgeFrom;
  /** @type {function(Kata): boolean} */
  const isInRequiredKnowledge = (k) => {
// TODO this MUST go into the Kata, the comparison if a kata is a requiredKnowledge
    const kataIds = requiredIds.filter(id => id.id===k.id.id && id.bundle===k.id.bundle);
    return kataIds.length > 0;
  };
  if (bundles.length) {
    const katas = bundles.map(b => b.katas).flat();
    return katas.filter(isInRequiredKnowledge);
  }
  return [];
};

/**
 * @param bundles {KataBundle[]}
 * @param kata {Kata}
 * @return {KataGroup[]}
 */
export const findAlikeKataGroups = (bundles, kata) => {
  const stopWords = ['api'];
  const ignoreStopWords = (s) => false === stopWords.includes(s);
  
  const findStringsInGroupName = kata.groupName.toLowerCase()
    .split(' ')
    .filter(ignoreStopWords)
  ;
  
  if (bundles.length > 1) {
    const allAlikeKatas = [...bundles[0].katas, ...bundles[1].katas]
      .filter(k => findStringsInGroupName.some(s => k.groupName.toLowerCase().includes(s)));
    return groupKatasByGroupName(allAlikeKatas);
  }
  return [
    bundles[0].katas.filter(k => k.groupName === kata.groupName)
  ];
}

/**
 * @param katas {Kata[]}
 * @return {KataGroup[]}
 */
const groupKatasByGroupName = (katas) => {
  const groups = new Map();
  katas.forEach((kata) => {
    if (groups.has(kata.groupName) === false) {
      groups.set(kata.groupName, []);
    }
    groups.get(kata.groupName).push(kata);
  });
  return [...groups.values()];
}
