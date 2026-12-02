# Book changes

One file per change to the Book: `YYYY-MM-DD-<slug>.yaml` with `who`, `why`, `ask` (verbatim) and `changes:`.
`python3 kit/book_change.py --plan <file>` shows what a change reaches and writes nothing; `--apply <file>` makes it and appends the plan and the result to the same file.
An applied file (it has a `result:`) is history: never edited, never applied twice. The files in name order are the Book's replayable history.
Runbook and file format: [docs/templates/book-change.md](../../../../templates/book-change.md). Code: [kit/book_change.py](../../kit/book_change.py).
