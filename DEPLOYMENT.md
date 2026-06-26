# AI SaaS Landing Page - Deployment Guide

## 🚀 Production Deployment

### Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Configure**
   - Connect your GitHub repository
   - Vercel will auto-detect Vite
   - Set environment variables if needed
   - Deploy with one click

### Netlify

1. **Build locally first**
   ```bash
   npm run build
   ```

2. **Deploy via CLI**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod --dir=dist
   ```

3. **Or drag and drop**
   - Go to Netlify.com
   - Drag the `dist/` folder to the deploy area

### Docker

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine as builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
```

Build and run:
```bash
docker build -t ai-saas-landing .
docker run -p 3000:3000 ai-saas-landing
```

## 🔧 Environment Variables

Create `.env.production`:
```env
VITE_API_URL=https://api.aisaas.com
VITE_GA_ID=G-XXXXXXXXXX
```

## 📊 Performance Optimization

### Code Splitting
Already configured in `vite.config.js`:
```javascript
manualChunks: {
  'gsap': ['gsap'],
  'framer': ['framer-motion'],
  'lucide': ['lucide-react'],
}
```

### Image Optimization

```jsx
// Use lazy loading for images
<img
  src={imageUrl}
  alt="Description"
  loading="lazy"
  width={400}
  height={400}
/>
```

### Caching Strategy

Headers for Netlify (`netlify.toml`):
```toml
[[headers]]
  for = "/*"
  [headers.values]
    Cache-Control = "public, max-age=3600"

[[headers]]
  for = "/dist/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

## 🔐 Security

1. **Update robots.txt** with your domain
2. **Update sitemap.xml** with your domain
3. **Add security headers** in deployment config
4. **Enable HTTPS** (automatically with Vercel/Netlify)
5. **Set Content Security Policy** headers

## 📈 SEO Setup

### Google Search Console
1. Verify your domain
2. Submit sitemap.xml
3. Monitor search performance
4. Check crawl errors

### Google Analytics
1. Get your GA ID
2. Add to `.env.production`
3. Implement tracking in components

### Monitoring
- Set up error tracking (Sentry)
- Monitor performance (Vercel Analytics)
- Track Core Web Vitals

## 🛠 CI/CD Pipeline

### GitHub Actions (`.github/workflows/deploy.yml`)

```yaml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

## 📋 Pre-Deployment Checklist

- [ ] Run `npm run build` successfully
- [ ] Test production build locally: `npm run preview`
- [ ] Check Lighthouse scores >95
- [ ] Update meta tags with your domain
- [ ] Update social links
- [ ] Configure email for contact/newsletter
- [ ] Update robots.txt domain
- [ ] Update sitemap.xml domain
- [ ] Set up SSL certificate
- [ ] Configure DNS
- [ ] Enable analytics
- [ ] Set up error tracking
- [ ] Test on multiple devices
- [ ] Test on multiple browsers
- [ ] Verify all links work
- [ ] Test form submissions
- [ ] Check email deliverability

## 🎯 Post-Deployment

1. **Monitor Analytics**
   - Track user engagement
   - Monitor conversion rates
   - Analyze user behavior

2. **Collect Feedback**
   - Set up feedback form
   - Monitor support emails
   - Track user sessions

3. **Optimize**
   - A/B test CTAs
   - Optimize conversion funnel
   - Update content based on analytics

4. **Maintain**
   - Keep dependencies updated
   - Fix reported bugs
   - Add new features based on feedback

## 🚨 Troubleshooting

### Build fails
```bash
# Clear cache and rebuild
rm -rf node_modules dist package-lock.json
npm install
npm run build
```

### Lighthouse scores low
- Check image sizes
- Reduce JavaScript bundle
- Enable compression
- Add caching headers

### Animations not smooth
- Reduce animation complexity
- Use `will-change` CSS
- Profile with Chrome DevTools
- Check GPU acceleration

## 📞 Support

For deployment issues:
- Check build logs
- Review error tracking
- Test locally first
- Clear browser cache
- Check DNS propagation

---

Last updated: 2024-01-01
