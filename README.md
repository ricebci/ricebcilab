# Rice Brain Computer Interface Lab website

A static, responsive site for GitHub Pages, rebuilt from the lab's public Wix site at https://www.rice-npl.com/ (retrieved December 29, 2026). No framework, build step, third-party scripts, or Wix CSS is required. All 13 source portraits and research thumbnails are stored in `assets/`.

## Preview locally
From the repository root:
```bash
python3 -m http.server 8000
```
Open http://localhost:8000.

## Publish
1. The website repository is `ricebci/ricebcilab`. Commit the contents of this directory, including `.nojekyll`, to the root of its `main` branch.
2. In the repository's **Settings → Pages**, select **Deploy from a branch**, branch `main`, and folder `/(root)`, then save.
3. Wait for GitHub Pages to deploy and inspect https://ricebci.github.io/ricebcilab/. Test desktop and mobile, all menu links, images and publication search.

## Updating
- Edit `index.html` to add papers, team members, news, and recruitment details.
- Add portraits and photographs to `assets/` and reference relative paths (for example `assets/anna.jpg`).
- Edit `styles.css` to change colors and layout; `script.js` handles mobile navigation and publication filtering.
- Commit changes to the publishing branch. No package manager is required.

## Before switching the domain
- The new site contains the source site's 9 team profiles, 7 alumni, 10 news items, 24 papers, 4 publication-linked highlights, research themes and recruiting content. Team bios are lightly condensed; class-year labels are deliberately omitted to avoid ageing. Confirm titles and employment/enrollment status, especially Leo Wu, before publishing updates.
- The research-highlight videos are still linked to the original Wix page because the public video player disables downloads. Obtain original MP4s from the lab, add them locally (or host them on a suitable lab-owned media service), replace the “Original demo” links with self-hosted video players, and confirm playback **before** canceling Wix. No temporary streaming URLs or tokens are stored.
- Publication references retain the original citations and links; a stray closing brace was removed from two source URLs. A duplicate PubMed URL in the original Wix publication list was corrected for the 2022 paper “Focal Electrical Stimulation of Human Retinal Ganglion Cells for Vision Restoration” using PubMed PMID 36533865. Review all recruitment instructions and contact information.
- Keep https://www.rice-npl.com/ on Wix until the GitHub Pages version is approved. When ready, verify the custom domain in GitHub, add the domain in Pages Settings, follow GitHub's current DNS directions for the apex/root and www, enable HTTPS, and verify both addresses before discontinuing Wix. Do not change DNS or add a CNAME to the repository until ready to cut over. Keep Wix and media backups in case rollback is needed.
- See GitHub's official Pages documentation: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site and https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site.

All portraits and research images were sourced from the lab's current public site. The site uses a new editorial layout and Rice-inspired blue palette; the official university logo was not recreated.
