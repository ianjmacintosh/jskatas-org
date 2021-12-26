export class KataMarkdownFile {
  /**
   * @param {Filename} filename
   * @return {KataMarkdownFile}
   */
  static withFilename(filename) {
    const sourceFile = new KataMarkdownFile();
    sourceFile.filename = filename;
    return sourceFile;
  }
}
