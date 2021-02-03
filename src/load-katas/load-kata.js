import {extractTextFromFile} from 'test-stitcher';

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

export const testFileToMarkdown = async (fileName) => {
  const text = await extractTextFromFile(fileName);
  return [
    `# ${text.suites[0].name}`,
    `${text.suites[0].tests[0].name}`,
    '',
    ...suiteToParagraph(text.suites[0].suites[0], 2),
    ...suiteToParagraph(text.suites[0].suites[0].suites[0], 3),
    ...suiteToParagraph(text.suites[0].suites[1], 2),
  ].join('\n') + '\n';
};
