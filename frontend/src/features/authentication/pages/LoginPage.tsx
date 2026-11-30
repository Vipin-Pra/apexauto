import React from 'react';
import AuthLayout from '../components/AuthLayout';
import LoginForm from '../components/LoginForm';

export function LoginPage() {
  return (
    <AuthLayout
      title="Customer Sign In"
      subtitle="Access your verified vehicle garage, persistent shopping cart, and orders."
    >
      <LoginForm />
    </AuthLayout>
  );
}

export default LoginPage;
