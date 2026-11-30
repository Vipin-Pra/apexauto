import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Vehicle } from '@/features/vehicles/types';

export interface SelectionState {
  year?: number;
  make?: string;
  model?: string;
  submodel?: string;
  engine?: string;
}

interface VehicleStoreState {
  selectedVehicle: Vehicle | null;
  selectionState: SelectionState;
  setSelectedVehicle: (vehicle: Vehicle | null) => void;
  setSelectionState: (state: Partial<SelectionState>) => void;
  resetSelection: () => void;
  clearVehicle: () => void;
  isVehicleSelected: () => boolean;
}

const initialSelectionState: SelectionState = {
  year: undefined,
  make: undefined,
  model: undefined,
  submodel: undefined,
  engine: undefined,
};

function isValidVehicle(vehicle: unknown): vehicle is Vehicle {
  if (!vehicle || typeof vehicle !== 'object') return false;
  const v = vehicle as Record<string, unknown>;
  return (
    typeof v.id === 'number' &&
    typeof v.year === 'number' &&
    typeof v.make === 'string' &&
    typeof v.model === 'string'
  );
}

export const useVehicleStore = create<VehicleStoreState>()(
  persist(
    (set, get) => ({
      selectedVehicle: null,
      selectionState: initialSelectionState,

      setSelectedVehicle: (vehicle) => {
        if (vehicle && isValidVehicle(vehicle)) {
          set({
            selectedVehicle: vehicle,
            selectionState: {
              year: vehicle.year,
              make: vehicle.make,
              model: vehicle.model,
              submodel: vehicle.submodel,
              engine: vehicle.engine,
            },
          });
        } else {
          set({
            selectedVehicle: null,
            selectionState: initialSelectionState,
          });
        }
      },

      setSelectionState: (newState) => {
        set((prev) => ({
          selectionState: {
            ...prev.selectionState,
            ...newState,
          },
        }));
      },

      resetSelection: () => {
        set({ selectionState: initialSelectionState });
      },

      clearVehicle: () => {
        set({
          selectedVehicle: null,
          selectionState: initialSelectionState,
        });
      },

      isVehicleSelected: () => {
        const v = get().selectedVehicle;
        return v !== null && isValidVehicle(v);
      },
    }),
    {
      name: 'apexauto_selected_vehicle',
      storage: createJSONStorage(() => localStorage),
      version: 1,
      migrate: (persistedState, version) => {
        if (version === 0) {
          return {
            selectedVehicle: null,
            selectionState: initialSelectionState,
          };
        }
        const state = persistedState as Partial<VehicleStoreState>;
        if (state.selectedVehicle && !isValidVehicle(state.selectedVehicle)) {
          return {
            selectedVehicle: null,
            selectionState: initialSelectionState,
          };
        }
        return persistedState;
      },
    }
  )
);

export default useVehicleStore;
