import {Kata} from "./Kata.js";

/**
 * @param obj {PlainObject}
 * @param requiredProps {string[]}
 * @return {string[]}
 */
const verifyProps = (obj, requiredProps) => {
  return requiredProps.filter(prop => Reflect.has(obj, prop) === false);
};

export class KataBundle {
  static #requiredProps = ['name', 'nameSlug', 'items'];

  /**
   * @param obj {import('./KataBundle').UnvalidatedKataBundleObjectFromMetadata}
   * @return {import('./KataBundle').KataBundle}
   */
  static fromRawMetadataObject(obj) {
    const missingProps = verifyProps(obj, KataBundle.#requiredProps);
    if (missingProps.length > 0) {
      throw new Error('Missing props in kata-bundle object: ' + missingProps.join(', '));
    }
    const instance = /** @type {import('./KataBundle').KataBundle} */(new KataBundle());
    instance.name = String(obj.name);
    instance.nameSlug = String(obj.nameSlug);
    instance.katas = (obj.items ?? []).map(Kata.fromRawMetadataObject);
    return instance;
  }
}
