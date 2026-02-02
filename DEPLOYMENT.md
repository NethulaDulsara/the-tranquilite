# Deployment Guide - THE TRANQUILITÉ

This guide covers deploying your luxury villa website to various hosting platforms.

## 🚀 Quick Deploy to Netlify (Recommended)

### Method 1: Drag & Drop (Easiest)

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Locate the output:**
   - The static files are in the `out/` directory

3. **Deploy to Netlify:**
   - Go to [Netlify Drop](https://app.netlify.com/drop)
   - Drag and drop the `out/` folder
   - Your site is live! 🎉

### Method 2: Git Integration (Recommended for updates)

1. **Initialize Git (if not already):**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: THE TRANQUILITÉ luxury villa website"
   ```

2. **Push to GitHub:**
   ```bash
   git remote add origin YOUR_GITHUB_REPO_URL
   git branch -M main
   git push -u origin main
   ```

3. **Connect to Netlify:**
   - Go to [Netlify](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Choose GitHub and select your repository
   - Configure build settings:
     - **Build command:** `npm run build`
     - **Publish directory:** `out`
   - Click "Deploy site"

4. **Custom Domain (Optional):**
   - Go to Site settings → Domain management
   - Add your custom domain (e.g., thetranquilite.com)
   - Update DNS records as instructed

## 🌐 Deploy to Vercel

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

3. **Follow the prompts:**
   - Link to existing project or create new
   - Vercel auto-detects Next.js settings
   - Your site is deployed!

## 📦 Deploy to GitHub Pages

1. **Update `next.config.js`:**
   ```javascript
   const nextConfig = {
     output: 'export',
     basePath: '/your-repo-name',
     images: {
       unoptimized: true,
     },
   }
   ```

2. **Build:**
   ```bash
   npm run build
   ```

3. **Deploy:**
   ```bash
   # Install gh-pages
   npm install --save-dev gh-pages
   
   # Add to package.json scripts:
   "deploy": "gh-pages -d out"
   
   # Deploy
   npm run deploy
   ```

## 🔧 Environment Variables

If you add any environment variables in the future:

### Netlify
1. Go to Site settings → Environment variables
2. Add your variables
3. Redeploy

### Vercel
1. Go to Project settings → Environment Variables
2. Add your variables
3. Redeploy

## ✅ Pre-Deployment Checklist

Before deploying, ensure you've customized:

- [ ] Contact information (phone, email, WhatsApp)
- [ ] Google Maps location
- [ ] Social media links
- [ ] Images (replace Unsplash placeholders with your own)
- [ ] Meta descriptions and SEO content
- [ ] Favicon (add to `public/` folder)
- [ ] Domain name in metadata

## 🎨 Custom Domain Setup

### Netlify

1. **Add Domain:**
   - Site settings → Domain management
   - Add custom domain

2. **Configure DNS:**
   - Add A record: `75.2.60.5`
   - Add CNAME: `www` → `your-site.netlify.app`

3. **Enable HTTPS:**
   - Automatically handled by Netlify

### Vercel

1. **Add Domain:**
   - Project settings → Domains
   - Add your domain

2. **Configure DNS:**
   - Follow Vercel's instructions
   - Add provided DNS records

## 🔍 SEO Setup After Deployment

1. **Google Search Console:**
   - Add your site
   - Submit sitemap: `https://yourdomain.com/sitemap.xml`

2. **Google Analytics (Optional):**
   - Create GA4 property
   - Add tracking code to `app/layout.tsx`

3. **Social Media:**
   - Update Open Graph images
   - Test with [Facebook Debugger](https://developers.facebook.com/tools/debug/)
   - Test with [Twitter Card Validator](https://cards-dev.twitter.com/validator)

## 📊 Performance Optimization

After deployment, check:

1. **Lighthouse Score:**
   - Open DevTools → Lighthouse
   - Run audit
   - Aim for 90+ in all categories

2. **PageSpeed Insights:**
   - Visit [PageSpeed Insights](https://pagespeed.web.dev/)
   - Enter your URL
   - Follow recommendations

## 🐛 Troubleshooting

### Build Fails

**Issue:** Build command fails
**Solution:** 
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run build
```

### Images Not Loading

**Issue:** Images don't appear after deployment
**Solution:** Ensure `images.unoptimized: true` in `next.config.js`

### 404 on Refresh

**Issue:** Page refresh returns 404
**Solution:** Add `_redirects` file to `public/`:
```
/*    /index.html   200
```

### Slow Loading

**Issue:** Site loads slowly
**Solution:**
- Optimize images (use WebP format)
- Enable CDN (automatic on Netlify/Vercel)
- Reduce animation complexity if needed

## 🔄 Continuous Deployment

Once connected to Git:

1. **Make changes** to your code
2. **Commit and push:**
   ```bash
   git add .
   git commit -m "Update: description of changes"
   git push
   ```
3. **Automatic deployment** triggers
4. **Live in ~2 minutes** ⚡

## 📱 Mobile Testing

After deployment, test on:
- iPhone (Safari)
- Android (Chrome)
- iPad (Safari)
- Various screen sizes

Use browser DevTools device emulation for quick testing.

## 🎉 Launch Checklist

- [ ] All pages load correctly
- [ ] All links work
- [ ] Contact forms/WhatsApp links functional
- [ ] Images load properly
- [ ] Mobile responsive
- [ ] Fast loading (< 3 seconds)
- [ ] SEO metadata correct
- [ ] SSL certificate active (HTTPS)
- [ ] Custom domain configured
- [ ] Analytics tracking (if added)
- [ ] Social media links work

## 📞 Support

If you encounter issues:
1. Check build logs in your hosting dashboard
2. Review Next.js documentation
3. Check browser console for errors

---

**Ready to go live? Deploy with confidence! 🚀**
