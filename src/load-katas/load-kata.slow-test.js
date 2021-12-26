import {describe, it} from '../test.js';
import hamjest from 'hamjest';
const {assertThat, startsWith, equalTo, containsString} = hamjest;
import {testFileToMarkdown} from './load-kata.js';

import path from 'path';
import {TEST_CONTENT_DIRECTORY} from "../config.js";

const loadAndConvert = ({ title = '', now = new Date() } = {}) => {
  const fileName = path.join(TEST_CONTENT_DIRECTORY, 'big-complex-kata.test.js');
  return testFileToMarkdown({ now })(fileName, title);
};

describe('Load tests and convert to markdown', () => {
  describe('WHEN a test file was loaded and converting succeeded', () => {
    it('THEN the file starts with `dateCreated` at the top AND and empty line after it', async () => {
      const date = new Date(Date.UTC(2000, 1, 2, 3, 4));
      const markdown = await loadAndConvert({ now: date });
      assertThat(markdown, startsWith('dateCreated: 2000-02-02T03:04:00.000Z  \n\n'))
    });

    it('THEN the passed `title` becomes the H1', async () => {
      const markdown = await loadAndConvert({title: 'The title'});
      assertThat(markdown, containsString('# The title\n'))
    });
    it('AND right after the H1 the first describe`s content is rendered as the abstract-paragraph', async () => {
      const markdown = await loadAndConvert({title: 'The title'});
      assertThat(markdown, containsString('# The title\nThe text in the first describe\n'))
    });

    it('THEN the 1st `describe` becomes the first bullet point after the H2 "Summary"', async () => {
      const markdown = await loadAndConvert();
      assertThat(markdown, containsString('## Summary\n* The text in the first describe\n'))
    });
    it('THEN the 1st `it` after `describe` is the 2nd bullet point', async () => {
      const markdown = await loadAndConvert();
      assertThat(markdown, containsString('* The text in the first describe\n* tests #1\n'));
    });

  //   describe('the H2s', () => {
  //     it('THEN the 2nd `describe` is the first H2', async () => {
  //       const markdown = await loadAndConvert();
  //       const firstH2 = markdown.split('\n')[3];
  //       assertThat(firstH2, equalTo('## test group #1'));
  //     });
  //     it('THEN the first H2 is followed by a list of the tests', async () => {
  //       const markdown = await loadAndConvert();
  //       assertThat(markdown, containsString('* test #2\n'));
  //       assertThat(markdown, containsString('* test #3\n'));
  //     });
  //
  //     it('THEN the next `describe` on this level renders an H2', async () => {
  //       const markdown = await loadAndConvert();
  //       assertThat(markdown, containsString('## test group #2'));
  //     });
  //     it('THEN the first H2 is followed by a list of the tests', async () => {
  //       const markdown = await loadAndConvert();
  //       assertThat(markdown, containsString('* test #8\n'));
  //       assertThat(markdown, containsString('* test #9\n'));
  //     });
  //   });
  //
  //   describe('the H3 on the 2nd level', () => {
  //     it('THEN the 3rd `describe` is the first H3', async () => {
  //       const markdown = await loadAndConvert();
  //       assertThat(markdown, containsString('### test group #1.1'));
  //     });
  //     it('THEN the first H3 is followed by a list of the tests', async () => {
  //       const markdown = await loadAndConvert();
  //       assertThat(markdown, containsString('* test #4\n'));
  //       assertThat(markdown, containsString('* test #5\n'));
  //       assertThat(markdown, containsString('* test #6\n'));
  //       assertThat(markdown, containsString('* test #7\n'));
  //     });
  //
  //     it('THEN every paragraph ends with an empty new line', async () => {
  //       const markdown = await loadAndConvert();
  //       assertThat(markdown, containsString('* test #3\n\n'));
  //       assertThat(markdown, containsString('* test #7\n\n'));
  //     });
  //   });
  });
});
