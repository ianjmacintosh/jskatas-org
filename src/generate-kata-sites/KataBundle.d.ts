type UnvalidatedKataObjectFromMetadata = {
  name?: string;
  description?: string;
  path?: string;
  level?: string;
  requiresKnowledgeFrom?: any[],
  links?: any[],
  groupName?: string;
  groupNameSlug?: string;
  publishDateRfc822?: string,
  id?: number,
};

type UnvalidatedKataBundleObjectFromMetadata = {
  name?: string;
  nameSlug?: Slug;
  items?: UnvalidatedKataObjectFromMetadata[];
};

export class Kata {
  name: string;
  description: string;
  static fromRawMetadataObject: (obj: PlainObject) => KataBundle;
}

export class KataBundle {
  name: string;
  nameSlug: Slug;
  katas: Kata[];
  static fromRawMetadataObject: (obj: PlainObject) => KataBundle;
}
