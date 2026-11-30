import { describe, it, expect, beforeEach } from 'vitest';
import useVehicleStore from './vehicleStore';
import { Vehicle } from '@/features/vehicles/types';

describe('vehicleStore', () => {
  beforeEach(() => {
    useVehicleStore.getState().clearVehicle();
  });

  it('initializes with no selected vehicle', () => {
    const state = useVehicleStore.getState();
    expect(state.selectedVehicle).toBeNull();
    expect(state.isVehicleSelected()).toBe(false);
  });

  it('sets and validates a selected vehicle', () => {
    const mockVehicle: Vehicle = {
      id: 10,
      year: 2020,
      make: 'Honda',
      model: 'Civic',
      submodel: 'EX',
      engine: '1.5L Turbo',
    };

    useVehicleStore.getState().setSelectedVehicle(mockVehicle);

    const state = useVehicleStore.getState();
    expect(state.selectedVehicle).toEqual(mockVehicle);
    expect(state.isVehicleSelected()).toBe(true);
    expect(state.selectionState.year).toBe(2020);
    expect(state.selectionState.make).toBe('Honda');
    expect(state.selectionState.model).toBe('Civic');
  });

  it('rejects an invalid vehicle object and sets null', () => {
    // @ts-expect-error Testing invalid input at runtime
    useVehicleStore.getState().setSelectedVehicle({ foo: 'bar' });

    const state = useVehicleStore.getState();
    expect(state.selectedVehicle).toBeNull();
    expect(state.isVehicleSelected()).toBe(false);
  });

  it('clears vehicle and resets selection state', () => {
    const mockVehicle: Vehicle = {
      id: 10,
      year: 2020,
      make: 'Honda',
      model: 'Civic',
    };

    useVehicleStore.getState().setSelectedVehicle(mockVehicle);
    useVehicleStore.getState().clearVehicle();

    const state = useVehicleStore.getState();
    expect(state.selectedVehicle).toBeNull();
    expect(state.selectionState.year).toBeUndefined();
    expect(state.selectionState.make).toBeUndefined();
  });
});
