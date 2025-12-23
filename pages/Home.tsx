import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Activity, Users, Clock, ShieldCheck, Star } from 'lucide-react';
import { SectionTitle, Card, Button } from '../components/UI';
import { storageService } from '../services/storageService';

const Home: React.FC = () => {
  const content = storageService.getContent();
  const departments = storageService.getDepartments().slice(0, 3); // Show top 3

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-brand-900 to-brand-700 text-white py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/medical-icons.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <div className="inline-block bg-brand-600/50 backdrop-blur-sm px-4 py-1 rounded-full text-sm font-semibold border border-brand-500/50">
                24/7 Emergency Service Available
              </div>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                {content.heroTitle}
              </h1>
              <p className="text-xl text-brand-100 max-w-lg">
                {content.heroSubtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <Button className="w-full sm:w-auto text-lg px-8 py-4">Book Appointment</Button>
                </Link>
                <Link to="/about">
                  <Button variant="outline" className="w-full sm:w-auto text-lg px-8 py-4 !text-white !border-white hover:!bg-white hover:!text-brand-900">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
            <div className="hidden md:block relative">
               <div className="absolute -inset-4 bg-brand-500/30 rounded-full blur-3xl"></div>
               <img 
                 src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                 alt="Doctor Team" 
                 className="rounded-2xl shadow-2xl relative z-10 transform rotate-2 hover:rotate-0 transition-transform duration-500"
               />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white relative -mt-10 z-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Happy Patients', value: '50k+', icon: Users },
              { label: 'Expert Doctors', value: '150+', icon: Activity },
              { label: 'Hospital Rooms', value: '300+', icon: ShieldCheck },
              { label: 'Experience', value: '25 Yrs', icon: Clock },
            ].map((stat, idx) => (
              <Card key={idx} className="text-center p-8 hover:shadow-xl transition-shadow border-none bg-white">
                <stat.icon className="mx-auto text-brand-500 mb-4" size={32} />
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-gray-500 font-medium">{stat.label}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Departments Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            title="Our Departments" 
            subtitle="Specialized care across various medical fields delivered by experts."
            center
          />
          <div className="grid md:grid-cols-3 gap-8">
            {departments.map((dept) => (
              <Card key={dept.id} className="group hover:-translate-y-2 transition-transform duration-300">
                <div className="h-48 -mx-6 -mt-6 mb-6 overflow-hidden rounded-t-xl">
                  <img 
                    src={dept.image} 
                    alt={dept.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-xl font-bold mb-2">{dept.name}</h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{dept.description}</p>
                <Link to="/departments" className="inline-flex items-center text-brand-600 font-semibold hover:text-brand-700">
                  Read More <ArrowRight size={16} className="ml-1" />
                </Link>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/departments">
              <Button variant="outline">View All Departments</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-100 rounded-full -z-10 translate-x-10 -translate-y-10"></div>
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-brand-100 rounded-full -z-10 -translate-x-10 translate-y-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                  alt="Hospital Interior" 
                  className="rounded-2xl shadow-2xl"
                />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-3xl font-bold mb-6">Why Patients Choose NovaCare?</h2>
              <div className="space-y-6">
                {[
                  { title: 'Quality Healthcare', text: 'We maintain the highest standards of medical practice.' },
                  { title: 'Modern Technology', text: 'Equipped with the latest diagnostic and surgical tools.' },
                  { title: 'Professional Staff', text: 'Highly qualified doctors and nursing staff available 24/7.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="bg-brand-100 p-3 rounded-lg h-fit text-brand-600">
                      <Star size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                      <p className="text-gray-600">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-900 text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold mb-4">Need a Doctor for Check-up?</h2>
          <p className="text-brand-200 mb-8 text-lg">Just make an appointment & you're done! We are ready to help you.</p>
          <div className="flex justify-center gap-4">
             <Link to="/contact">
               <Button className="bg-white text-brand-900 hover:bg-gray-100">Get an Appointment</Button>
             </Link>
             <a href={`https://wa.me/${content.contactPhone.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer">
               <Button variant="outline" className="!border-white !text-white hover:!bg-white/10">WhatsApp Us</Button>
             </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;