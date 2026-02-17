import React from 'react';
import { Restaurant, User, UserRole } from '../types';
import { Building2, MapPin } from 'lucide-react';

interface StoreSelectorProps {
  restaurants: Restaurant[];
  selectedRestaurantId: string;
  onSelect: (id: string) => void;
  currentUser: User;
}

export const StoreSelector: React.FC<StoreSelectorProps> = ({ restaurants, selectedRestaurantId, onSelect, currentUser }) => {
  // Filter restaurants based on role
  const availableRestaurants = restaurants.filter(r => {
    if (currentUser.role === UserRole.OWNER) return true;
    if (currentUser.role === UserRole.GENERAL_MANAGER) return r.region === currentUser.assignedRegion;
    return r.id === currentUser.assignedStoreId;
  });

  if (availableRestaurants.length <= 1) return null;

  return (
    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm mb-6">
      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Select Location</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {availableRestaurants.map(rest => (
          <button
            key={rest.id}
            onClick={() => onSelect(rest.id)}
            className={`flex items-start gap-3 p-3 rounded-lg border text-left transition-all ${
              selectedRestaurantId === rest.id
                ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500'
                : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'
            }`}
          >
            <div className={`p-2 rounded-md ${selectedRestaurantId === rest.id ? 'bg-blue-200 text-blue-700' : 'bg-slate-100 text-slate-500'}`}>
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <div className={`font-bold text-sm ${selectedRestaurantId === rest.id ? 'text-blue-900' : 'text-slate-700'}`}>
                {rest.name}
              </div>
              <div className="flex items-center gap-1 text-xs text-slate-500 mt-1">
                <MapPin className="h-3 w-3" /> {rest.region}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};