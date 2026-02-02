# Setup Guide - THE TRANQUILITÉ

Complete step-by-step guide to get your luxury villa website up and running.

## 📋 Prerequisites

Before you begin, ensure you have:

- **Node.js** version 18.0 or higher ([Download here](https://nodejs.org/))
- **npm** (comes with Node.js) or **yarn**
- A code editor (VS Code recommended)
- Terminal/Command Line access

## 🚀 Quick Start (5 Minutes)

### Step 1: Verify Installation

Open your terminal and verify Node.js is installed:

```bash
node --version
# Should show v18.0.0 or higher

npm --version
# Should show 9.0.0 or higher
```

### Step 2: Install Dependencies

Navigate to the project directory and install all required packages:

```bash
cd THE-TRANQUILITE
npm install
```

This will install:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React (icons)

**Expected time:** 1-2 minutes

### Step 3: Start Development Server

```bash
npm run dev
```

Your site will be available at: **http://localhost:3000**

**That's it!** Your luxury villa website is now running locally. 🎉

## 📂 Project Structure Explained

```
THE-TRANQUILITE/
│
├── app/                          # Next.js App Router
│   ├── page.tsx                  # Home page (/)
│   ├── layout.tsx                # Root layout (wraps all pages)
│   ├── globals.css               # Global styles
│   │
│   ├── about/
│   │   └── page.tsx              # About page (/about)
│   │
│   ├── rooms/
│   │   └── page.tsx              # Rooms page (/rooms)
│   │
│   ├── gallery/
│   │   └── page.tsx              # Gallery page (/gallery)
│   │
│   └── contact/
│       └── page.tsx              # Contact page (/contact)
│
├── components/                   # Reusable React components
│   ├── Navbar.tsx                # Navigation bar
│   ├── Footer.tsx                # Footer section
│   ├── HeroSection.tsx           # Homepage hero
│   ├── IntroSection.tsx          # Introduction section
│   ├── FeaturedRooms.tsx         # Featured rooms showcase
│   ├── AmenitiesSection.tsx      # Amenities grid
│   ├── ShowcaseSection.tsx       # Image showcase
│   ├── CTASection.tsx            # Call-to-action
│   ├── RoomCard.tsx              # Individual room card
│   ├── GalleryGrid.tsx           # Gallery with lightbox
│   └── AnimatedSection.tsx       # Animation wrapper
│
├── public/                       # Static files (images, fonts, etc.)
│   └── robots.txt                # SEO robots file
│
├── next.config.js                # Next.js configuration
├── tailwind.config.ts            # Tailwind CSS config
├── tsconfig.json                 # TypeScript config
├── package.json                  # Dependencies
│
├── README.md                     # Project documentation
├── DEPLOYMENT.md                 # Deployment guide
└── SETUP.md                      # This file
```

## 🎨 Customization Guide

### 1. Update Contact Information

**Files to edit:**
- `components/Footer.tsx`
- `app/contact/page.tsx`
- `components/CTASection.tsx`

**What to change:**
```typescript
// Replace these placeholders:
Phone: "+1 (234) 567-890"
WhatsApp: "1234567890"
Email: "info@thetranquilite.com"
Address: "123 Serenity Lane, Paradise Valley, PV 12345"
```

### 2. Update Images

**Current images:** Placeholder images from Unsplash

**To replace:**
1. Add your images to the `public/` folder
2. Update image URLs in components:
   - `components/HeroSection.tsx`
   - `components/FeaturedRooms.tsx`
   - `components/GalleryGrid.tsx`
   - All page hero sections

**Example:**
```typescript
// Before
src="https://images.unsplash.com/photo-..."

// After
src="/images/your-image.jpg"
```

### 3. Update Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  luxury: {
    cream: '#FAF8F3',    // Light background
    beige: '#E8DCC4',    // Secondary background
    brown: '#8B7355',    // Body text
    olive: '#9CA986',    // Accent color
    gold: '#C9A961',     // Primary accent (buttons, highlights)
    dark: '#2C2416',     // Dark text
  },
}
```

### 4. Update Google Maps Location

In `app/contact/page.tsx`, replace the iframe src:

1. Go to [Google Maps](https://maps.google.com)
2. Search for your location
3. Click "Share" → "Embed a map"
4. Copy the iframe src URL
5. Replace the existing URL in the contact page

### 5. Update Metadata (SEO)

Edit `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: "Your Villa Name - Luxury Villa & Boutique Hotel",
  description: "Your custom description...",
  // ... update other fields
}
```

### 6. Add Your Logo

1. Create/add your logo to `public/logo.png`
2. Update `components/Navbar.tsx`:

```typescript
// Replace text logo with image
<Image src="/logo.png" alt="THE TRANQUILITÉ" width={200} height={60} />
```

### 7. Update Room Information

Edit `app/rooms/page.tsx`:

```typescript
const rooms = [
  {
    id: 1,
    name: "Your Room Name",
    description: "Your description...",
    maxGuests: 2,
    image: "/images/room1.jpg",
    features: ["Feature 1", "Feature 2", ...],
  },
  // ... add more rooms
];
```

## 🛠️ Available Commands

```bash
# Development
npm run dev          # Start development server (http://localhost:3000)

# Production
npm run build        # Build for production (creates 'out/' folder)
npm run start        # Start production server (after build)

# Code Quality
npm run lint         # Run ESLint to check code quality
```

## 🎯 Development Workflow

### Making Changes

1. **Edit files** in your code editor
2. **Save** the file
3. **Changes appear automatically** in the browser (hot reload)

### Testing Responsive Design

1. Open browser DevTools (F12)
2. Click device toolbar icon
3. Test different screen sizes:
   - Mobile: 375px, 414px
   - Tablet: 768px, 1024px
   - Desktop: 1440px, 1920px

### Adding New Pages

1. Create folder in `app/`: `app/new-page/`
2. Add `page.tsx` inside: `app/new-page/page.tsx`
3. Page is automatically available at `/new-page`

**Example:**
```typescript
// app/services/page.tsx
export default function ServicesPage() {
  return (
    <div>
      <h1>Our Services</h1>
      {/* Your content */}
    </div>
  );
}
```

4. Add link to navigation in `components/Navbar.tsx`

## 🐛 Troubleshooting

### Port 3000 Already in Use

```bash
# Kill the process using port 3000
# On Mac/Linux:
lsof -ti:3000 | xargs kill -9

# On Windows:
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# Or use a different port:
npm run dev -- -p 3001
```

### Module Not Found Errors

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors

```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

### Images Not Loading

1. Check image path is correct
2. Ensure images are in `public/` folder
3. Use absolute paths: `/images/photo.jpg`

### Styling Not Working

1. Check Tailwind classes are correct
2. Restart dev server: `Ctrl+C` then `npm run dev`
3. Clear browser cache

## 📱 Testing Checklist

Before deploying, test:

- [ ] All pages load without errors
- [ ] Navigation works on all pages
- [ ] Mobile menu opens and closes
- [ ] All links work (internal and external)
- [ ] WhatsApp link opens correctly
- [ ] Phone link works on mobile
- [ ] Email link opens email client
- [ ] Google Maps loads and is interactive
- [ ] Gallery lightbox works
- [ ] Images load properly
- [ ] Animations are smooth
- [ ] Responsive on mobile, tablet, desktop
- [ ] No console errors (F12 → Console)

## 🚀 Ready to Deploy?

Once you've customized everything and tested thoroughly:

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Check the `out/` folder** - this contains your static website

3. **Follow the deployment guide:** See `DEPLOYMENT.md`

## 💡 Tips for Success

1. **Start Small**: Customize one section at a time
2. **Test Often**: Check changes in the browser frequently
3. **Use Git**: Track your changes with version control
4. **Backup**: Keep copies of original files before major changes
5. **Mobile First**: Always test on mobile devices
6. **Optimize Images**: Compress images before adding them
7. **Keep it Simple**: Don't over-complicate the design

## 📚 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Documentation](https://react.dev)

## 🆘 Need Help?

If you encounter issues:

1. Check this guide thoroughly
2. Review error messages in terminal
3. Check browser console (F12)
4. Search the error message online
5. Check Next.js documentation

## 🎉 You're All Set!

Your luxury villa website is ready to be customized and deployed. Take your time, make it yours, and create something beautiful!

---

**Happy Building! 🏗️✨**
