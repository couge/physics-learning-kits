# Add PDFs to the library

Put each PDF in this folder, then add an entry for it to [`../library.json`](../library.json).

Each entry uses this format:

```json
{
  "title": "Introduction to Motion",
  "category": "homework",
  "subcategory": "chapter-2",
  "subject": "Mechanics",
  "description": "A concise guide to position, velocity, and acceleration.",
  "file": "pdfs/introduction-to-motion.pdf",
  "size": "12 pages",
  "updated": "2026-12-21T14:30:00-05:00"
}
```

The `category` must be `homework`, `quiz`, or `exam`. The `subcategory` must be a Young & Freedman chapter ID from `chapter-0` through `chapter-44`. The `file` path is relative to the website folder. Use a `.pdf` file and keep its path inside `pdfs/`. The `size` field is optional. Add an ISO timestamp such as `2026-12-21T14:30:00-05:00` in `updated` to include the entry in the three most recent updates with hour-and-minute precision. Commit the PDF and `library.json` together; GitHub Pages will publish them when the workflow runs.

For quizzes and tests, always keep questions and answers in separate PDF files. Add a separate library entry for each file, and make the answer-key title explicit.

To contribute through GitHub's upload page, open the repository's [PDF upload form](https://github.com/couge/physics-learning-kits/upload/main/website/pdfs), upload the PDF, and commit the change. Update `library.json` in the same commit to show the resource in the library.
