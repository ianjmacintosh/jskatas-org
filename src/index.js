import * as path from 'path';
import marked from 'marked';
import * as fs from 'fs';
import {CONTENT_DIRECTORY, BLOG_POSTS_DIRECTORY, OUTPUT_DIRECTORY} from './config.js';
import {renderTemplate} from './_deps/render-template.js';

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
  {title: 'ES1', url: '/katas/es1/'},
  {title: 'Global Object API', url: '/katas/es1/global-object-api/'},
  {title: '<code>parseInt()</code>'},
];
const kataData = {
  url: 'https://tddbin.com/#?kata=es1/language/global-api/parseInt',
};

const generateKataPage = async () => {
  const destDir = path.join(OUTPUT_DIRECTORY, 'es1/language/global-object-api/parseint');
  await fs.promises.mkdir(destDir, {recursive: true});
  const destFilename = path.join(destDir, 'index.html');
  const renderedFile = renderTemplate('kata.html', {...defaultRenderParams, kataData, breadCrumbs});
  await fs.promises.writeFile(destFilename, renderedFile);
}

const aboutIndexPage = async () => {
  const destDir = path.join(OUTPUT_DIRECTORY, 'about');
  await fs.promises.mkdir(destDir, {recursive: true});
  const destFilename = path.join(destDir, 'index.html');
  const content = marked(await fs.promises.readFile(path.join(CONTENT_DIRECTORY, 'about/index.md'), 'utf8'));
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

(async() => {
  console.time('Overall');
  console.log('Preparing data\n========');

  console.log('\nBuilding pages\n========');

  await runAndTimeIt('About pages', () => generateAboutPages());

  await runAndTimeIt('Kata page', () => generateKataPage());

  console.log('-----');
  console.timeEnd('Overall');
  console.log('-----');
})();
