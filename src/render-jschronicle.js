import {renderTemplate} from './_deps/render-template.js';
import {chronicle} from "./jschronicle.js";
import {writeOutputFile} from "./_deps/fs.js";

const addPercent = (data, minPercentage = 0) => {
  const values = Object.values(data);
  const maxValue = Math.max(...values.map(({numTotal}) => numTotal));
  return Object.fromEntries(Object.keys(data).map(key => {
    const normalizedValue = (data[key].numTotal / maxValue) * (1 - minPercentage) + minPercentage;
    return [key, {...data[key], percent: normalizedValue}];
  }));
};

const sumOfMethodsAndProps = obj => Object.entries(obj).reduce((acc, [_, value]) => acc + value.length, 0);
const sumOfAll = (all, [esVersion, object]) => {
  const filteredEntries = Object.entries(object);
  // const filterFor = 'String';
  // const filteredEntries = filterFor in object ? [[filterFor, object[filterFor]]] : []
  all[esVersion] = {
    numTotal: filteredEntries.reduce((acc, [_, value]) => acc + sumOfMethodsAndProps(value), 0),
    numMethods: filteredEntries.reduce((acc, [_, value]) => acc + (value?.methods?.length ?? 0), 0),
    numStaticMethods: filteredEntries.reduce((acc, [_, value]) => acc + (value?.staticMethods?.length ?? 0), 0),
    numProperties: filteredEntries.reduce((acc, [_, value]) => acc + (value?.properties?.length ?? 0), 0),
  };
  return all;
}

export const generateJsChroniclePages = async ({pageParams}) => {
  delete chronicle.ES1;
  const data = addPercent(Object.entries(chronicle).reduce(sumOfAll, {}));
  const stats = {data, allYears: Object.keys(data),};

  const page = 'jschronicle/array.html';
  const renderedFile = await renderTemplate(page, {...pageParams, pageTitlePrefix: 'JSChronicle - Array', stats});
  await writeOutputFile(page, renderedFile);
}
