import {findKataSourceFilenames} from '../_deps/fs.js';
import {KataMarkdownFile} from './KataMarkdownFile.js';

const prodDeps = () => {
  return {findKataSourceFilenames};
};

const toSourceFile = (path, filename) => KataMarkdownFile.withFilename(path, filename);

export const loadManyKataMarkdownFiles = ({findKataSourceFilenames} = prodDeps()) => async (path) => {
  const files = await findKataSourceFilenames(path);
  return files.map((filename) => toSourceFile(path, filename));
};
