This repository is a lightweight CSV parser (`parseCsv(text)`).

Bug report: quoted fields containing commas (e.g., `"Smith, Ada"`) or escaped double quotes (`""`) and CRLF (`\r\n`) line endings break parsing. Fix `parseCsv` to properly handle RFC 4180 quoted fields and CRLF line endings.
