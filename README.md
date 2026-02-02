# THE TRANQUILITÉ - Luxury Villa Website

A stunning, production-ready Next.js 14 website for a luxury villa/boutique hotel. Built with modern web technologies and designed with a focus on elegance, tranquility, and high-end user experience.

![THE TRANQUILITÉ](https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80)

## 🌟 Features

- **Modern Tech Stack**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Smooth Animations**: Framer Motion for cinematic transitions and scroll animations
- **Fully Responsive**: Optimized for mobile, tablet, and desktop devices
- **Static Export Ready**: Configured for easy deployment to Netlify or any static hosting
- **SEO Optimized**: Comprehensive metadata and semantic HTML structure
- **Luxury Design**: Calm color palette with warm whites, beige, olive green, and gold accents
- **Performance Focused**: Optimized images, lazy loading, and efficient animations

## 🎨 Design Philosophy

THE TRANQUILITÉ embodies:
- **Tranquility**: Peaceful, calm aesthetics with smooth animations
- **Luxury**: High-end design with premium typography and elegant layouts
- **Nature**: Organic color palette and natural imagery
- **Simplicity**: Clean, uncluttered interfaces that let content breathe

## 📁 Project Structure

```
THE-TRANQUILITE/
├── app/
│   ├── about/
│   │   └── page.tsx          # About page
│   ├── contact/
│   │   └── page.tsx          # Contact page with map
│   ├── gallery/
│   │   └── page.tsx          # Image gallery
│   ├── rooms/
│   │   └── page.tsx          # Rooms & suites listing
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout with fonts
│   └── page.tsx              # Home page
├── components/
│   ├── Navbar.tsx            # Navigation with scroll effects
│   ├── Footer.tsx            # Footer with links and social
│   ├── HeroSection.tsx       # Fullscreen hero with animations
│   ├── IntroSection.tsx      # Introduction section
│   ├── FeaturedRooms.tsx     # Featured rooms showcase
│   ├── AmenitiesSection.tsx  # Amenities grid
│   ├── ShowcaseSection.tsx   # Image showcase
│   ├── CTASection.tsx        # Call-to-action section
│   ├── RoomCard.tsx          # Reusable room card
│   ├── GalleryGrid.tsx       # Masonry gallery with lightbox
│   └── AnimatedSection.tsx   # Reusable animated wrapper
├── public/                   # Static assets
├── next.config.js            # Next.js configuration
├── tailwind.config.ts        # Tailwind CSS configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. **Install dependencies:**

```bash
npm install
```

2. **Run the development server:**

```bash
npm run dev
```

3. **Open your browser:**

Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Build & Deploy

### Build for Production

```bash
npm run build
```

This creates an optimized static export in the `out/` directory.

### Deploy to Netlify

1. **Connect your repository** to Netlify
2. **Build settings:**
   - Build command: `npm run build`
   - Publish directory: `out`
3. **Deploy!**

Alternatively, drag and drop the `out/` folder to Netlify's dashboard.

## 🎨 Customization Guide

### Colors

Edit `tailwind.config.ts` to customize the color palette:

```typescript
colors: {
  luxury: {
    cream: '#FAF8F3',    // Background
    beige: '#E8DCC4',    // Secondary background
    brown: '#8B7355',    // Text
    olive: '#9CA986',    // Accent
    gold: '#C9A961',     // Primary accent
    dark: '#2C2416',     // Dark text
  },
}
```

### Fonts

The project uses Google Fonts:
- **Headings**: Playfair Display (serif)
- **Body**: Poppins (sans-serif)

Change fonts in `app/layout.tsx`.

### Images

Replace placeholder images with your own:
- Use high-quality images (1920x1080 or higher)
- Optimize images before uploading
- Update image URLs in component files

### Contact Information

Update contact details in:
- `components/Footer.tsx`
- `app/contact/page.tsx`
- `components/CTASection.tsx`

Replace:
- Phone: `+1 (234) 567-890`
- WhatsApp: `1234567890`
- Email: `info@thetranquilite.com`
- Address: Update in contact page

### Google Maps

Replace the map embed URL in `app/contact/page.tsx` with your location:
1. Go to [Google Maps](https://maps.google.com)
2. Find your location
3. Click "Share" → "Embed a map"
4. Copy the iframe src URL

## 🎭 Pages Overview

### Home (`/`)
- Fullscreen hero with animated text
- Luxury introduction
- Featured rooms showcase
- Amenities grid with icons
- Image showcase section
- WhatsApp CTA

### About (`/about`)
- Villa story and philosophy
- Image + text split sections
- Core values showcase
- Scroll-triggered animations

### Rooms (`/rooms`)
- 6 luxury room cards
- Detailed descriptions
- Guest capacity
- Room features
- Amenities list

### Gallery (`/gallery`)
- Masonry-style grid
- Lightbox modal
- Image navigation
- Smooth animations

### Contact (`/contact`)
- Contact information cards
- Google Maps embed
- WhatsApp integration
- Phone and email links

## 🎬 Animation Features

- **Hero**: Slow zoom parallax effect
- **Navbar**: Transparent → solid on scroll with blur
- **Sections**: Fade + slide up on scroll
- **Cards**: Hover lift and scale effects
- **Images**: Zoom on hover
- **Gallery**: Lightbox with smooth transitions
- **Mobile Menu**: Slide-in animation

## 🔧 Technologies Used

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Playfair Display, Poppins)
- **Images**: Unsplash (placeholder)

## 📱 Responsive Design

- **Mobile**: < 768px - Single column, mobile menu
- **Tablet**: 768px - 1024px - Two columns
- **Desktop**: > 1024px - Full layout with three columns

## ⚡ Performance Optimization

- Static site generation (SSG)
- Optimized images with Next.js Image
- Lazy loading for images
- Efficient animations with Framer Motion
- Minimal JavaScript bundle
- CSS optimization with Tailwind

## 🔐 SEO Features

- Semantic HTML structure
- Meta tags for social sharing
- Open Graph tags
- Twitter Card tags
- Descriptive alt texts
- Clean URL structure
- Mobile-friendly design

## 📄 License

This project is created for THE TRANQUILITÉ. All rights reserved.

## 🤝 Support

For questions or support, contact:
- Email: info@thetranquilite.com
- Phone: +1 (234) 567-890
- WhatsApp: [Chat with us](https://wa.me/1234567890)

---

**Built with ❤️ for luxury hospitality**
