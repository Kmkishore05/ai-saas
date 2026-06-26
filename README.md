# AI SaaS Landing Page

A premium, production-ready AI SaaS landing page built with React, Tailwind CSS, Framer Motion, and GSAP. Designed to rival websites from companies like OpenAI, Vercel, Linear, and Stripe.

## 🌟 Features

- ✨ **Stunning Animations** - Powered by GSAP and Framer Motion
- 🎨 **Premium Design** - Glassmorphism, aurora gradients, and luxury aesthetic
- 🌓 **Dark/Light Mode** - Seamless theme switching
- 📱 **Fully Responsive** - Mobile-first design
- ⚡ **High Performance** - Optimized for Lighthouse scores >95
- ♿ **Accessible** - WCAG 2.1 AA compliant
- 🔍 **SEO Optimized** - Structured data, meta tags, sitemaps
- 🎯 **Conversion Focused** - Strategic CTAs and engagement elements

## 📋 Sections

- **Hero** - Eye-catching introduction with statistics
- **Features** - Bento grid layout with interactive cards
- **Pricing** - Monthly/yearly toggle with three tiers
- **Testimonials** - Animated carousel with customer reviews
- **FAQ** - Searchable accordion with smooth animations
- **CTA Banner** - Compelling call-to-action section
- **Footer** - Newsletter signup and company links

## 🛠 Tech Stack

- **React** - UI Framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - React animations
- **GSAP** - Advanced animations
- **Lucide React** - Icons
- **React Helmet** - SEO optimization
- **React Router** - Navigation (ready for multi-page)

## 📦 Installation

```bash
# Clone the repository
git clone <repository-url>
cd ai-saas-landing

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🚀 Getting Started

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── Features.jsx
│   ├── Pricing.jsx
│   ├── Testimonials.jsx
│   ├── FAQ.jsx
│   ├── CTABanner.jsx
│   ├── Footer.jsx
│   └── index.js
├── hooks/
│   ├── useTheme.jsx
│   ├── useScrollAnimation.js
│   ├── useMousePosition.js
│   └── index.js
├── utils/
│   ├── animations.js
│   ├── constants.js
│   └── index.js
├── App.jsx
├── index.css
└── main.jsx

public/
├── robots.txt
├── sitemap.xml
└── favicon.svg

index.html
tailwind.config.js
postcss.config.js
vite.config.js
```

## 🎨 Color Palette

### Dark Mode (Default)
- Background: `#050816`
- Cards: `#0F1729`
- Primary: `#6C63FF`
- Secondary: `#00E5FF`
- Accent: `#8B5CF6`

### Light Mode
- Background: `#F8FAFC`
- Cards: `#FFFFFF`
- Text: `#111827`

## 🔧 Customization

### Update Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  primary: '#6C63FF',
  secondary: '#00E5FF',
  accent: '#8B5CF6',
}
```

### Update Content

Edit `src/utils/constants.js` to customize:
- Features
- Pricing plans
- Testimonials
- FAQ
- Statistics
- Social links

### Add Navigation Links

Update `NAVIGATION` in `src/utils/constants.js`

## 📊 SEO Optimization

- ✅ Semantic HTML5
- ✅ Proper heading hierarchy
- ✅ Meta tags and Open Graph
- ✅ JSON-LD structured data
- ✅ Robots.txt and sitemap.xml
- ✅ Image alt text
- ✅ Fast loading (Code splitting)
- ✅ Mobile responsive
- ✅ Lazy loading

## 🎯 Performance Metrics

Target scores (Lighthouse):
- Performance: >95
- Accessibility: >95
- Best Practices: >95
- SEO: >95

## 🚀 Deployment

### Vercel (Recommended)

```bash
npm i -g vercel
vercel
```

### Netlify

```bash
npm run build
# Drag and drop dist/ folder to Netlify
```

### GitHub Pages

```bash
npm run build
# Push dist/ to gh-pages branch
```

## 📝 SEO Checklist

- [ ] Update meta descriptions
- [ ] Add canonical URLs
- [ ] Setup Google Analytics
- [ ] Submit sitemap to Google Search Console
- [ ] Configure robots.txt
- [ ] Test with Lighthouse
- [ ] Verify Core Web Vitals
- [ ] Setup email for newsletter
- [ ] Configure CTA links

## 🎬 Animation Features

- Text reveal animations
- Parallax scrolling
- Scroll-triggered animations
- Hover effects
- Stagger animations
- Gradient animations
- Glowing effects
- Particle effects

## ♿ Accessibility

- ARIA labels
- Keyboard navigation
- Focus states
- High contrast mode support
- Semantic HTML
- Screen reader friendly

## 📱 Mobile Responsiveness

- Mobile-first approach
- Touch-friendly buttons
- Optimized for all screen sizes
- Responsive images
- Mobile navigation drawer

## 🐛 Troubleshooting

### Animations not working

- Ensure GSAP and Framer Motion are installed
- Check if ScrollTrigger is registered
- Verify CSS animations are not disabled

### Styling issues

- Clear Tailwind cache: `npm run dev` (with `--force`)
- Rebuild Tailwind: `npm run build`
- Check for conflicting CSS

### Theme not persisting

- Check browser localStorage
- Verify `useTheme` hook is working
- Check browser console for errors

## 📚 Resources

- [Vite Documentation](https://vitejs.dev)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)
- [GSAP Documentation](https://gsap.com)
- [Lucide Icons](https://lucide.dev)

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For support, email support@aisaas.com or open an issue on GitHub.

---

Made with ❤️ by AI SaaS
