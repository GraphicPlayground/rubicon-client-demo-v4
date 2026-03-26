# Asset Placeholder

This file exists to keep the `assets` directory in Git.

## Required Assets for Option B (Brand)

### Logo
- **Filename**: `rubicon-logo.svg`
- **Format**: SVG (vector)
- **Color**: White version (for dark backgrounds)
- **Specifications**: 
  - Exclusion zone: 40px minimum clear space all sides
  - Do not modify colors or distort
- **Source**: Rubicon Brand Style Guide

### Hero Background Image
- **Filename**: `hero-architecture.jpg`
- **Format**: JPG
- **Dimensions**: 2560x1440px minimum (for high-res displays)
- **Quality**: Higher quality acceptable (400-600 KB)
- **Suggested**: Dramatic architectural shot (interior or exterior)
- **Treatment**: 
  - CSS will apply dark overlay automatically
  - Do NOT pre-darken the image
  - Choose an image with strong composition and leading lines

## Color Reference

The CSS already includes these Rubicon brand colors:
- Black: `#1a1a1a`
- Orange: `#ff6633`
- White: `#ffffff`

No need to modify images to match — the styling handles it.

## How to Add Assets

1. Export logo as SVG (white version) from brand style guide
2. Select/export the hero architectural image
3. Optimize images:
   - SVG: Clean up unnecessary code
   - JPG: Use 85% quality, progressive format
4. Rename to match filenames above
5. Place in this directory (`landing/brand/assets/`)
6. Delete this `PLACEHOLDER.md` file
7. Commit and push:
   ```bash
   git add landing/brand/assets/
   git commit -m "assets: Add Option B images (logo + hero)"
   git push origin feature/under-construction-landing
   ```

## Testing Checklist

After adding images:
- [ ] Logo displays with correct exclusion zone
- [ ] Logo is white (or inverted via CSS)
- [ ] Hero image fills screen on all devices
- [ ] Dark overlay is visible over hero
- [ ] Text is readable over hero image
- [ ] Page loads in under 3 seconds

## Image Optimization Tools

- **ImageOptim** (Mac app)
- **Squoosh** (https://squoosh.app)
- **SVGOMG** (https://jakearchibald.github.io/svgomg/)
