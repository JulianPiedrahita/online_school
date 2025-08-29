import React from 'react';
import { Card } from 'antd';

interface AuthTemplateProps {
  children: React.ReactNode;
  title: string;
}

const AuthTemplate: React.FC<AuthTemplateProps> = ({ children, title }) => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
    <Card title={title} style={{ width: 400 }}>
      {children}
    </Card>
  </div>
);

export default AuthTemplate;
