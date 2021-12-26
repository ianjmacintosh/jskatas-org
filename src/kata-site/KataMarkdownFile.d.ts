export class KataMarkdownFile {
  filename: Filename;
  path: Path;
  static withFilename(path: Path, filename: Filename): KataMarkdownFile;
}
