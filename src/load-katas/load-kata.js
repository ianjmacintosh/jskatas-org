import {extractTextFromFile} from 'test-stitcher';

/**
 * @typedef {import('test-stitcher').Test} Test
 * @typedef {import('test-stitcher').Suite} Suite
 */

/**
 * @param tests {Test[]}
 * @return {string[]}
 */
const testsToList = (tests) => {
  return tests.map(test => `* ${test.name}`);
};

/**
 * @param suite {Suite}
 * @param headingLevel {number}
 * @return {string[]}
 */
const suiteToParagraph = (suite, headingLevel) => {
  const headingPrefix = Array(headingLevel).fill('#').join('');
  return [
    ``,
    `${headingPrefix} ${suite.name}`,
    ...testsToList(suite.tests),
    ...suite.suites.flatMap(suite => suiteToParagraph(suite, headingLevel + 1)),
  ];
};

/**
 * @param {import("./load-kata").TestFileToMarkdownDeps} deps
 * @return {function({fileName: Filename, title: string, subtitle: string}): Promise<string>}
 */
export const testFileToMarkdown = ({ now} = { now: new Date() }) => async ({fileName, title, subtitle}) => {
  const text = await extractTextFromFile(fileName);
  const suites = /** @type {Suite[]} */(text.suites[0].suites);
  const lines = [
    `dateCreated: ${new Date(now).toISOString()}  `,
    ``,
    `# ${title}`,
    ``,
    `${subtitle}`,
    // ``,
    // `## Summary`,
    // `* ${text.suites[0].name}`,
    // `* ${text.suites[0].tests[0].name}`,
    // ...suites.flatMap(suite => suiteToParagraph(suite, 2)),
  ];
  return lines.join('\n') + '\n';
};
