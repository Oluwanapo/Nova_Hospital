import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { storageService } from '../../services/storageService';
import { SiteContent } from '../../types';
import { Card, Input, Button } from '../../components/UI';
import { Save, Globe } from 'lucide-react';

const AdminContent: React.FC = () => {
  const { register, handleSubmit, reset } = useForm<SiteContent>();
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const content = storageService.getContent();
    reset(content);
  }, [reset]);

  const onSubmit = (data: SiteContent) => {
    storageService.updateContent(data);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Content Management</h1>
          <p className="text-gray-500">Update public website information</p>
        </div>
        <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2">
          <Globe size={16} /> Live Preview Active
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid gap-6">
          {/* General Info Card */}
          <Card>
            <h3 className="text-lg font-bold mb-4 border-b pb-2 text-gray-800">Contact Information</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <Input label="Hospital Address" {...register('address')} />
              <Input label="Contact Phone" {...register('contactPhone')} />
              <div className="md:col-span-2">
                <Input label="Contact Email" {...register('contactEmail')} />
              </div>
            </div>
          </Card>

          {/* Homepage Content */}
          <Card>
            <h3 className="text-lg font-bold mb-4 border-b pb-2 text-gray-800">Homepage Hero Section</h3>
            <Input label="Main Title" {...register('heroTitle')} />
            <div className="mb-4">
               <label className="block text-sm font-medium text-gray-700 mb-1">Subtitle / Tagline</label>
               <textarea 
                 {...register('heroSubtitle')}
                 className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 outline-none h-24 resize-none"
               />
            </div>
          </Card>

          {/* About Content */}
          <Card>
            <h3 className="text-lg font-bold mb-4 border-b pb-2 text-gray-800">About Page Content</h3>
             <div className="mb-4">
               <label className="block text-sm font-medium text-gray-700 mb-1">About Description</label>
               <textarea 
                 {...register('aboutText')}
                 className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 outline-none h-40"
               />
            </div>
          </Card>
        </div>

        <div className="mt-6 flex items-center justify-end gap-4 sticky bottom-6 bg-white/90 p-4 rounded-xl shadow-lg border border-gray-100 backdrop-blur-sm">
          {success && <span className="text-green-600 font-medium animate-fade-in flex items-center gap-2"><div className="w-2 h-2 bg-green-500 rounded-full"></div> Changes Saved Successfully!</span>}
          <Button type="submit" className="flex items-center gap-2 px-8">
            <Save size={18} /> Save All Changes
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AdminContent;