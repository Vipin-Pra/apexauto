import React from 'react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { User, Phone, MapPin, Building, Globe } from 'lucide-react';
import { CheckoutFormData } from '../schemas/checkoutSchema';

interface BillingAddressFormProps {
  register: UseFormRegister<CheckoutFormData>;
  errors: FieldErrors<CheckoutFormData>;
}

export function BillingAddressForm({ register, errors }: BillingAddressFormProps) {
  const billingErrors = errors.billingAddress;

  return (
    <div className="card-automotive p-6 space-y-4">
      <div className="border-b border-slate-800 pb-3">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <MapPin className="w-4 h-4 text-amber-500" />
          <span>Billing Address</span>
        </h3>
        <p className="text-xs text-slate-400 mt-0.5">
          Enter the billing address registered with your payment method.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Full Name */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
            Billing Name
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
              <User className="w-4 h-4" />
            </div>
            <input
              type="text"
              placeholder="Jane Doe"
              {...register('billingAddress.fullName')}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
            />
          </div>
          {billingErrors?.fullName && (
            <p className="text-[11px] text-red-400 font-medium">{billingErrors.fullName.message}</p>
          )}
        </div>

        {/* Phone */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
            Billing Phone
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
              <Phone className="w-4 h-4" />
            </div>
            <input
              type="tel"
              placeholder="+1 (555) 234-5678"
              {...register('billingAddress.phone')}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
            />
          </div>
          {billingErrors?.phone && (
            <p className="text-[11px] text-red-400 font-medium">{billingErrors.phone.message}</p>
          )}
        </div>
      </div>

      {/* Street Address */}
      <div className="space-y-1.5">
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
          Street Address
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
            <Building className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="123 Bank St"
            {...register('billingAddress.streetAddress')}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
          />
        </div>
        {billingErrors?.streetAddress && (
          <p className="text-[11px] text-red-400 font-medium">{billingErrors.streetAddress.message}</p>
        )}
      </div>

      {/* City, State, Postal Code */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
            City
          </label>
          <input
            type="text"
            placeholder="Detroit"
            {...register('billingAddress.city')}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
            State / Province
          </label>
          <input
            type="text"
            placeholder="MI"
            {...register('billingAddress.state')}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
            Postal Code
          </label>
          <input
            type="text"
            placeholder="48201"
            {...register('billingAddress.postalCode')}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
          />
        </div>
      </div>

      {/* Country */}
      <div className="space-y-1.5">
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
          Country
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
            <Globe className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="United States"
            {...register('billingAddress.country')}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
          />
        </div>
      </div>
    </div>
  );
}

export default BillingAddressForm;
