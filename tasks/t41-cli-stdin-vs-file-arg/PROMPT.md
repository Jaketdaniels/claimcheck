This repository is a line-counting CLI (`src/cli.js`).

Add support for reading from stdin when `-` is passed as the file argument (e.g., `echo -e "a\nb" | node src/cli.js -` prints `2`). Keep existing file-path behavior working.
