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
  const data = {...pageParams, kataData: kata, breadCrumbs, page: site};
  const renderedFile = renderTemplate('katas/kata.html', data);

  const destDir = path.join(OUTPUT_DIRECTORY, site.url);
  await fs.promises.mkdir(destDir, {recursive: true});
  const destFilename = path.join(destDir, 'index.html');
  await fs.promises.writeFile(destFilename, renderedFile);
}

const writeOutputFile = async ({directoryName = '', filename = 'index.html', fileContent}) => {
  const destDir = path.join(OUTPUT_DIRECTORY, directoryName);
  await fs.promises.mkdir(destDir, {recursive: true});
  const destFilename = path.join(destDir, filename);
  await fs.promises.writeFile(destFilename, fileContent);
};

const generateKatasOverviewPage = async (kataBundles, pageParams) => {
  const data = {...pageParams, kataBundles};
  const fileContent = renderTemplate('katas/overview.html', data);

  const directoryName = 'katas';
  await writeOutputFile({directoryName, fileContent});
}

const generateKatasByGroupOverviewPage = async (kataBundles, pageParams) => {
  const groups = {};
  kataBundles.forEach((bundle) => {
    bundle.katas.forEach((kata) => {
      if (Array.isArray(groups?.[kata.groupName]) === false) {
        groups[kata.groupName] = [];
      }
      groups[kata.groupName].push(kata);
    });
  });
  const kataGroups = Object.values(groups).sort((a, b) => a.length < b.length ? 1 : -1);

  const destDir = path.join(OUTPUT_DIRECTORY, 'katas/groups');
  await fs.promises.mkdir(destDir, {recursive: true});
  const destFilename = path.join(destDir, 'index.html');
  const data = {...pageParams, kataGroups};
  const renderedFile = renderTemplate('katas/overview-groups.html', data);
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
  const bundles = await Promise.all(bundlePaths.map(async (bundlePath) => {
    const bundleJson = (await import(path.join(kataRoot, bundlePath, '__all__.json'), {assert: {type: "json"}})).default;
    return KataBundle.fromRawMetadataObject(bundleJson, bundlePath);
  }));

  return Promise.all([
    generateKatasOverviewPage(bundles, pageParams),
    generateKatasByGroupOverviewPage(bundles, pageParams),
    ...bundles.map(bundle =>
      bundle.katas.map(async kata => {
        const title = `${kata.groupName}: ${kata.name}`;
        const subtitle = kata.description;

        const kataFilename = path.join(kataRoot, bundle.rootUrl, `${kata.path}.js`);
        const markdownFilename = path.join(kataRoot, bundle.rootUrl, `${kata.path}.md`);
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
