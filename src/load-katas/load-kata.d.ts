type TestFileToMarkdownDeps = {
  now: Date;
}

export function testFileToMarkdown(deps?: TestFileToMarkdownDeps):
  (fileName: Filename, title: string) => Promise<string>;
