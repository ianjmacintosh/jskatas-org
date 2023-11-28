import {renderTemplate} from './_deps/render-template.js';
import {chronicle} from "./jschronicle.js";
import {writeOutputFile} from "./_deps/fs.js";

const normalizeData = (data, minPercentage = 0) => {
  const values = Object.values(data);
  const maxValue = Math.max(...values);
  return Object.fromEntries(Object.keys(data).map(key => {
    const normalizedValue = (data[key] / maxValue) * (1 - minPercentage) + minPercentage;
    return [key, normalizedValue];
  }));
};

const sumOfMethodsAndProps = obj => Object.entries(obj).reduce((acc, [_, value]) => acc + value.length, 0);
const sumOfAll = (all, [esVersion, object]) => {
  const filteredEntries = Object.entries(object);
  // const filterFor = 'String';
  // const filteredEntries = filterFor in object ? [[filterFor, object[filterFor]]] : []
  all[esVersion] = filteredEntries.reduce((acc, [_, value]) => acc + sumOfMethodsAndProps(value), 0);
  return all;
}

export const generateJsChroniclePages = async ({pageParams}) => {
  const data = Object.entries(chronicle).reduce(sumOfAll, {});
  delete data.ES1;
  const stats = {data: normalizeData(data), allYears: Object.keys(data),};

  const page = 'jschronicle/array.html';
  const renderedFile = await renderTemplate(page, {...pageParams, pageTitlePrefix: 'JSChronicle - Array', stats});
  await writeOutputFile(page, renderedFile);
}
