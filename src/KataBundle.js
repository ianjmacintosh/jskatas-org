const verifyProps = (json, requiredProps) => {
  return requiredProps.filter(prop => Reflect.has(json, prop) === false);
};

export class Kata {
  static #requiredProps = ['name', 'description'];
  static fromRawMetadataObject(obj) {
    const instance = new Kata();
    const missingProps = verifyProps(obj, Kata.#requiredProps);
    if (missingProps.length > 0) {
      throw new Error('Missing props in kata-bundle object: ' + missingProps.join(', '));
    }
    instance.name = obj.name;
    instance.description = obj.description;
    return instance;
  }
}

export class KataBundle {
  static #requiredProps = ['name', 'nameSlug', 'items'];
  static fromRawMetadataObject(obj) {
    const instance = new KataBundle();
    const missingProps = verifyProps(obj, KataBundle.#requiredProps);
    if (missingProps.length > 0) {
      throw new Error('Missing props in kata-bundle object: ' + missingProps.join(', '));
    }
    instance.name = obj.name;
    instance.nameSlug = obj.nameSlug;
    instance.katas = obj.items.map(Kata.fromRawMetadataObject);
    return instance;
  }
}
