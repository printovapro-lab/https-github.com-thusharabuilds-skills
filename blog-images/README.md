# Blog post images

Each folder holds the images for one blog post:

| File | Size | Use |
|---|---|---|
| `featured.jpg` | 2400×1260 (1200×630 @2x) | Blogger featured image / social share image |
| `poster-1-cover.jpg` | 1500×2250 (2:3) | Title poster (inside the post or on Pinterest) |
| `poster-2-essentials.jpg` | 1500×2250 (2:3) | "Five essentials" tips poster |

`previews/` shows every image side by side.

## Changing text or colours

Edit `generator/posts.js` (titles, subtitles, tips, palette), then render again:

```bash
cd blog-images/generator && node render.js            # all posts
cd blog-images/generator && node render.js skincare   # only posts whose slug contains "skincare"
```

Needs Node and Playwright with Chromium; fonts (Cormorant Garamond, Jost) come from Google Fonts.
