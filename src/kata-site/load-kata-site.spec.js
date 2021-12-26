import {strict as assert} from 'assert';
import hamjest from 'hamjest';
const {assertThat, hasProperties, instanceOf, everyItem} = hamjest;

import {loadKataSite, loadManyKataSites} from './load-kata-site.js';
import {describe, it} from '../test.js';
import {KataSite} from './KataSite.js';
import {KataMarkdownFile} from './KataMarkdownFile.js';

describe('Load a kata-site, with all data ready to render', () => {
  describe('GIVEN one kata-site source file', () => {
    const loadPost = async (params) => {
      const defaults = {fileContent: '', markdownFilename: 'es1/global/parseInt.md'};
      const {fileContent, markdownFilename} = {...defaults, ...params};
      const sourceFile = KataMarkdownFile.withFilename(markdownFilename);
      const readFile = async () => fileContent;
      return await loadKataSite({readFile})(sourceFile);
    };
    it('WHEN site ONLY has a headline and a first paragraph THEN provide: url, slug, urlForKataGroup, dateCreated, markdownFilename, headline and abstract', async () => {
      const post = await loadPost({
        markdownFilename: 'es1/global/parseInt.md',
        fileContent: 'dateCreated: 2021-12-26T13:56:42.025Z  \n\n# parseInt()\nsummary in first paragraph'
      });
      const expectedProps = {
        url: '/katas/es1/global/parseInt/',
        slug: 'parseInt',
        urlForKataGroup: '/katas/es1/',
        dateCreated: '2021-12-26T13:56:42.025Z',
        markdownFilename: 'es1/global/parseInt.md',
        headline: 'parseInt()',
        headlineAsHtml: 'parseInt()',
        abstract: 'summary in first paragraph',
        abstractAsHtml: 'summary in first paragraph',
      };
      assertThat(post, instanceOf(KataSite));
      assertThat(post, hasProperties(expectedProps));
    });
//     it('WHEN source file is inside a directory THEN still get the URLs right', async () => {
//       const post = await loadPost({
//         markdownFilename: '2001/01/01-post/index.md',
//         fileContent: '# irrelevant'
//       });
//       assertThat(post, hasProperties({
//         url: '/blog/2001/01/01-post/',
//         slug: 'post',
//         urlForMonth: '/blog/2001/01/'
//       }));
//     });
// // the content parsing ...
//     it('WHEN it has no first paragraph THEN set abstract=""', async () => {
//       const post = await loadPost({fileContent: '# headline'});
//       assert.equal(post.abstract, '');
//       assert.equal(post.abstractAsHtml, '');
//     });
//     it('WHEN the headline is not followed by a paragraph, but e.g. another headline THEN set abstract=""', async () => {
//       const post = await loadPost({fileContent: '# headline\n## subheadline'});
//       assert.equal(post.abstractAsHtml, '');
//     });
//     it('WHEN it has NO metadata THEN the data set via metadata are either empty or have the right type', async () => {
//       const post = await loadPost({fileContent: '# headline only'});
//       assertThat(post, hasProperties({tags: [], oldUrls: []}));
//     });
//     it('WHEN it has only invalid metadata THEN the data set via metadata are either empty or have the right type', async () => {
//       const post = await loadPost({fileContent: 'invalidMetadata: psst\n\n# headline only'});
//       assertThat(post, hasProperties({
//         tags: [],
//         oldUrls: [],
//         youtubeId: '',
//         vimeoId: '',
//         videoStartTime: '',
//       }));
//     });
//     describe('WHEN it has metadata', async () => {
//       it('AND headline and an abstract THEN find the headline and the abstract', async () => {
//         const post = await loadPost({fileContent: 'meta: data\n\n# headline\nabstract, yeah'});
//         assertThat(post, hasProperties({headline: 'headline', abstractAsHtml: 'abstract, yeah'}));
//       });
//       it('WHEN it has the metadata `dateCreated` THEN provide the property accordingly', async () => {
//         const dateCreated = '2001-01-01 01:01 CET';
//         const post = await loadPost({fileContent: `dateCreated: ${dateCreated}\n\n# headline\nabstract, yeah`});
//         assertThat(post, hasProperties({dateCreated}));
//       });
//       it('WHEN it has the metadata `tags` THEN provide the property accordingly', async () => {
//         const post = await loadPost({fileContent: `tags: tag1, tag2\n\n# headline\nabstract, yeah`});
//         assertThat(post, hasProperties({tags: [{value: 'tag1', slug: 'tag1'}, {value: 'tag2', slug: 'tag2'}]}));
//       });
//       it('WHEN it has no `dateCreated` THEN the original dateCreated from the preloaded post is provided', async () => {
//         const post = await loadPost({fileContent: `noDateCreated: :)\n\n# no dateCreated metadata`, markdownFilename: '2001/01/01-mmm.md'});
//         assertThat(post, hasProperties({dateCreated: '2001-01-01'}));
//       });
//       it('WHEN it has `oldUrls` THEN provide them', async () => {
//         const post = await loadPost({fileContent: 'oldUrls: /blog/old.html /blog/old1.html\n\n# headline'});
//         assertThat(post, hasProperties({oldUrls: ['/blog/old.html', '/blog/old1.html']}));
//       });
//       it('WHEN it has NO `oldUrls` (but other metadata) THEN provide an empty array for `oldUrls`', async () => {
//         const post = await loadPost({fileContent: 'tags: none\n\n# headline'});
//         assertThat(post, hasProperties({oldUrls: []}));
//       });
//       it('WHEN it has `youtubeId` THEN provide it', async () => {
//         const post = await loadPost({fileContent: 'youtubeId: 12345\n\n# headline'});
//         assertThat(post, hasProperties({youtubeId: '12345', hasVideo: true}));
//       });
//       it('WHEN it has `vimeoId` THEN provide it', async () => {
//         const post = await loadPost({fileContent: 'vimeoId: 12345\n\n# headline'});
//         assertThat(post, hasProperties({vimeoId: '12345', hasVideo: true}));
//       });
//       it('WHEN it has `videoStartTime` THEN provide it', async () => {
//         const post = await loadPost({fileContent: 'videoStartTime: 42\n\n# headline'});
//         assertThat(post, hasProperties({videoStartTime: '42', hasVideo: false}));
//       });
//       it('WHEN it has `isDraft: true` THEN provide isDraft=true', async () => {
//         const post = await loadPost({fileContent: 'isDraft: true  \n\n# headline'});
//         assertThat(post, hasProperties({isDraft: true}));
//       });
//       it('WHEN it has `isDraft: something else but true` THEN provide isDraft=false', async () => {
//         const post = await loadPost({fileContent: 'isDraft: something else but true  \n\n# headline'});
//         assertThat(post, hasProperties({isDraft: false}));
//       });
//       it('WHEN it has `isDraft: false` THEN provide isDraft=false', async () => {
//         const post = await loadPost({fileContent: 'isDraft: false  \n\n# headline'});
//         assertThat(post, hasProperties({isDraft: false}));
//       });
//       it('WHEN it does NOT have `isDraft` THEN provide isDraft=false', async () => {
//         const post = await loadPost({fileContent: '# headline'});
//         assertThat(post, hasProperties({isDraft: false}));
//       });
//       it('WHEN it has `previewImage` THEN provide `previewImageUrl`', async () => {
//         const post = await loadPost({
//           markdownFilename: '2020/12/21-post.md',
//           fileContent: 'previewImage: road.jpg  \n\n# headline',
//         });
//         assertThat(post, hasProperties({previewImageUrl: '/blog/2020/12/21-post/road.jpg',}));
//       });
//       it('WHEN it has `canonicalUrl` THEN provide it', async () => {
//         const post = await loadPost({
//           fileContent: 'canonicalUrl: http://some.other.site/1  \n\n# H1',
//         });
//         assertThat(post, hasProperties({canonicalUrl: 'http://some.other.site/1',}));
//       });
//       it('WHEN it has `canonicalHint` THEN provide it', async () => {
//         const post = await loadPost({
//           fileContent: 'canonicalHint: This post is from somewhere  \n\n# H1',
//         });
//         assertThat(post, hasProperties({canonicalHint: 'This post is from somewhere',}));
//       });
//     });
//     it('THEN provide `bodyAsHtml` without metadata and headline, etc.', async () => {
//       const fileContent = 'tags: none\ndateCreated: 2000-01-01 10:00\n\n# headline\nfirst paragraph';
//       const post = await loadPost({fileContent});
//       assertThat(post, hasProperties({bodyAsHtml: '<p>first paragraph</p>\n'}));
//     });
//     it('THEN provide `abstractAsHtml` for previewing posts', async () => {
//       const fileContent = [
//         '# headline',
//         '1st paragraph with [a link][1]',
//         '',
//         '2nd paragraph should not be rendered',
//         '',
//         '[1]: http://picostitch.com'
//       ].join('\n');
//       const post = await loadPost({fileContent});
//       const expected = '1st paragraph with <a href="http://picostitch.com">a link</a>';
//       assertThat(post, hasProperties({abstractAsHtml: expected}));
//     });
//     it('WHEN the headline contains markup THEN render the headlineAsHtml converted to HTML', async () => {
//       const fileContent = [
//         '# CSS `rem` **and** `em`',
//         'irrelevant paragraph',
//       ].join('\n');
//       const post = await loadPost({fileContent});
//       const expectedHtmlHeadline = 'CSS <code>rem</code> <strong>and</strong> <code>em</code>';
//       assertThat(post, hasProperties({headlineAsHtml: expectedHtmlHeadline}));
//     });
//   });
//   it('GIVEN many kata markdown files THEN load all the KataSite items', async () => {
//     const manySourceFiles = [
//       KataMarkdownFile.withFilename('2018/05/13-post.md'),
//       KataMarkdownFile.withFilename('2011/11/11-post.md'),
//     ];
//     const readFile = async () => '# headline\nabstract';
//     const posts = await loadManyKataSites({readFile})(manySourceFiles);
//     assert.equal(posts.length, 2);
//     const expectedAttributes = {headline: 'headline', abstractAsHtml: 'abstract'};
//     assertThat(posts, everyItem(instanceOf(KataSite)));
//     assertThat(posts[0], hasProperties({...expectedAttributes, dateCreated: '2018-05-13'}));
//     assertThat(posts[1], hasProperties({...expectedAttributes, dateCreated: '2011-11-11'}));
  });
});
