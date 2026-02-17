import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { ConsumerView } from './components/ConsumerView';
import { ManagerLogbook } from './components/ManagerLogbook';
import { ManagerDashboard } from './components/ManagerDashboard';
import { StoreSelector } from './components/StoreSelector';
import { ViewMode, User, LogType, UserRole, Review } from './types';
import { initialRestaurants, users } from './mockData';

const App: React.FC = () => {
  const [mode, setMode] = useState<ViewMode>(ViewMode.LANDING);
  const [currentUser, setCurrentUser] = useState<User>(users[0]); // Default to Worker
  
  // Global state for restaurants to persist changes across user switches
  const [restaurants, setRestaurants] = useState(initialRestaurants);
  
  // Selected store for GM/Owner view
  const [selectedStoreId, setSelectedStoreId] = useState<string>('');

  // Effect to set initial selected store based on user role
  useEffect(() => {
    if (currentUser.role === UserRole.WORKER || currentUser.role === UserRole.MANAGER) {
      if (currentUser.assignedStoreId) {
        setSelectedStoreId(currentUser.assignedStoreId);
      }
    } else {
      // For GM/Owner, default to the first available store they can see
      const available = restaurants.find(r => {
        if (currentUser.role === UserRole.OWNER) return true;
        return r.region === currentUser.assignedRegion;
      });
      if (available) setSelectedStoreId(available.id);
    }
  }, [currentUser, restaurants]);

  const currentRestaurant = restaurants.find(r => r.id === selectedStoreId) || restaurants[0];

  const handleUpdateLogs = (type: LogType, newLogs: any[]) => {
    setRestaurants(prev => prev.map(r => {
      if (r.id !== currentRestaurant.id) return r;
      
      return {
        ...r,
        receivingLogs: type === LogType.RECEIVING ? newLogs : r.receivingLogs,
        coldHoldingLogs: type === LogType.COLD_HOLDING ? newLogs : r.coldHoldingLogs,
        hotHoldingLogs: type === LogType.HOT_HOLDING ? newLogs : r.hotHoldingLogs,
      };
    }));
  };

  const handleAddReview = (restaurantId: string, review: Review) => {
    setRestaurants(prev => prev.map(r => {
      if (r.id !== restaurantId) return r;
      
      const newReviews = [review, ...r.reviews];
      // Recalculate average rating
      const totalRating = newReviews.reduce((sum, rev) => sum + rev.rating, 0);
      const newRating = Number((totalRating / newReviews.length).toFixed(1));

      return {
        ...r,
        reviews: newReviews,
        rating: newRating
      };
    }));
  };

  // Render Landing Page
  if (mode === ViewMode.LANDING) {
    return <LandingPage setMode={setMode} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <Navbar 
        mode={mode} 
        setMode={setMode} 
        currentUser={currentUser}
        setCurrentUser={setCurrentUser}
      />
      
      <main className="pt-6">
        {mode === ViewMode.CONSUMER ? (
          <ConsumerView 
            restaurants={restaurants} 
            onAddReview={handleAddReview}
          />
        ) : (
          <div className="max-w-7xl mx-auto px-4 space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  {currentUser.role === UserRole.WORKER ? 'Staff Portal' : 
                   currentUser.role === UserRole.MANAGER ? 'Manager Portal' : 
                   currentUser.role === UserRole.GENERAL_MANAGER ? 'Regional Dashboard' : 'Executive Dashboard'}
                </h1>
                <p className="text-slate-500">
                  Logged in as <span className="font-semibold text-slate-900">{currentUser.name}</span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-slate-900">
                  {currentRestaurant.name}
                </p>
                <p className="text-xs text-slate-500">ID: #{currentRestaurant.id}</p>
              </div>
            </div>

            {/* Store Selector for GM/Owner */}
            {(currentUser.role === UserRole.GENERAL_MANAGER || currentUser.role === UserRole.OWNER) && (
              <StoreSelector 
                restaurants={restaurants}
                selectedRestaurantId={selectedStoreId}
                onSelect={setSelectedStoreId}
                currentUser={currentUser}
              />
            )}

            <ManagerDashboard restaurant={currentRestaurant} />
            
            <ManagerLogbook 
              restaurant={currentRestaurant} 
              currentUser={currentUser}
              onUpdateLogs={handleUpdateLogs}
            />
          </div>
        )}
      </main>
    </div>
  );
};

export default App;