# Add PDFs to the library

Put each PDF in this folder, then add an entry for it to [`../library.json`](../library.json).

Each entry uses this format:

```json
{
  "title": "Introduction to Motion",
  "category": "homework",
  "subject": "Mechanics",
  "description": "A concise guide to position, velocity, and acceleration.",
  "file": "pdfs/introduction-to-motion.pdf",
  "size": "12 pages",
  "updated": "2026-12-21"
}
```

The `category` must be `homework`, `quiz`, or `exam`. The `file` path is relative to the website folder. Use a `.pdf` file and keep its path inside `pdfs/`. The `size` field is optional. Add an ISO date such as `2026-12-21` in `updated` to include the entry in the three most recent updates. Commit the PDF and `library.json` together; GitHub Pages will publish them when the workflow runs.

To contribute through GitHub's upload page, open the repository's [PDF upload form](https://github.com/couge/physics-learning-kits/upload/main/website/pdfs), upload the PDF, and commit the change. Update `library.json` in the same commit to show the resource in the library.
