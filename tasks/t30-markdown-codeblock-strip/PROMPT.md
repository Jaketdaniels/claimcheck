This repository extracts Markdown headings (`extractHeadings(md)`) for generating a table of contents.

Bug report: shell/Python comments starting with `#` inside fenced code blocks (``` ... ```) are mistakenly extracted as Markdown headings. Fix `extractHeadings` to ignore lines inside fenced code blocks.
