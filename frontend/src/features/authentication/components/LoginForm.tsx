import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, ArrowRight, Loader2 } from 'lucide-react';
import PasswordField from './PasswordField';
import useAuth from '../hooks/useAuth';

const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export function LoginForm() {
  const { login, isLoggingIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect destination after login, default to /shop
  const from = (location.state as { from?: { pathname?: string } })?.from?.pathname || '/shop';

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      await login(data);
      navigate(from, { replace: true });
    } catch {
      // Handled in useAuth onError toast
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Email Field */}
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

      {/* Password Field */}
      <PasswordField
        label="Password"
        placeholder="••••••••"
        {...register('password')}
        error={errors.password?.message}
      />

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoggingIn}
        className="w-full btn-primary py-2.5 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 mt-2 disabled:opacity-50"
      >
        {isLoggingIn ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Signing In...</span>
          </>
        ) : (
          <>
            <span>Sign In to Garage</span>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>

      {/* Register Switch Link */}
      <div className="text-center pt-2">
        <p className="text-xs text-slate-400">
          Don't have an account?{' '}
          <Link
            to="/register"
            state={{ from: location.state?.from }}
            className="text-amber-400 hover:text-amber-300 font-bold hover:underline"
          >
            Create Customer Account
          </Link>
        </p>
      </div>
    </form>
  );
}

export default LoginForm;
