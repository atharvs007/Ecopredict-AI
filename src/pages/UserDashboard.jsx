import React from 'react';
import { Activity, Zap, DollarSign, TrendingUp } from 'lucide-react';

export default function UserDashboard() {
  return (
    <div className="animate-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Command Dashboard</h1>
        <p className="text-slate-500 mt-2">Immediate, high-level overview of your energy metrics.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col items-start hover:shadow-md transition-shadow">
          <div className="p-3 bg-yellow-100 rounded-lg mb-4 text-yellow-600">
            <Zap size={28} />
          </div>
          <h2 className="text-3xl font-bold text-slate-800">1,248 <span className="text-lg text-slate-500 font-normal">kWh</span></h2>
          <p className="text-slate-500 font-medium mt-1">Total Monthly Usage</p>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col items-start hover:shadow-md transition-shadow">
          <div className="p-3 bg-emerald-100 rounded-lg mb-4 text-emerald-600">
            <DollarSign size={28} />
          </div>
          <h2 className="text-3xl font-bold text-slate-800">15.2%</h2>
          <p className="text-slate-500 font-medium mt-1">Avg. Savings Potential</p>
        </div>
        
        <div className="bg-red-50 p-6 rounded-xl shadow-sm border border-red-100 border-l-4 border-l-red-500 flex flex-col items-start hover:shadow-md transition-shadow">
          <div className="p-3 bg-red-100 rounded-lg mb-4 text-red-600">
            <Activity size={28} />
          </div>
          <h2 className="text-3xl font-bold text-red-700">2 Active</h2>
          <p className="text-red-600 font-medium mt-1">Anomalies Detected</p>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-64 flex items-center justify-center">
        <p className="text-slate-400 flex items-center gap-2"><TrendingUp /> Energy Usage Chart Placeholder</p>
      </div>
    </div>
  );
}