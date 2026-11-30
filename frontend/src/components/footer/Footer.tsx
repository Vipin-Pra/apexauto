import React from 'react';
import { Link } from 'react-router-dom';
import { Wrench, ShieldCheck, Truck, RefreshCw, Award } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 mt-auto">
      {/* Value Proposition Highlights */}
      <div className="border-b border-slate-800/80 bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-500 border border-amber-500/20 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Guaranteed Fitment</h4>
              <p className="text-xs text-slate-400 mt-1">Precise Year-Make-Model compatibility verification backed by our engine.</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-500 border border-amber-500/20 shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Rapid Dispatch</h4>
              <p className="text-xs text-slate-400 mt-1">Real-time inventory reservation and express automotive shipping.</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-500 border border-amber-500/20 shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">OEM & Quality Grade</h4>
              <p className="text-xs text-slate-400 mt-1">Certified replacement components from trusted automotive manufacturers.</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-500 border border-amber-500/20 shrink-0">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Hassle-Free Returns</h4>
              <p className="text-xs text-slate-400 mt-1">30-day money-back guarantee on all uninstalled, boxed spare parts.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500">
              <Wrench className="w-4 h-4" />
            </div>
            <span className="text-lg font-black tracking-wider uppercase text-white">
              Apex<span className="text-amber-500">Auto</span>
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Enterprise automotive spare parts marketplace delivering precision vehicle fitment, real-time stock control, and secure transactions.
          </p>
        </div>

        <div>
          <h5 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Popular Categories</h5>
          <ul className="space-y-2 text-xs">
            <li><Link to="/shop?category=Brakes" className="hover:text-amber-400 transition-colors">Brake Systems & Rotors</Link></li>
            <li><Link to="/shop?category=Engine" className="hover:text-amber-400 transition-colors">Engine Components</Link></li>
            <li><Link to="/shop?category=Suspension" className="hover:text-amber-400 transition-colors">Suspension & Steering</Link></li>
            <li><Link to="/shop?category=Electrical" className="hover:text-amber-400 transition-colors">Starters & Alternators</Link></li>
            <li><Link to="/shop?category=Filters" className="hover:text-amber-400 transition-colors">Oil & Air Filters</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Customer Care & Legal</h5>
          <ul className="space-y-2 text-xs">
            <li><Link to="/orders" className="hover:text-amber-400 transition-colors">Order Tracking</Link></li>
            <li><Link to="/profile" className="hover:text-amber-400 transition-colors">My Account</Link></li>
            <li><Link to="/contact" className="hover:text-amber-400 transition-colors">Contact Support</Link></li>
            <li><span className="text-slate-500">Fitment Guarantee Policy</span></li>
            <li><span className="text-slate-500">Privacy Policy</span></li>
            <li><span className="text-slate-500">Terms & Conditions</span></li>
          </ul>
        </div>

        <div>
          <h5 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Backend Connection</h5>
          <p className="text-xs text-slate-400 mb-2">
            API Gateway: <span className="text-emerald-400 font-mono">http://localhost:8080/api/v1</span>
          </p>
          <div className="text-[11px] text-slate-500">
            Powered by Spring Boot 3.2, MySQL 8.4 & Stripe Checkout.
          </div>
        </div>
      </div>

      <div className="border-t border-slate-900 py-6 text-center text-xs text-slate-500">
        &copy; {new Date().getFullYear()} ApexAuto Parts Inc. All rights reserved. Upskill Campus Virtual Internship.
      </div>
    </footer>
  );
}

export default Footer;
