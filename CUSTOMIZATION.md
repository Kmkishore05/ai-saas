# Customization Guide

## 🎨 Colors & Theme

### Update Color Palette

Edit `src/tailwind.config.js`:

```javascript
export default {
  theme: {
    extend: {
      colors: {
        primary: '#6C63FF',      // Main brand color
        secondary: '#00E5FF',    // Accent color
        accent: '#8B5CF6',       // Tertiary color
      },
    },
  },
}
```

### CSS Variables for Dynamic Theming

Add to `src/index.css`:

```css
:root {
  --color-primary: #6C63FF;
  --color-secondary: #00E5FF;
  --color-accent: #8B5CF6;
}

.primary-glow {
  box-shadow: 0 0 20px var(--color-primary);
}
```

### Update Global Gradients

Edit `src/index.css`:

```css
.gradient-text {
  background: linear-gradient(
    to right,
    var(--color-primary),
    var(--color-accent),
    var(--color-secondary)
  );
}
```

## 📝 Content Updates

### Update Hero Section

Edit `src/utils/constants.js`:

```javascript
// Change statistics
export const STATS = [
  { label: 'Custom Label', value: 1000000, suffix: '+' },
  // Add more stats
];

// Update company logos
export const COMPANIES = [
  'Your Company 1',
  'Your Company 2',
  // Add more
];
```

Edit component text directly in `src/components/Hero.jsx`:

```jsx
<h1>Your custom heading here</h1>
<p>Your custom subtitle here</p>
```

### Update Features

Edit `src/utils/constants.js`:

```javascript
export const FEATURES = [
  {
    id: 1,
    title: 'Your Feature',
    description: 'Your description',
    icon: 'Zap', // Lucide icon name
  },
  // Add more features
];
```

View all available icons: [Lucide Icons](https://lucide.dev)

### Update Pricing

Edit `src/utils/constants.js`:

```javascript
export const PRICING_PLANS = [
  {
    id: 1,
    name: 'Custom Plan Name',
    monthlyPrice: 99,
    yearlyPrice: 990,
    description: 'Plan description',
    features: [
      'Feature 1',
      'Feature 2',
    ],
    cta: 'Get Started',
    popular: false,
  },
];
```

### Update Testimonials

Edit `src/utils/constants.js`:

```javascript
export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Customer Name',
    role: 'Position at Company',
    image: 'https://your-image-url.jpg',
    content: 'Their testimonial text',
    rating: 5,
  },
];
```

### Update FAQ

Edit `src/utils/constants.js`:

```javascript
export const FAQ = [
  {
    id: 1,
    question: 'Your question here?',
    answer: 'Your answer here',
  },
];
```

## 🔗 Links & Navigation

### Update Navigation Links

Edit `src/utils/constants.js`:

```javascript
export const NAVIGATION = [
  { name: 'Custom', href: '#custom' },
  { name: 'Section', href: '#section' },
];
```

### Add New Pages

1. Create new component in `src/components/`:
   ```jsx
   export const NewPage = () => {
     return <div>Page content</div>;
   };
   ```

2. Add route in `src/App.jsx`:
   ```jsx
   import { NewPage } from './components/NewPage';
   
   <Route path="/new-page" element={<NewPage />} />
   ```

3. Update navigation link

## 👥 Social Media Links

Edit `src/utils/constants.js`:

```javascript
export const SOCIAL_LINKS = [
  { name: 'Twitter', url: 'https://twitter.com/yourhandle', icon: 'Twitter' },
  { name: 'LinkedIn', url: 'https://linkedin.com/company/yourco', icon: 'Linkedin' },
  { name: 'GitHub', url: 'https://github.com/yourrepo', icon: 'Github' },
  { name: 'Discord', url: 'https://discord.gg/yourserver', icon: 'MessageCircle' },
];
```

## 🎨 Typography & Fonts

### Add Custom Font

1. Add to `index.html`:
   ```html
   <link href="https://fonts.googleapis.com/css2?family=YOUR_FONT&display=swap" rel="stylesheet" />
   ```

2. Update `src/tailwind.config.js`:
   ```javascript
   theme: {
     fontFamily: {
       sans: ['Your Font', 'sans-serif'],
     },
   }
   ```

### Update Font Sizes

Edit `src/tailwind.config.js`:

```javascript
fontSize: {
  'xs': '0.75rem',
  'sm': '0.875rem',
  'base': '1rem',
  'lg': '1.125rem',
  'xl': '1.25rem',
  '7xl': '5rem', // Custom large size
}
```

## 🎬 Animations

### Adjust Animation Timing

Edit `src/utils/animations.js`:

```javascript
// Change animation duration
gsap.to(element, {
  opacity: 1,
  duration: 0.6, // Change this value
});
```

### Disable Animations for Performance

Edit `src/tailwind.config.js`:

```javascript
animation: {
  'pulse-glow': 'none', // Disable
  'float': 'float 6s ease-in-out infinite',
}
```

### Add New Animations

```css
@keyframes customAnimation {
  0% {
    opacity: 0;
    transform: translateY(20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-custom {
  animation: customAnimation 0.6s ease-out;
}
```

## 📧 Contact & Email

### Update Contact Email

1. **FAQ Section** - Edit in `src/components/FAQ.jsx`:
   ```jsx
   <a href="mailto:your-email@domain.com">
   ```

2. **Footer Links** - Update footer links object

### Newsletter Signup

Edit `src/components/Footer.jsx` to handle email submission:

```jsx
const handleNewsletterSubmit = async (email) => {
  // Add your email service API here
  // Example: Mailchimp, SendGrid, etc.
};
```

## 🔐 Security & Privacy

### Privacy Policy Page

1. Create `src/pages/Privacy.jsx`
2. Add route to `src/App.jsx`
3. Update footer link

### Terms of Service Page

1. Create `src/pages/Terms.jsx`
2. Add route to `src/App.jsx`
3. Update footer link

### Cookie Consent

Add before closing `</body>` in `index.html`:

```html
<script>
  // Your cookie consent script
</script>
```

## 🎯 SEO Updates

### Update Meta Tags

Edit `src/App.jsx`:

```jsx
<Helmet>
  <title>Your Custom Title</title>
  <meta name="description" content="Your description" />
  <meta name="keywords" content="your, keywords" />
</Helmet>
```

### Update Schema Data

Edit `src/App.jsx`:

```jsx
<script type="application/ld+json">
{JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Your Company',
  url: 'https://yoursite.com',
})}
</script>
```

### Update robots.txt

Edit `public/robots.txt`:

```
User-agent: *
Allow: /
Sitemap: https://yoursite.com/sitemap.xml
```

### Update sitemap.xml

Edit `public/sitemap.xml` with your URLs

## 📱 Responsive Design

### Test on Mobile

```bash
npm run dev
# Then open http://localhost:3000 on phone
# Or use DevTools mobile emulation (F12)
```

### Adjust Breakpoints

Edit `src/tailwind.config.js`:

```javascript
screens: {
  'sm': '640px',
  'md': '768px',
  'lg': '1024px',
  'xl': '1280px',
  '2xl': '1536px',
}
```

## 🚀 Add New Sections

### Create New Section

1. Create component file:
   ```jsx
   // src/components/NewSection.jsx
   export const NewSection = () => {
     return (
       <section className="py-20">
         {/* Your content */}
       </section>
     );
   };
   ```

2. Export from `src/components/index.js`:
   ```jsx
   export { NewSection } from './NewSection';
   ```

3. Import in `src/App.jsx`:
   ```jsx
   import { NewSection } from './components';
   ```

4. Add to layout:
   ```jsx
   <NewSection />
   ```

## 🔄 Forms & CTA

### Update Button Text

Find buttons in components and update text:

```jsx
<button>Your Custom Text</button>
```

### Add Form Handling

```jsx
const [formData, setFormData] = useState({
  email: '',
  message: '',
});

const handleSubmit = async (e) => {
  e.preventDefault();
  // Send to your backend/email service
};

<form onSubmit={handleSubmit}>
  {/* Form fields */}
</form>
```

## 🎯 Quick Customization Checklist

- [ ] Update company name/logo
- [ ] Change color palette
- [ ] Update hero heading/subheading
- [ ] Customize features list
- [ ] Update pricing plans
- [ ] Replace testimonials
- [ ] Update FAQ questions/answers
- [ ] Change social media links
- [ ] Update contact email
- [ ] Update meta tags for SEO
- [ ] Test on mobile
- [ ] Run Lighthouse audit

## 📚 Component API Reference

### useTheme Hook
```jsx
const { isDark, toggleTheme } = useTheme();
```

### useScrollAnimation Hook
```jsx
const ref = useScrollAnimation();
<div ref={ref}>Content</div>
```

### useMousePosition Hook
```jsx
const { x, y, isClient } = useMousePosition();
```

## 🆘 Common Issues

### Styling not applying
- Check Tailwind config is correct
- Clear cache: `npm run dev --force`
- Restart dev server

### Images not showing
- Check image paths are correct
- Use absolute paths: `/images/filename`
- Check file exists in `public/`

### Animations not working
- Ensure GSAP and Framer Motion installed
- Check ScrollTrigger is registered
- Check component has `ref` prop

---

For more help, check the main [README.md](./README.md)
