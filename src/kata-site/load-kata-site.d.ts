import {KataSite} from "./KataSite";

type Deps1 = {
  readFile,
}

// export function loadManyKataSites(deps: Deps1):
//   (manyKataMarkdownFiles: ???[]) => Promise<???>;

export function loadKataSite(deps: Deps1):
  (sourceFile) => Promise<KataSite>
