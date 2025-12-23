import React from 'react';
import { SectionTitle, Card } from '../components/UI';
import { storageService } from '../services/storageService';
import { Shield, Target, Heart } from 'lucide-react';

const About: React.FC = () => {
  const content = storageService.getContent();

  return (
    <div className="animate-fade-in">
       {/* Page Header */}
       <div className="bg-brand-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-brand-900">About NovaCare</h1>
          <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">Dedicated to providing compassionate, high-quality healthcare to our community for over two decades.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <SectionTitle title="Who We Are" />
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              {content.aboutText}
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Founded in 1998, NovaCare has grown from a small clinic to a multi-specialty hospital. Our commitment to excellence has earned us recognition as one of the top healthcare providers in the region. We believe in treating the person, not just the disease.
            </p>
          </div>
          <div>
             <img 
               src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
               alt="Hospital Building" 
               className="rounded-xl shadow-lg"
             />
          </div>
        </div>

        {/* Mission/Vision/Values */}
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="text-center bg-blue-50 border-blue-100">
            <Target size={40} className="mx-auto text-blue-600 mb-4" />
            <h3 className="text-xl font-bold mb-3 text-blue-900">Our Mission</h3>
            <p className="text-gray-700">To improve the health and well-being of the communities we serve through excellence in patient care, education, and research.</p>
          </Card>
          <Card className="text-center bg-teal-50 border-teal-100">
             <Shield size={40} className="mx-auto text-teal-600 mb-4" />
            <h3 className="text-xl font-bold mb-3 text-teal-900">Our Vision</h3>
            <p className="text-gray-700">To be the trusted leader in healthcare, renowned for clinical excellence and compassionate service.</p>
          </Card>
          <Card className="text-center bg-rose-50 border-rose-100">
            <Heart size={40} className="mx-auto text-rose-600 mb-4" />
            <h3 className="text-xl font-bold mb-3 text-rose-900">Our Values</h3>
            <p className="text-gray-700">Integrity, Compassion, Accountability, Respect, and Excellence drive everything we do.</p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default About;