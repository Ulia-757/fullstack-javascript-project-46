#!/usr/bin/env node

import { parseArgs } from 'node:util';
import genDiff from '../src/index.js';

const { values, positionals } = parseArgs({
    args: process.argv.slice(2),
    options: {
        help: { type: 'boolean', short: 'h' },
        version: { type: 'boolean', short: 'V' },
        format: { type: 'string', short: 'f', default: 'stylish' },
    },
    allowPositionals: true,
});

if (values.help) {
    console.log(`Usage: gendiff [options] <filepath1> <filepath2>

Compares two configuration files and shows a difference.

Options:
  -V, --version        output the version number
  -f, --format <type>  output format
  -h, --help           display help for command`);
    process.exit(0);
}

if (values.version) {
    console.log('1.0.0');
    process.exit(0);
}

const [filepath1, filepath2] = positionals;

if (!filepath1 || !filepath2) {
    console.error('Please provide two file paths: gendiff <filepath1> <filepath2>');
    process.exit(1);
}

const diff = genDiff(filepath1, filepath2, values.format);
console.log(diff);
