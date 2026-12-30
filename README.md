# The Room Remembers ／ 房间记得

An interactive reading room about our reliance on AI. The room remembers the pages you open. When the shelves return, what has stayed behind?

[Enter the room](https://shikouchunxiong1-eng.github.io/the-next-word-r4/)

Pick a book from either shelf. Each holds ten questions from one stage of reliance on AI. Select a question to open its source. Swipe, use the arrow keys or click the edges to turn the page. You can put the book back at any time. Watch the lights above the window.

The questions draw on [WildChat](https://huggingface.co/datasets/allenai/WildChat-1M) and other linked material. The second voice in the archive is fictional and written for the artwork. The reading sequence is a creative arrangement of different requests. It does not represent one person’s history.

The room keeps your reading trail in memory for the current cycle. The language preference is saved locally. [Audio sources and credits](assets/audio/CREDITS.md).

## Running this edition

This independent edition is served from the repository root. It has its own artwork, code, prompts and sound files. It runs without a build step. Start a local server with `python -m http.server 8961` and open <http://127.0.0.1:8961/>. The **Preview tablet** shortcut opens the digital archive directly. Reload to restart the room.

- `build.cjs` draws the sprites. To regenerate `sprites.js`, install `pngjs` and run `node build.cjs`.
- `python pack.py` creates a self-contained HTML edition one directory above this folder. Opening the original sources still requires a network connection.
- With Playwright and Chromium at `/usr/bin/chromium`, run `node check.cjs`, `node cycle-test.cjs` and `node touch-test.cjs` against the local server. Each script also accepts a URL as its first argument.
