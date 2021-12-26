import {extractTextFromFile} from 'test-stitcher';

const suiteToParagraph = (suite, headingLevel) => {
  const headingPrefix = Array(headingLevel).fill('#').join('');
  return [
    `${headingPrefix} ${suite.name}`,
    ...testsToList(suite.tests),
    '\n',
    ...suite.suites.flatMap(suite => suiteToParagraph(suite, headingLevel + 1)),
  ];
};

const testsToList = (tests) => {
  return tests.map(test => `* ${test.name}`);
};

export const testFileToMarkdown = ({ now = new Date() }) => async (fileName, title) => {
  const text = await extractTextFromFile(fileName);
  const suites = text.suites[0].suites;
  const lines = [
    `dateCreated: ${new Date(now).toISOString()}  `,
    ``,
    `# ${title}`,
    text.suites[0].name,
    ``,
    `## Summary`,
    `* ${text.suites[0].name}`,
    `* ${text.suites[0].tests[0].name}`,
    '',
    ...suites.flatMap(suite => suiteToParagraph(suite, 2)),
  ];
  return lines.join('\n') + '\n';
};
