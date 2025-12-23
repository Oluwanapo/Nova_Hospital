import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { SectionTitle, Input, Select, Button, Card } from '../components/UI';
import { storageService } from '../services/storageService';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';

interface ContactFormData {
  patientName: string;
  email: string;
  phone: string;
  department: string;
  date: string;
  message?: string;
}

const Contact: React.FC = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactFormData>();
  const [success, setSuccess] = useState(false);
  const departments = storageService.getDepartments();
  const content = storageService.getContent();

  const onSubmit = (data: ContactFormData) => {
    storageService.addAppointment({
      patientName: data.patientName,
      email: data.email,
      phone: data.phone,
      department: data.department,
      date: data.date,
    });
    setSuccess(true);
    reset();
    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Contact & Booking" 
          subtitle="Get in touch with us for inquiries or schedule an appointment online."
          center
        />

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info Side */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="bg-brand-900 text-white border-brand-900">
              <h3 className="text-xl font-bold mb-6">Contact Information</h3>
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="bg-brand-800 p-3 rounded-lg"><MapPin size={20} /></div>
                  <div>
                    <p className="font-semibold text-brand-200 text-sm">Location</p>
                    <p>{content.address}</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="bg-brand-800 p-3 rounded-lg"><Phone size={20} /></div>
                  <div>
                    <p className="font-semibold text-brand-200 text-sm">Call Us</p>
                    <p>{content.contactPhone}</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="bg-brand-800 p-3 rounded-lg"><Mail size={20} /></div>
                  <div>
                    <p className="font-semibold text-brand-200 text-sm">Email</p>
                    <p>{content.contactEmail}</p>
                  </div>
                </li>
                <li className="flex gap-4">
                   <div className="bg-brand-800 p-3 rounded-lg"><Clock size={20} /></div>
                   <div>
                    <p className="font-semibold text-brand-200 text-sm">Working Hours</p>
                    <p>Mon - Sun: 24 Hours Open</p>
                   </div>
                </li>
              </ul>

              <div className="mt-8 pt-8 border-t border-brand-800">
                 <h4 className="font-bold mb-4">Quick Chat</h4>
                 <a 
                   href={`https://wa.me/${content.contactPhone.replace(/[^0-9]/g, '')}`} 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white py-3 px-4 rounded-lg font-semibold transition-colors w-full"
                 >
                   <MessageCircle size={20} />
                   Chat on WhatsApp
                 </a>
              </div>
            </Card>
          </div>

          {/* Booking Form */}
          <div className="lg:col-span-2">
            <Card className="h-full">
              <h3 className="text-2xl font-bold mb-6 text-gray-800">Book an Appointment</h3>
              
              {success && (
                <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-lg border border-green-200 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                  Appointment request sent successfully! We will contact you shortly to confirm.
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Input 
                      label="Full Name" 
                      placeholder="John Doe" 
                      {...register('patientName', { required: true })} 
                      className={errors.patientName ? 'border-red-500' : ''}
                    />
                    {errors.patientName && <span className="text-red-500 text-xs">Name is required</span>}
                  </div>
                  <div>
                    <Input 
                      label="Phone Number" 
                      placeholder="+1 (555) 000-0000" 
                      type="tel"
                      {...register('phone', { required: true })} 
                      className={errors.phone ? 'border-red-500' : ''}
                    />
                    {errors.phone && <span className="text-red-500 text-xs">Phone is required</span>}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Input 
                      label="Email Address" 
                      type="email" 
                      placeholder="john@example.com" 
                      {...register('email', { required: true })}
                      className={errors.email ? 'border-red-500' : ''}
                    />
                    {errors.email && <span className="text-red-500 text-xs">Email is required</span>}
                  </div>
                  <div>
                    <Input 
                      label="Preferred Date" 
                      type="date" 
                      {...register('date', { required: true })}
                      className={errors.date ? 'border-red-500' : ''}
                    />
                    {errors.date && <span className="text-red-500 text-xs">Date is required</span>}
                  </div>
                </div>

                <div>
                  <Select label="Department" {...register('department', { required: true })}>
                    <option value="">Select Department</option>
                    {departments.map(d => (
                      <option key={d.id} value={d.id}>{d.name}</option>
                    ))}
                  </Select>
                  {errors.department && <span className="text-red-500 text-xs">Department is required</span>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Additional Message (Optional)</label>
                  <textarea 
                    {...register('message')}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-colors h-32 resize-none"
                    placeholder="Briefly describe your symptoms or reason for visit..."
                  ></textarea>
                </div>

                <Button type="submit" className="w-full py-3 text-lg">Confirm Booking</Button>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;