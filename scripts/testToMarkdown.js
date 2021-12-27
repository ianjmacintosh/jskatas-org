import {testFileToMarkdown} from '../src/load-katas/load-kata.js';
import {argv}  from 'process';

const fileName = argv[2];
const title = argv[3];
(async () => {
  console.log(await testFileToMarkdown()(fileName, title));
})();
