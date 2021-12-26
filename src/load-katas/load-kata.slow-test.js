import {describe, it} from '../test.js';
import hamjest from 'hamjest';
const {assertThat, startsWith, equalTo, containsString} = hamjest;
import {testFileToMarkdown} from './load-kata.js';

import path from 'path';
import {TEST_CONTENT_DIRECTORY} from "../config.js";

const loadAndConvert = () => {
  const fileName = path.join(TEST_CONTENT_DIRECTORY, 'big-complex-kata.test.js');
  return testFileToMarkdown(fileName);
};

describe('Load tests and convert to markdown', () => {
  describe('GIVEN loading a file with tests works WHEN loaded+converted', () => {
    describe('the first H1', () => {
      it('THEN the 1st `describe` becomes the H1 on the first line', async () => {
        const markdown = await loadAndConvert();
        assertThat(markdown, startsWith('# Example tests\n'))
      });
      it('THEN the 1st `it` after `describe` is the 2nd line', async () => {
        const markdown = await loadAndConvert();
        const secondLine = markdown.split('\n')[1];
        assertThat(secondLine, equalTo('tests #1'));
      });
    });

    describe('the H2s', () => {
      it('THEN the 2nd `describe` is the first H2', async () => {
        const markdown = await loadAndConvert();
        const firstH2 = markdown.split('\n')[3];
        assertThat(firstH2, equalTo('## test group #1'));
      });
      it('THEN the first H2 is followed by a list of the tests', async () => {
        const markdown = await loadAndConvert();
        assertThat(markdown, containsString('* test #2\n'));
        assertThat(markdown, containsString('* test #3\n'));
      });

      it('THEN the next `describe` on this level renders an H2', async () => {
        const markdown = await loadAndConvert();
        assertThat(markdown, containsString('## test group #2'));
      });
      it('THEN the first H2 is followed by a list of the tests', async () => {
        const markdown = await loadAndConvert();
        assertThat(markdown, containsString('* test #8\n'));
        assertThat(markdown, containsString('* test #9\n'));
      });
    });

    describe('the H3 on the 2nd level', () => {
      it('THEN the 3rd `describe` is the first H3', async () => {
        const markdown = await loadAndConvert();
        assertThat(markdown, containsString('### test group #1.1'));
      });
      it('THEN the first H3 is followed by a list of the tests', async () => {
        const markdown = await loadAndConvert();
        assertThat(markdown, containsString('* test #4\n'));
        assertThat(markdown, containsString('* test #5\n'));
        assertThat(markdown, containsString('* test #6\n'));
        assertThat(markdown, containsString('* test #7\n'));
      });

      it('THEN every paragraph ends with an empty new line', async () => {
        const markdown = await loadAndConvert();
        assertThat(markdown, containsString('* test #3\n\n'));
        assertThat(markdown, containsString('* test #7\n\n'));
      });
    });
  });
});
