export const services = [
  {
    slug: 'webdesign-ui-ux',
    title: 'Webdesign (UI/UX)',
    excerpt: 'Intuitive UI/UX for seamless user experience.',
    image: '/Vultureline_img.png',
  },
  {
    slug: 'webflow-development',
    title: 'Webflow Development',
    excerpt: 'Custom Webflow solutions tailored for your business needs',
    image: '/Vultureline_img.png',
  },
  {
    slug: 'webflow-migration',
    title: 'Webflow Migration',
    excerpt: 'Smooth migration to Webflow from any platform',
    image: '/Vultureline_img.png',
  },
  {
    slug: 'webflow-seo',
    title: 'Webflow SEO',
    excerpt: 'Rank high with effective Search engine optimization',
    image: '/Vultureline_img.png',
  },
  {
    slug: 'webflow-maintenance-support',
    title: 'Webflow Maintenance and Support',
    excerpt: '24x7 and reliable Webflow support + maintenance.',
    image: '/Vultureline_img.png',
  },
  {
    slug: 'webflow-integration',
    title: 'Webflow Integration',
    excerpt: 'Integrate Webflow with your existing marketing tools',
    image: '/Vultureline_img.png',
  },
  {
    slug: 'growth-marketing',
    title: 'Growth Marketing',
    excerpt: 'Skyrocket website performance, conversions, and ROI',
    image: '/Vultureline_img.png',
  },
  {
    slug: 'conversion-rate-optimization',
    title: 'Conversion Rate Optimization',
    excerpt: 'Drastic CVR increase with conversion-focused landing pages',
    image: '/Vultureline_img.png',
  },
  {
    slug: 'branding',
    title: 'Branding',
    excerpt: 'Memorable branding which includes logo, color, typography and more',
    image: '/Vultureline_img.png',
  },
];

export function getServiceBySlug(slug) {
  return services.find((s) => s.slug === slug);
}

