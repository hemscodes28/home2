# Quick Setup Guide

## Prerequisites
- Node.js (v16 or higher)
- npm or yarn

## Installation Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Add your hero image:**
   - Place your image file at: `/public/assets/intellina-2k26-hero.png`
   - The image should be high-quality and optimized for web

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## Customization

### Update Developers List
Edit `src/components/DevelopersModal.jsx` and update the `developers` array.

### Change Cinematic Quotes
Edit `src/components/LoadingScreen.jsx` and modify the `CINEMATIC_QUOTES` array.

### Adjust Colors
Modify the color palette in `tailwind.config.js`.

### Customize Animations
Edit `src/styles/animations.css` for animation tweaks.

## Features Implemented

✅ Loading screen with animated clock, rings, and quotes
✅ Transition screen with "READY TO ROAR"
✅ Hero section with parallax and floating particles
✅ Premium hover effects throughout
✅ Magnetic button hover effect
✅ Sticky navigation with smooth scroll
✅ Developers modal
✅ Responsive design
✅ Accessibility features (prefers-reduced-motion, ARIA labels)

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Notes

- The cursor light effect follows your mouse on the homepage
- All animations respect `prefers-reduced-motion` for accessibility
- The site is fully responsive and works on mobile devices




