// @ts-nocheck TODO make this type checked, but for getting 0 errors for now, some files dont get checked yet. Improve it!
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
