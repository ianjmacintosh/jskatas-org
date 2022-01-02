import {Kata, RawKataFromMetadata} from "./Kata";

type RawKataBundleFromMetadata = {
  name: string;
  nameSlug: Slug;
  items: RawKataFromMetadata[];
};

export class KataBundle {
  name: string;
  nameSlug: Slug;
  katas: Kata[];
  kataGroups: Kata[][];
  rootUrl: string;
  static fromRawMetadataObject: (obj: RawKataBundleFromMetadata, rootUrl?: string) => KataBundle;
}

type ForTestingOnly = {
  fixtures: {
    oneRawKataBundleObject: (partial?: Partial<RawKataBundleFromMetadata>) => RawKataBundleFromMetadata;
  }
};
export const forTestingOnly: ForTestingOnly;
