import React from 'react';
import { ViewMode, User } from '../types';
import { ShieldCheck, Users, LogOut, Lock } from 'lucide-react';
import { users } from '../mockData';

interface NavbarProps {
  mode: ViewMode;
  setMode: (mode: ViewMode) => void;
  currentUser: User;
  setCurrentUser: (user: User) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ mode, setMode, currentUser, setCurrentUser }) => {
  // Don't render Navbar on Landing Page
  if (mode === ViewMode.LANDING) return null;

  return (
    <nav className={`${mode === ViewMode.MANAGER ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} border-b sticky top-0 z-50 shadow-sm transition-colors duration-300`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          
          {/* Logo Section */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setMode(ViewMode.LANDING)}>
            <div className={`${mode === ViewMode.MANAGER ? 'bg-blue-600' : 'bg-emerald-600'} p-2 rounded-lg transition-colors`}>
              <ShieldCheck className="h-6 w-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className={`font-bold text-xl tracking-tight leading-none ${mode === ViewMode.MANAGER ? 'text-white' : 'text-slate-800'}`}>
                Safe<span className={`${mode === ViewMode.MANAGER ? 'text-blue-400' : 'text-emerald-600'}`}>Eats</span>
              </span>
              {mode === ViewMode.MANAGER && (
                <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Internal Portal</span>
              )}
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            
            {/* Internal View Controls */}
            {mode === ViewMode.MANAGER && (
              <>
                {/* Role Switcher (Demo Only) */}
                <div className="hidden md:flex items-center gap-2 mr-2 bg-slate-800 rounded-full px-3 py-1.5 border border-slate-700">
                  <Users className="h-3.5 w-3.5 text-slate-400" />
                  <select 
                    value={currentUser.id}
                    onChange={(e) => {
                      const user = users.find(u => u.id === e.target.value);
                      if (user) setCurrentUser(user);
                    }}
                    className="bg-transparent border-none text-xs font-medium text-slate-300 focus:ring-0 cursor-pointer py-0 pl-2 pr-8"
                  >
                    {users.map(u => (
                      <option key={u.id} value={u.id} className="text-slate-900">{u.name}</option>
                    ))}
                  </select>
                </div>

                <div className="h-8 w-px bg-slate-700 mx-2"></div>

                <div className="flex items-center gap-3">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-medium text-white">{currentUser.name}</p>
                    <p className="text-xs text-slate-400">{currentUser.role.replace('_', ' ')}</p>
                  </div>
                  <img 
                    src={currentUser.avatar} 
                    alt={currentUser.name} 
                    className="h-9 w-9 rounded-full border-2 border-slate-700"
                  />
                </div>

                <button
                  onClick={() => setMode(ViewMode.LANDING)}
                  className="ml-4 p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors"
                  title="Log Out"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </>
            )}

            {/* Consumer View Controls */}
            {mode === ViewMode.CONSUMER && (
              <button
                onClick={() => setMode(ViewMode.MANAGER)}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors"
              >
                <Lock className="h-4 w-4" />
                Staff Login
              </button>
            )}

          </div>
        </div>
      </div>
    </nav>
  );
};