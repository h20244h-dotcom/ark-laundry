# Image Assets Directory

This directory contains all image assets for the London Premium Laundry website.

## Directory Structure

```
assets/images/
├── hero/           # Hero/banner images for main sections
├── services/       # Service-related images and icons
├── clients/        # Client and partner logos
├── team/           # Team member photographs
├── blog/           # Blog post images (featured & thumbnails)
└── icons/          # Custom icons and small graphics
```

## Subdirectory Purposes

### hero/
Large banner images for homepage and section headers
- **Format:** WebP + JPEG fallback
- **Dimensions:** 1920x1080px (16:9)
- **Max Size:** 200KB per image
- **Use:** Homepage hero, About Us header, Service page banners

### services/
Images showcasing services and processes
- **Format:** WebP + JPEG fallback
- **Dimensions:** 800x600px (4:3)
- **Max Size:** 100KB per image
- **Use:** Service cards, service page content, feature highlights

### clients/
Logos and branding for client/partner companies
- **Format:** PNG with transparency
- **Dimensions:** 300x150px (2:1)
- **Max Size:** 30KB per image
- **Use:** Client logo grids, trust badges, case studies

### team/
Professional photographs of team members
- **Format:** WebP + JPEG fallback
- **Dimensions:** 400x400px (1:1)
- **Max Size:** 60KB per image
- **Use:** About Us page, Team page, leadership profiles

### blog/
Images for blog posts and articles
- **Featured Images:** 1200x630px, WebP + JPEG, max 150KB
- **Thumbnails:** 400x300px, WebP + JPEG, max 50KB
- **Use:** Blog listings, article headers, social sharing

### icons/
Custom icons and small graphics
- **Format:** SVG (preferred) or PNG
- **Max Size:** 10KB per file
- **Use:** UI elements, feature icons, custom graphics

## Image Specifications

| Type | Width x Height | Format | Max Size |
|------|---------------|--------|----------|
| Hero | 1920x1080 | WebP+JPEG | 200KB |
| Service | 800x600 | WebP+JPEG | 100KB |
| Client Logo | 300x150 | PNG | 30KB |
| Blog Featured | 1200x630 | WebP+JPEG | 150KB |
| Blog Thumb | 400x300 | WebP+JPEG | 50KB |
| Team Photo | 400x400 | WebP+JPEG | 60KB |
| Icon | Variable | SVG/PNG | 10KB |

## Naming Conventions

### Hero Images
- `hero-[page-name].webp`
- `hero-[page-name].jpg`

Examples: `hero-homepage.webp`, `hero-about-us.jpg`

### Service Images
- `service-[service-name].webp`
- `service-[service-name].jpg`

Examples: `service-hotel-linen.webp`, `service-restaurant-laundry.jpg`

### Client Logos
- `client-[company-name].png`

Examples: `client-ritz-london.png`, `client-hilton.png`

### Blog Images
- `blog-[slug]-featured.webp` / `.jpg`
- `blog-[slug]-thumb.webp` / `.jpg`

Examples: `blog-laundry-tips-featured.webp`, `blog-laundry-tips-thumb.jpg`

### Team Photos
- `team-[firstname-lastname].webp`
- `team-[firstname-lastname].jpg`

Examples: `team-john-smith.webp`, `team-john-smith.jpg`

### Icons
- `icon-[description].svg` or `.png`

Examples: `icon-checkmark.svg`, `icon-arrow-right.png`

## Optimization Guidelines

All images must be optimized before adding to this directory:

### WebP
- Quality: 75-85%
- Lossy compression enabled
- Strip metadata

### JPEG
- Quality: 80-85%
- Progressive encoding
- Strip EXIF data
- Optimize Huffman tables

### PNG
- Use PNG-8 when colors < 256
- Strip unnecessary chunks
- Maximum compression

### Recommended Tools
- [Squoosh](https://squoosh.app/) - Online image optimizer
- [TinyPNG](https://tinypng.com/) - PNG/JPEG compression
- [ImageOptim](https://imageoptim.com/) - Mac app

## Usage Examples

### Hero Section
```html
<picture>
  <source srcset="assets/images/hero/hero-homepage.webp" type="image/webp">
  <img src="assets/images/hero/hero-homepage.jpg" alt="London Premium Laundry">
</picture>
```

### Service Card
```html
<picture>
  <source srcset="assets/images/services/service-hotel-linen.webp" type="image/webp">
  <img src="assets/images/services/service-hotel-linen.jpg" alt="Hotel Linen Services" loading="lazy">
</picture>
```

### Client Logo
```html
<img src="assets/images/clients/client-ritz-london.png" alt="The Ritz London" class="img-fluid">
```

## Maintenance

### Adding New Images
1. Optimize image to specifications
2. Create both WebP and fallback versions (if applicable)
3. Place in appropriate subdirectory
4. Follow naming convention
5. Update any related documentation

### Replacing Images
1. Maintain same filename
2. Ensure new image meets specifications
3. Test on staging environment
4. Clear browser cache after deployment

### Removing Images
1. Verify image is not in use
2. Check for references in HTML/CSS
3. Remove both WebP and fallback versions
4. Update documentation if needed

## Best Practices

✅ **DO:**
- Optimize all images before upload
- Use descriptive filenames
- Provide WebP + fallback for photos
- Include alt text in HTML
- Use lazy loading for below-fold images
- Test on multiple devices

❌ **DON'T:**
- Upload unoptimized originals
- Use spaces in filenames
- Exceed max file sizes
- Forget fallback formats
- Skip alt text
- Use images without permission

## Documentation

For detailed information:
- **Complete Guide:** [docs/IMAGE_GUIDE.md](../docs/IMAGE_GUIDE.md)
- **Quick Reference:** [docs/QUICK_START.md](../docs/QUICK_START.md)
- **Code Examples:** [docs/EXAMPLES.md](../docs/EXAMPLES.md)
- **Technical Details:** [docs/IMAGE_INTEGRATION_SUMMARY.md](../docs/IMAGE_INTEGRATION_SUMMARY.md)

## Support

For questions about image requirements or usage, refer to the documentation files or contact the development team.
