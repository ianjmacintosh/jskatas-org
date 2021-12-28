export class Kata {
  static fromMetadataObject(obj) {
  }
}

const requiredProps = ['name', 'nameSlug', 'items'];
const findMissingJsonProps = (json) => {
  return requiredProps.filter(prop => Reflect.has(json, prop) === false);
};

export class KataBundle {
  static fromMetadataObject(obj) {
    const b = new KataBundle();
    const missingProps = findMissingJsonProps(obj);
    if (missingProps.length > 0) {
      throw new Error('Missing props in kata-bundle object: ' + missingProps.join(', '));
    }
    b.name = obj.name;
    b.nameSlug = obj.nameSlug;
    b.katas = [];
    return b;
  }
}
