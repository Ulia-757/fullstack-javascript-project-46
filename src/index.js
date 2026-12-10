import parseFile from './parsers.js';

export default function genDiff(filepath1, filepath2) {
    const data1 = parseFile(filepath1);
    const data2 = parseFile(filepath2);

    return { data1, data2 };
}