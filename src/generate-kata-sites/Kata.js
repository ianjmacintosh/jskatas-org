import * as path from 'path';
import {checkObject} from "./_checkObject.js";

/**
 * @typedef {import('./Kata').RawKataFromMetadata} RawKataFromMetadata
 * @typedef {import('./Kata').KataLink} KataLink
 */

/**
 * @param maybeLinks {any}
 * @return {KataLink[]}
 */
const extractLinks = (maybeLinks) => {
  if (maybeLinks === undefined) {
    return [];
  }
  if (Array.isArray(maybeLinks) === false) {
    throw new Error('Wrong type in kata object, should be like so: links (array)');
  }
}

export class Kata {
  /**
   * @param obj {RawKataFromMetadata}
   * @param rootUrl {string}
   * @return {import('./Kata').Kata}
   * @constructor
   */
  static fromRawMetadataObject(obj, rootUrl = '') {
    const checkResult = checkObject(obj, requiredProps.Kata);
    if (checkResult.isValid === false) {
      if (checkResult.missing.length > 0) {
        throw new Error('Missing props in kata object: ' + checkResult.missing.join(', '));
      }
      if (checkResult.wrongTypes.length > 0) {
        throw new Error('Wrong types in kata object, should be like so: ' + checkResult.wrongTypes.join(', '));
      }
    }
    const instance = /** @type {import('./Kata').Kata} */(new Kata());
    const isPublished = Reflect.has(obj, 'publishDateRfc822');
    if (isPublished) {
      if (new Date(obj.publishDateRfc822 ?? '').toString() === 'Invalid Date') {
        throw new Error('Invalid date for field: "publishDateRfc822".');
      }
    }
    instance.isPublished = isPublished;
    instance.name = String(obj.name);
    instance.description = String(obj.description);
    instance.path = String(obj.path);
    instance.groupName = String(obj.groupName);
    instance.level = String(obj.level);
    instance.links = extractLinks(obj?.links);
    instance.url = '';
    instance.siteUrl = path.join(rootUrl, obj.path);
    return instance;
  }
}

/** @type {{Kata:RawKataFromMetadata, KataLink: RawKataLink}} */
const requiredProps = {
  Kata: {
    name: '',
    description: '',
    path: '',
    level: '',
    requiresKnowledgeFrom: [],
    groupName: '',
    groupNameSlug: '',
    id: 42,
  },
  KataLink: {
    url: '',
    comment: '',
  },
};
/**
 * @param partial {Partial<RawKataFromMetadata>}
 * @return {RawKataFromMetadata}
 */
const oneRawKataObject = (partial = {}) => {
  return {
    ...requiredProps.Kata,
    publishDateRfc822: 'Sun, 28 Jul 2019 22:55:00 GMT',
    links: [],
    ...partial,
  };
};
const oneRawKataLink = (partial = {}) => {
  return {
    url: '',
    comment: ''
  };
};
/**
 * @type {import('./Kata').ForTestingOnly}
 */
export const forTestingOnly = {
  fixtures: { oneRawKataObject, oneRawKataLink },
};
