import { readFileSync } from 'node:fs';
import path from 'node:path';
import { expect, test } from 'vitest';
import genDiff from '../src/index.js';

const getFixturePath = (filename) => (
  path.join(import.meta.dirname, '..', '__fixtures__', filename)
);

const readFixture = (filename) => readFileSync(getFixturePath(filename), 'utf-8').trim();

test('stylish nested json', () => {
  const actual = genDiff(
    getFixturePath('file1.json'),
    getFixturePath('file2.json'),
  ).trim();

  expect(actual).toEqual(readFixture('expected_stylish.txt'));
});

test('stylish nested yaml', () => {
  const actual = genDiff(
    getFixturePath('file1.yaml'),
    getFixturePath('file2.yaml'),
  ).trim();

  expect(actual).toEqual(readFixture('expected_stylish.txt'));
});

test('plain nested json', () => {
  const actual = genDiff(
    getFixturePath('file1.json'),
    getFixturePath('file2.json'),
    'plain',
  ).trim();

  expect(actual).toEqual(readFixture('expected_plain.txt'));
});

test('plain nested yaml', () => {
  const actual = genDiff(
    getFixturePath('file1.yaml'),
    getFixturePath('file2.yaml'),
    'plain',
  ).trim();

  expect(actual).toEqual(readFixture('expected_plain.txt'));
});

test('json nested json', () => {
  const actual = genDiff(
    getFixturePath('file1.json'),
    getFixturePath('file2.json'),
    'json',
  ).trim();

  expect(actual).toEqual(readFixture('expected_json.txt'));
});

test('json nested yaml', () => {
  const actual = genDiff(
    getFixturePath('file1.yaml'),
    getFixturePath('file2.yaml'),
    'json',
  ).trim();

  expect(actual).toEqual(readFixture('expected_json.txt'));
});