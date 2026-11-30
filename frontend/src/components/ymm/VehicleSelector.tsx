'use client';

import React, { useState } from 'react';
import { VehicleFilterState } from '@/types/vehicle';

export default function VehicleSelector() {
  const [filter, setFilter] = useState<VehicleFilterState>({});

  return (
    <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-6 shadow-xl backdrop-blur-sm">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <span>Select Your Vehicle</span>
          <span className="text-xs bg-slate-700 text-slate-300 px-2 py-0.5 rounded">YMM Fitment</span>
        </h3>
        <p className="text-xs text-slate-400 mt-1">Select Year, Make, Model, and Engine to ensure guaranteed fitment.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="block text-xs uppercase font-medium text-slate-400 mb-1">1. Year</label>
          <select
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
            value={filter.year || ''}
            onChange={(e) => setFilter({ ...filter, year: Number(e.target.value) || undefined })}
          >
            <option value="">Select Year</option>
            <option value="2024">2024</option>
            <option value="2023">2023</option>
            <option value="2022">2022</option>
            <option value="2021">2021</option>
            <option value="2020">2020</option>
          </select>
        </div>

        <div>
          <label className="block text-xs uppercase font-medium text-slate-400 mb-1">2. Make</label>
          <select
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
            value={filter.make || ''}
            onChange={(e) => setFilter({ ...filter, make: e.target.value || undefined })}
          >
            <option value="">Select Make</option>
            <option value="Ford">Ford</option>
            <option value="Toyota">Toyota</option>
            <option value="Honda">Honda</option>
            <option value="BMW">BMW</option>
          </select>
        </div>

        <div>
          <label className="block text-xs uppercase font-medium text-slate-400 mb-1">3. Model</label>
          <select
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
            value={filter.model || ''}
            onChange={(e) => setFilter({ ...filter, model: e.target.value || undefined })}
          >
            <option value="">Select Model</option>
            <option value="F-150">F-150</option>
            <option value="Camry">Camry</option>
            <option value="Civic">Civic</option>
            <option value="330i">330i</option>
          </select>
        </div>

        <div>
          <label className="block text-xs uppercase font-medium text-slate-400 mb-1">4. Engine</label>
          <select
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
            value={filter.engine || ''}
            onChange={(e) => setFilter({ ...filter, engine: e.target.value || undefined })}
          >
            <option value="">All Engines</option>
            <option value="2.0L I4">2.0L I4</option>
            <option value="2.5L I4">2.5L I4</option>
            <option value="3.5L V6">3.5L V6</option>
          </select>
        </div>
      </div>
    </div>
  );
}
