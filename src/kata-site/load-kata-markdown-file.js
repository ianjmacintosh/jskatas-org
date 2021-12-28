// @ts-nocheck TODO make this type checked, but for getting 0 errors for now, some files dont get checked yet. Improve it!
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
