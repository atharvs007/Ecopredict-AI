import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="text-center py-10 md:py-20 animate-in fade-in duration-500 px-4">
      <div className="bg-emerald-100 w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
        <Leaf size={40} className="text-emerald-500 md:w-12 md:h-12" />
      </div>
      <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">EcoPredict AI</h1>
      <p className="text-lg md:text-xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed">
        A smarter, greener home starts here. Harness the power of AI to forecast, monitor, and optimize your energy consumption.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4 w-full max-w-md mx-auto">
        <Link 
          to="/register"
          className="w-full sm:w-auto px-8 py-3 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-all shadow-md text-center"
        >
          Get Started
        </Link>
        <Link 
          to="/dashboard"
          className="w-full sm:w-auto px-8 py-3 bg-white text-slate-700 border border-slate-300 rounded-lg text-lg font-semibold hover:bg-slate-50 transition-all shadow-sm text-center"
        >
          View Demo
        </Link>
      </div>
    </div>
  );
}