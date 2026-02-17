import React from 'react';
import { Restaurant } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { ClipboardCheck, AlertOctagon, TrendingUp } from 'lucide-react';

interface ManagerDashboardProps {
  restaurant: Restaurant;
}

export const ManagerDashboard: React.FC<ManagerDashboardProps> = ({ restaurant }) => {
  // Mock data for charts
  const complianceData = [
    { day: 'Mon', score: 98 },
    { day: 'Tue', score: 95 },
    { day: 'Wed', score: 92 },
    { day: 'Thu', score: 99 },
    { day: 'Fri', score: 88 },
    { day: 'Sat', score: 96 },
    { day: 'Sun', score: 97 },
  ];

  const tempData = [
    { time: '6am', temp: 36 },
    { time: '10am', temp: 38 },
    { time: '2pm', temp: 40 },
    { time: '6pm', temp: 37 },
    { time: '10pm', temp: 35 },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-500 font-medium">Safety Score</h3>
            <div className="p-2 bg-emerald-100 rounded-lg">
              <ClipboardCheck className="h-5 w-5 text-emerald-600" />
            </div>
          </div>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-bold text-slate-900">{restaurant.safetyScore}</span>
            <span className="text-sm text-emerald-600 font-medium mb-1">/ 100</span>
          </div>
          <p className="text-sm text-slate-400 mt-2">Top 5% in region</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-500 font-medium">Critical Violations</h3>
            <div className="p-2 bg-red-100 rounded-lg">
              <AlertOctagon className="h-5 w-5 text-red-600" />
            </div>
          </div>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-bold text-slate-900">0</span>
            <span className="text-sm text-slate-400 mb-1">This week</span>
          </div>
          <p className="text-sm text-slate-400 mt-2">Last violation: 45 days ago</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-500 font-medium">Avg. Holding Temp</h3>
            <div className="p-2 bg-blue-100 rounded-lg">
              <TrendingUp className="h-5 w-5 text-blue-600" />
            </div>
          </div>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-bold text-slate-900">37.2°</span>
            <span className="text-sm text-slate-400 mb-1">Fahrenheit</span>
          </div>
          <p className="text-sm text-emerald-600 mt-2">Optimal Range</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Weekly Compliance Score</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={complianceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} domain={[80, 100]} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  cursor={{fill: '#f1f5f9'}}
                />
                <Bar dataKey="score" fill="#10b981" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Walk-in Cooler Trends (Today)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={tempData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} domain={[30, 50]} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Line type="monotone" dataKey="temp" stroke="#3b82f6" strokeWidth={3} dot={{r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff'}} />
                {/* Reference line for max safe temp */}
                <Line type="monotone" dataKey={() => 41} stroke="#ef4444" strokeDasharray="5 5" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};