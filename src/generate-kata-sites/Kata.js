/**
 * @typedef {import('./Kata').RawKataFromMetadata} RawKataFromMetadata
 */

// const typeOf = (x) => {
//   if (typeof(x) === 'object')
// }
//
/**
 * @param obj {PlainObject}
 * @return {string[]}
 */
const checkObject = (obj) => {
  const o = oneRawKataObject();
  const requiredProps = Object.keys(o);
  const missing = requiredProps.filter(prop => Reflect.has(obj, prop) === false);
  const wrongTypes = requiredProps
    .filter(prop => typeof(obj[prop]) !== typeof(o[prop]))
    .map(name => `${name} (${typeof(o[name])})`)
  ;
  const isValid = missing.length === 0 && wrongTypes.length === 0;
  return { missing, wrongTypes, isValid };
};

export class Kata {
  /**
   * @param obj {RawKataFromMetadata}
   * @return {import('./Kata').Kata}
   * @constructor
   */
  static fromRawMetadataObject(obj) {
    const checkResult = checkObject(obj);
    if (checkResult.isValid === false) {
      if (checkResult.missing.length > 0) {
        throw new Error('Missing props in kata object: ' + checkResult.missing.join(', '));
      }
      if (checkResult.wrongTypes.length > 0) {
        throw new Error('Wrong types in kata object, should be like so: ' + checkResult.wrongTypes.join(', '));
      }
    }
    const instance = /** @type {import('./Kata').Kata} */(new Kata());
    instance.name = String(obj.name);
    instance.description = String(obj.description);
    return instance;
  }
}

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
/**
 * @type {import('./Kata').ForTestingOnly}
 */
export const forTestingOnly = {
  fixtures: { oneRawKataObject },
};
