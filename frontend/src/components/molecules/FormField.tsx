import React from 'react';
import { Form, Input } from 'antd';

interface FormFieldProps {
  name: string;
  label: string;
  rules?: any[];
  type?: string;
}

const FormField: React.FC<FormFieldProps> = ({ name, label, rules, type = 'text' }) => (
  <Form.Item name={name} label={label} rules={rules}>
    <Input type={type} />
  </Form.Item>
);

export default FormField;
