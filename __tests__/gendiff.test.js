import { readFileSync } from 'node:fs';
import path from 'node:path';
import { expect, test } from 'vitest';
import genDiff from '../src/index.js';

const getFixturePath = (filename) => (
  path.join(import.meta.dirname, '..', '__fixtures__', filename)
);

test('compares flat json files', () => {
  const filepath1 = getFixturePath('file1.json');
  const filepath2 = getFixturePath('file2.json');

  const expected = readFileSync(
    getFixturePath('expected.txt'),
    'utf-8',
  ).trim();

  const actual = genDiff(filepath1, filepath2).trim();

  expect(actual).toEqual(expected);
});

