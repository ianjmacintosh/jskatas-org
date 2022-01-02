// @ts-nocheck this is still an experiment
import * as path from 'path';
import * as fs from 'fs';

import {KATAS_DIRECTORY, OUTPUT_DIRECTORY} from '../config.js';
import {KataBundle} from "./KataBundle.js";
import {testFileToMarkdown} from "./load-kata.js";
import {loadKataSite} from "./load-kata-site.js";
import {KataMarkdownFile} from "./KataMarkdownFile.js";
import {renderTemplate} from "../_deps/render-template.js";

const generateKataPage = async (site, kata, breadCrumbs, pageParams) => {
  const destDir = path.join(OUTPUT_DIRECTORY, site.url);
  await fs.promises.mkdir(destDir, {recursive: true});
  const destFilename = path.join(destDir, 'index.html');
  const data = {...pageParams, kataData: kata, breadCrumbs, page: site};
  const renderedFile = renderTemplate('katas/kata.html', data);
  await fs.promises.writeFile(destFilename, renderedFile);
}

const generateKatasOverviewPage = async (kataBundles, pageParams) => {
  const destDir = path.join(OUTPUT_DIRECTORY);
  await fs.promises.mkdir(destDir, {recursive: true});
  const destFilename = path.join(destDir, 'index.html');
  const data = {...pageParams, kataBundles};
  const renderedFile = renderTemplate('katas/overview.html', data);
  await fs.promises.writeFile(destFilename, renderedFile);
}

const kataRoot = path.join(KATAS_DIRECTORY, 'katas');
const bundlePaths = [
  'es1/language',
  'es6/language',
  'es7/language',
  'es8/language',
  'es10/language',
  // 'es11/language',
  'es2019/language',
  'es2020/language',
];

export const generateKataSites = async ({ pageParams }) => {
  const bundlesAndPath = await Promise.all(bundlePaths.map(async (bundlePath) => {
    const bundleJson = (await import(path.join(kataRoot, bundlePath, '__all__.json'), {assert: {type: "json"}})).default;
    return [bundlePath, KataBundle.fromRawMetadataObject(bundleJson)];
  }));

  return Promise.all([
    generateKatasOverviewPage(bundlesAndPath.map(([,bundle]) => bundle), pageParams),
    ...bundlesAndPath.map(([bundlePath, bundle]) =>
      bundle.katas.map(async kata => {
        const title = `${kata.groupName}: ${kata.name}`;
        const subtitle = kata.description;

        const kataFilename = path.join(kataRoot, bundlePath, `${kata.path}.js`);
        const markdownFilename = path.join(kataRoot, bundlePath, `${kata.path}.md`);
        const markdown = await testFileToMarkdown()({fileName: kataFilename, title, subtitle})

        const kataMarkdownFile = KataMarkdownFile.fromFile(kataRoot, markdownFilename, markdown);
        const site = await loadKataSite()(kataMarkdownFile);

        const breadCrumbs = [
          {title: bundle.name/*, url: '/katas/es1/'*/},
          {title: kata.groupName/*, url: '/katas/es1/global-api/'*/},
          {title: kata.name},
        ];

        await generateKataPage(site, kata, breadCrumbs, pageParams);
      })
    )]
  );
};
