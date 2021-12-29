export class KataMarkdownFile {
  /**
   * @param {Path} path
   * @param {Filename} filename
   * @param {string} markdownText
   * @return {import('./KataMarkdownFile').KataMarkdownFile}
   */
  static withFilename(path, filename, markdownText) {
    const sourceFile = /** @type {import('./KataMarkdownFile').KataMarkdownFile} */(new KataMarkdownFile());
    sourceFile.filename = filename;
    sourceFile.path = path;
    sourceFile.markdownText = markdownText;
    return sourceFile;
  }
}
