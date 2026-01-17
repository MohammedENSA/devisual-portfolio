# 📦 DEVISUAL Portfolio - Installation Instructions

## What You've Downloaded

You have received a complete, production-ready Next.js portfolio website. This is a compressed archive (`.tar.gz`) containing all necessary files.

## 🚀 Quick Installation (3 Steps)

### Step 1: Extract the Archive

**On Windows:**
1. Install [7-Zip](https://www.7-zip.org/) if you don't have it
2. Right-click `devisual-portfolio.tar.gz`
3. Select "7-Zip → Extract Here"
4. This creates a `devisual-portfolio` folder

**On Mac/Linux:**
```bash
tar -xzf devisual-portfolio.tar.gz
```

### Step 2: Open in VS Code

1. Download [VS Code](https://code.visualstudio.com/) if needed
2. Open VS Code
3. File → Open Folder
4. Select the `devisual-portfolio` folder
5. Open Terminal: View → Terminal (or Ctrl/Cmd + `)

### Step 3: Install & Run

In the VS Code terminal:
```bash
# Install dependencies (first time only, ~2-3 minutes)
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser!

## 📁 What's Inside

```
devisual-portfolio/
│
├── 📖 Documentation
│   ├── README.md              → Complete documentation
│   ├── QUICKSTART.md          → 5-minute setup guide
│   ├── PROJECT-OVERVIEW.md    → Detailed project breakdown
│   └── DEPLOYMENT-CHECKLIST.md → Pre-deployment checklist
│
├── ⚙️ Configuration
│   ├── package.json           → Dependencies
│   ├── next.config.js         → Next.js settings
│   ├── tailwind.config.js     → Styling configuration
│   └── tsconfig.json          → TypeScript settings
│
├── 💻 Source Code
│   └── src/
│       ├── app/               → Pages & layouts
│       ├── components/        → UI components (7 components)
│       └── data/              → Static content (EDIT THIS!)
│
└── 📦 Public Assets
    └── public/
        └── images/            → Add your images here
```

## 🎯 What To Do First

### 1. Update Your Information (5 minutes)

Edit **`src/data/content.ts`**:

```typescript
// Lines 77-86: Update these!
export const contactInfo = {
  whatsapp: '+1234567890',     // ← Your WhatsApp number
  email: 'your@email.com',     // ← Your email
  social: {
    instagram: 'https://instagram.com/yourhandle',  // ← Your links
    behance: 'https://behance.net/yourhandle',
    dribbble: 'https://dribbble.com/yourhandle',
    linkedin: 'https://linkedin.com/in/yourhandle'
  }
}
```

### 2. Add Your Projects (10 minutes)

Still in **`src/data/content.ts`**, update the `projects` array:

```typescript
export const projects = [
  {
    id: 1,
    title: 'Your Project Name',
    category: 'Branding',  // Branding, Logo Design, Social Media, etc.
    image: 'https://your-image-url.com/image.jpg',  // Or '/images/project1.jpg'
    description: 'Brief description of your project'
  },
  // Add 6-9 projects for best results
]
```

### 3. Test It Out

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) and see your changes!

## 🌐 Deploy to Vercel (FREE)

Once you're happy with your portfolio:

### Method 1: Vercel Dashboard (Easiest)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "My portfolio"
   git branch -M main
   # Create a new repo on GitHub, then:
   git remote add origin https://github.com/YOUR-USERNAME/devisual-portfolio.git
   git push -u origin main
   ```

2. **Deploy**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import your repository
   - Click "Deploy"
   - Done! 🎉

### Method 2: Vercel CLI (Quick)

```bash
npm i -g vercel
vercel login
vercel --prod
```

Your site is now live at `your-project.vercel.app`!

## 📚 Documentation Guide

| File | Purpose | When to Read |
|------|---------|--------------|
| **QUICKSTART.md** | 5-minute setup | Read FIRST |
| **README.md** | Full documentation | Reference guide |
| **PROJECT-OVERVIEW.md** | Technical details | Understanding the code |
| **DEPLOYMENT-CHECKLIST.md** | Pre-launch checklist | Before deploying |

## 🎨 Customization

### Change Brand Color

Edit **`tailwind.config.js`** (Line 13):
```javascript
500: '#f97316',  // Change to your hex color
```

### Change Fonts

Edit **`src/app/globals.css`** (Line 4):
```css
@import url('https://fonts.googleapis.com/css2?family=Your+Font&display=swap');
```

### Add Your Logo

Replace the logo in:
- `src/components/Navbar.tsx`
- `src/components/Footer.tsx`

## ⚙️ Available Commands

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server (after build)
npm start

# Check code quality
npm run lint
```

## 🆘 Troubleshooting

### "Module not found" error
```bash
rm -rf node_modules package-lock.json
npm install
```

### "Port 3000 already in use"
```bash
# Use a different port
npm run dev -- -p 3001
```

### Build fails
```bash
# Clear cache
rm -rf .next
npm run build
```

### Images don't show
- Check image paths in `src/data/content.ts`
- Ensure images are in `public/images/` OR use full URLs
- Verify external URLs are accessible

## 🎯 System Requirements

- **Node.js**: Version 18 or higher ([nodejs.org](https://nodejs.org))
- **npm**: Comes with Node.js
- **Editor**: VS Code recommended ([code.visualstudio.com](https://code.visualstudio.com))
- **Browser**: Modern browser (Chrome, Firefox, Safari, Edge)
- **Internet**: For installing dependencies

## 📊 What's Included

✅ Fully responsive design  
✅ SEO optimized  
✅ 100% static (no backend needed)  
✅ WhatsApp contact integration  
✅ Portfolio with filtering  
✅ 7 reusable components  
✅ Modern animations  
✅ Dark theme with orange accents  
✅ Production-ready code  
✅ Complete documentation  

## 🎓 Learning Resources

- **Next.js**: [nextjs.org/learn](https://nextjs.org/learn)
- **Tailwind CSS**: [tailwindcss.com/docs](https://tailwindcss.com/docs)
- **Vercel**: [vercel.com/docs](https://vercel.com/docs)
- **React**: [react.dev](https://react.dev)

## 📞 Need Help?

1. Read the documentation files (especially QUICKSTART.md)
2. Check the [Next.js documentation](https://nextjs.org/docs)
3. Search for your error message on Google
4. Ask in developer communities (Stack Overflow, Reddit)

## ✅ Next Steps

1. [ ] Extract the archive
2. [ ] Open in VS Code
3. [ ] Run `npm install`
4. [ ] Run `npm run dev`
5. [ ] Update contact info in `src/data/content.ts`
6. [ ] Add your projects
7. [ ] Customize colors (optional)
8. [ ] Test on mobile
9. [ ] Deploy to Vercel
10. [ ] Share your portfolio! 🎉

---

## 🎉 You're Ready!

This is a complete, professional portfolio website. All you need to do is:
1. Add your information
2. Add your projects  
3. Deploy

**The hard work is done. Now make it yours!**

---

**Built with Next.js 14 + TypeScript + Tailwind CSS**  
**Version 1.0 | January 2026**
