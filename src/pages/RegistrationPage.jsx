import React from 'react';
import { Link } from 'react-router-dom';
import { UserPlus } from 'lucide-react';

export default function RegistrationPage() {
  return (
    <div className="max-w-md mx-auto mt-8 md:mt-12 bg-white p-6 md:p-8 rounded-xl shadow-lg border border-slate-100 w-full">
      <div className="text-center mb-8">
        <div className="bg-emerald-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
          <UserPlus className="text-emerald-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800">Create an Account</h2>
        <p className="text-slate-500 text-sm mt-1">Join EcoPredict AI today</p>
      </div>
      <form className="space-y-4 w-full">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
          <input type="text" placeholder="John Doe" className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
          <input type="email" placeholder="you@example.com" className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
          <input type="password" placeholder="••••••••" className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" required />
        </div>
        <button type="button" className="w-full py-3 bg-emerald-500 text-white rounded-lg font-bold hover:bg-emerald-600 transition-colors shadow-md mt-2">
          Complete Registration
        </button>
      </form>
      <p className="text-center mt-6 text-slate-600 text-sm">
        Already have an account? <Link to="/login" className="text-blue-600 font-semibold hover:underline">Login</Link>
      </p>
    </div>
  );
}