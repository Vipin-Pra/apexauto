import React, { useState, useEffect } from 'react';
import { Loader2, Car, CheckCircle } from 'lucide-react';
import vehicleService from '@/features/vehicles/services/vehicleService';
import { VehicleVariant } from '@/features/vehicles/types';
import { Vehicle } from '@/types/vehicle';

interface VehicleVariantSelectorProps {
  onVehicleResolved: (vehicle: Vehicle | null) => void;
  resolvedVehicle: Vehicle | null;
}

export function VehicleVariantSelector({
  onVehicleResolved,
  resolvedVehicle,
}: VehicleVariantSelectorProps) {
  const [years, setYears] = useState<number[]>([]);
  const [makes, setMakes] = useState<string[]>([]);
  const [models, setModels] = useState<string[]>([]);
  const [variants, setVariants] = useState<VehicleVariant[]>([]);

  const [selectedYear, setSelectedYear] = useState<number | ''>('');
  const [selectedMake, setSelectedMake] = useState<string>('');
  const [selectedModel, setSelectedModel] = useState<string>('');
  const [selectedVariantIndex, setSelectedVariantIndex] = useState<number | ''>('');

  const [isLoadingYears, setIsLoadingYears] = useState(false);
  const [isLoadingMakes, setIsLoadingMakes] = useState(false);
  const [isLoadingModels, setIsLoadingModels] = useState(false);
  const [isLoadingVariants, setIsLoadingVariants] = useState(false);
  const [isResolving, setIsResolving] = useState(false);

  // Load Years
  useEffect(() => {
    async function loadYears() {
      setIsLoadingYears(true);
      try {
        const fetchedYears = await vehicleService.getYears();
        setYears(fetchedYears);
      } catch (err) {
        console.error('Failed to load vehicle years', err);
      } finally {
        setIsLoadingYears(false);
      }
    }
    loadYears();
  }, []);

  // When year changes, load makes
  const handleYearChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value ? Number(e.target.value) : '';
    setSelectedYear(val);
    setSelectedMake('');
    setSelectedModel('');
    setSelectedVariantIndex('');
    setMakes([]);
    setModels([]);
    setVariants([]);
    onVehicleResolved(null);

    if (val) {
      setIsLoadingMakes(true);
      try {
        const fetchedMakes = await vehicleService.getMakes(val);
        setMakes(fetchedMakes);
      } catch (err) {
        console.error('Failed to load makes', err);
      } finally {
        setIsLoadingMakes(false);
      }
    }
  };

  // When make changes, load models
  const handleMakeChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setSelectedMake(val);
    setSelectedModel('');
    setSelectedVariantIndex('');
    setModels([]);
    setVariants([]);
    onVehicleResolved(null);

    if (selectedYear && val) {
      setIsLoadingModels(true);
      try {
        const fetchedModels = await vehicleService.getModels(Number(selectedYear), val);
        setModels(fetchedModels);
      } catch (err) {
        console.error('Failed to load models', err);
      } finally {
        setIsLoadingModels(false);
      }
    }
  };

  // When model changes, load variants
  const handleModelChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setSelectedModel(val);
    setSelectedVariantIndex('');
    setVariants([]);
    onVehicleResolved(null);

    if (selectedYear && selectedMake && val) {
      setIsLoadingVariants(true);
      try {
        const fetchedVariants = await vehicleService.getVariants(Number(selectedYear), selectedMake, val);
        setVariants(fetchedVariants);
      } catch (err) {
        console.error('Failed to load variants', err);
      } finally {
        setIsLoadingVariants(false);
      }
    }
  };

  // When variant changes, resolve exact vehicle
  const handleVariantChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const idx = e.target.value !== '' ? Number(e.target.value) : '';
    setSelectedVariantIndex(idx);

    if (idx !== '' && selectedYear && selectedMake && selectedModel) {
      const chosenVariant = variants[idx];
      setIsResolving(true);
      try {
        const resolved = await vehicleService.resolveVehicle({
          year: Number(selectedYear),
          make: selectedMake,
          model: selectedModel,
          submodel: chosenVariant.submodel,
          engine: chosenVariant.engine,
        });
        onVehicleResolved(resolved);
      } catch (err) {
        console.error('Failed to resolve vehicle', err);
        onVehicleResolved(null);
      } finally {
        setIsResolving(false);
      }
    } else {
      onVehicleResolved(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Year */}
        <div>
          <label htmlFor="vehicle-year" className="block text-[11px] font-semibold text-slate-300 mb-1">
            Year {isLoadingYears && <Loader2 className="w-3 h-3 inline animate-spin text-amber-500" />}
          </label>
          <select
            id="vehicle-year"
            aria-label="Year"
            value={selectedYear}
            onChange={handleYearChange}
            disabled={isLoadingYears || years.length === 0}
            className="input-automotive w-full text-xs py-2"
          >
            <option value="">Select Year</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>

        {/* Make */}
        <div>
          <label htmlFor="vehicle-make" className="block text-[11px] font-semibold text-slate-300 mb-1">
            Make {isLoadingMakes && <Loader2 className="w-3 h-3 inline animate-spin text-amber-500" />}
          </label>
          <select
            id="vehicle-make"
            aria-label="Make"
            value={selectedMake}
            onChange={handleMakeChange}
            disabled={!selectedYear || isLoadingMakes}
            className="input-automotive w-full text-xs py-2"
          >
            <option value="">Select Make</option>
            {makes.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        {/* Model */}
        <div>
          <label htmlFor="vehicle-model" className="block text-[11px] font-semibold text-slate-300 mb-1">
            Model {isLoadingModels && <Loader2 className="w-3 h-3 inline animate-spin text-amber-500" />}
          </label>
          <select
            id="vehicle-model"
            aria-label="Model"
            value={selectedModel}
            onChange={handleModelChange}
            disabled={!selectedMake || isLoadingModels}
            className="input-automotive w-full text-xs py-2"
          >
            <option value="">Select Model</option>
            {models.map((mod) => (
              <option key={mod} value={mod}>
                {mod}
              </option>
            ))}
          </select>
        </div>

        {/* Submodel & Engine Variant */}
        <div>
          <label htmlFor="vehicle-variant" className="block text-[11px] font-semibold text-slate-300 mb-1">
            Trim / Engine {isLoadingVariants && <Loader2 className="w-3 h-3 inline animate-spin text-amber-500" />}
          </label>
          <select
            id="vehicle-variant"
            aria-label="Trim / Engine"
            value={selectedVariantIndex}
            onChange={handleVariantChange}
            disabled={!selectedModel || isLoadingVariants}
            className="input-automotive w-full text-xs py-2"
          >
            <option value="">Select Variant</option>
            {variants.map((v, idx) => (
              <option key={idx} value={idx}>
                {v.submodel || 'Base'} — {v.engine || 'Standard'}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Resolution Indicator */}
      {isResolving && (
        <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-2 text-xs text-amber-400">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>Resolving authoritative vehicle database ID...</span>
        </div>
      )}

      {resolvedVehicle && (
        <div className="p-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <Car className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-white">
                {resolvedVehicle.year} {resolvedVehicle.make} {resolvedVehicle.model} {resolvedVehicle.engine}
              </div>
              <div className="text-[11px] font-mono text-emerald-400">Database Vehicle ID: #{resolvedVehicle.id}</div>
            </div>
          </div>
          <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-400">
            <CheckCircle className="w-4 h-4" />
            <span>Ready to Assign</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default VehicleVariantSelector;
