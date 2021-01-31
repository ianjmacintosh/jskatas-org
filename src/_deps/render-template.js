import nunjucks from "nunjucks";
import {TEMPLATES_DIRECTORY} from "../config.js";

const nunjucksOptions = {
  autoescape: true,
  throwOnUndefined: true,
  trimBlocks: true,
  lstripBlocks: true,
};

const nunjucksEnv = new nunjucks.Environment(new nunjucks.FileSystemLoader(TEMPLATES_DIRECTORY), nunjucksOptions);

/**
 * @param templateFilename {string}
 * @param data {PlainObject}
 * @return {string}
 */
export const renderTemplate = (templateFilename, data) => {
  try {
    return nunjucksEnv.render(templateFilename, data);
  } catch (e) {
    return `<h1>ERROR rendering this page</h1><pre>${e.stack}</pre>`;
  }
}

