import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Wrench, 
  Search, 
  ArrowRight, 
  Disc, 
  Gauge, 
  Zap, 
  Wind, 
  Cog, 
  Thermometer, 
  Sliders, 
  Sparkles,
  Lock,
  Truck
} from 'lucide-react';
import VehicleSelector from '@/features/vehicles/components/VehicleSelector';
import CategoryCard from '@/components/common/CategoryCard';
import useVehicleStore from '@/store/vehicleStore';

const POPULAR_CATEGORIES = [
  {
    title: 'Engine Parts',
    slug: 'Engine',
    icon: Gauge,
    description: 'Pistons, camshafts, timing belts, gaskets, and engine mounts.',
    partCount: '340+ Parts',
    featured: true,
  },
  {
    title: 'Brake Systems',
    slug: 'Brakes',
    icon: Disc,
    description: 'Ceramic brake pads, drilled rotors, calipers, and master cylinders.',
    partCount: '210+ Parts',
    featured: true,
  },
  {
    title: 'Suspension & Steering',
    slug: 'Suspension',
    icon: Sliders,
    description: 'Struts, control arms, sway bars, ball joints, and tie rods.',
    partCount: '180+ Parts',
  },
  {
    title: 'Electrical & Lighting',
    slug: 'Electrical',
    icon: Zap,
    description: 'Alternators, starters, ignition coils, spark plugs, and LED bulbs.',
    partCount: '195+ Parts',
  },
  {
    title: 'Filters & Maintenance',
    slug: 'Filters',
    icon: Wind,
    description: 'Engine oil filters, cabin air filters, and fuel water separators.',
    partCount: '95+ Parts',
  },
  {
    title: 'Transmission & Drivetrain',
    slug: 'Transmission',
    icon: Cog,
    description: 'Clutch kits, torque converters, transmission pans, and axle shafts.',
    partCount: '125+ Parts',
  },
  {
    title: 'Cooling & Heating',
    slug: 'Cooling',
    icon: Thermometer,
    description: 'Aluminum radiators, water pumps, thermostats, and cooling fans.',
    partCount: '80+ Parts',
  },
  {
    title: 'Automotive Accessories',
    slug: 'Accessories',
    icon: Sparkles,
    description: 'Heavy-duty floor mats, diagnostic tools, and exterior styling.',
    partCount: '150+ Parts',
  },
];

const VALUE_PROPOSITIONS = [
  {
    title: 'Precision Vehicle Compatibility',
    description: 'Our Year-Make-Model engine verifies fitment relationships against the relational database before suggesting parts.',
    icon: ShieldCheck,
  },
  {
    title: 'Quality Automotive Parts',
    description: 'Sourced from certified OEM suppliers and rigorous Tier-1 aftermarket manufacturers with full manufacturer warranties.',
    icon: Wrench,
  },
  {
    title: 'Secure Stripe Checkout',
    description: 'Enterprise-grade payment security featuring end-to-end tokenization and cryptographic webhook event validation.',
    icon: Lock,
  },
  {
    title: 'Reliable Customer Experience',
    description: 'Automated pessimistic inventory reservation prevents out-of-stock orders and ensures rapid dispatch.',
    icon: Truck,
  },
];

export function HomePage() {
  const { selectedVehicle } = useVehicleStore();

  const handleScrollToSelector = () => {
    const el = document.getElementById('ymm-selector-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-16">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border border-slate-800 p-8 sm:p-14 shadow-2xl">
        <div className="relative z-10 max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <ShieldCheck className="w-4 h-4" />
            <span>Guaranteed Year-Make-Model Fitment Engine</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
            Find the <span className="text-amber-500">Right Parts</span> for Your Vehicle
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
            Discover quality automotive replacement parts with accurate vehicle compatibility.
            Avoid returns with our authoritative fitment database covering exact Year, Make, Model, Trim, and Engine specifications.
          </p>

          <div className="pt-2 flex flex-wrap gap-4">
            <button
              onClick={handleScrollToSelector}
              className="btn-primary flex items-center gap-2 px-5 py-3 text-sm"
            >
              <Wrench className="w-4 h-4 text-slate-950" />
              <span>Select Your Vehicle</span>
            </button>
            <Link
              to="/shop"
              className="btn-secondary flex items-center gap-2 px-5 py-3 text-sm"
            >
              <Search className="w-4 h-4 text-slate-300" />
              <span>Browse Catalog</span>
            </Link>
          </div>
        </div>

        {/* Ambient background styling */}
        <div className="absolute right-0 top-0 -mt-12 -mr-12 w-96 h-96 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />
      </section>

      {/* 2. Critical YMM Vehicle Selector */}
      <section id="ymm-selector-section" className="scroll-mt-24">
        <VehicleSelector redirectToShop={true} />
      </section>

      {/* 3. Popular Categories Section */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <div className="text-xs font-bold tracking-wider uppercase text-amber-500">
              Extensive Catalog
            </div>
            <h2 className="text-2xl font-black text-white mt-1">
              Popular Automotive Categories
            </h2>
          </div>
          <Link
            to="/shop"
            className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1 transition-colors"
          >
            <span>View All Categories</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {POPULAR_CATEGORIES.map((category) => (
            <CategoryCard
              key={category.slug}
              title={category.title}
              slug={category.slug}
              icon={category.icon}
              description={category.description}
              partCount={category.partCount}
              featured={category.featured}
            />
          ))}
        </div>
      </section>

      {/* 4. Why Choose Us Section */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="text-xs font-bold tracking-wider uppercase text-amber-500">
            The ApexAuto Advantage
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Why Shop Spare Parts With Us?
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Built from the ground up for precision vehicle fitment, verified stock levels, and transparent automotive shopping.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {VALUE_PROPOSITIONS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="card-automotive flex flex-col justify-between space-y-4 hover:border-slate-700 transition-colors"
              >
                <div className="w-11 h-11 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Promotional / Catalog Callout */}
      <section className="card-automotive border-amber-500/30 bg-gradient-to-r from-slate-900 via-slate-900 to-amber-950/20 p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl text-center sm:text-left">
          <h3 className="text-lg font-bold text-white">
            {selectedVehicle
              ? `Ready to find parts for your ${selectedVehicle.year} ${selectedVehicle.make} ${selectedVehicle.model}?`
              : 'Need certified OEM or aftermarket components?'}
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Browse our full catalog filtered by brand, category, and real-time inventory availability.
          </p>
        </div>

        <Link
          to="/shop"
          className="btn-primary py-3 px-6 text-xs uppercase tracking-wider font-bold shrink-0 flex items-center gap-2"
        >
          <span>Explore Catalog</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}

export default HomePage;
