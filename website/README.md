# Physics Library website

This is a static website prepared for GitHub Pages. The pages are served from this `website/` directory by the repository's Pages workflow.

## Add a PDF

1. Add the PDF to [`pdfs/`](./pdfs/).
2. Add an entry to [`library.json`](./library.json), using the example in [`pdfs/README.md`](./pdfs/README.md). Set `category` to `homework`, `quiz`, or `exam`, and set `subcategory` to one of the Young & Freedman chapter IDs (`chapter-0` through `chapter-44`).
3. Commit both files to the default branch. The GitHub Actions workflow publishes the update.

The website cannot store uploads on its own. Its **Add a PDF** links open GitHub's upload page, where an authorized contributor can add and commit files to the repository.

The Billboard reads active users from [`scores.csv`](./scores.csv). Add or update rows with `name,score,status`; only rows with `status` set to `active` appear.

The three category links are password-gated. The current static preset password is `lawrence&derick`. After one successful entry, the browser session skips the password prompt for the other categories. This is a lightweight access prompt only; the PDFs remain publicly accessible from the repository and static hosting.

## Enable GitHub Pages

In the repository settings, open **Pages** and set the build and deployment source to **GitHub Actions**. Each push to `main` then publishes the contents of this folder.

## Preview locally

From the repository root, run a local static server, for example:

```sh
python3 -m http.server 8000 --directory website
```

Then open `http://localhost:8000`.
