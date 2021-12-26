import * as path from 'path';
import hamjest from 'hamjest';
const {assertThat, hasProperties} = hamjest;

import {describe, it} from '../test.js';
import {TEST_CONTENT_DIRECTORY} from '../config.js';
import {loadManyKataMarkdownFiles} from './load-kata-markdown-file.js';
import {loadManyBlogPosts} from './load-blog-post.js';

const katasDirectory = path.join(TEST_CONTENT_DIRECTORY, 'katas');

describe('Build posts from real files (tests are slow therefore)', () => {
  it('GIVEN one file WHEN loading works THEN return a complete BlogPost object', async () => {
    const kataMarkdownFiles = await loadManyKataMarkdownFiles()(katasDirectory);
    const posts = await loadManyBlogPosts()(kataMarkdownFiles);

    const expectedAbstract = `<code>parseInt()</code> parses a string and returns an integer.`;
    assertThat(posts[0], hasProperties({
      dateCreated: '2021-12-26T13:56:42.025Z',
      headline: 'Global Object API: `parseInt()`',
      abstractAsHtml: expectedAbstract,
    }));
  });
});
