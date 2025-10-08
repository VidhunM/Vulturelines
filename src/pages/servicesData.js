import AI from '../assets/AI.jpg';
import drone from '../assets/drone.jpg';
import IOT from '../assets/IOT.jpg';
import appDevelopment from '../assets/app development.jpg';

export const services = [
  {
    slug: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    excerpt: 'Advanced AI solutions to automate processes and enhance decision-making capabilities.',
    image: AI,
  },
  {
    slug: 'drone-technology',
    title: 'Drone Technology',
    excerpt: 'Cutting-edge drone solutions for aerial photography, surveillance, and delivery services.',
    image: drone,
  },
  {
    slug: 'iot-development',
    title: 'IoT Development',
    excerpt: 'Smart connected devices and IoT solutions for modern business automation.',
    image: IOT,
  },
  {
    slug: 'application-development',
    title: 'Application Development',
    excerpt: 'Custom mobile and web applications tailored to your specific business requirements.',
    image: appDevelopment,
  },
];

export function getServiceBySlug(slug) {
  return services.find((s) => s.slug === slug);
}

