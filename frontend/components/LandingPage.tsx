import React from 'react';
import { ViewMode } from '../types';
import { Utensils, ShieldCheck, ArrowRight, Lock } from 'lucide-react';

interface LandingPageProps {
  setMode: (mode: ViewMode) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ setMode }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 py-4 px-6">
        <div className="max-w-7xl mx-auto flex items-center gap-2">
          <div className="bg-emerald-600 p-2 rounded-lg">
            <ShieldCheck className="h-6 w-6 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-800">
            Safe<span className="text-emerald-600">Eats</span>
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Customer Card */}
          <button 
            onClick={() => setMode(ViewMode.CONSUMER)}
            className="group relative bg-white rounded-2xl shadow-sm border border-slate-200 p-8 text-left hover:shadow-xl hover:border-emerald-200 transition-all duration-300 overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Utensils className="h-32 w-32 text-emerald-600" />
            </div>
            <div className="relative z-10">
              <div className="h-12 w-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Utensils className="h-6 w-6 text-emerald-600" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">I'm a Customer</h2>
              <p className="text-slate-500 mb-8">
                Browse restaurants, view safety grades, and order food with confidence.
              </p>
              <div className="flex items-center gap-2 text-emerald-600 font-semibold group-hover:gap-3 transition-all">
                Find Food <ArrowRight className="h-4 w-4" />
              </div>
            </div>
          </button>

          {/* Staff Card */}
          <button 
            onClick={() => setMode(ViewMode.MANAGER)}
            className="group relative bg-slate-900 rounded-2xl shadow-sm border border-slate-800 p-8 text-left hover:shadow-xl hover:shadow-slate-900/20 transition-all duration-300 overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <ShieldCheck className="h-32 w-32 text-blue-400" />
            </div>
            <div className="relative z-10">
              <div className="h-12 w-12 bg-slate-800 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Lock className="h-6 w-6 text-blue-400" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Staff Portal</h2>
              <p className="text-slate-400 mb-8">
                Log in to manage safety logs, perform audits, and review compliance reports.
              </p>
              <div className="flex items-center gap-2 text-blue-400 font-semibold group-hover:gap-3 transition-all">
                Employee Login <ArrowRight className="h-4 w-4" />
              </div>
            </div>
          </button>

        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-slate-400 text-sm">
        &copy; 2026 SafeEats Inc. • Food Safety Transparency Platform
      </footer>
    </div>
  );
};