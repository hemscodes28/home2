# INTELLINA 2K26 - Stranger Things Inspired Website

A cinematic, production-ready website for INTELLINA 2K26 - A National Level Technical Fest, inspired by Stranger Things aesthetics.

## Features

- **Loading Screen**: Animated clock, rotating rings, cinematic quotes, and progress loader
- **Transition Screen**: "READY TO ROAR" with glitch and shake effects
- **Hero Section**: Parallax background, floating particles, premium CTA button
- **Sticky Navigation**: Smooth scroll navigation with premium hover effects
- **Developers Modal**: Credits modal accessible from navbar
- **Premium Animations**: Rich hover effects, cursor light, and smooth transitions

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Custom CSS animations

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Important Notes

1. **Main Image**: Place your hero image at `/public/assets/intellina-2k26-hero.png`
2. **Fonts**: Uses Google Fonts (Cinzel for headings, Inter for body)
3. **Colors**: Custom color palette defined in `tailwind.config.js`
4. **Accessibility**: Respects `prefers-reduced-motion` and includes ARIA labels

## Project Structure

```
src/
 ├─ components/
 │   ├─ LoadingScreen.jsx
 │   ├─ TransitionScreen.jsx
 │   ├─ Hero.jsx
 │   ├─ Navbar.jsx
 │   └─ DevelopersModal.jsx
 ├─ hooks/
 │   └─ useLoaderProgress.js
 ├─ styles/
 │   └─ animations.css
 ├─ App.jsx
 ├─ main.jsx
 └─ index.css
```

## Customization

- Update developers list in `DevelopersModal.jsx`
- Modify cinematic quotes in `LoadingScreen.jsx`
- Adjust colors in `tailwind.config.js`
- Customize animations in `src/styles/animations.css`




