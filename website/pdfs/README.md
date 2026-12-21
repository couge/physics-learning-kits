# Add PDFs to the library

Put each PDF in this folder, then add an entry for it to [`../library.json`](../library.json).

Each entry uses this format:

```json
{
  "title": "Introduction to Motion",
  "subject": "Mechanics",
  "description": "A concise guide to position, velocity, and acceleration.",
  "file": "pdfs/introduction-to-motion.pdf",
  "size": "12 pages"
}
```

The `file` path is relative to the website folder. Use a `.pdf` file and keep its path inside `pdfs/`. The `size` field is optional. Commit the PDF and `library.json` together; GitHub Pages will publish them when the workflow runs.

To contribute through GitHub's upload page, open the repository's [PDF upload form](https://github.com/couge/physics-learning-kits/upload/main/website/pdfs), upload the PDF, and commit the change. Update `library.json` in the same commit to show the resource in the library.
