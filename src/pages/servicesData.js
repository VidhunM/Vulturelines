export const services = [
  {
    slug: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    excerpt: 'Advanced AI solutions to automate processes and enhance decision-making capabilities.',
    image: '/src/assets/AI.jpg',
  },
  {
    slug: 'drone-technology',
    title: 'Drone Technology',
    excerpt: 'Cutting-edge drone solutions for aerial photography, surveillance, and delivery services.',
    image: '/src/assets/drone.jpg',
  },
  {
    slug: 'iot-development',
    title: 'IoT Development',
    excerpt: 'Smart connected devices and IoT solutions for modern business automation.',
    image: '/src/assets/IOT.jpg',
  },
  {
    slug: 'application-development',
    title: 'Application Development',
    excerpt: 'Custom mobile and web applications tailored to your specific business requirements.',
    image: '/src/assets/app development.jpg',
  },
];

export function getServiceBySlug(slug) {
  return services.find((s) => s.slug === slug);
}

