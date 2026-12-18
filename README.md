# snehil-raut.github.io

Personal portfolio of Snehil Raut: plain HTML, CSS and JavaScript with no build step, hosted on GitHub Pages.

## Publish on GitHub Pages

1. On GitHub, click **New repository**. Name it exactly `Snehil-Raut.github.io`, make it **Public**, and create it with no README.
2. On the empty repo page, click **uploading an existing file**.
3. Drag in every file in this folder (there are no subfolders), then click **Commit changes**.
4. Go to **Settings → Pages**. Under *Build and deployment*, set Source to **Deploy from a branch**, Branch to **main** and folder to **/ (root)**, then click **Save**.
5. After a minute or two, the site is live at **https://snehil-raut.github.io**.

Using git instead of the upload page:

```bash
cd Snehil-Raut.github.io
git init && git add . && git commit -m "Portfolio"
git branch -M main
git remote add origin https://github.com/Snehil-Raut/Snehil-Raut.github.io.git
git push -u origin main
```

## Editing

- **Text and projects:** `index.html`. Every section is marked with a comment such as `<!-- PROJECTS -->`.
- **Photo:** add `headshot.jpg` next to `index.html`, then swap the `SR` initials block in the hero card for the `<img>` line in the comment just above it.
- **Resume:** replace `Snehil_Raut_Resume.pdf` (keep the name). `resume.webp` is the picture shown in the on-page viewer, so update it too.
- **Colors:** the variables at the top of `style.css`.

Fonts (Sora, Manrope, JetBrains Mono) are self-hosted under the SIL Open Font License.
