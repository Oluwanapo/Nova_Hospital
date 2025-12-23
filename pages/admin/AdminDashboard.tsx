import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { storageService } from '../../services/storageService';
import { Card } from '../../components/UI';
import { Users, Calendar, AlertCircle, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminDashboard: React.FC = () => {
  const appointments = storageService.getAppointments();
  
  // Calculate Stats
  const totalAppointments = appointments.length;
  const pendingAppointments = appointments.filter(a => a.status === 'pending').length;
  
  // Prepare Chart Data
  const deptCounts = appointments.reduce((acc, curr) => {
    acc[curr.department] = (acc[curr.department] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.keys(deptCounts).map(dept => ({
    name: dept.charAt(0).toUpperCase() + dept.slice(1),
    appointments: deptCounts[dept]
  }));

  if (chartData.length === 0) {
     chartData.push({ name: 'No Data', appointments: 0 });
  }

  // Get Recent Appointments
  const recentAppointments = [...appointments]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Hospital Overview</h1>
        <p className="text-gray-500">Welcome back, Admin. Here is what's happening today.</p>
      </div>
      
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="bg-white border-l-4 border-brand-500 flex items-center justify-between hover:shadow-lg transition-shadow">
          <div>
            <p className="text-gray-500 text-sm font-medium uppercase">Total Bookings</p>
            <p className="text-3xl font-bold text-gray-900 mt-1">{totalAppointments}</p>
          </div>
          <div className="bg-brand-50 p-3 rounded-full text-brand-600">
            <Users size={24} />
          </div>
        </Card>
        
        <Link to="/admin/appointments">
          <Card className="bg-white border-l-4 border-yellow-500 flex items-center justify-between hover:shadow-lg transition-shadow cursor-pointer h-full">
            <div>
              <p className="text-gray-500 text-sm font-medium uppercase">Pending Request</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{pendingAppointments}</p>
            </div>
            <div className="bg-yellow-50 p-3 rounded-full text-yellow-600">
              <AlertCircle size={24} />
            </div>
          </Card>
        </Link>

        <Card className="bg-white border-l-4 border-green-500 flex items-center justify-between hover:shadow-lg transition-shadow">
          <div>
            <p className="text-gray-500 text-sm font-medium uppercase">Departments Active</p>
            <p className="text-3xl font-bold text-gray-900 mt-1">{chartData.length}</p>
          </div>
          <div className="bg-green-50 p-3 rounded-full text-green-600">
            <Calendar size={24} />
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        {/* Chart Section */}
        <Card className="h-full">
          <h3 className="text-lg font-bold mb-6 text-gray-800">Appointments by Department</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                  cursor={{ fill: '#f3f4f6' }}
                />
                <Bar dataKey="appointments" fill="#0284c7" radius={[4, 4, 0, 0]} barSize={50} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Recent Activity Table */}
        <Card className="h-full overflow-hidden flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-800">Recent Activity</h3>
            <Link to="/admin/appointments" className="text-sm text-brand-600 hover:text-brand-700 font-medium">View All</Link>
          </div>
          <div className="overflow-x-auto flex-grow">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="p-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Patient</th>
                  <th className="p-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="p-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentAppointments.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="p-4 text-center text-gray-500 text-sm">No recent activity</td>
                  </tr>
                ) : (
                  recentAppointments.map(app => (
                    <tr key={app.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="p-3 text-sm font-medium text-gray-900">{app.patientName}</td>
                      <td className="p-3 text-sm text-gray-500">
                        {new Date(app.createdAt).toLocaleDateString()}
                      </td>
                      <td className="p-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          app.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                          app.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {app.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Security Badge */}
      <div className="flex items-center gap-2 text-xs text-gray-400 justify-center mt-auto pt-4">
        <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
        System Secure • Last backup: Just now
      </div>
    </div>
  );
};

export default AdminDashboard;