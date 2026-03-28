import React from 'react';
import { TrendingUp, Calendar, Zap } from 'lucide-react';

export default function PredictionPage() {
  return (
    <div className="animate-in slide-in-from-bottom-4 duration-500">
      <div className="mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800">Energy Forecast</h1>
        <p className="text-sm md:text-base text-slate-500 mt-2">LSTM forecasting model predictions for the upcoming period.</p>
      </div>

      <div className="bg-slate-800 text-white p-6 md:p-8 rounded-2xl shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center relative overflow-hidden">
        <div className="absolute -right-10 -top-10 md:-right-20 md:-top-20 opacity-10">
          <Zap size={200} className="md:w-[250px] md:h-[250px]" />
        </div>
        
        <div className="mb-6 md:mb-0 relative z-10 w-full md:w-auto">
          <h3 className="text-slate-400 font-medium flex items-center gap-2 text-sm md:text-lg mb-1 md:mb-2">
            <Calendar size={18} className="text-blue-400 md:w-5 md:h-5" /> Forecasted Monthly Bill
          </h3>
          <h1 className="text-5xl md:text-6xl font-bold text-emerald-400 tracking-tight">₹142.50</h1>
        </div>
        
        <div className="text-left md:text-right relative z-10 w-full md:w-auto p-4 bg-slate-900/50 rounded-xl">
          <p className="text-slate-400 font-medium text-xs md:text-sm mb-1 uppercase tracking-wider">Predicted Usage</p>
          <h2 className="text-xl md:text-2xl font-bold flex items-center md:justify-end gap-2 md:gap-3">
            860.91 kWh 
            <span className="flex items-center text-xs md:text-sm font-medium bg-red-500/20 text-red-400 px-2 py-1 rounded">
              <TrendingUp size={14} className="mr-1 md:w-4 md:h-4" /> +4.2%
            </span>
          </h2>
        </div>
      </div>
    </div>
  );
}