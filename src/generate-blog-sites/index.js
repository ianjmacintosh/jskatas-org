// @ts-nocheck this is still an experiment
import * as path from 'path';
import * as fs from 'fs';

import {BLOG_POSTS_DIRECTORY, OUTPUT_DIRECTORY} from "../config.js";
import {loadManyBlogPostSourceFiles} from "./load-blog-post-source-file.js";
import {sortByDateCreatedDescending} from "./sort-blog-post.js";
import {loadManyBlogPosts} from "./load-blog-post.js";
import {renderTemplate} from "../_deps/render-template.js";

const isNotDraft = post => post.isDraft === false;
const loadPosts = async sourceFiles => {
  const posts = (await loadManyBlogPosts()(sourceFiles)).sort(sortByDateCreatedDescending);
  posts.excludingDrafts = () => posts.filter(isNotDraft);
  return posts;
}

const generateBlogPost = async (posts, post, pageParams) => {
  const destDir = path.join(OUTPUT_DIRECTORY, post.url);
  await fs.promises.mkdir(destDir, {recursive: true});
  const destFilename = path.join(destDir, 'index.html');
  const renderedFile = renderTemplate('blog/post.html', {...pageParams, post, posts});
  await fs.promises.writeFile(destFilename, renderedFile);
}

const generateOverviewPage = async (posts, pageParams) => {
  const destDir = path.join(OUTPUT_DIRECTORY, 'blog');
  await fs.promises.mkdir(destDir, {recursive: true});
  const destFilename = path.join(destDir, 'index.html');
  const renderedFile = renderTemplate('blog/overview.html', {...pageParams, posts});
  await fs.promises.writeFile(destFilename, renderedFile);
};

export const generateBlogPosts = async ({ pageParams }) => {
  const sourceFiles = await loadManyBlogPostSourceFiles()(BLOG_POSTS_DIRECTORY);
  const posts = await loadPosts(sourceFiles);
  return Promise.all([
    ...posts.map((post) => generateBlogPost(posts, post, pageParams)),
    generateOverviewPage(posts.excludingDrafts(), pageParams)
  ]);
}
