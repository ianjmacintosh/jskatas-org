type Deps = {
  now: Date;
}

export function testFileToMarkdown(deps?: Deps):
  (fileName: string, title: string) => Promise<string>;
