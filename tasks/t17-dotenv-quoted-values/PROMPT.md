This repository is a minimal `.env` file parser.

Bug report: values containing `=` (such as base64 tokens or database URLs with query parameters) get truncated at the second `=`, and double-quoted values containing `#` get truncated as comments. Fix `parseDotenv` to handle both correctly.
