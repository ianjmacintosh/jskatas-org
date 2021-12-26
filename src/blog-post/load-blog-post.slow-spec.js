import {describe, it} from '../test.js';
import hamjest from 'hamjest';
const {assertThat, hasProperties} = hamjest;
import {loadManyKataMarkdownFiles} from './load-blog-post-source-file.js';
import {loadManyBlogPosts} from './load-blog-post.js';
import * as path from 'path';
import {TEST_CONTENT_DIRECTORY} from '../config.js';

const blogPostsDirectory = path.join(TEST_CONTENT_DIRECTORY, 'blog-posts');

xdescribe('Build posts from real files (tests are slow therefore)', () => {
  it('GIVEN one file WHEN loading works THEN return a complete BlogPost object', async () => {
    const sourceFiles = await loadManyKataMarkdownFiles()(blogPostsDirectory);
    const posts = await loadManyBlogPosts()(sourceFiles);

    const expectedAbstract = `Abstract`;
    assertThat(posts[0], hasProperties({
      dateCreated: '2000-01-01',
      headline: 'Simplest Post',
      abstractAsHtml: expectedAbstract,
    }));
  });
});
