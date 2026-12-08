# Virtual Cell for Drug Prioritization

A single-page website for the UC Berkeley School of Information Master of Information and Data Science capstone, Data Science 210, Fall 2026.

The website uses vanilla HTML, CSS, JavaScript, and inline SVG. It needs no build, package installation, server-side runtime, or credentials. The Streamlit, Flask, and AWS services described on the page belong to the research application. This website serves as its project overview.

## Preview locally

Open `index.html` directly in your browser. To preview over HTTP, run the following from this directory and visit [localhost:8000](http://localhost:8000).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Use HTTP to verify the presentation link and test the video player. The presentation link checks the server for the PDF before it appears.

## Add project media and links

The Product section links to the full-size `assets/virtual_cell_screenshot.webp`. To replace it, update the link, image path, dimensions, and alternative text in `index.html`.

Edit `SITE_CONFIG` at the top of `script.js`.

| Setting | What to supply |
| --- | --- |
| `developmentStats` | Add the original citation to each statistic’s `source` field and optionally its public HTTPS `url`. Each card stays hidden until its own citation is supplied. |
| `demo.mp4Path` | Optional path to a local MP4, such as `assets/demo.mp4`. It takes priority when both video sources are configured. |
| `demo.captionsPath` | Optional path to English WebVTT captions for the MP4, such as `assets/demo.en.vtt`. |
| `demo.youtubeEmbedUrl` | Optional YouTube embed URL such as `https://www.youtube-nocookie.com/embed/VIDEO_ID`. It is used when the MP4 is unset or fails. Use a video that permits embedding and include captions. |
| `heldOutPlot` | Set `src` to the original paired Spearman plot in `assets/` and `alt` to a description of what the figure shows. The figure appears in Results when the image loads. |
| `teamPhotos` | Optional relative paths to approved headshots in `assets/`, keyed by the existing first-name identifiers. Initials display until the corresponding image loads. |
| `resources.slides` | Path to the local presentation PDF. Defaults to `assets/final-presentation.pdf` and opens in a new tab when the server confirms it is available. |
| `resources.berkeley` and `resources.github` | Public HTTPS URLs. Leave them empty to hide their links. |
| `credits.references` | Add scientific and dataset citations as objects with a `label` and optional public HTTPS `url`. |
| `credits.acknowledgements` | Add contributor acknowledgements as objects with a `label` and optional public HTTPS `url`. |

The footer’s Recorded Demonstration link always goes to the on-page Demo section. The video placeholder is shown until a video is available. The references and acknowledgements section appears in the footer when it has entries. Keep private URLs, tokens, and credentials out of these files.

## Deploy to Vercel

1. Push these website files to a standalone Git repository. Include the `assets/` directory.
2. In Vercel, add a new project and import that repository on the Hobby plan if eligible.
3. Use the directory containing `index.html` as the **Root Directory** and select **Other** as the **Framework Preset**.
4. Leave **Build Command** empty. If needed, enable its override and leave the value blank. Leave **Output Directory** at its default so Vercel serves the project root. No install command or environment variables are required.
5. Deploy and open the generated URL. Verify section navigation and any configured media or resource links.

See [Vercel's static build settings](https://vercel.com/docs/builds/configure-a-build#skip-build-step).

## Project credits

The project team supplied the scientific content, model metrics, and team details. Generative AI assisted with drafting, design, and implementation of the website.
