// @ts-nocheck TODO make this type checked, but for getting 0 errors for now, some files dont get checked yet. Improve it!
/**
 * @param {Filename} markdownFilename
 * @return {Filename}
 */
import {slug} from "../_shared/slug.js";

/**
 * @param s {string}
 * @return {string}
 */
const trimExtension = (s) => {
  return s.replace(/.md$/, '');
}
/**
 * @param {Filename} markdownFilename
 * @return {RelativeUrl}
 */
const urlFromMarkdownFilename = (markdownFilename) => {
  return '/katas/' + trimExtension(markdownFilename) + '/';
};
/**
 * @param path {RelativeUrl}
 * @return {RelativeUrl}
 */
const removeLastPartOfPath = path => path.split('/').slice(0, -2).join('/') + '/';
/**
 * @param {Filename} markdownFilename
 * @return {RelativeUrl}
 */
const urlForKataGroupFromMarkdownFilename = (markdownFilename) => {
  // if there would just be a pipe operator ;)
  return removeLastPartOfPath(removeLastPartOfPath(urlFromMarkdownFilename(markdownFilename)));
};

export class KataSite {
  /**
   * @param kataMarkdownFile {KataMarkdownFile}
   * @param rawKataSite {RawKataSite}
   * @return {KataSite}
   */
  static withSourceFile(kataMarkdownFile, rawKataSite) {
    const raw = {
      ...rawKataSite,
      markdownFilename: kataMarkdownFile.filename.replace(kataMarkdownFile.path, '').replace(/^\//, ''),
    };
    return KataSite.withRawData(raw);
  }
  /**
   * @param raw {RawKataSite}
   * @return {KataSite}
   */
  static withRawData(raw) {
    const post = new KataSite();
    post._rawTags = raw.tags;
    post.abstract = raw.abstract;
    post.abstractAsHtml = raw.abstractAsHtml;
    post.bodyAsHtml = raw.bodyAsHtml;
    post.canonicalHint = raw.canonicalHint;
    post.canonicalUrl = raw.canonicalUrl;
    post.dateCreated = raw.dateCreated;
    post.headline = raw.headline;
    post.headlineAsHtml = raw.headlineAsHtml;
    post.markdownFilename = raw.markdownFilename;
    post.isDraft = raw.isDraft;
    post.oldUrls = raw.oldUrls;
    post.previewImage = raw.previewImage;
    post.vimeoId = raw.vimeoId;
    post.videoStartTime = raw.videoStartTime;
    post.youtubeId = raw.youtubeId;
    return post;
  }
  /**
   * @return {boolean}
   */
  get hasVideo() {
    return Boolean(this.youtubeId || this.vimeoId);
  }
  /**
   * @return {RelativeUrl}
   */
  get url() {
    return urlFromMarkdownFilename(this.markdownFilename);
  }
  get previewImageUrl() {
    return this.url + this.previewImage;
  }
  get slug() {
    const filename = this.markdownFilename.split('/').slice(-1)[0];
    return trimExtension(filename);
  }
  get urlForKataGroup() {
    return urlForKataGroupFromMarkdownFilename(this.markdownFilename);
  }
  get dateCreated() {
    return this._dateCreated;
  }
  set dateCreated(dateCreated) {
    this._dateCreated = dateCreated;
  }
  get tags() {
    return this._rawTags.map(t => ({value: t, slug: slug(t)}));
  }
}
