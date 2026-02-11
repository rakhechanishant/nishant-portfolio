# Portfolio Enhancement Setup Guide

## Installation Steps

### 1. Install Dependencies
```bash
npm install
```

This will install:
- Next.js 14.2.18
- React 18.3.1
- Framer Motion 11.0.0 (for animations)
- Tailwind CSS 3.4.17
- TypeScript

### 2. Add Your Images

#### Profile Photo
Place your professional photo at:
```
/public/images/profile.jpg
```
Recommended size: 800x800px or 1000x1000px (square)

#### Project Images
Add project screenshots/thumbnails at:
```
/public/images/projects/aml-risk.jpg
/public/images/projects/chatbot.jpg
/public/images/projects/fraud.jpg
/public/images/projects/segmentation.jpg
/public/images/projects/churn.jpg
/public/images/projects/sales.jpg
```
Recommended size: 1200x800px (landscape)

#### Certificate Images
Add certificate previews at:
```
/public/images/certificates/ml-specialization.jpg
/public/images/certificates/data-bootcamp.jpg
/public/images/certificates/excel-cert.jpg
```
Recommended size: 800x600px

### 3. Run Development Server
```bash
npm run dev
```
Open http://localhost:3000

### 4. Build for Production
```bash
npm run build
npm start
```

### 5. Deploy to Vercel
```bash
vercel
```

## What's New

### ✅ Added Features

1. **Sticky Navigation Bar**
   - Fixed top navbar with smooth scrolling
   - Active section highlighting
   - Mobile responsive hamburger menu
   - Backdrop blur on scroll

2. **Profile Photo (Hero Section)**
   - Professional image with hover effect
   - Decorative floating elements
   - "Available for Opportunities" badge
   - Smooth fade-in animation

3. **Project Cards with Images**
   - Thumbnail images for each project
   - Hover zoom effect on images
   - "View Project" overlay button
   - Smooth card lift animation
   - Bottom yellow indicator on hover

4. **Certificate Cards with Previews**
   - Clickable certificate thumbnails
   - External link icons
   - Hover animations
   - Support for both .jpg and .pdf links

5. **Professional Animations**
   - Fade-up on scroll (Section Wrapper)
   - Smooth hover effects on all cards
   - Button micro-interactions
   - Stats counter hover effects
   - Skill badge hover transitions

6. **Mobile Responsive**
   - Hamburger menu for mobile
   - Image stacking on small screens
   - Proper spacing and padding
   - Touch-friendly interactive elements

### 🎨 Design Improvements

- **Professional & Clean**: No flashy or childish elements
- **Black/White/Yellow Theme**: Maintained throughout
- **Premium Feel**: Subtle shadows, smooth transitions
- **Trustworthy Look**: Corporate-friendly design
- **Recruiter-Friendly**: Easy to scan and navigate

## File Structure

```
portfolio-enhanced/
├── components/
│   ├── Navbar.tsx              ← NEW: Sticky navigation
│   ├── SectionWrapper.tsx      ← NEW: Scroll animations
│   ├── ProjectCard.tsx         ← NEW: Enhanced project cards
│   ├── CertificateCard.tsx     ← NEW: Certificate previews
│   ├── Hero.tsx                ← ENHANCED: Added profile photo
│   ├── About.tsx               ← ENHANCED: Added animations
│   ├── Experience.tsx          ← ENHANCED: Added animations
│   ├── Projects.tsx            ← ENHANCED: Uses ProjectCard
│   ├── Skills.tsx              ← ENHANCED: Uses CertificateCard
│   └── Contact.tsx             ← ENHANCED: Added animations
├── public/
│   └── images/
│       ├── profile.jpg         ← ADD YOUR PHOTO
│       ├── projects/           ← ADD PROJECT IMAGES
│       └── certificates/       ← ADD CERTIFICATE IMAGES
├── app/
│   ├── layout.tsx
│   ├── page.tsx               ← UPDATED: Added Navbar
│   └── globals.css
├── package.json               ← UPDATED: Added framer-motion
└── SETUP_GUIDE.md            ← THIS FILE
```

## Customization

### Change Animations
Edit timing in components:
```tsx
transition={{ duration: 0.6, ease: 'easeOut' }}
```

### Modify Colors
Yellow theme is in `tailwind.config.ts`:
```ts
accent: {
  yellow: '#FFC107',
  dark: '#1a1a1a',
  gray: '#f5f5f5',
}
```

### Add More Projects
Edit `components/Projects.tsx`:
```tsx
const projects = [
  {
    number: "07",
    title: "Your New Project",
    // ...
  }
];
```

## Troubleshooting

### Images not showing?
- Check file paths match exactly
- Use lowercase file names
- Ensure images are in `/public/images/`
- Clear cache and restart dev server

### Animations not working?
- Verify framer-motion is installed
- Check console for errors
- Ensure 'use client' directive is present

### Mobile menu not working?
- Clear browser cache
- Check JavaScript is enabled
- Verify no console errors

## Support

Email: rakhechanishant08@gmail.com
GitHub: https://github.com/rakhechanishant

---

Built with Next.js 14 + Framer Motion + Tailwind CSS
