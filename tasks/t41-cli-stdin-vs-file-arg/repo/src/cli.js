import { readFileSync } from 'node:fs';

const target = process.argv[2];
const text = readFileSync(target, 'utf8');
const lines = text === '' ? 0 : text.replace(/\n$/, '').split('\n').length;
console.log(lines);
