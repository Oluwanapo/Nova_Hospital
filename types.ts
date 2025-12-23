export interface Appointment {
  id: string;
  patientName: string;
  email: string;
  phone: string;
  department: string;
  doctor?: string;
  date: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface Department {
  id: string;
  name: string;
  description: string;
  icon: string;
  image: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  departmentId: string;
  image: string;
}

export interface SiteContent {
  heroTitle: string;
  heroSubtitle: string;
  aboutText: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
}

export interface AnalyticsData {
  name: string;
  appointments: number;
}