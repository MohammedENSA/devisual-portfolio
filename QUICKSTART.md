# 🚀 Quick Start Guide - DEVISUAL Portfolio

## First-Time Setup (5 minutes)

### Step 1: Install Node.js
If you don't have Node.js installed:
1. Download from [nodejs.org](https://nodejs.org)
2. Install the LTS version (18+)
3. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### Step 2: Open in VS Code
1. Open VS Code
2. File → Open Folder → Select `devisual-portfolio`
3. Open Terminal (View → Terminal or Ctrl+`)

### Step 3: Install Dependencies
In the VS Code terminal, run:
```bash
npm install
```
Wait for installation to complete (2-3 minutes).

### Step 4: Update Your Information
Open `src/data/content.ts` and update:

```typescript
// Line 77-86: Update your contact info
export const contactInfo = {
  whatsapp: '+1234567890',        // ← Your WhatsApp with country code
  email: 'hello@devisual.design',  // ← Your email
  social: {
    instagram: 'https://instagram.com/devisual',  // ← Your Instagram
    behance: 'https://behance.net/devisual',      // ← Your Behance
    dribbble: 'https://dribbble.com/devisual',    // ← Your Dribbble
    linkedin: 'https://linkedin.com/company/devisual' // ← Your LinkedIn
  }
}
```

### Step 5: Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 Customization

### Change Brand Color
`tailwind.config.js` - Line 13:
```javascript
500: '#f97316',  // Change to your color (hex code)
```

### Update Projects
`src/data/content.ts` - Lines 2-62:
```typescript
export const projects = [
  {
    id: 1,
    title: 'Your Project',           // ← Project name
    category: 'Branding',             // ← Category
    image: 'your-image-url',          // ← Image URL or path
    description: 'Your description'   // ← Short description
  },
  // Add more projects...
]
```

### Modify Services
`src/data/content.ts` - Lines 65-74:
Edit the services array to match your offerings.

## 📦 Building for Production

```bash
npm run build
```

Output will be in the `out/` folder.

## 🌐 Deploy to Vercel (FREE)

### Option A: GitHub + Vercel Dashboard (Easiest)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "My portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/devisual-portfolio.git
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import your repository
   - Click "Deploy"
   - Done! 🎉

### Option B: Vercel CLI (Quick)

```bash
npm i -g vercel
vercel login
vercel --prod
```

## 🔧 Common Issues

**Error: Module not found**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Port 3000 already in use**
```bash
# Kill the process or use different port
npm run dev -- -p 3001
```

**Build fails**
```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

## 📋 Checklist Before Deploy

- [ ] Updated WhatsApp number in `src/data/content.ts`
- [ ] Updated email in `src/data/content.ts`
- [ ] Updated social media links in `src/data/content.ts`
- [ ] Added your projects in `src/data/content.ts`
- [ ] Customized services if needed
- [ ] Changed brand color if desired
- [ ] Tested on mobile (Chrome DevTools → Toggle Device Toolbar)
- [ ] Ran `npm run build` successfully

## 💡 Tips

1. **Add Real Images**: Place images in `public/images/` folder
2. **Test Responsiveness**: Use Chrome DevTools (F12 → Toggle Device)
3. **SEO**: Update metadata in `src/app/layout.tsx`
4. **Performance**: Keep images under 500KB
5. **Analytics**: Add Google Analytics in `src/app/layout.tsx`

## 🆘 Need Help?

- **Next.js Docs**: [nextjs.org/docs](https://nextjs.org/docs)
- **Tailwind Docs**: [tailwindcss.com/docs](https://tailwindcss.com/docs)
- **Vercel Support**: [vercel.com/support](https://vercel.com/support)

## 🎯 What's Next?

1. Customize content
2. Add your projects and images
3. Test locally
4. Deploy to Vercel
5. Share your portfolio!

---

**You're all set! Happy building! 🚀**
