import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, User, Phone, ArrowRight, Loader2 } from 'lucide-react';
import PasswordField from './PasswordField';
import useAuth from '../hooks/useAuth';

const registerSchema = z
  .object({
    fullName: z.string().min(2, 'Full name must be at least 2 characters'),
    email: z.string().min(1, 'Email is required').email('Please enter a valid email address'),
    phone: z.string().optional(),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters long')
      .regex(/[A-Za-z]/, 'Password must contain at least one letter')
      .regex(/[0-9]/, 'Password must contain at least one number'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type RegisterFormData = z.infer<typeof registerSchema>;

export function RegisterForm() {
  const { register: registerCustomer, isRegistering } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as { from?: { pathname?: string } })?.from?.pathname || '/shop';

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      await registerCustomer({
        fullName: data.fullName,
        email: data.email,
        phone: data.phone || undefined,
        password: data.password,
      });
      navigate(from, { replace: true });
    } catch {
      // Handled in useAuth onError toast
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Full Name */}
      <div className="space-y-1.5">
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
          Full Name
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
            <User className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="John Doe"
            {...register('fullName')}
            className={`w-full bg-slate-900 border rounded-lg pl-9 pr-3 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none transition-colors ${
              errors.fullName
                ? 'border-red-500/80 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                : 'border-slate-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500'
            }`}
          />
        </div>
        {errors.fullName && (
          <p className="text-[11px] text-red-400 font-medium">{errors.fullName.message}</p>
        )}
      </div>

      {/* Email Address */}
      <div className="space-y-1.5">
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
          Email Address
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
            <Mail className="w-4 h-4" />
          </div>
          <input
            type="email"
            placeholder="mechanic@example.com"
            {...register('email')}
            className={`w-full bg-slate-900 border rounded-lg pl-9 pr-3 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none transition-colors ${
              errors.email
                ? 'border-red-500/80 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                : 'border-slate-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500'
            }`}
          />
        </div>
        {errors.email && (
          <p className="text-[11px] text-red-400 font-medium">{errors.email.message}</p>
        )}
      </div>

      {/* Phone Number (Optional) */}
      <div className="space-y-1.5">
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
          Phone Number <span className="text-slate-500 lowercase">(optional)</span>
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
            <Phone className="w-4 h-4" />
          </div>
          <input
            type="tel"
            placeholder="+1 (555) 000-0000"
            {...register('phone')}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-3 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors"
          />
        </div>
      </div>

      {/* Password */}
      <PasswordField
        label="Password (min 8 characters)"
        placeholder="••••••••"
        {...register('password')}
        error={errors.password?.message}
      />

      {/* Confirm Password */}
      <PasswordField
        label="Confirm Password"
        placeholder="••••••••"
        {...register('confirmPassword')}
        error={errors.confirmPassword?.message}
      />

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isRegistering}
        className="w-full btn-primary py-2.5 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 mt-2 disabled:opacity-50"
      >
        {isRegistering ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Creating Account...</span>
          </>
        ) : (
          <>
            <span>Register & Start Shopping</span>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>

      {/* Login Switch Link */}
      <div className="text-center pt-2">
        <p className="text-xs text-slate-400">
          Already have an account?{' '}
          <Link
            to="/login"
            state={{ from: location.state?.from }}
            className="text-amber-400 hover:text-amber-300 font-bold hover:underline"
          >
            Sign In Here
          </Link>
        </p>
      </div>
    </form>
  );
}

export default RegisterForm;
