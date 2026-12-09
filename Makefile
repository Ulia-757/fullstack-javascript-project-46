install:
	npm ci

publish:
	npm publish --dry-run

gendiff:
	node bin/gendiff.js

lint:
	npx oxlint .

format:
	npx oxfmt .

format-check:
	npx oxfmt --check .

test:
	npm test

test-coverage:
	npm test -- --coverage
