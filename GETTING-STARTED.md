# Getting Started with THE TRANQUILITÉ

**Welcome!** This is your complete luxury villa website, ready to customize and deploy.

## 🎯 What You Have

A fully functional, production-ready Next.js website featuring:

✅ **5 Beautiful Pages**
- Home (with hero, rooms, amenities, CTA)
- About (villa story and philosophy)
- Rooms & Suites (6 luxury rooms)
- Gallery (masonry grid with lightbox)
- Contact (with Google Maps)

✅ **Modern Tech Stack**
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion animations
- Fully responsive design

✅ **Luxury Features**
- Smooth scroll animations
- Parallax effects
- Mobile-friendly navigation
- WhatsApp integration
- SEO optimized

## 🚀 Quick Start (3 Steps)

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

### 3. Open in Browser

Navigate to: **http://localhost:3000**

**That's it!** Your site is running locally. 🎉

## 📚 Documentation Files

Your project includes comprehensive guides:

| File | Purpose |
|------|---------|
| **README.md** | Project overview and features |
| **SETUP.md** | Detailed setup and customization guide |
| **DEPLOYMENT.md** | How to deploy to Netlify, Vercel, etc. |
| **CUSTOMIZATION-CHECKLIST.md** | Complete checklist for customization |
| **GETTING-STARTED.md** | This file - quick start guide |

## 🎨 First Steps to Customize

### Priority 1: Contact Information

Update these immediately:

1. **Phone Number**: Search for `+1 (234) 567-890` and replace everywhere
2. **WhatsApp**: Search for `1234567890` and replace with your number
3. **Email**: Search for `info@thetranquilite.com` and replace
4. **Address**: Update in footer and contact page

**Files to edit:**
- `components/Footer.tsx`
- `app/contact/page.tsx`
- `components/CTASection.tsx`

### Priority 2: Images

Replace placeholder images with your own:

1. Add your images to `public/images/` folder
2. Update image URLs in components
3. Optimize images before adding (compress to < 500KB each)

**Key images to replace:**
- Hero section background
- Room photos (6 rooms)
- Gallery images (15-30 photos)
- About page images

### Priority 3: Content

Customize the text content:

1. **Homepage**: Update hero text and introduction
2. **About**: Write your villa's unique story
3. **Rooms**: Add your actual room details
4. **Contact**: Update location and hours

## 🛠️ Development Commands

```bash
# Development
npm run dev          # Start dev server at http://localhost:3000

# Production
npm run build        # Build for production (creates 'out/' folder)

# Code Quality
npm run lint         # Check code quality
```

## 📱 Testing Your Site

### View on Different Devices

1. **Desktop**: Open http://localhost:3000 in your browser
2. **Mobile**: 
   - Open DevTools (F12)
   - Click device toolbar icon
   - Select a mobile device
3. **Tablet**: Same as mobile, select tablet size

### Test Checklist

- [ ] All pages load without errors
- [ ] Navigation works
- [ ] Mobile menu opens/closes
- [ ] Images load properly
- [ ] Animations are smooth
- [ ] Links work (especially WhatsApp and phone)

## 🎨 Customization Workflow

**Recommended order:**

1. **Update contact info** (15 minutes)
   - Phone, email, WhatsApp, address
   
2. **Replace images** (1-2 hours)
   - Hero, rooms, gallery, about
   
3. **Customize content** (2-3 hours)
   - Homepage, about, rooms descriptions
   
4. **Update branding** (30 minutes)
   - Colors, fonts, logo (optional)
   
5. **Configure Google Maps** (10 minutes)
   - Get embed code for your location
   
6. **Test thoroughly** (30 minutes)
   - All devices, all pages, all links
   
7. **Build and deploy** (30 minutes)
   - Follow DEPLOYMENT.md guide

**Total estimated time: 5-7 hours**

## 🎯 Project Structure (Simplified)

```
THE-TRANQUILITE/
│
├── app/                    # Pages
│   ├── page.tsx           # Home page
│   ├── about/             # About page
│   ├── rooms/             # Rooms page
│   ├── gallery/           # Gallery page
│   └── contact/           # Contact page
│
├── components/            # Reusable components
│   ├── Navbar.tsx        # Navigation
│   ├── Footer.tsx        # Footer
│   └── ...               # Other components
│
├── public/               # Static files (images, etc.)
│
└── Configuration files   # Next.js, Tailwind, TypeScript
```

## 🚀 Deployment (Quick Version)

### Option 1: Netlify (Easiest)

1. Build your site:
   ```bash
   npm run build
   ```

2. Go to [Netlify Drop](https://app.netlify.com/drop)

3. Drag and drop the `out/` folder

4. Done! Your site is live. 🎉

### Option 2: Vercel

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. Follow the prompts. Done!

**For detailed deployment instructions, see DEPLOYMENT.md**

## 💡 Pro Tips

1. **Start Small**: Customize one section at a time
2. **Save Often**: Use Git to track your changes
3. **Test Mobile**: Always check on mobile devices
4. **Optimize Images**: Compress before adding to project
5. **Use Checklist**: Follow CUSTOMIZATION-CHECKLIST.md
6. **Read Docs**: Each guide has detailed information

## 🐛 Common Issues & Solutions

### Issue: Port 3000 already in use

**Solution:**
```bash
# Use a different port
npm run dev -- -p 3001
```

### Issue: Changes not showing

**Solution:**
1. Save the file
2. Wait a few seconds for hot reload
3. Refresh browser if needed
4. Restart dev server if still not working

### Issue: Build fails

**Solution:**
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Issue: Images not loading

**Solution:**
1. Check image path is correct
2. Ensure image is in `public/` folder
3. Use absolute path: `/images/photo.jpg`

## 📞 Need Help?

1. **Check the guides**: README.md, SETUP.md, DEPLOYMENT.md
2. **Read error messages**: They usually tell you what's wrong
3. **Check browser console**: F12 → Console tab
4. **Search online**: Copy error message and search

## 🎓 Learning Resources

New to Next.js or React? These resources will help:

- [Next.js Tutorial](https://nextjs.org/learn) - Official Next.js tutorial
- [React Tutorial](https://react.dev/learn) - Learn React basics
- [Tailwind CSS Docs](https://tailwindcss.com/docs) - Styling reference
- [TypeScript Handbook](https://www.typescriptlang.org/docs/) - TypeScript guide

## ✅ Pre-Launch Checklist

Before deploying:

- [ ] All contact information updated
- [ ] All images replaced with your own
- [ ] All content customized
- [ ] Google Maps configured
- [ ] Site tested on mobile and desktop
- [ ] Build completes without errors
- [ ] All links work correctly

## 🎉 You're Ready!

Everything you need is here:

1. ✅ Complete, working website
2. ✅ Comprehensive documentation
3. ✅ Easy customization
4. ✅ Simple deployment

**Next Steps:**

1. Run `npm install` and `npm run dev`
2. Start customizing (follow CUSTOMIZATION-CHECKLIST.md)
3. Test thoroughly
4. Deploy (follow DEPLOYMENT.md)
5. Launch! 🚀

---

## 📋 Quick Reference

### Essential Commands
```bash
npm install              # Install dependencies
npm run dev             # Start development
npm run build           # Build for production
```

### Essential Files to Edit
```
components/Footer.tsx        # Contact info, social links
app/contact/page.tsx        # Contact page, map
components/CTASection.tsx   # WhatsApp CTA
app/rooms/page.tsx          # Room information
components/GalleryGrid.tsx  # Gallery images
```

### Essential URLs
```
Development: http://localhost:3000
Netlify: https://app.netlify.com
Vercel: https://vercel.com
```

---

**Ready to create something amazing? Let's go! 🌟**

*For detailed information, see the other documentation files.*
