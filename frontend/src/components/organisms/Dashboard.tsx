import React from 'react';
import Button from '../atoms/Button';
import { useAuthStore } from '../../store/authStore';

const Dashboard: React.FC = () => {
  const { user, logout } = useAuthStore();

  return (
    <div style={{ padding: 32 }}>
      <h2>¡Bienvenido, {user?.nombre_completo || 'Usuario'}!</h2>
      <Button type="primary" onClick={logout}>Cerrar Sesión</Button>
    </div>
  );
};

export default Dashboard;
