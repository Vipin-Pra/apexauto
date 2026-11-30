import React from 'react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { User, Phone, MapPin, Building, Globe } from 'lucide-react';
import { CheckoutFormData } from '../schemas/checkoutSchema';

interface ShippingAddressFormProps {
  register: UseFormRegister<CheckoutFormData>;
  errors: FieldErrors<CheckoutFormData>;
}

export function ShippingAddressForm({ register, errors }: ShippingAddressFormProps) {
  const shippingErrors = errors.shippingAddress;

  return (
    <div className="card-automotive p-6 space-y-4">
      <div className="border-b border-slate-800 pb-3">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <MapPin className="w-4 h-4 text-amber-500" />
          <span>Shipping Address</span>
        </h3>
        <p className="text-xs text-slate-400 mt-0.5">
          Where should we deliver your automotive replacement parts?
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Full Name */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
            Recipient Full Name
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
              <User className="w-4 h-4" />
            </div>
            <input
              type="text"
              placeholder="Jane Doe"
              {...register('shippingAddress.fullName')}
              className={`w-full bg-slate-900 border rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none transition-colors ${
                shippingErrors?.fullName
                  ? 'border-red-500/80 focus:ring-1 focus:ring-red-500'
                  : 'border-slate-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500'
              }`}
            />
          </div>
          {shippingErrors?.fullName && (
            <p className="text-[11px] text-red-400 font-medium">{shippingErrors.fullName.message}</p>
          )}
        </div>

        {/* Phone */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
            Contact Phone Number
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
              <Phone className="w-4 h-4" />
            </div>
            <input
              type="tel"
              placeholder="+1 (555) 234-5678"
              {...register('shippingAddress.phone')}
              className={`w-full bg-slate-900 border rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none transition-colors ${
                shippingErrors?.phone
                  ? 'border-red-500/80 focus:ring-1 focus:ring-red-500'
                  : 'border-slate-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500'
              }`}
            />
          </div>
          {shippingErrors?.phone && (
            <p className="text-[11px] text-red-400 font-medium">{shippingErrors.phone.message}</p>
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
            placeholder="123 Performance Motorway, Suite 4B"
            {...register('shippingAddress.streetAddress')}
            className={`w-full bg-slate-900 border rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none transition-colors ${
              shippingErrors?.streetAddress
                ? 'border-red-500/80 focus:ring-1 focus:ring-red-500'
                : 'border-slate-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500'
            }`}
          />
        </div>
        {shippingErrors?.streetAddress && (
          <p className="text-[11px] text-red-400 font-medium">{shippingErrors.streetAddress.message}</p>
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
            {...register('shippingAddress.city')}
            className={`w-full bg-slate-900 border rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none transition-colors ${
              shippingErrors?.city
                ? 'border-red-500/80 focus:ring-1 focus:ring-red-500'
                : 'border-slate-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500'
            }`}
          />
          {shippingErrors?.city && (
            <p className="text-[11px] text-red-400 font-medium">{shippingErrors.city.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
            State / Province
          </label>
          <input
            type="text"
            placeholder="MI"
            {...register('shippingAddress.state')}
            className={`w-full bg-slate-900 border rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none transition-colors ${
              shippingErrors?.state
                ? 'border-red-500/80 focus:ring-1 focus:ring-red-500'
                : 'border-slate-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500'
            }`}
          />
          {shippingErrors?.state && (
            <p className="text-[11px] text-red-400 font-medium">{shippingErrors.state.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
            Postal Code
          </label>
          <input
            type="text"
            placeholder="48201"
            {...register('shippingAddress.postalCode')}
            className={`w-full bg-slate-900 border rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none transition-colors ${
              shippingErrors?.postalCode
                ? 'border-red-500/80 focus:ring-1 focus:ring-red-500'
                : 'border-slate-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500'
            }`}
          />
          {shippingErrors?.postalCode && (
            <p className="text-[11px] text-red-400 font-medium">{shippingErrors.postalCode.message}</p>
          )}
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
            {...register('shippingAddress.country')}
            className={`w-full bg-slate-900 border rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none transition-colors ${
              shippingErrors?.country
                ? 'border-red-500/80 focus:ring-1 focus:ring-red-500'
                : 'border-slate-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500'
            }`}
          />
        </div>
        {shippingErrors?.country && (
          <p className="text-[11px] text-red-400 font-medium">{shippingErrors.country.message}</p>
        )}
      </div>
    </div>
  );
}

export default ShippingAddressForm;
