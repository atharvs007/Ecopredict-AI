import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="text-center py-20 animate-in fade-in duration-500">
      <div className="bg-emerald-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
        <Leaf size={48} className="text-emerald-500" />
      </div>
      <h1 className="text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">EcoPredict AI</h1>
      <p className="text-xl text-slate-500 mb-10 max-w-2xl mx-auto">
        A smarter, greener home starts here. Harness the power of AI to forecast, monitor, and optimize your energy consumption.
      </p>
      <div className="flex justify-center gap-4">
        <Link 
          to="/register"
          className="px-8 py-3 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
        >
          Get Started
        </Link>
        <Link 
          to="/dashboard"
          className="px-8 py-3 bg-white text-slate-700 border border-slate-300 rounded-lg text-lg font-semibold hover:bg-slate-50 transition-all shadow-sm hover:shadow"
        >
          View Demo
        </Link>
      </div>
    </div>
  );
}
