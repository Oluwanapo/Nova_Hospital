import { Appointment, SiteContent, Department } from '../types';
import { DEFAULT_CONTENT, DEFAULT_DEPARTMENTS } from '../constants';

const KEYS = {
  APPOINTMENTS: 'novacare_appointments',
  CONTENT: 'novacare_content',
  DEPARTMENTS: 'novacare_departments'
};

export const storageService = {
  getAppointments: (): Appointment[] => {
    const data = localStorage.getItem(KEYS.APPOINTMENTS);
    return data ? JSON.parse(data) : [];
  },

  addAppointment: (appointment: Omit<Appointment, 'id' | 'createdAt' | 'status'>): Appointment => {
    const appointments = storageService.getAppointments();
    const newAppointment: Appointment = {
      ...appointment,
      id: Math.random().toString(36).substr(2, 9),
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem(KEYS.APPOINTMENTS, JSON.stringify([...appointments, newAppointment]));
    return newAppointment;
  },

  updateAppointmentStatus: (id: string, status: Appointment['status']) => {
    const appointments = storageService.getAppointments();
    const updated = appointments.map(app => app.id === id ? { ...app, status } : app);
    localStorage.setItem(KEYS.APPOINTMENTS, JSON.stringify(updated));
  },

  getContent: (): SiteContent => {
    const data = localStorage.getItem(KEYS.CONTENT);
    return data ? JSON.parse(data) : DEFAULT_CONTENT;
  },

  updateContent: (content: SiteContent) => {
    localStorage.setItem(KEYS.CONTENT, JSON.stringify(content));
  },

  getDepartments: (): Department[] => {
    const data = localStorage.getItem(KEYS.DEPARTMENTS);
    return data ? JSON.parse(data) : DEFAULT_DEPARTMENTS;
  }
};