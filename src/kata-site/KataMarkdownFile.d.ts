export class KataMarkdownFile {
  filename: Filename;
  path: Path;
  markdownText: string;

  static withFilename(path: Path, filename: Filename): KataMarkdownFile;
}
