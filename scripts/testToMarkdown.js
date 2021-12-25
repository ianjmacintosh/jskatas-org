import {testFileToMarkdown} from '../src/load-katas/load-kata.js';

const fileName = '/app/_katas-cache/katas.tddbin.com/katas/es1/language/global-api/parseInt.js';
console.log(await testFileToMarkdown(fileName));
