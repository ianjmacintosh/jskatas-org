import {findKataSourceFilenames} from '../_deps/fs.js';
import {BlogPostSourceFile} from './BlogPostSourceFile.js';

const prodDeps = () => {
  return {findKataSourceFilenames};
};

const toSourceFile = (filename) => BlogPostSourceFile.withFilename(filename);

export const loadManyKataMarkdownFiles = ({findKataSourceFilenames} = prodDeps()) => async (dir) => {
  const files = await findKataSourceFilenames(dir);
  return files.map(toSourceFile);
};
