# Setup Instructions for Elevique Next.js Project

## Prerequisites
- Node.js 18.17 or later
- npm, yarn, or pnpm package manager

## Installation Steps

1. **Extract the ZIP file**
   ```bash
   unzip elevique-nextjs-project.zip
   cd elevique-nextjs-project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Replace the logo (IMPORTANT)**
   - Replace `/public/elevique-logo.png` with your actual logo
   - The current logo is a placeholder generated image
   - Recommended dimensions: 180x50 pixels
   - Format: PNG with transparency support

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   - Navigate to `http://localhost:3000`
   - You should see the Elevique website with animated background

## Features Included

✅ Next.js 14 with App Router
✅ TypeScript configuration
✅ Tailwind CSS with custom animations
✅ Framer Motion for smooth animations
✅ React Icons for social media
✅ @tailwindcss/typography for rich text
✅ Responsive design
✅ Custom animated gradient background
✅ API integration setup
✅ Proper SEO metadata
✅ Production-ready configuration

## Customization

- **Colors**: Modify the color scheme in `tailwind.config.ts`
- **Animations**: Adjust animations in `app/globals.css`
- **Content**: The page fetches data from WordPress API
- **Social Links**: Update social links in the `SocialSidebar` component

## Build for Production

```bash
npm run build
npm start
```

## Deploy

The project is ready for deployment on Vercel, Netlify, or any Node.js hosting platform.

For Vercel:
```bash
npm install -g vercel
vercel --prod
```

## Support

If you need help with customization or deployment, please refer to:
- Next.js Documentation: https://nextjs.org/docs
- Tailwind CSS Documentation: https://tailwindcss.com/docs
- Framer Motion Documentation: https://www.framer.com/motion/
