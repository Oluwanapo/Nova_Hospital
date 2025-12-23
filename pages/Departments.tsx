import React from 'react';
import { SectionTitle, Card, Button } from '../components/UI';
import { storageService } from '../services/storageService';
import { Link } from 'react-router-dom';

const Departments: React.FC = () => {
  const departments = storageService.getDepartments();

  return (
    <div className="py-12 bg-gray-50 min-h-screen animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Our Medical Departments" 
          subtitle="We offer a comprehensive range of medical services to cater to your diverse health needs."
          center
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {departments.map((dept) => (
            <Card key={dept.id} className="flex flex-col h-full hover:shadow-xl transition-shadow duration-300">
              <div className="relative h-56 -mx-6 -mt-6 mb-6 overflow-hidden rounded-t-xl group">
                <img 
                  src={dept.image} 
                  alt={dept.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <p className="text-white font-medium">Expert Care</p>
                </div>
              </div>
              
              <div className="flex-grow">
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="text-2xl font-bold text-gray-900">{dept.name}</h3>
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {dept.description}
                </p>
              </div>

              <div className="mt-auto pt-4 border-t border-gray-100">
                <Link to="/contact">
                    <Button variant="outline" className="w-full">Book Appointment</Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Departments;