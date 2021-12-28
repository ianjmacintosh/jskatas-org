/**
 * @typedef {import('./Kata').RawKataFromMetadata} RawKataFromMetadata
 */

/**
 * @param obj {PlainObject}
 * @return {string[]}
 */
const verifyProps = (obj) => {
  const requiredProps = Object.keys(oneRawKataObject());
  return requiredProps.filter(prop => Reflect.has(obj, prop) === false);
};

export class Kata {
  /**
   * @param obj {RawKataFromMetadata}
   * @return {import('./Kata').Kata}
   * @constructor
   */
  static fromRawMetadataObject(obj) {
    const missingProps = verifyProps(obj);
    if (missingProps.length > 0) {
      throw new Error('Missing props in kata object: ' + missingProps.join(', '));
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
