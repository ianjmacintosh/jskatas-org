import {renderTemplate} from './_deps/render-template.js';
import {chronicle} from "./jschronicle.js";
import {writeOutputFile} from "./_deps/fs.js";

const normalizeData = (data, minValue = 0) => {
    const values = Object.values(data);
    const maxValue = Math.max(...values);

    if (maxValue === minValue) {
        return Object.fromEntries(Object.keys(data).map(key => [key, 0]));
    }

    return Object.fromEntries(Object.keys(data).map(key => {
        const normalizedValue = (data[key] - minValue) / (maxValue - minValue);
        return [key, normalizedValue];
    }));
};

const esVersionsReleaseYear = new Map([
  ['ES1', 1997],
  ['ES2', 1998],
  ['ES3', 1999],
  ['ES5', 2011],
  ['ES6', 2015],
  ['ES2016', 2016],
  ['ES2017', 2017],
  ['ES2018', 2018],
  ['ES2019', 2019],
  ['ES2020', 2020],
  ['ES2021', 2021],
  ['ES2022', 2022],
  ['ES2023', 2023],
]);
const sumOfMethodsAndProps = obj => Object.entries(obj).reduce((acc, [_, value]) => acc+value.length, 0);
const sumOfAll = (all, [esVersion, object]) => {
  const year = esVersionsReleaseYear.get(esVersion);
  all[year] = Object.entries(object).reduce((acc, [_, value]) => acc+sumOfMethodsAndProps(value), 0);
  return all;
}
export const generateJsChroniclePages = async ({ pageParams }) => {
  const data = Object.entries(chronicle).reduce(sumOfAll, {});
console.log("data= ", JSON.stringify(data, null, 4));  
  const yearsAsNumbers = Object.keys(data).map(x => Number(x));
  const firstYear = yearsAsNumbers.sort()[0];
  const lastYear = yearsAsNumbers.sort().at(-1);
  const allYears = Array(lastYear - firstYear + 1).fill(0).map((_, i) => firstYear + i);
  const stats = { data, allYears, };
  
  const page = 'jschronicle/array.html';
  const renderedFile = await renderTemplate(page, {...pageParams, pageTitlePrefix: 'JSChronicle - Array', stats});
  await writeOutputFile(page, renderedFile);
}
