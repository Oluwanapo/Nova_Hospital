import React, { useState, useEffect } from 'react';
import { storageService } from '../../services/storageService';
import { Appointment } from '../../types';
import { Card, Button } from '../../components/UI';
import { Check, X, Clock } from 'lucide-react';

const AdminAppointments: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  const loadData = () => {
    setAppointments(storageService.getAppointments().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleStatusChange = (id: string, status: Appointment['status']) => {
    storageService.updateAppointmentStatus(id, status);
    loadData();
  };

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800'
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Manage Appointments</h1>
      
      <div className="space-y-4">
        {appointments.length === 0 && (
          <p className="text-gray-500 text-center py-10">No appointments found.</p>
        )}
        
        {appointments.map((app) => (
          <Card key={app.id} className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h3 className="font-bold text-lg">{app.patientName}</h3>
                <span className={`px-2 py-0.5 rounded-full text-xs font-semibold uppercase ${statusColors[app.status]}`}>
                  {app.status}
                </span>
              </div>
              <div className="text-sm text-gray-600 space-y-1">
                <p><strong>Dept:</strong> {app.department} | <strong>Date:</strong> {app.date}</p>
                <p><strong>Contact:</strong> {app.phone} • {app.email}</p>
              </div>
            </div>
            
            {app.status === 'pending' && (
              <div className="flex gap-2">
                <Button 
                  onClick={() => handleStatusChange(app.id, 'confirmed')} 
                  className="!bg-green-600 hover:!bg-green-700 flex items-center gap-1 !px-3 !py-1 text-sm"
                >
                  <Check size={16} /> Confirm
                </Button>
                <Button 
                  onClick={() => handleStatusChange(app.id, 'cancelled')} 
                  className="!bg-red-500 hover:!bg-red-600 flex items-center gap-1 !px-3 !py-1 text-sm"
                >
                  <X size={16} /> Decline
                </Button>
              </div>
            )}

            {app.status !== 'pending' && (
               <div className="text-gray-400 text-sm italic flex items-center gap-1">
                 <Clock size={14} /> Processed
               </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AdminAppointments;