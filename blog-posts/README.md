# Blog posts

## Adding something new (for you)

Drop your text, images and anything else into `_inbox/`, in any format, then ask
for it to be published. `_inbox/` is never uploaded to GitHub.

## How a finished article is stored

    blog-posts/
      my-article-title/      <- this becomes sabiq.dev/blog/my-article-title
        post.md
        cover.jpg
        diagram.png

`post.md` starts with:

    ---
    title: "Article title"
    description: "One or two sentences. Shown on the blog page and in Google."
    date: 2026-01-31
    updated: 2026-02-05        # optional
    tags: [AI, Engineering]    # optional
    seoTitle: "..."            # optional: title for Google, if different
    metaDescription: "..."     # optional: description for Google, if different
    cover: cover.jpg           # optional, ideally 1600x1000
    coverAlt: "What the cover shows"
    draft: true                # optional: visible only with `npm run dev`
    ---

The rest is Markdown. Start sections with `##`.

    ![What the picture shows](diagram.png "Optional caption")

## Before publishing

- Folder name: lowercase words joined by hyphens. Do not rename it after publishing.
- Images: resize to about 1600px wide, and remove location data from photos.
- Publishing means committing the folder and pushing the `portfolio` branch.
  The page, sitemap entry, share preview and search data are made automatically.
