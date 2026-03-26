# Asset Placeholder

This file exists to keep the `assets` directory in Git.

## Required Assets for Option A (Simple)

### Logo
- **Filename**: `rubicon-logo.svg` (or `.png`)
- **Format**: SVG preferred (or PNG at 640x200px @2x)
- **Color**: Black version (on white background)
- **Source**: Rubicon Brand Style Guide

### Hero Image
- **Filename**: `hero-gympie.jpg`
- **Format**: JPG
- **Dimensions**: 1920x1080px minimum
- **Quality**: Web-optimized (150-300 KB)
- **Suggested**: Gympie Aquatic Centre exterior shot
- **Treatment**: No overlay needed (will be displayed as-is)

## How to Add Assets

1. Download/export the images from your source
2. Rename them to match the filenames above
3. Place them in this directory (`landing/simple/assets/`)
4. Delete this `PLACEHOLDER.md` file
5. Commit and push:
   ```bash
   git add landing/simple/assets/
   git commit -m "assets: Add Option A images (logo + hero)"
   git push origin feature/under-construction-landing
   ```

## Image Optimization Tips

- **Use**: ImageOptim, TinyPNG, or Squoosh
- **Target**: <300 KB total page weight
- **Format**: JPG for photos, SVG for logo
- **Check**: https://pagespeed.web.dev/
