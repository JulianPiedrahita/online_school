import React, { useState } from 'react';
import { Form, message } from 'antd';
import FormField from '../molecules/FormField';
import Button from '../atoms/Button';
import { login } from '../../services/authService';
import { useAuthStore } from '../../store/authStore';
import { useNavigate } from 'react-router-dom';

const LoginForm: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const setAuth = useAuthStore((state) => state.setAuth);
  const navigate = useNavigate();

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      const res = await login(values);
      setAuth(res.access_token, { nombre_completo: '', correo_electronico: values.correo_electronico });
      message.success('Login exitoso. Redirigiendo...');
      navigate('/dashboard');
    } catch (err: any) {
      message.error(err.response?.data?.detail || 'Error en el login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form layout="vertical" onFinish={onFinish}>
      <FormField name="correo_electronico" label="Correo Electrónico" rules={[{ required: true, type: 'email' }]} />
      <FormField name="contrasena" label="Contraseña" rules={[{ required: true }]} type="password" />
      <Button type="primary" htmlType="submit" loading={loading} block>Iniciar Sesión</Button>
    </Form>
  );
};

export default LoginForm;
