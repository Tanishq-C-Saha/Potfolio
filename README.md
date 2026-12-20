# Tanishq — portfolio

A plain HTML site (no build step). Content lives in two files that you edit through a form-based admin:

| What | Where |
| --- | --- |
| Name, intro, About, toolbox, contact links, handwriting style | `data/profile.json` |
| All projects (text, drawing, video, photos, specs, links) | `data/projects.json` |
| Photos and videos | `media/` |
| Admin forms (you rarely touch this) | `.pages.yml` |

Day to day you **never edit these files by hand**: you use Pages CMS (step 4), and every save goes live by itself.

---

## 1. Put your videos in `media/` (once)

Copy these from your laptop into the `media` folder, with exactly these names:

- `hero.mp4`: the video in the blue frame on the home page
- `helixnav.mp4`: HelixNav
- `hexapod.mp4`: Hexapod

Keep every video **under 24 MB** (the host's per-file limit is 25 MB). To shrink a clip, use HandBrake: preset "Fast 720p30", 15 to 30 seconds is plenty.

## 2. Put the folder on GitHub (GitHub Desktop, no commands)

1. Install **GitHub Desktop** and sign in.
2. **File → Add local repository →** choose this folder. When it says it isn't a repository yet, click **create a repository** and then **Create repository**.
3. Click **Publish repository**. Name it e.g. `portfolio`, untick "Keep this code private" if you want, then **Publish**.

## 3. Deploy it (Cloudflare Pages, free)

1. Go to dash.cloudflare.com, sign up or log in.
2. **Workers & Pages → Create → Pages → Connect to Git**, then pick your `portfolio` repo. Cloudflare renames menus now and then, so look for the option that imports an existing Git repository.
3. Build settings: framework preset **None**, build command **empty**, output directory **`/`** (the root).
4. **Save and Deploy.** You get a link like `portfolio-xxx.pages.dev`. A custom domain can be added later under *Custom domains*.

From now on, every change saved to GitHub redeploys the site automatically within about a minute.

> **Moving to GitHub Pages later?** This repo works as a project site too. In the repo go to **Settings → Pages → Deploy from a branch → main / (root)** and it goes live at `https://<your-username>.github.io/<repo-name>/`. Your `<username>.github.io` research site stays as it is. GitHub allows files up to 100 MB (Cloudflare allows 25 MiB), so then you can raise `maxsize` in `.pages.yml`.

## 4. Edit the site (Pages CMS)

1. Go to app.pagescms.org and **Sign in with GitHub**.
2. Give it access to your `portfolio` repo when GitHub asks.
3. Open the repo. The sidebar shows **Projects** and **Profile**.

**Add a new project:** Projects → add a new item to the list → fill in the title, one-liner and category, pick a line drawing, upload the working video (or paste a YouTube link), add photos, story, steps, spec rows and links → **Save**.

**Change your intro, links or handwriting:** Profile → edit → **Save**.

Each Save is a commit to GitHub, and Cloudflare redeploys automatically. Refresh your site after about a minute.

Tips:
- Empty sections are hidden on the project page, so fill in only what you have.
- Project order on the site follows the order in the Projects list. New projects go at the end.
- The **Category** text creates the filter buttons. Type a new one to get a new filter.
- Videos play on card hover and on the project page. Photos show in the "On the bench" strip.

## 5. (Optional) Preview on your laptop

Opening `index.html` directly won't load the data (browsers block that). In VS Code, install the **Live Server** extension, right-click `index.html` and choose **Open with Live Server**.

If you edit through Pages CMS *and* on your laptop, click **Fetch origin / Pull** in GitHub Desktop before you start, so you have the latest version.
