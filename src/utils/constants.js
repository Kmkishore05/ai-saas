export const COLORS = {
  dark: {
    bg: '#050816',
    card: '#0F1729',
    border: '#1A2847',
  },
  light: {
    bg: '#F8FAFC',
    card: '#FFFFFF',
    border: '#E2E8F0',
  },
  primary: '#6C63FF',
  secondary: '#00E5FF',
  accent: '#8B5CF6',
};

export const SOCIAL_LINKS = [
  { name: 'Twitter', url: 'https://twitter.com', icon: 'Twitter' },
  { name: 'LinkedIn', url: 'https://linkedin.com', icon: 'Linkedin' },
  { name: 'GitHub', url: 'https://github.com', icon: 'Github' },
  { name: 'Discord', url: 'https://discord.com', icon: 'MessageCircle' },
];

export const NAVIGATION = [
  { name: 'Features', href: '#features' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'FAQ', href: '#faq' },
];

export const FEATURES = [
  {
    id: 1,
    title: 'AI Automation',
    description: 'Automate repetitive tasks with intelligent workflows',
    icon: 'Zap',
  },
  {
    id: 2,
    title: 'Real-time Analytics',
    description: 'Monitor performance metrics in real-time',
    icon: 'BarChart3',
  },
  {
    id: 3,
    title: 'Workflow Automation',
    description: 'Seamless integration with your existing tools',
    icon: 'GitBranch',
  },
  {
    id: 4,
    title: 'Cloud Sync',
    description: 'Sync data across all your devices instantly',
    icon: 'Cloud',
  },
  {
    id: 5,
    title: 'Smart Search',
    description: 'Find what you need in milliseconds',
    icon: 'Search',
  },
  {
    id: 6,
    title: 'API Integration',
    description: 'Connect with 1000+ third-party services',
    icon: 'Code2',
  },
  {
    id: 7,
    title: 'Enterprise Security',
    description: 'Military-grade encryption for your data',
    icon: 'Shield',
  },
  {
    id: 8,
    title: '24/7 Support',
    description: 'Round-the-clock customer support',
    icon: 'HeadphonesIcon',
  },
];

export const PRICING_PLANS = [
  {
    id: 1,
    name: 'Starter',
    monthlyPrice: 29,
    yearlyPrice: 290,
    description: 'Perfect for getting started',
    features: [
      'Up to 10,000 API calls',
      '2 GB storage',
      'Basic analytics',
      'Email support',
      'Core features',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    id: 2,
    name: 'Professional',
    monthlyPrice: 99,
    yearlyPrice: 990,
    description: 'For growing teams',
    features: [
      'Up to 100,000 API calls',
      '100 GB storage',
      'Advanced analytics',
      'Priority support',
      'All Starter features',
      'Custom integrations',
      'Team collaboration',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    id: 3,
    name: 'Enterprise',
    monthlyPrice: null,
    yearlyPrice: null,
    description: 'For large organizations',
    features: [
      'Unlimited API calls',
      'Unlimited storage',
      'Custom analytics',
      '24/7 dedicated support',
      'All Professional features',
      'SSO & advanced security',
      'SLA guarantee',
      'Custom training',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'CEO at TechCorp',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    content: 'This platform completely transformed how our team works. The AI features are incredibly powerful.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Product Manager at StartupXYZ',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    content: 'Best investment for our team. The automation features saved us hundreds of hours monthly.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Founder of CloudSolutions',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    content: 'Outstanding support and constantly improving features. Highly recommended!',
    rating: 5,
  },
  {
    id: 4,
    name: 'David Park',
    role: 'Director of Operations',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    content: 'The analytics dashboard is incredibly intuitive. Our data-driven decisions improved significantly.',
    rating: 5,
  },
];

export const FAQ = [
  {
    id: 1,
    question: 'How does the AI automation work?',
    answer: 'Our AI uses machine learning algorithms to learn from your workflows and automatically optimize them. It analyzes patterns and suggests improvements to save you time.',
  },
  {
    id: 2,
    question: 'What security measures are in place?',
    answer: 'We use military-grade encryption, multi-factor authentication, and regular security audits. All data is encrypted both in transit and at rest.',
  },
  {
    id: 3,
    question: 'Can I integrate with my existing tools?',
    answer: 'Yes! We support 1000+ integrations including Slack, GitHub, Jira, and more. You can also build custom integrations using our API.',
  },
  {
    id: 4,
    question: 'What is the uptime guarantee?',
    answer: 'We guarantee 99.9% uptime with an SLA. Our redundant infrastructure ensures your workflows are always running.',
  },
  {
    id: 5,
    question: 'Can I cancel anytime?',
    answer: 'Absolutely! You can cancel your subscription at any time. No hidden fees or long-term contracts.',
  },
  {
    id: 6,
    question: 'Is there a free trial?',
    answer: 'Yes, we offer a 14-day free trial for all plans. No credit card required to get started.',
  },
];

export const STATS = [
  { label: 'Active Users', value: 100000, suffix: '+' },
  { label: 'Uptime', value: 99.9, suffix: '%' },
  { label: 'API Requests', value: 50000000, suffix: '+' },
  { label: 'Support Response', value: 2, suffix: 'min' },
];

export const COMPANIES = [
  'OpenAI',
  'Vercel',
  'Linear',
  'Notion',
  'Framer',
  'Stripe',
];
