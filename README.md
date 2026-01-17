# 🎨 DEVISUAL - Creative Design Agency Portfolio

A modern, professional static portfolio website built with Next.js 14, TypeScript, and Tailwind CSS.

![DEVISUAL](https://img.shields.io/badge/DEVISUAL-Portfolio-orange)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-cyan)

## ✨ Features

- **100% Static Site Generation (SSG)** - No backend required
- **Fully Responsive** - Works perfectly on mobile, tablet, and desktop
- **SEO Optimized** - Complete metadata and semantic HTML
- **Modern Animations** - Smooth transitions and hover effects
- **WhatsApp Integration** - Direct contact via WhatsApp
- **Dark Theme** - Professional dark design with orange accents
- **Fast Performance** - Optimized images and code splitting
- **Clean Code** - Well-structured, commented, and maintainable

## 📂 Project Structure

```
devisual-portfolio/
├── public/
│   └── images/          # Static images (add your images here)
├── src/
│   ├── app/
│   │   ├── globals.css  # Global styles and animations
│   │   ├── layout.tsx   # Root layout with metadata
│   │   └── page.tsx     # Main page component
│   ├── components/
│   │   ├── Navbar.tsx   # Navigation component
│   │   ├── Hero.tsx     # Hero section
│   │   ├── Services.tsx # Services section
│   │   ├── Portfolio.tsx# Portfolio grid
│   │   ├── About.tsx    # About section
│   │   ├── Contact.tsx  # Contact form
│   │   └── Footer.tsx   # Footer component
│   └── data/
│       └── content.ts   # Static data (projects, services, contact)
├── next.config.js       # Next.js configuration
├── tailwind.config.js   # Tailwind CSS configuration
├── tsconfig.json        # TypeScript configuration
└── package.json         # Dependencies

```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed on your machine
- npm or yarn package manager
- VS Code (recommended)

### Local Development

1. **Extract/Clone the project**
   ```bash
   # Navigate to the project folder
   cd devisual-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Update contact information**
   Edit `src/data/content.ts` and update:
   - WhatsApp number (replace `+1234567890` with your actual number)
   - Email address
   - Social media links

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
npm run build
# or
yarn build
```

This generates a static site in the `out/` folder.

## 🌐 Deploying to Vercel (Free)

Vercel is the easiest way to deploy your Next.js site. It's free for personal projects!

### Method 1: Deploy via Vercel Dashboard (Recommended)

1. **Create a Vercel account**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub, GitLab, or Bitbucket

2. **Push your code to GitHub**
   ```bash
   # Initialize git (if not already done)
   git init
   git add .
   git commit -m "Initial commit"
   
   # Create a new repository on GitHub and push
   git remote add origin https://github.com/yourusername/devisual-portfolio.git
   git push -u origin main
   ```

3. **Import project to Vercel**
   - Click "Add New Project" in Vercel dashboard
   - Select your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"

4. **Done!** Your site is live at `your-project.vercel.app`

### Method 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

## 📝 Customization Guide

### Update Your Content

1. **Contact Information** (`src/data/content.ts`)
   ```typescript
   export const contactInfo = {
     whatsapp: '+1234567890',  // Your WhatsApp number
     email: 'hello@devisual.design',  // Your email
     social: {
       instagram: 'https://instagram.com/yourhandle',
       // ... update other social links
     }
   }
   ```

2. **Projects** (`src/data/content.ts`)
   ```typescript
   export const projects = [
     {
       id: 1,
       title: 'Your Project Name',
       category: 'Branding',
       image: 'URL or /images/project1.jpg',
       description: 'Project description'
     },
     // Add more projects...
   ]
   ```

3. **Services** (`src/data/content.ts`)
   - Edit the `services` array to match your offerings

### Change Colors

Edit `tailwind.config.js`:
```javascript
colors: {
  primary: {
    500: '#f97316', // Change this to your brand color
  }
}
```

### Add Your Logo

Replace the logo component in `src/components/Navbar.tsx` and `src/components/Footer.tsx`:
```tsx
// Replace this section with your logo image
<Image 
  src="/images/logo.png" 
  alt="DEVISUAL" 
  width={40} 
  height={40} 
/>
```

### Update Images

1. Add your images to `public/images/`
2. Update image paths in `src/data/content.ts`

## 🎨 Design Features

- **Typography**: Syne (Display) + Space Mono (Mono)
- **Color Scheme**: Dark theme with vibrant orange accent
- **Animations**: Fade-in, slide-up, hover effects
- **Components**: Fully reusable and customizable

## 📱 Sections

1. **Hero** - Eye-catching introduction with CTA
2. **Services** - Grid of services offered
3. **Portfolio** - Filterable project gallery
4. **About** - Company story and values
5. **Contact** - Contact form with WhatsApp integration

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Google Fonts (Syne, Space Mono)
- **Deployment**: Vercel
- **Icons**: Heroicons (inline SVG)

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Support

If you need help or have questions:
- Open an issue on GitHub
- Contact via email
- Check Next.js documentation: [nextjs.org/docs](https://nextjs.org/docs)

## 🎯 Next Steps

1. Update all content with your actual information
2. Add your project images
3. Customize colors to match your brand
4. Test on different devices
5. Deploy to Vercel
6. Share your portfolio!

---

**Built with ❤️ using Next.js and Tailwind CSS**

## 📸 Screenshots

*(Add screenshots of your live site here after deployment)*

## 🔗 Live Demo

*(Add your Vercel deployment URL here)*

---

### Quick Deploy Button

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/devisual-portfolio)

