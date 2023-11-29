import {renderTemplate} from './_deps/render-template.js';
import {chronicle, facts} from "./jschronicle.js";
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

const esVersionToYearMap = {
  ES1: 1997,
  ES2: 1998,
  ES3: 1999,
  ES4: 2000,
  ES5: 2009,
  ES6: 2015,
  ES7: 2016,
  ES2016: 2016,
  ES8: 2017,
  ES2017: 2017,
  ES9: 2018,
  ES2018: 2018,
  ES10: 2019,
  ES2019: 2019,
  ES11: 2020,
  ES2020: 2020,
  ES12: 2021,
  ES2021: 2021,
  ES13: 2022,
  ES2022: 2022,
  ES14: 2023,
  ES2023: 2023,
};

export const generateJsChroniclePages = async ({pageParams}) => {
  delete chronicle.ES1;
  const data = addPercent(Object.entries(chronicle).reduce(sumOfAll, {}));
  const stats = {data, allYears: Object.keys(data), facts};

  const page = 'jschronicle/index.html';
  const renderedFile = await renderTemplate(page, {...pageParams, esVersionToYearMap, pageTitlePrefix: 'JSChronicle - Array', stats});
  await writeOutputFile(page, renderedFile);
}
