import {Kata, RawKataFromMetadata} from "./Kata";

type RawKataBundleFromMetadata = {
  name?: string;
  nameSlug?: Slug;
  items?: RawKataFromMetadata[];
};

export class KataBundle {
  name: string;
  nameSlug: Slug;
  katas: Kata[];
  static fromRawMetadataObject: (obj: RawKataBundleFromMetadata) => KataBundle;
}
