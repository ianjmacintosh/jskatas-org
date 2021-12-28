import {Kata, RawKataObjectFromMetadata} from "./Kata";

type UnvalidatedKataBundleObjectFromMetadata = {
  name?: string;
  nameSlug?: Slug;
  items?: RawKataObjectFromMetadata[];
};

export class KataBundle {
  name: string;
  nameSlug: Slug;
  katas: Kata[];
  static fromRawMetadataObject: (obj: PlainObject) => KataBundle;
}
