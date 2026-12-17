import { readFileSync } from 'node:fs';
import path from 'node:path';
import { expect, test } from 'vitest';
import genDiff from '../src/index.js';

const getFixturePath = (filename) => (
  path.join(import.meta.dirname, '..', '__fixtures__', filename)
);

const readFixture = (filename) => readFileSync(getFixturePath(filename), 'utf-8');

test.each([
  ['json', 'stylish', 'expected_stylish.txt'],
  ['yaml', 'stylish', 'expected_stylish.txt'],
  ['json', 'plain', 'expected_plain.txt'],
  ['yaml', 'plain', 'expected_plain.txt'],
  ['json', 'json', 'expected_json.txt'],
  ['yaml', 'json', 'expected_json.txt'],
])('gendiff %s -> %s', (ext, format, expectedFile) => {
  const filepath1 = getFixturePath(`file1.${ext}`);
  const filepath2 = getFixturePath(`file2.${ext}`);

  const actual = format === 'stylish'
    ? genDiff(filepath1, filepath2)
    : genDiff(filepath1, filepath2, format);

  expect(actual).toEqual(readFixture(expectedFile));
});