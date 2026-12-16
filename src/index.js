import fs from 'node:fs';
import path from 'node:path';
import parse from './parsers.js';
import buildDiff from './buildDiff.js';
import format from './formatters/index.js';

const getData = (filepath) => {
    const absolutePath = path.resolve(process.cwd(), filepath);
    const content = fs.readFileSync(absolutePath, 'utf-8');
    const dataFormat = path.extname(absolutePath).slice(1);

    return parse(content, dataFormat);
};

const genDiff = (filepath1, filepath2, formatName = 'stylish') => {
    const data1 = getData(filepath1);
    const data2 = getData(filepath2);
    const tree = buildDiff(data1, data2);

    return format(tree, formatName);
};

export default genDiff;
