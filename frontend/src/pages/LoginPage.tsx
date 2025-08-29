import React from 'react';
import AuthTemplate from '../components/templates/AuthTemplate';
import LoginForm from '../components/organisms/LoginForm';

const LoginPage: React.FC = () => (
  <AuthTemplate title="Inicio de Sesión">
    <LoginForm />
  </AuthTemplate>
);

export default LoginPage;
