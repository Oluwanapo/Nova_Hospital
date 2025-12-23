import { Department, Doctor, SiteContent } from './types';

export const DEFAULT_DEPARTMENTS: Department[] = [
  {
    id: 'cardiology',
    name: 'Cardiology',
    description: 'Comprehensive heart care services with state-of-the-art diagnostic and treatment facilities.',
    icon: 'Heart',
    image: 'https://picsum.photos/800/600?random=1',
  },
  {
    id: 'neurology',
    name: 'Neurology',
    description: 'Expert care for disorders of the nervous system including the brain, spinal cord, and nerves.',
    icon: 'Brain',
    image: 'https://picsum.photos/800/600?random=2',
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics',
    description: 'Dedicated healthcare for infants, children, and adolescents providing a friendly environment.',
    icon: 'Baby',
    image: 'https://picsum.photos/800/600?random=3',
  },
  {
    id: 'orthopedics',
    name: 'Orthopedics',
    description: 'Specialized treatment for musculoskeletal issues, including joint replacements and sports medicine.',
    icon: 'Bone',
    image: 'https://picsum.photos/800/600?random=4',
  }
];

export const DEFAULT_DOCTORS: Doctor[] = [
  { id: '1', name: 'Dr. Sarah Johnson', specialty: 'Chief Cardiologist', departmentId: 'cardiology', image: 'https://picsum.photos/200/200?random=10' },
  { id: '2', name: 'Dr. Michael Chen', specialty: 'Neurologist', departmentId: 'neurology', image: 'https://picsum.photos/200/200?random=11' },
  { id: '3', name: 'Dr. Emily Davis', specialty: 'Pediatrician', departmentId: 'pediatrics', image: 'https://picsum.photos/200/200?random=12' },
];

export const DEFAULT_CONTENT: SiteContent = {
  heroTitle: "World-Class Healthcare for You and Your Family",
  heroSubtitle: "Experience advanced medical care with a personal touch. Our team of experts is dedicated to your well-being.",
  aboutText: "NovaCare Hospital has been a leader in medical excellence for over 25 years. We combine cutting-edge technology with compassionate care to ensure the best outcomes for our patients.",
  contactEmail: "info@novacare.com",
  contactPhone: "+1 (555) 123-4567",
  address: "123 Healthcare Blvd, Medical District, NY 10001"
};

export const ADMIN_PASSWORD = "admin"; // For demo purposes only