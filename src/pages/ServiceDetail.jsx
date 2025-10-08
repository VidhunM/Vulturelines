import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Body.css';
import { getServiceBySlug, services } from './servicesData';

const ServiceDetail = () => {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);

  if (!service) {
    return (
      <div className="sidebar hero--left">
        <div className="hero__panel hero__panel--solid service__panel">
          <p>Service not found.</p>
          <Link to="/service">Back to Services</Link>
        </div>
      </div>
    );
  }

  const related = services.filter((s) => s.slug !== slug).slice(0, 4);

  const getSections = () => {
    switch (slug) {
      case 'webdesign-ui-ux':
        return [
          {
            icon: '🎛️',
            title: 'Custom UI/UX Design',
            desc: 'Our expert designers craft unique, user‑friendly interfaces that ensure seamless navigation and engaging UX.',
            tags: ['UI design', 'UX design', 'Web accessibility', 'UX services'],
          },
          {
            icon: '📱',
            title: 'Responsive Web Design',
            desc: 'Mobile‑first, fully responsive Figma and Webflow designs to perform flawlessly on every device.',
            tags: ['Responsive website', 'Responsive UI design', 'Landing Page'],
          },
          {
            icon: '✨',
            title: 'High‑Converting Landing Page Design',
            desc: 'Conversion‑focused landing pages that turn visitors into customers and improve CVR.',
            tags: ['A/B Testing', 'Optimization', 'Behavior Tracking'],
          },
        ];
      case 'webflow-development':
        return [
          { icon: '⚙️', title: 'Custom Builds', desc: 'Component‑based, scalable Webflow builds with clean classes and CMS.', tags: ['CMS', 'Components', 'Scalable'] },
          { icon: '🚀', title: 'Performance', desc: 'Optimized interactions, images, and structure for fast loads and SEO.', tags: ['Lighthouse', 'Image CDN', 'Minify'] },
          { icon: '🔁', title: 'Handover & Docs', desc: 'Clear documentation, editor training, and post‑launch support.', tags: ['Docs', 'Training', 'Support'] },
        ];
      case 'webflow-migration':
        return [
          { icon: '📦', title: 'Content Migration', desc: 'Move pages, assets, and CMS data with validation and redirects.', tags: ['301 Redirects', 'Assets', 'CMS'] },
          { icon: '🧭', title: 'URL Strategy', desc: 'Preserve SEO with smart URL mapping and canonical setup.', tags: ['Canonical', 'Sitemaps', 'Robots'] },
          { icon: '🧪', title: 'QA & Launch', desc: 'Cross‑browser checks, device tests, and staged rollouts.', tags: ['QA', 'Cross‑browser', 'Staging'] },
        ];
      case 'webflow-seo':
        return [
          { icon: '🔍', title: 'Technical SEO', desc: 'Schema, meta, sitemaps, robots, and performance fixes.', tags: ['Schema', 'Meta', 'Core Web Vitals'] },
          { icon: '📝', title: 'On‑Page SEO', desc: 'Semantic content, headings, and internal linking that ranks.', tags: ['Headings', 'Copy', 'Links'] },
          { icon: '📈', title: 'Monitoring', desc: 'Track growth with Search Console and analytics dashboards.', tags: ['GSC', 'Analytics', 'Reports'] },
        ];
      case 'webflow-maintenance-support':
        return [
          { icon: '🛠️', title: 'Updates', desc: 'Components, content, and CMS updates handled 24×7.', tags: ['Hotfix', 'CMS', 'Content'] },
          { icon: '🧯', title: 'Issue Response', desc: 'Rapid response SLAs for bugs and breakages.', tags: ['SLA', 'Monitoring', 'Alerts'] },
          { icon: '🔐', title: 'Backups & Security', desc: 'Versioned backups and best‑practice security.', tags: ['Backups', 'Security', 'Audit'] },
        ];
      case 'webflow-integration':
        return [
          { icon: '🔌', title: 'Marketing Stack', desc: 'Connect HubSpot, GA4, Meta, and more into Webflow.', tags: ['HubSpot', 'GA4', 'Pixels'] },
          { icon: '🧠', title: 'Automation', desc: 'Zapier/Make scenarios for forms, CMS, and notifications.', tags: ['Zapier', 'Make', 'Webhooks'] },
          { icon: '🧾', title: 'Data Flow', desc: 'Sync leads and content across your tools securely.', tags: ['APIs', 'Sync', 'Security'] },
        ];
      case 'growth-marketing':
        return [
          { icon: '🎯', title: 'Acquisition', desc: 'Improve traffic with SEO, paid, and partnerships.', tags: ['SEO', 'Paid', 'Partnerships'] },
          { icon: '🔁', title: 'Activation', desc: 'Optimize onboarding and key user actions.', tags: ['Onboarding', 'UX', 'Emails'] },
          { icon: '💰', title: 'Retention & LTV', desc: 'Lifecycle messaging and experiments that grow revenue.', tags: ['CRM', 'Cohorts', 'Experiments'] },
        ];
      case 'conversion-rate-optimization':
        return [
          { icon: '🧪', title: 'Experimentation', desc: 'A/B tests with clear hypotheses and metrics.', tags: ['A/B', 'Hypothesis', 'Significance'] },
          { icon: '🧭', title: 'Journey Audit', desc: 'Identify friction across the funnel and fix it.', tags: ['Funnel', 'Heuristics', 'Analytics'] },
          { icon: '⚡', title: 'Performance', desc: 'Speed and UX improvements that lift CVR.', tags: ['Speed', 'UX', 'Accessibility'] },
        ];
      case 'branding':
        return [
          { icon: '🎨', title: 'Identity', desc: 'Logo, color, and typography systems for recognisable brands.', tags: ['Logo', 'Palette', 'Type'] },
          { icon: '📚', title: 'Design System', desc: 'Reusable components, tokens, and documentation.', tags: ['Tokens', 'Components', 'Docs'] },
          { icon: '🧾', title: 'Guidelines', desc: 'Usage rules to keep your brand consistent everywhere.', tags: ['Guides', 'Templates', 'Assets'] },
        ];
      default:
        return [];
    }
  };
  const sections = getSections();

  return (
    <div className="sidebar hero--left">
      <div className="hero__title">
        <motion.h1
          className="hero__line accent"
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {service.title}
        </motion.h1>
      </div>
      

	  <div style={{ marginTop: 64 }}>
		<p style={{ margin: '0 0 28px 0', fontSize: 16, opacity: 0.9, maxWidth: 900 }}>{service.excerpt}</p>
		<div style={{
		  display: 'grid',
		  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
		  gap: 24,
		  marginTop: 8
		}}>
		  {sections.map((item) => (
			<div key={item.title} style={{ border: '1px solid rgba(255,255,255,0.12)', borderRadius: 12, padding: 20 }}>
			  <div style={{ fontSize: 22, marginBottom: 10 }}>
				<span style={{ marginRight: 8 }}>{item.icon}</span>
				<strong>{item.title}</strong>
			  </div>
			  <p style={{ margin: '0 0 14px 0', opacity: 0.95 }}>{item.desc}</p>
			  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
				{item.tags.map((t) => (
				  <span key={t} style={{
					fontSize: 12,
					padding: '6px 10px',
					borderRadius: 999,
					border: '1px solid rgba(255,255,255,0.16)'
				  }}>{t}</span>
				))}
			  </div>
			</div>
		  ))}
		</div>
		  <h3 style={{ marginBottom: 12 }}>Related services</h3>
		  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
			{related.map((r) => (
			  <li key={r.slug} style={{ marginBottom: 8 }}>
				<Link to={`/service/${r.slug}`}>{r.title}</Link>
			  </li>
			))}
		  </ul>
		</div>
		<div style={{ marginTop: 24 }}>
		  <Link to="/service">← Back to Services</Link>
		</div>
    </div>
  );
};

export default ServiceDetail;


