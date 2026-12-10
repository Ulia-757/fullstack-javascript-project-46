import fs from 'node:fs';
import path from 'node:path';

export default function parseFile(filepath) {
  const absolutePath = path.resolve(process.cwd(), filepath);
  const raw = fs.readFileSync(absolutePath, 'utf-8');
  const ext = path.extname(absolutePath);

  if (ext === '.json') {
    return JSON.parse(raw);
  }

  throw new Error(`Unsupported file format: ${ext}`);
}
