/**
 * @param obj {PlainObject}
 * @param requiredProps {string[]}
 * @return {string[]}
 */
const verifyProps = (obj, requiredProps) => {
  return requiredProps.filter(prop => Reflect.has(obj, prop) === false);
};

export class Kata {
  static #requiredProps = ['name', 'description'];

  /**
   * @param obj {import('./Kata').RawKataObjectFromMetadata}
   * @return {import('./Kata').Kata}
   * @constructor
   */
  static fromRawMetadataObject(obj) {
    const missingProps = verifyProps(obj, Kata.#requiredProps);
    if (missingProps.length > 0) {
      throw new Error('Missing props in kata-bundle object: ' + missingProps.join(', '));
    }
    const instance = /** @type {import('./Kata').Kata} */(new Kata());
    instance.name = String(obj.name);
    instance.description = String(obj.description);
    return instance;
  }
}
