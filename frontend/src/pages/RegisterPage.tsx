import React from 'react';
import AuthTemplate from '../components/templates/AuthTemplate';
import RegisterForm from '../components/organisms/RegisterForm';

const RegisterPage: React.FC = () => (
  <AuthTemplate title="Registro de Usuario">
    <RegisterForm />
  </AuthTemplate>
);

export default RegisterPage;
