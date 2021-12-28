type RawKataFromMetadata = {
  name: string;
  description: string;
  path: string;
  level: string;
  requiresKnowledgeFrom: any[],
  links: any[],
  groupName: string;
  groupNameSlug: string;
  publishDateRfc822?: string,
  id: number,
};

export class Kata {
  name: string;
  description: string;
  isPublished: boolean;
  static fromRawMetadataObject: (obj: RawKataFromMetadata) => Kata;
}

type ForTestingOnly = {
  fixtures: {
    oneRawKataObject: (partial?: Partial<RawKataFromMetadata>) => RawKataFromMetadata;
  }
};
export const forTestingOnly: ForTestingOnly;
