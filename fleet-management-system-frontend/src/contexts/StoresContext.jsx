// src/stores/StoreProvider.js
import { createContext, useContext } from 'react';
import vehicleStore from '@/stores/Vehicle/VehicleStore.js';
import tripStore from '@/stores/Trip/TripStore';
import operationStore from '@/stores/Operation/OperationStore';

const stores = {
  vehicleStore,
  tripStore,
  operationStore,
};

if (import.meta.env.VITE_APP_STAGE === 'dev') {
  window.stores = stores;
}

const StoreContext = createContext(stores);

export function StoreProvider({ children }) {
  return <StoreContext.Provider value={stores}>{children}</StoreContext.Provider>;
}

export const useStores = () => useContext(StoreContext);
