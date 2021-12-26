import {describe, it} from '../test.js';
import {strict as assert} from 'assert';
import hamjest from 'hamjest';
const {assertThat, not, hasItem, hasProperty, endsWith} = hamjest;
import * as path from 'path';
import {loadManyKataMarkdownFiles} from './load-blog-post-source-file.js';
import {TEST_CONTENT_DIRECTORY} from '../config.js';

const katasDirectory = path.join(TEST_CONTENT_DIRECTORY, 'katas');

describe('Load kata-markdown files from a directory (tests are slow, working against a real fs)', () => {
  it('GIVEN directory WHEN loading the files THEN return source file with correct `filename`', async () => {
    const katas = await loadManyKataMarkdownFiles()(katasDirectory);
    assert(katas.length > 0);
    assert.strictEqual(katas[0].filename, `${katasDirectory}/es1/global-object/parseint.md`);
  });
  it('GIVEN an invalid kata-markdown file (not ending in .md) THEN don`t find it', async () => {
    const katas = await loadManyKataMarkdownFiles()(katasDirectory);
    assertThat(katas, not(hasItem(hasProperty('filename', endsWith('es1/global-object/parseint.txt')))));
    // how can we write this test better, it tests something that is not there ... kinda stupid :)
  });
});
