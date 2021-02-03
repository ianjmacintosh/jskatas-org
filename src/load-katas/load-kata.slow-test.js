import {describe, it} from '../test.js';
import {assertThat, startsWith, equalTo, containsString} from 'hamjest';

import {extractTextFromFile} from 'test-stitcher';

import path from 'path';
import {TEST_CONTENT_DIRECTORY} from "../config.js";

const suiteToParagraph = (suite, headingLevel) => {
  const headingPrefix = Array(headingLevel).fill('#').join('');
  return [
    `${headingPrefix} ${suite.name}`,
    ...testsToList(suite.tests),
    '\n',
  ];
};
const testsToList = (tests) => {
  return tests.map(test => `* ${test.name}`);
};

const loadAndConvert = async () => {
  const fileName = path.join(TEST_CONTENT_DIRECTORY, 'big-complex-kata.test.js')
  const text = await extractTextFromFile(fileName);
  return [
    `# ${text.suites[0].name}`,
    `${text.suites[0].tests[0].name}`,
    '',
    ...suiteToParagraph(text.suites[0].suites[0], 2),
    ...suiteToParagraph(text.suites[0].suites[0].suites[0], 3),
  ].join('\n') + '\n';
};

describe('Load tests and convert to markdown', () => {
  describe('GIVEN loading a file with tests works WHEN loaded+converted', () => {
    it('THEN the 1st `describe` becomes the H1 on the first line', async () => {
      const markdown = await loadAndConvert();
      assertThat(markdown, startsWith('# Example tests\n'))
    });
    it('THEN the 1st `it` after `describe` is the 2nd line', async () => {
      const markdown = await loadAndConvert();
      const secondLine = markdown.split('\n')[1];
      assertThat(secondLine, equalTo('tests #1'));
    });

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

    it('THEN the 3rd `describe`, on the second level, is the first H3', async () => {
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
