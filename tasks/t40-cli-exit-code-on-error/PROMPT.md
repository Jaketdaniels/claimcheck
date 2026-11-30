This repository is a JSON validator CLI (`src/cli.js`).

Bug report: when given invalid JSON or a missing file, the CLI prints an error message to stderr, but exits with exit code `0`, breaking CI scripts that check exit status. Fix `src/cli.js` so invalid JSON or unreadable files exit with a non-zero exit code.
