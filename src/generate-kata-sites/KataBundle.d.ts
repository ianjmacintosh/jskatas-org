import {Kata, RawKataFromMetadata} from "./Kata";

type RawKataBundleFromMetadata = {
  name: string;
  nameSlug: Slug;
  items: RawKataFromMetadata[];
};

type KataBundleId = string;
type KataBundleConfig = {
  bundleId: KataBundleId;
  rootUrl?: string;
}

type KataBundleSiteData = {
  blogPostsForKataGroups?: KataGroupToBlogPostsMap;
}

export class KataBundle {
  id: KataBundleId;
  name: string;
  nameSlug: Slug;
  katas: Kata[];
  kataGroups: KataGroup[];
  rootUrl: string;
  blogPostsForKataGroups: KataGroupToBlogPostsMap;
  static fromRawMetadataObject: (obj: RawKataBundleFromMetadata, config: KataBundleConfig, siteData: KataBundleSiteData) => KataBundle;
}

type ForTestingOnly = {
  fixtures: {
    oneRawKataBundleObject: (partial?: Partial<RawKataBundleFromMetadata>) => RawKataBundleFromMetadata;
  }
};
export const forTestingOnly: ForTestingOnly;

interface KataGroup extends Array<any> {
  blogPosts?: KataGroupToBlogPostsMap;
}
