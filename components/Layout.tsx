import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Stethoscope, Lock } from 'lucide-react';
import { storageService } from '../services/storageService';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const content = storageService.getContent();

  const isActive = (path: string) => location.pathname === path ? "text-brand-600 font-semibold" : "text-gray-600 hover:text-brand-600";

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Top Bar */}
      <div className="bg-brand-900 text-white py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <div className="flex space-x-6">
            <span className="flex items-center gap-2"><Phone size={14} /> {content.contactPhone}</span>
            <span className="flex items-center gap-2"><Mail size={14} /> {content.contactEmail}</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex space-x-4 border-r border-brand-700 pr-6">
              <a href="#" className="hover:text-brand-300"><Facebook size={16} /></a>
              <a href="#" className="hover:text-brand-300"><Twitter size={16} /></a>
              <a href="#" className="hover:text-brand-300"><Instagram size={16} /></a>
            </div>
            <Link to="/admin" className="text-brand-200 hover:text-white flex items-center gap-1.5 text-xs font-medium transition-colors">
               <Lock size={12} /> Staff Portal
            </Link>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-brand-700">
            <div className="bg-brand-600 p-2 rounded-lg text-white">
              <Stethoscope size={24} />
            </div>
            NovaCare
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link to="/" className={isActive('/')}>Home</Link>
            <Link to="/about" className={isActive('/about')}>About</Link>
            <Link to="/departments" className={isActive('/departments')}>Departments</Link>
            <Link to="/contact" className={isActive('/contact')}>Contact</Link>
            <Link to="/contact">
              <button className="bg-brand-600 text-white px-5 py-2 rounded-full hover:bg-brand-700 transition-colors shadow-sm font-medium">
                Book Appointment
              </button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 rounded-md hover:bg-gray-100"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
            <div className="flex flex-col p-4 space-y-4">
              <Link to="/" className={isActive('/')} onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
              <Link to="/about" className={isActive('/about')} onClick={() => setIsMobileMenuOpen(false)}>About</Link>
              <Link to="/departments" className={isActive('/departments')} onClick={() => setIsMobileMenuOpen(false)}>Departments</Link>
              <Link to="/contact" className={isActive('/contact')} onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
              <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                 <button className="w-full bg-brand-600 text-white px-5 py-2 rounded-lg hover:bg-brand-700">
                  Book Appointment
                </button>
              </Link>
              <Link to="/admin" className="text-gray-500 text-sm flex items-center gap-2 pt-4 border-t border-gray-100" onClick={() => setIsMobileMenuOpen(false)}>
                <Lock size={14} /> Staff Portal Login
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 text-2xl font-bold text-white mb-6">
              <div className="bg-brand-600 p-2 rounded-lg text-white">
                <Stethoscope size={20} />
              </div>
              NovaCare
            </div>
            <p className="mb-6 text-sm leading-relaxed">
              Providing world-class healthcare with a focus on patient comfort, advanced technology, and compassionate care.
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-brand-400">Home</Link></li>
              <li><Link to="/about" className="hover:text-brand-400">About Us</Link></li>
              <li><Link to="/departments" className="hover:text-brand-400">Our Departments</Link></li>
              <li><Link to="/contact" className="hover:text-brand-400">Contact</Link></li>
              <li><Link to="/admin" className="hover:text-brand-400">Admin Portal</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Services</h3>
            <ul className="space-y-2 text-sm">
              <li>Cardiology</li>
              <li>Neurology</li>
              <li>Pediatrics</li>
              <li>Orthopedics</li>
              <li>Emergency Care</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-brand-500 shrink-0 mt-0.5" />
                <span>{content.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-brand-500 shrink-0" />
                <span>{content.contactPhone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-brand-500 shrink-0" />
                <span>{content.contactEmail}</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} NovaCare Hospital. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;