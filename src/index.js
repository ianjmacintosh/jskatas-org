// @ts-nocheck TODO make this type checked, but for getting 0 errors for now, some files dont get checked yet. Improve it!
import * as path from 'path';
import * as marked from 'marked';
import * as fs from 'fs';

import {CONTENT_DIRECTORY, KATAS_DIRECTORY, OUTPUT_DIRECTORY} from './config.js';
import {renderTemplate} from './_deps/render-template.js';
import {loadManyKataSites} from "./kata-site/load-kata-site.js";
import {loadManyKataMarkdownFiles} from "./kata-site/load-kata-markdown-file.js";

const navigationItems = [
  {path: '/', name: 'Home'},
  {path: '/katas', name: 'Katas'},
  {path: '/about', name: 'About'},
];
const defaultRenderParams = {
  navigationItems,
  site: {
    title: 'JSKatas.org',
    subtitle: 'Continuously Learn JavaScript. Your Way.',
    domain: 'jskatas.org',
  },
};

const breadCrumbs = [
  {title: 'ES1'/*, url: '/katas/es1/'*/},
  {title: 'Global Object API'/*, url: '/katas/es1/global-api/'*/},
  {title: '<code>parseInt()</code>'},
];
const kataData = {
  url: 'https://tddbin.com/#?kata=es1/language/global-api/parseInt',

  metadata: {
    name: '`parseInt()`',
    description: '',
    path: 'global-api/parseInt',
    // level: SKILL_LEVEL.BEGINNER,
    requiresKnowledgeFrom: [],
    publishDateUTC: new Date(Date.UTC(2019, 9, 6, 19, 53)),
    links: [
      {
        url: 'https://www.ecma-international.org/publications/files/ECMA-ST-ARCH/ECMA-262,%201st%20edition,%20June%201997.pdf',
        comment: 'The very first version of the spec defining `parseInt`, the ES1 spec.',
        // tags: [tag.SPECIFICATION, tag.DOCS]
      },
      {
        url: 'https://www.ecma-international.org/ecma-262/10.0/index.html#sec-parseint-string-radix',
        comment: 'A later, newer version of the spec text for `parseInt`, from ES10.',
        // tags: [tag.SPECIFICATION, tag.DOCS]
      },
      {
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseInt',
        comment: 'The description of `parseInt()` on MDN, probably best to read.',
        // tags: [tag.MDN, tag.DOCS]
      },
      {
        url: 'https://twitter.com/wolframkriesing/status/1180943849486716928',
        comment: 'Announcement of this kata on twitter.',
        // tags: [tag.ANNOUNCEMENT]
      },
    ],
  },
};

const generateKataPage = async (page) => {
  const destDir = path.join(OUTPUT_DIRECTORY, page.url);
  await fs.promises.mkdir(destDir, {recursive: true});
  const destFilename = path.join(destDir, 'index.html');
  const data = {...defaultRenderParams, kataData, breadCrumbs, page};
  const renderedFile = renderTemplate('kata.html', data);
  await fs.promises.writeFile(destFilename, renderedFile);
}

const aboutIndexPage = async () => {
  const destDir = path.join(OUTPUT_DIRECTORY, 'about');
  await fs.promises.mkdir(destDir, {recursive: true});
  const destFilename = path.join(destDir, 'index.html');
  const content = marked.marked(await fs.promises.readFile(path.join(CONTENT_DIRECTORY, 'about/index.md'), 'utf8'));
  const renderedFile = renderTemplate('about/index.html', {...defaultRenderParams, content});
  await fs.promises.writeFile(destFilename, renderedFile);
};
const generateAboutPages = async () => {
  await aboutIndexPage();
}

const runAndTimeIt = async (label, fn) => {
  const paddedLabel = (label + new Array(20).fill(' ').join('')).substr(0, 25);
  console.time(paddedLabel);
  try {
    await fn();
  } catch(e) {
    console.error(e);
    process.exit(1); 
  }
  console.timeEnd(paddedLabel);
}

const loadKataPages = async sourceFiles => {
  return (await loadManyKataSites()(sourceFiles));
}

(async() => {
  const sourceFiles = await loadManyKataMarkdownFiles()(KATAS_DIRECTORY);
  const kataPages = await loadKataPages(sourceFiles);

  console.time('Overall');
  console.log('Preparing data\n========');

  console.log('\nBuilding pages\n========');

  await runAndTimeIt('About pages', () => generateAboutPages());

  await runAndTimeIt(`Kata pages (${kataPages.length})`, () => Promise.all(kataPages.map(generateKataPage)));

  console.log('-----');
  console.timeEnd('Overall');
  console.log('-----');
})();
