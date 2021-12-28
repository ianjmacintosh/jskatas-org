// @ts-nocheck TODO make this type checked, but for getting 0 errors for now, some files dont get checked yet. Improve it!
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
   * @param obj {UnvalidatedKataObjectFromMetadata}
   * @return {KataBundle}
   * @constructor
   */
  static fromRawMetadataObject(obj) {
    const missingProps = verifyProps(obj, Kata.#requiredProps);
    if (missingProps.length > 0) {
      throw new Error('Missing props in kata-bundle object: ' + missingProps.join(', '));
    }
    const instance = new Kata();
    instance.name = obj.name;
    instance.description = obj.description;
    return instance;
  }
}

export class KataBundle {
  static #requiredProps = ['name', 'nameSlug', 'items'];

  /**
   * @param obj {UnvalidatedKataBundleObjectFromMetadata}
   * @return {KataBundle}
   */
  static fromRawMetadataObject(obj) {
    const missingProps = verifyProps(obj, KataBundle.#requiredProps);
    if (missingProps.length > 0) {
      throw new Error('Missing props in kata-bundle object: ' + missingProps.join(', '));
    }
    const instance = new KataBundle();
    instance.name = obj.name;
    instance.nameSlug = obj.nameSlug;
    instance.katas = obj.items.map(Kata.fromRawMetadataObject);
    return instance;
  }
}
