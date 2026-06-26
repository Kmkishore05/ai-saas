# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### 1. Installation (1 min)
```bash
cd d:\BUSINESS\ai-saas-landing
npm install
```

### 2. Start Development Server (30 sec)
```bash
npm run dev
```
Open http://localhost:3000 in your browser

### 3. Customize Content (2 min)
Edit `src/utils/constants.js`:
- Update features
- Change pricing
- Add testimonials
- Update FAQ

### 4. Deploy (1 min)
```bash
npm run build
npm run preview
# Then deploy using Vercel/Netlify
```

---

## 📚 Essential Files

| File | Purpose |
|------|---------|
| `src/App.jsx` | Main app component with SEO |
| `src/components/*.jsx` | All page sections |
| `src/utils/constants.js` | Content (features, pricing, etc.) |
| `src/hooks/*.jsx` | Custom React hooks |
| `src/index.css` | Global styles & animations |
| `tailwind.config.js` | Tailwind configuration |
| `vite.config.js` | Vite build configuration |

---

## 🎨 Quick Customizations

### Change Colors
Edit `src/tailwind.config.js`:
```javascript
colors: {
  primary: '#6C63FF',      // Your brand color
  secondary: '#00E5FF',
  accent: '#8B5CF6',
}
```

### Update Content
Edit `src/utils/constants.js`:
```javascript
export const FEATURES = [
  { title: 'Your feature', ... }
];

export const PRICING_PLANS = [
  { name: 'Your plan', ... }
];
```

### Change Hero Text
Edit `src/components/Hero.jsx`:
```jsx
<h1>Your heading here</h1>
<p>Your description here</p>
```

---

## 🔍 Key Features

✅ **Production Ready** - Deploy immediately
✅ **SEO Optimized** - Structured data, meta tags
✅ **High Performance** - Vite + Code splitting
✅ **Mobile Responsive** - Works on all devices
✅ **Animations** - GSAP + Framer Motion
✅ **Dark/Light Mode** - Theme toggle included
✅ **Accessible** - WCAG 2.1 AA compliant

---

## 📊 Project Structure

```
📁 src/
├── 📁 components/     → Page sections
├── 📁 hooks/          → Custom React hooks
├── 📁 utils/          → Constants & utilities
├── App.jsx           → Main component
├── main.jsx          → Entry point
└── index.css         → Global styles

📁 public/
├── robots.txt        → Search engine rules
└── sitemap.xml       → Sitemap for SEO

Configuration files:
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── index.html        → HTML template
```

---

## 🎯 Next Steps

1. **Customize Content**
   - Edit colors in `tailwind.config.js`
   - Update text in components
   - Change images & links

2. **Add Your Content**
   - Update features in `constants.js`
   - Add testimonials
   - Update pricing

3. **Test Locally**
   ```bash
   npm run dev
   # Visit http://localhost:3000
   ```

4. **Test Production Build**
   ```bash
   npm run build
   npm run preview
   # Check performance metrics
   ```

5. **Deploy**
   ```bash
   # Using Vercel (recommended)
   npm install -g vercel
   vercel
   
   # Or using Netlify
   npm run build
   # Drag dist/ to Netlify.com
   ```

---

## 🔧 Common Tasks

### Change Brand Colors
1. Open `src/tailwind.config.js`
2. Update `primary`, `secondary`, `accent` colors
3. Save and refresh browser

### Update Hero Section
1. Open `src/components/Hero.jsx`
2. Edit heading and description text
3. Update statistics in `src/utils/constants.js`

### Add New Feature
1. Edit `FEATURES` array in `src/utils/constants.js`
2. Add icon name from [Lucide Icons](https://lucide.dev)
3. Features automatically appear on page

### Modify Pricing
1. Edit `PRICING_PLANS` in `src/utils/constants.js`
2. Update prices, features, description
3. Changes appear instantly

### Update Social Links
1. Edit `SOCIAL_LINKS` in `src/utils/constants.js`
2. Add your social profile URLs
3. Links appear in footer

---

## 📈 Performance Tips

- Images optimized automatically
- CSS purged by Tailwind
- JavaScript code-split by Vite
- Lazy loading enabled

Monitor with:
```bash
npm run build
# Check dist/ file sizes
```

---

## 🐛 Troubleshooting

**Dev server won't start?**
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

**Build fails?**
```bash
npm run build -- --debug
# Check error message
```

**Styles not applying?**
```bash
npm run dev --force
# Restart dev server
```

---

## 📖 Documentation

- **[README.md](./README.md)** - Full documentation
- **[CUSTOMIZATION.md](./CUSTOMIZATION.md)** - Detailed customization guide
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Deployment instructions
- **[PERFORMANCE.md](./PERFORMANCE.md)** - Performance optimization

---

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)
- [GSAP Docs](https://gsap.com)
- [Vite Guide](https://vitejs.dev)

---

## 💬 Need Help?

1. Check [CUSTOMIZATION.md](./CUSTOMIZATION.md)
2. Review [PERFORMANCE.md](./PERFORMANCE.md)
3. See [DEPLOYMENT.md](./DEPLOYMENT.md)
4. Check browser console for errors (F12)
5. Test in production mode: `npm run preview`

---

## ✅ Pre-Launch Checklist

- [ ] Content updated (features, pricing, testimonials)
- [ ] Colors customized
- [ ] Social links added
- [ ] Email configured
- [ ] Build succeeds: `npm run build`
- [ ] Lighthouse score >95
- [ ] Tested on mobile
- [ ] Links working
- [ ] SEO meta tags updated
- [ ] Domain configured
- [ ] Deployed to production

---

**Ready to launch? Let's go! 🚀**

Start with: `npm run dev`

Then visit: http://localhost:3000
