import { slugify } from '../src/slugify.js';

const args = process.argv.slice(2);
const text = args.find((a) => !a.startsWith('--')) ?? '';
process.stdout.write(slugify(text) + '\n');
