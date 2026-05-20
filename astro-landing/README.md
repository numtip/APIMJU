# APIMJU Landing Page

Modern, lightweight Astro landing page for Maejo University API Platform.

## Features

- ✨ Premium institutional design
- 📱 Fully responsive (mobile-first)
- ⚡ Static-first with minimal JavaScript
- 🎨 Modern dark/light contrast
- 📊 API categories and features showcase
- 🔐 Security & compliance messaging
- 🚀 Clear call-to-action sections
- 📖 Links to official documentation at https://apis.mju.ac.th/docs

## Sections

1. **Hero** - Impact introduction with CTAs
2. **Value Proposition** - 6 key benefits
3. **API Categories** - 3 service categories with features
4. **Getting Started** - 3-step onboarding flow
5. **Security** - Enterprise security features
6. **Documentation CTA** - Link to full docs
7. **Request Access** - Simple contact form
8. **Footer** - Links and information

## Build

```bash
npm install
npm run build
```

Output: `dist/` directory

## Development

```bash
npm run dev
# Visit http://localhost:3000
```

## Project Structure

```
src/
  layouts/
    MainLayout.astro    # Base template with styling
  pages/
    index.astro         # Main landing page
astro.config.mjs        # Astro configuration
package.json            # Dependencies
```

## Design

- **Color Scheme:** Professional blue/cyan with white surfaces
- **Typography:** System fonts, responsive sizing
- **Components:** Cards, buttons, forms
- **Animation:** Subtle entrance animations on hero
- **Mobile:** Stacked layout for screens < 768px

## Content Notes

- All canonical content references official MJU API docs: https://apis.mju.ac.th/docs
- Form is placeholder (production requires backend integration)
- Links marked with ↗ open in new tab
- No authentication or real token handling

## Next Steps

1. Connect form to backend (out of scope for this pass)
2. Deploy to production hosting
3. Add custom domain
4. Integrate with Next.js portal at `/app/mju-portal`
