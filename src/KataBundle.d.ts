type slug = string;

export class Kata {
  name: string;
  description: string;
  static fromRawMetadataObject: (obj: PlainObject) => KataBundle;
}

export class KataBundle {
  name: string;
  nameSlug: slug;
  katas: Kata[];
  static fromRawMetadataObject: (obj: PlainObject) => KataBundle;
}
