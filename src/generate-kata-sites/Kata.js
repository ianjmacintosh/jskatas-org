import typeOf from 'typeof';

/**
 * @typedef {import('./Kata').RawKataFromMetadata} RawKataFromMetadata
 */

/**
 * @param var1 {any}
 * @param var2 {any}
 * @return {boolean}
 */
const areSameType = (var1, var2) => {
  return typeOf(var1) === typeOf(var2);
}

/**
 * @param obj {PlainObject}
 * @return {{ missing: string[], wrongTypes: string[], isValid: boolean }}
 */
const checkObject = (obj) => {
  const o = _requiredProps;
  const requiredProps = Object.keys(o);
  const missing = requiredProps.filter(prop => Reflect.has(obj, prop) === false);
  const wrongTypes = requiredProps
    .filter(prop => areSameType(obj[prop], Reflect.get(o, prop)) === false)
    .map(name => `${name} (${typeOf(Reflect.get(o, name))})`)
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
    const isPublished = Reflect.has(obj, 'publishDateRfc822');
    if (isPublished) {
      if (new Date(obj.publishDateRfc822 ?? '').toString() === 'Invalid Date') {
        throw new Error('Invalid date for field: "publishDateRfc822".');
      }
    }
    instance.isPublished = isPublished;
    instance.name = String(obj.name);
    instance.description = String(obj.description);
    return instance;
  }
}

/** @type {RawKataFromMetadata} */
const _requiredProps = {
  name: '',
  description: '',
  path: '',
  level: '',
  requiresKnowledgeFrom: [],
  links: [],
  groupName: '',
  groupNameSlug: '',
  id: 42,
};
/**
 * @param partial {Partial<RawKataFromMetadata>}
 * @return {RawKataFromMetadata}
 */
const oneRawKataObject = (partial = {}) => {
  return {
    ..._requiredProps,
    publishDateRfc822: 'Sun, 28 Jul 2019 22:55:00 GMT',
    ...partial,
  };
};
/**
 * @type {import('./Kata').ForTestingOnly}
 */
export const forTestingOnly = {
  fixtures: { oneRawKataObject },
};
