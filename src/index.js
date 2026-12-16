import fs from 'node:fs';
import path from 'node:path';
import _ from 'lodash';
import parse from './parsers.js';

const getData = (filepath) => {
    const absolutePath = path.resolve(process.cwd(), filepath);
    const content = fs.readFileSync(absolutePath, 'utf-8');
    const dataFormat = path.extname(absolutePath).slice(1);

    return parse(content, dataFormat);
};

const buildLine = (sign, key, value) => {
    if (sign === ' ') {
        return `    ${key}: ${value}`;
    }

    return `  ${sign} ${key}: ${value}`;
};

const genDiff = (filepath1, filepath2) => {
    const data1 = getData(filepath1);
    const data2 = getData(filepath2);

    const keys = _.sortBy(_.union(Object.keys(data1), Object.keys(data2)));

    const lines = keys.flatMap((key) => {
        const inFile1 = Object.hasOwn(data1, key);
        const inFile2 = Object.hasOwn(data2, key);

        if (inFile1 && inFile2 && data1[key] === data2[key]) {
            return [buildLine(' ', key, data1[key])];
        }

        if (inFile1 && inFile2 && data1[key] !== data2[key]) {
            return [
                buildLine('-', key, data1[key]),
                buildLine('+', key, data2[key]),
            ];
        }

        if (inFile1) {
            return [buildLine('-', key, data1[key])];
        }

        return [buildLine('+', key, data2[key])];
    });

    return ['{', ...lines, '}'].join('\n');
};

export default genDiff;
