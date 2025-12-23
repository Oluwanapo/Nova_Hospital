import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ADMIN_PASSWORD } from '../../constants';
import { Card, Input, Button } from '../../components/UI';
import { Lock } from 'lucide-react';

const AdminLogin: React.FC = () => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem('isAdmin', 'true');
      navigate('/admin/dashboard');
    } else {
      setError('Invalid password');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 text-center">
        <div className="bg-brand-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
          <Lock className="text-brand-600" size={32} />
        </div>
        <h2 className="text-2xl font-bold mb-2">Admin Portal</h2>
        <p className="text-gray-500 mb-6">Secure access for hospital management</p>
        
        <form onSubmit={handleLogin} className="space-y-4 text-left">
          <div>
             <Input 
               type="password" 
               placeholder="Enter admin password..." 
               value={password}
               onChange={(e) => setPassword(e.target.value)}
               className="text-center"
             />
             {error && <p className="text-red-500 text-sm mt-1 text-center">{error}</p>}
          </div>
          <Button type="submit" className="w-full">Access Dashboard</Button>
        </form>
        <p className="mt-6 text-xs text-gray-400">
          Demo Password: <strong>admin</strong>
        </p>
      </Card>
    </div>
  );
};

export default AdminLogin;