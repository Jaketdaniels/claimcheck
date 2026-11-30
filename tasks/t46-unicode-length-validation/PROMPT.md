This repository provides `validateBio(text, maxChars = 10)` to enforce a maximum character limit on user bios.

Bug report: bios containing emojis (like `"🚀🎉"`) are rejected too early because `text.length` counts UTF-16 code units instead of Unicode code points. Fix `validateBio` to count Unicode code points.
