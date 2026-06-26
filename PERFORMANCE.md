# Performance & Optimization Guide

## 📊 Lighthouse Metrics Target

| Metric | Target | Current |
|--------|--------|---------|
| Performance | >95 | - |
| Accessibility | >95 | - |
| Best Practices | >95 | - |
| SEO | >95 | - |

## ⚡ Performance Optimization

### 1. Image Optimization

```jsx
// ❌ Bad - Large image files
<img src="/large-image.png" alt="..." />

// ✅ Good - Optimized with proper formats
<picture>
  <source srcSet="/image.webp" type="image/webp" />
  <img src="/image.jpg" alt="Description" loading="lazy" />
</picture>
```

**Tools:**
- TinyPNG/TinyJPG - Image compression
- ImageOptim - Local optimization
- SVGO - SVG optimization
- WebP conversion - Better compression

### 2. Code Splitting

Already configured in `vite.config.js`:

```javascript
// Automatically splits into chunks
manualChunks: {
  'gsap': ['gsap'],           // ~50KB
  'framer': ['framer-motion'], // ~60KB
  'lucide': ['lucide-react'],  // ~80KB
}
```

**Bundle Analysis:**
```bash
npm install -D rollup-plugin-visualizer
# Then check dist folder for stats
```

### 3. Lazy Loading

```jsx
import { Suspense, lazy } from 'react';

// Lazy load non-critical components
const Features = lazy(() => import('./components/Features'));

export default function App() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Features />
    </Suspense>
  );
}
```

### 4. CSS Optimization

```css
/* ✅ Tailwind purges unused CSS automatically */
/* Only includes classes used in your code */

/* ❌ Don't use dynamic class names */
className={`text-${color}-500`} // Won't be purged

/* ✅ Use static class names */
const colorClasses = {
  primary: 'text-primary',
  secondary: 'text-secondary',
};
className={colorClasses[color]}
```

### 5. Animation Performance

```jsx
// ✅ Use will-change for animated elements
<motion.div
  className="will-change-transform"
  animate={{ x: 100 }}
/>

// ✅ Reduce particle count on mobile
const particleCount = isMobile ? 20 : 50;

// ✅ Use requestAnimationFrame
useEffect(() => {
  let animationId;
  const animate = () => {
    // Animation logic
    animationId = requestAnimationFrame(animate);
  };
  animate();
  
  return () => cancelAnimationFrame(animationId);
}, []);
```

### 6. Font Optimization

```html
<!-- Preload critical fonts -->
<link
  rel="preload"
  href="/fonts/sans.woff2"
  as="font"
  type="font/woff2"
  crossorigin
/>

<!-- Font display strategy -->
<style>
  @font-face {
    font-display: swap; /* Prevents FOIT/FOUT */
  }
</style>
```

### 7. JavaScript Optimization

```jsx
// ✅ Memoize expensive computations
const MemoizedComponent = memo(function Component({ data }) {
  return <div>{data}</div>;
});

// ✅ Use useCallback for stable function references
const handleClick = useCallback(() => {
  console.log('clicked');
}, []);

// ✅ Debounce event handlers
const handleScroll = debounce(() => {
  // Handle scroll
}, 100);
```

### 8. Network Performance

```javascript
// ✅ Preconnect to external domains
<link rel="preconnect" href="https://cdn.example.com" />
<link rel="dns-prefetch" href="https://api.example.com" />

// ✅ Prefetch resources
<link rel="prefetch" href="/next-page" />

// ✅ Preload critical resources
<link rel="preload" href="/critical.js" as="script" />
```

## 🎨 Core Web Vitals

### LCP (Largest Contentful Paint)
- Target: <2.5s
- Optimize: Remove render-blocking resources

### FID (First Input Delay)
- Target: <100ms
- Optimize: Reduce JavaScript execution

### CLS (Cumulative Layout Shift)
- Target: <0.1
- Optimize: Avoid layout thrashing

## 🔍 Monitoring & Testing

### Local Testing

```bash
# Run production build locally
npm run build
npm run preview

# Open DevTools (F12) and check:
# - Network tab for file sizes
# - Performance tab for bottlenecks
# - Lighthouse for scores
```

### PageSpeed Insights

```bash
# Online testing: https://pagespeed.web.dev
# Enter your production URL
# Review recommendations
```

### WebPageTest

```bash
# Free testing: https://webpagetest.org
# More detailed waterfall analysis
# Multiple run options
```

## 🚀 Advanced Optimizations

### Service Worker

```javascript
// Enable offline functionality
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js');
}
```

### Resource Hints

```html
<!-- Prefetch DNS -->
<link rel="dns-prefetch" href="//cdn.example.com" />

<!-- Preconnect for critical resources -->
<link rel="preconnect" href="https://fonts.googleapis.com" />

<!-- Prefetch next page -->
<link rel="prefetch" href="/features" />

<!-- Prerender full page -->
<link rel="prerender" href="/next-page" />
```

### Compression

```javascript
// Vite automatically gzips output
// Configure in vite.config.js for Brotli:

import viteCompression from 'vite-plugin-compression';

export default {
  plugins: [
    viteCompression({
      verbose: true,
      disable: false,
      threshold: 10240,
      algorithm: 'brotliCompress',
      ext: '.br',
    })
  ]
}
```

## 📋 Performance Checklist

- [ ] Images optimized (<100KB each)
- [ ] CSS minified and purged
- [ ] JavaScript split into chunks
- [ ] Lazy loading implemented
- [ ] Code splitting enabled
- [ ] Font loading optimized
- [ ] External scripts deferred
- [ ] Compression enabled
- [ ] Cache headers configured
- [ ] CDN configured
- [ ] Monitoring enabled
- [ ] Error tracking setup

## 🎯 Quick Win Optimizations

1. **Compress Images** (5-10% improvement)
   ```bash
   # Use TinyPNG or ImageOptim
   ```

2. **Remove Unused CSS** (10-20% improvement)
   ```bash
   # Tailwind does this automatically
   ```

3. **Enable Compression** (50-60% improvement)
   ```bash
   # Configure on hosting provider
   ```

4. **Add Caching Headers** (First visit improves after repeat)
   ```
   Cache-Control: public, max-age=31536000
   ```

5. **Lazy Load Below-Fold Content** (20-30% improvement)
   ```jsx
   <img loading="lazy" src="..." />
   ```

## 🔗 Performance Resources

- [Web Vitals Guide](https://web.dev/vitals/)
- [Lighthouse Docs](https://developers.google.com/web/tools/lighthouse)
- [Vite Performance](https://vitejs.dev/guide/performance.html)
- [React Performance](https://react.dev/reference/react/Profiler)
- [CSS Tricks Performance](https://css-tricks.com/)

---

Remember: Performance is a feature. Measure, optimize, monitor, repeat.
