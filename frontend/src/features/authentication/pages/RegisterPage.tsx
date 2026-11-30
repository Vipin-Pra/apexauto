import React from 'react';
import AuthLayout from '../components/AuthLayout';
import RegisterForm from '../components/RegisterForm';

export function RegisterPage() {
  return (
    <AuthLayout
      title="Create Account"
      subtitle="Join ApexAuto for precision vehicle fitment and rapid spare parts delivery."
    >
      <RegisterForm />
    </AuthLayout>
  );
}

export default RegisterPage;
