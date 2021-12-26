import {findKataSourceFilenames} from '../_deps/fs.js';
import {KataMarkdownFile} from './KataMarkdownFile.js';

const prodDeps = () => {
  return {findKataSourceFilenames};
};

const toSourceFile = (filename) => KataMarkdownFile.withFilename(filename);

export const loadManyKataMarkdownFiles = ({findKataSourceFilenames} = prodDeps()) => async (dir) => {
  const files = await findKataSourceFilenames(dir);
  return files.map(toSourceFile);
};
