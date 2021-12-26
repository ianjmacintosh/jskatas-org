export class KataMarkdownFile {
  /**
   * @param {Path} path
   * @param {Filename} filename
   * @return {KataMarkdownFile}
   */
  static withFilename(path, filename) {
    const sourceFile = new KataMarkdownFile();
    sourceFile.filename = filename;
    sourceFile.path = path;
    return sourceFile;
  }
}
