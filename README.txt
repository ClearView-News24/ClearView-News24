CLEARVIEW NEWS24 — SIMPLE VERSION (no folders, no build, no database)

FILES (all in ONE folder, upload them all together):
  index.html, article.html, about.html   -> the pages
  style.css                               -> the design
  app.js                                  -> the site's engine (don't touch)
  articles.js                             -> YOUR STORIES + settings (edit this)
  *.jpg / *.png                           -> pictures

GITHUB: New repository -> "uploading an existing file" -> drag ALL files -> Commit.
CLOUDFLARE: Workers & Pages -> Create -> Pages -> Connect to Git -> pick the repo.
  Framework preset: None.  Build command: (leave empty).  Output directory: /  (or leave empty).
  Save and Deploy.

TO ADD A STORY: open articles.js on GitHub (pencil icon), follow the template at the top,
upload the story's picture into the same repo, Commit. Cloudflare updates by itself.
Put your Facebook link and email in the SITE settings at the top of articles.js.
