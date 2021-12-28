export class Kata {
  name: string;
  description: string;
  static fromRawMetadataObject: (obj: PlainObject) => KataBundle;
}

export class KataBundle {
  name: string;
  nameSlug: Slug;
  katas: any;
  static fromRawMetadataObject: (obj: PlainObject) => KataBundle;
}
