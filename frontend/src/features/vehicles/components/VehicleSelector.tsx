import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Car, 
  Wrench, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  RotateCcw, 
  ArrowRight,
  ShieldAlert
} from 'lucide-react';
import { toast } from 'sonner';
import useVehicleStore from '@/store/vehicleStore';
import { 
  useVehicleYears, 
  useVehicleMakes, 
  useVehicleModels, 
  useVehicleVariants,
  useResolveVehicleMutation 
} from '../hooks/useVehicles';
import { VehicleVariant } from '../types';
import SelectedVehicleBanner from './SelectedVehicleBanner';
import { getErrorMessage } from '@/services/api';

interface VehicleSelectorProps {
  onVehicleResolved?: () => void;
  className?: string;
  redirectToShop?: boolean;
}

export function VehicleSelector({
  onVehicleResolved,
  className = '',
  redirectToShop = false,
}: VehicleSelectorProps) {
  const navigate = useNavigate();
  const { selectedVehicle, clearVehicle, setSelectedVehicle } = useVehicleStore();

  const [year, setYear] = useState<number | undefined>(undefined);
  const [make, setMake] = useState<string>('');
  const [model, setModel] = useState<string>('');
  const [submodel, setSubmodel] = useState<string>('');
  const [engine, setEngine] = useState<string>('');

  const [ambiguousVariants, setAmbiguousVariants] = useState<VehicleVariant[] | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState<boolean>(false);

  // Queries
  const { data: years = [], isLoading: loadingYears, isError: errorYears } = useVehicleYears();
  const { data: makes = [], isLoading: loadingMakes } = useVehicleMakes(year);
  const { data: models = [], isLoading: loadingModels } = useVehicleModels(year, make);
  const { data: variants = [], isLoading: loadingVariants } = useVehicleVariants(year, make, model);

  // Submodel & Engine options derived from variants
  const submodelOptions = useMemo(() => {
    if (!variants.length) return [];
    const set = new Set<string>();
    variants.forEach((v) => {
      if (v.submodel) set.add(v.submodel);
    });
    return Array.from(set).sort();
  }, [variants]);

  const engineOptions = useMemo(() => {
    if (!variants.length) return [];
    const set = new Set<string>();
    variants.forEach((v) => {
      if (!submodel || v.submodel === submodel) {
        if (v.engine) set.add(v.engine);
      }
    });
    return Array.from(set).sort();
  }, [variants, submodel]);

  const resolveMutation = useResolveVehicleMutation();

  // Handle cascaded resets
  const handleYearChange = (newYear: number | undefined) => {
    setYear(newYear);
    setMake('');
    setModel('');
    setSubmodel('');
    setEngine('');
    setAmbiguousVariants(null);
    setErrorMessage(null);
  };

  const handleMakeChange = (newMake: string) => {
    setMake(newMake);
    setModel('');
    setSubmodel('');
    setEngine('');
    setAmbiguousVariants(null);
    setErrorMessage(null);
  };

  const handleModelChange = (newModel: string) => {
    setModel(newModel);
    setSubmodel('');
    setEngine('');
    setAmbiguousVariants(null);
    setErrorMessage(null);
  };

  const handleSubmodelChange = (newSubmodel: string) => {
    setSubmodel(newSubmodel);
    setEngine('');
    setAmbiguousVariants(null);
    setErrorMessage(null);
  };

  const handleEngineChange = (newEngine: string) => {
    setEngine(newEngine);
    setAmbiguousVariants(null);
    setErrorMessage(null);
  };

  const handleReset = () => {
    setYear(undefined);
    setMake('');
    setModel('');
    setSubmodel('');
    setEngine('');
    setAmbiguousVariants(null);
    setErrorMessage(null);
  };

  const handleSelectExplicitVariant = (variant: VehicleVariant) => {
    setSubmodel(variant.submodel || '');
    setEngine(variant.engine || '');
    setAmbiguousVariants(null);
    handleResolve({
      year: variant.year,
      make: variant.make,
      model: variant.model,
      submodel: variant.submodel,
      engine: variant.engine,
    });
  };

  const handleResolve = async (customParams?: {
    year: number;
    make: string;
    model: string;
    submodel?: string;
    engine?: string;
  }) => {
    const paramsToResolve = customParams ?? {
      year: year!,
      make,
      model,
      submodel: submodel || undefined,
      engine: engine || undefined,
    };

    if (!paramsToResolve.year || !paramsToResolve.make || !paramsToResolve.model) {
      setErrorMessage('Please select Year, Make, and Model.');
      return;
    }

    setErrorMessage(null);
    setAmbiguousVariants(null);

    try {
      const resolvedVehicle = await resolveMutation.mutateAsync(paramsToResolve);
      setSelectedVehicle(resolvedVehicle);
      toast.success(
        `Vehicle Confirmed: ${resolvedVehicle.year} ${resolvedVehicle.make} ${resolvedVehicle.model}`
      );
      setIsEditing(false);
      if (onVehicleResolved) {
        onVehicleResolved();
      }
      if (redirectToShop) {
        navigate('/shop');
      }
    } catch (err: unknown) {
      // Check for AmbiguousVehicleException in response details
      const anyErr = err as { response?: { status?: number; data?: { details?: { availableVariants?: VehicleVariant[] } } } };
      if (
        anyErr?.response?.status === 400 &&
        anyErr?.response?.data?.details?.availableVariants
      ) {
        setAmbiguousVariants(anyErr.response.data.details.availableVariants);
        setErrorMessage(
          'Multiple vehicle trims match. Please specify the exact submodel or engine variant below.'
        );
      } else {
        const msg = getErrorMessage(err);
        setErrorMessage(msg);
        toast.error(msg);
      }
    }
  };

  // If a vehicle is already active and user is not actively editing
  if (selectedVehicle && !isEditing) {
    return (
      <div className={`space-y-4 ${className}`}>
        <SelectedVehicleBanner
          vehicle={selectedVehicle}
          onChangeVehicle={() => {
            setYear(selectedVehicle.year);
            setMake(selectedVehicle.make);
            setModel(selectedVehicle.model);
            setSubmodel(selectedVehicle.submodel || '');
            setEngine(selectedVehicle.engine || '');
            setIsEditing(true);
          }}
          onClearVehicle={() => {
            clearVehicle();
            handleReset();
          }}
        />
      </div>
    );
  }

  const isFormValid = Boolean(year && make && model);

  return (
    <div className={`card-automotive border-amber-500/20 ${className}`}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-5 border-b border-slate-800 gap-2">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Wrench className="w-5 h-5 text-amber-500" />
            <span>Select Your Vehicle</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Authoritative Year-Make-Model vehicle fitment engine for verified parts compatibility.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {(year || make || model) && (
            <button
              onClick={handleReset}
              className="text-xs text-slate-400 hover:text-white flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 transition-colors"
              title="Reset fields"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
          {selectedVehicle && isEditing && (
            <button
              onClick={() => setIsEditing(false)}
              className="text-xs text-amber-400 hover:underline px-2 py-1"
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      {/* Error / Ambiguity Alerts */}
      {errorMessage && (
        <div className="mb-5 p-3.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div className="flex-1">{errorMessage}</div>
        </div>
      )}

      {errorYears && (
        <div className="mb-5 p-3.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-red-400 shrink-0" />
          <span>Unable to connect to vehicle fitment server. Ensure backend is running at localhost:8080.</span>
        </div>
      )}

      {/* Ambiguous Variants Grid */}
      {ambiguousVariants && ambiguousVariants.length > 0 && (
        <div className="mb-5 p-4 rounded-xl bg-slate-950 border border-amber-500/40 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
            <Car className="w-4 h-4" />
            <span>Available Vehicle Trims & Engines ({ambiguousVariants.length}):</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
            {ambiguousVariants.map((variant) => (
              <button
                key={variant.id}
                onClick={() => handleSelectExplicitVariant(variant)}
                className="text-left p-2.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-amber-500 text-xs text-slate-200 hover:bg-amber-500/10 transition-colors flex items-center justify-between group"
              >
                <div>
                  <span className="font-semibold text-white">
                    {variant.submodel || 'Standard'}
                  </span>
                  <span className="text-slate-400 ml-1.5 font-mono">
                    {variant.engine || 'Standard Engine'}
                  </span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-400 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 5 Cascading Dropdowns */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        {/* 1. Year */}
        <div>
          <label className="block text-[11px] uppercase font-bold tracking-wider text-slate-400 mb-1.5 flex items-center justify-between">
            <span>1. Year</span>
            {loadingYears && <Loader2 className="w-3 h-3 animate-spin text-amber-500" />}
          </label>
          <select
            value={year || ''}
            onChange={(e) => handleYearChange(e.target.value ? Number(e.target.value) : undefined)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors"
          >
            <option value="">Select Year...</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>

        {/* 2. Make */}
        <div>
          <label className="block text-[11px] uppercase font-bold tracking-wider text-slate-400 mb-1.5 flex items-center justify-between">
            <span>2. Make</span>
            {loadingMakes && <Loader2 className="w-3 h-3 animate-spin text-amber-500" />}
          </label>
          <select
            value={make}
            disabled={!year || loadingMakes}
            onChange={(e) => handleMakeChange(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <option value="">{year ? 'Select Make...' : 'Select Year First'}</option>
            {makes.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        {/* 3. Model */}
        <div>
          <label className="block text-[11px] uppercase font-bold tracking-wider text-slate-400 mb-1.5 flex items-center justify-between">
            <span>3. Model</span>
            {loadingModels && <Loader2 className="w-3 h-3 animate-spin text-amber-500" />}
          </label>
          <select
            value={model}
            disabled={!make || loadingModels}
            onChange={(e) => handleModelChange(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <option value="">{make ? 'Select Model...' : 'Select Make First'}</option>
            {models.map((mod) => (
              <option key={mod} value={mod}>
                {mod}
              </option>
            ))}
          </select>
        </div>

        {/* 4. Submodel */}
        <div>
          <label className="block text-[11px] uppercase font-bold tracking-wider text-slate-400 mb-1.5 flex items-center justify-between">
            <span>4. Submodel</span>
            {loadingVariants && <Loader2 className="w-3 h-3 animate-spin text-amber-500" />}
          </label>
          <select
            value={submodel}
            disabled={!model || loadingVariants}
            onChange={(e) => handleSubmodelChange(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <option value="">{model ? 'All Submodels (Optional)' : 'Select Model First'}</option>
            {submodelOptions.map((sub) => (
              <option key={sub} value={sub}>
                {sub}
              </option>
            ))}
          </select>
        </div>

        {/* 5. Engine */}
        <div>
          <label className="block text-[11px] uppercase font-bold tracking-wider text-slate-400 mb-1.5 flex items-center justify-between">
            <span>5. Engine</span>
            {loadingVariants && <Loader2 className="w-3 h-3 animate-spin text-amber-500" />}
          </label>
          <select
            value={engine}
            disabled={!model || loadingVariants}
            onChange={(e) => handleEngineChange(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <option value="">{model ? 'All Engines (Optional)' : 'Select Model First'}</option>
            {engineOptions.map((eng) => (
              <option key={eng} value={eng}>
                {eng}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Action CTA */}
      <div className="mt-5 pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="text-xs text-slate-400 flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Parts compatibility verified against backend vehicle database</span>
        </div>

        <button
          onClick={() => handleResolve()}
          disabled={!isFormValid || resolveMutation.isPending}
          className="btn-primary w-full sm:w-auto px-6 py-2.5 flex items-center justify-center gap-2 text-xs uppercase tracking-wider font-bold"
        >
          {resolveMutation.isPending ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Verifying Fitment...</span>
            </>
          ) : (
            <>
              <span>Lock Vehicle Fitment</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default VehicleSelector;
