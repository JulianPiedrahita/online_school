import React, { useState } from 'react';
import { Form, message } from 'antd';
import FormField from '../molecules/FormField';
import Button from '../atoms/Button';
import { register } from '../../services/authService';
import { useNavigate } from 'react-router-dom';

const passwordRules = [
  { required: true, message: 'La contraseña es obligatoria.' },
  { min: 8, message: 'Mínimo 8 caracteres.' },
  { pattern: /[A-Z]/, message: 'Debe contener una mayúscula.' },
  { pattern: /[0-9]/, message: 'Debe contener un número.' },
  { pattern: /[!@#$%^&*()]/, message: 'Debe contener un carácter especial.' },
];

const RegisterForm: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onFinish = async (values: any) => {
    if (values.contrasena !== values.confirmar_contrasena) {
      message.error('Las contraseñas no coinciden.');
      return;
    }
    setLoading(true);
    try {
      await register(values);
      message.success('Registro exitoso. Redirigiendo a login...');
      navigate('/login');
    } catch (err: any) {
      message.error(err.response?.data?.detail || 'Error en el registro');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form layout="vertical" onFinish={onFinish}>
      <FormField name="nombre_completo" label="Nombre y Apellidos" rules={[{ required: true }]} />
      <FormField name="correo_electronico" label="Correo Electrónico" rules={[{ required: true, type: 'email' }]} />
      <FormField name="iglesia_o_congregacion" label="Iglesia o Congregación" rules={[{ required: true }]} />
      <FormField name="telefono" label="Teléfono" rules={[{ required: true }]} />
      <FormField name="direccion" label="Dirección" rules={[{ required: true }]} />
      <FormField name="contrasena" label="Contraseña" rules={passwordRules} type="password" />
      <FormField name="confirmar_contrasena" label="Confirmar Contraseña" rules={[{ required: true }]} type="password" />
      <Button type="primary" htmlType="submit" loading={loading} block>Registrarse</Button>
    </Form>
  );
};

export default RegisterForm;
