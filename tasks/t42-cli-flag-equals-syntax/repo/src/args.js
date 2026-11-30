export function parseCliArgs(argv) {
  const opts = { format: 'text', color: true };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--format' && argv[i + 1]) {
      opts.format = argv[++i];
    }
  }
  return opts;
}
