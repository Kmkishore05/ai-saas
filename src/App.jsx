import { Helmet, HelmetProvider } from 'react-helmet-async';
import { motion } from 'framer-motion';
import {
  Navbar,
  Hero,
  Features,
  Pricing,
  Testimonials,
  FAQ,
  CTABanner,
  Footer,
} from './components';
import { ThemeProvider } from './hooks';

function App() {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <Helmet>
          <title>AI SaaS - Build AI Products Faster Than Ever</title>
          <meta
            name="description"
            content="Experience the future of AI-powered automation. Streamline workflows, boost productivity, and scale your business with enterprise-grade infrastructure."
          />
          <meta name="keywords" content="AI, SaaS, Automation, Cloud, Analytics, Enterprise" />
          <meta property="og:title" content="AI SaaS - Build AI Products Faster" />
          <meta
            property="og:description"
            content="Experience the future of AI-powered automation."
          />
          <meta property="og:type" content="website" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content="AI SaaS - Build AI Products Faster" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <link rel="canonical" href="https://aisaas.com" />
          
          {/* Structured Data - Organization */}
          <script type="application/ld+json">
            {JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'AI SaaS',
              url: 'https://aisaas.com',
              logo: 'https://aisaas.com/logo.png',
              description: 'AI-powered SaaS platform for building and scaling applications',
              sameAs: [
                'https://twitter.com/aisaas',
                'https://linkedin.com/company/aisaas',
              ],
              contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'Customer Support',
                telephone: '+1-XXX-XXX-XXXX',
                email: 'support@aisaas.com',
              },
            })}
          </script>

          {/* Structured Data - SoftwareApplication */}
          <script type="application/ld+json">
            {JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'AI SaaS',
              description: 'AI-powered automation platform',
              url: 'https://aisaas.com',
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web',
              offers: {
                '@type': 'Offer',
                price: '29',
                priceCurrency: 'USD',
              },
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.9',
                ratingCount: '250',
              },
            })}
          </script>

          {/* Favicon */}
          <link rel="icon" type="image/svg+xml" href="/vite.svg" />
        </Helmet>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="
min-h-screen
bg-light-bg
text-gray-900

dark:bg-dark-bg
dark:text-white

overflow-hidden
"
        >
          <Navbar />
          <Hero />
          <Features />
          <Pricing />
          <Testimonials />
          <FAQ />
          <CTABanner />
          <Footer />
        </motion.div>
      </ThemeProvider>
    </HelmetProvider>
  );
}

export default App;
