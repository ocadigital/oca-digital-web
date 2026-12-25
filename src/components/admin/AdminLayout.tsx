import { Outlet } from 'react-router-dom';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { AuthProvider } from '@/contexts/AuthContext';

/** Login e avisos só existem no admin, para o site público não carregar isso. */
const AdminLayout = () => (
  <AuthProvider>
    <Sonner />
    <Outlet />
  </AuthProvider>
);

export default AdminLayout;
