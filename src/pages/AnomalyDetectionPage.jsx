import React from 'react';
import { AlertTriangle, CheckCircle } from 'lucide-react';

export default function AnomalyDetectionPage() {
  return (
    <div className="animate-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Anomaly Detection</h1>
        <p className="text-slate-500 mt-2">Appliance-level breakdown of operational errors and phantom loads.</p>
      </div>

      <div className="flex flex-col gap-4">
        <div className="p-5 bg-red-50 border border-red-100 border-l-4 border-l-red-500 rounded-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:shadow-md transition-shadow">
          <div>
            <h3 className="text-lg font-bold text-red-800 flex items-center gap-2 mb-1">
              <AlertTriangle size={20} /> HVAC Systems
            </h3>
            <p className="text-red-600 font-medium">45% Load Spike Detected (Unusual pattern)</p>
            <p className="text-xs text-red-500 mt-2">Detected 2 hours ago</p>
          </div>
          <button className="px-5 py-2 bg-red-600 text-white font-medium rounded-md hover:bg-red-700 transition-colors shadow-sm w-full md:w-auto">
            Review Details
          </button>
        </div>

        <div className="p-5 bg-emerald-50 border border-emerald-100 border-l-4 border-l-emerald-500 rounded-lg flex flex-col md:flex-row justify-between items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-full">
            <h3 className="text-lg font-bold text-emerald-800 flex items-center gap-2 mb-1">
              <CheckCircle size={20} /> Water Heating
            </h3>
            <p className="text-emerald-600 font-medium">25% Load (Operating Normally)</p>
          </div>
          <span className="text-emerald-500 bg-emerald-100 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Healthy</span>
        </div>
        
        <div className="p-5 bg-emerald-50 border border-emerald-100 border-l-4 border-l-emerald-500 rounded-lg flex flex-col md:flex-row justify-between items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-full">
            <h3 className="text-lg font-bold text-emerald-800 flex items-center gap-2 mb-1">
              <CheckCircle size={20} /> Kitchen Appliances
            </h3>
            <p className="text-emerald-600 font-medium">12% Load (Operating Normally)</p>
          </div>
          <span className="text-emerald-500 bg-emerald-100 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Healthy</span>
        </div>
      </div>
    </div>
  );
}