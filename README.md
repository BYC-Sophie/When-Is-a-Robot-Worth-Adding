# When Is a Robot Worth Adding? (HRI 2027) · Project page

A static project page for GitHub Pages: plain HTML, CSS, and a few lines of JavaScript, with no build step.

| File | Content |
|---|---|
| `index.html` | Title, authors, interactive Figure 1 (framework on the left, six questions on the right, linked by two arrows; click a question for findings and quotes), abstract, Figure 2 (mechanisms, with the two examples below; pointing to an example shows which mechanisms it uses), interview materials, our prior work, BibTeX |
| `static/css/style.css` | Styles |
| `static/js/main.js` | Example highlighting in Figure 2 and BibTeX copy button |
| `static/pdfs/interview-materials.pdf` | One-page PDF of the interview materials (source: `why-worth-adding-a-robot/revision-2026-12-13/supplementary/interview-materials.tex`) |
| `static/images/preview.png` | Link preview image |
| `.nojekyll` | Serve the files as they are |

All text in the two interactive figures comes from the paper (Figures 1 and 2 and Section 4).

## Preview locally

```sh
cd When-Is-a-Robot-Worth-Adding
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy on GitHub Pages

1. Create a public repository named `When-Is-a-Robot-Worth-Adding` under `byc-sophie`.
2. Push the contents of this folder to the `main` branch:
   ```sh
   cd When-Is-a-Robot-Worth-Adding
   git init -b main
   git add .
   git commit -m "Add HRI 2027 project page"
   git remote add origin https://github.com/byc-sophie/When-Is-a-Robot-Worth-Adding.git
   git push -u origin main
   ```
3. Under Settings → Pages, set Source to "Deploy from a branch", choose `main` and `/ (root)`, then save.
4. The page is then at `https://byc-sophie.github.io/When-Is-a-Robot-Worth-Adding/`, and the interview materials at `#interview`.

## After deploying

- **Link preview.** Change `og:image` in `index.html` to the full URL, `https://byc-sophie.github.io/When-Is-a-Robot-Worth-Adding/static/images/preview.png`.
- **Paper button.** Replace the `Paper (coming soon)` span with the ACM DL link once the paper is out.
- **BibTeX.** Add pages and the DOI once the proceedings are out.
