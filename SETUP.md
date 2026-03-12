# Quick Setup Guide

## 🚀 Getting Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Open in Browser
Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Customization Checklist

### Essential Updates

- [ ] Update player information in `lib/constants.ts`
  - Name, age, position
  - Performance stats
  - Career timeline
  - Match highlights

- [ ] Add your images to `public/` folder
  - Stadium background: `public/stadium-bg.jpg`
  - Highlight thumbnails: `public/highlights/`

- [ ] Update contact information
  - Email in `components/ContactSection.tsx`
  - Phone number in `components/ContactSection.tsx`
  - Social media links in `components/Footer.tsx`

- [ ] Update metadata in `app/layout.tsx`
  - Title and description
  - Keywords for SEO

### Optional Enhancements

- [ ] Connect contact form to email service (EmailJS, SendGrid, etc.)
- [ ] Add real video links to highlight sections
- [ ] Integrate analytics (Google Analytics, Vercel Analytics)
- [ ] Add more sections (Training, Achievements, etc.)
- [ ] Connect to a CMS for easy content updates

## 🎨 Color Customization

The portfolio uses a dark theme with red accent. To change colors:

**Primary Accent Color:** `#e11d48` (red)
- Find and replace in all component files
- Common locations: hover states, buttons, icons

**Background Colors:**
- `#0a0a0a` - Darkest sections
- `#111111` - Alternate sections
- `#000000` - Pure black

## 📱 Testing

### Desktop
- Chrome, Firefox, Safari, Edge
- Test all animations and hover effects

### Mobile
- Test responsive navigation menu
- Verify touch interactions
- Check text readability

### Performance
```bash
npm run build
npm start
```

Check Lighthouse scores for:
- Performance
- Accessibility
- Best Practices
- SEO

## 🚢 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

### Other Platforms
- Netlify: Connect GitHub repo
- AWS Amplify: Use AWS Console
- Railway: Deploy from GitHub

## 🐛 Troubleshooting

**Issue:** Animations not working
- Check if `framer-motion` is installed
- Verify component is client-side (`'use client'`)

**Issue:** Icons not showing
- Ensure `lucide-react` is installed
- Check import statements

**Issue:** Styles not applying
- Clear `.next` cache: `rm -rf .next`
- Restart dev server

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev/)

## 💡 Tips

1. Use real images for better visual impact
2. Add actual video links to highlights
3. Keep content updated regularly
4. Optimize images for web (WebP format)
5. Test on multiple devices before deploying
