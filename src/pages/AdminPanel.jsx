import React from 'react';
import { Users, Server } from 'lucide-react';

export default function AdminPanel() {
  return (
    <div className="animate-in slide-in-from-bottom-4 duration-500">
      <div className="mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800">System Admin Panel</h1>
        <p className="text-sm md:text-base text-slate-500 mt-2">Manage user roles, platform health, and API integrations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
        <div className="p-5 md:p-6 bg-slate-800 text-white rounded-xl shadow-lg relative overflow-hidden">
          <div className="absolute -right-6 -bottom-6 opacity-20"><Users size={100} className="md:w-[120px] md:h-[120px]" /></div>
          <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-4 text-blue-400 relative z-10">
            <Users size={20} className="md:w-6 md:h-6" />
            <h3 className="font-semibold uppercase tracking-wider text-xs md:text-sm">Active Users</h3>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold relative z-10">1,042</h2>
        </div>
        
        <div className="p-5 md:p-6 bg-slate-800 text-white rounded-xl shadow-lg relative overflow-hidden">
          <div className="absolute -right-6 -bottom-6 opacity-20"><Server size={100} className="md:w-[120px] md:h-[120px]" /></div>
          <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-4 text-emerald-400 relative z-10">
            <Server size={20} className="md:w-6 md:h-6" />
            <h3 className="font-semibold uppercase tracking-wider text-xs md:text-sm">System Health</h3>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-emerald-400 relative z-10">99.9% <span className="text-lg md:text-xl text-slate-400 font-normal">Uptime</span></h2>
        </div>
      </div>

      <div className="bg-white p-4 md:p-6 rounded-xl shadow-sm border border-slate-200">
        <div className="flex justify-between items-center mb-4 md:mb-6">
          <h3 className="text-lg md:text-xl font-bold text-slate-800">Recent Registrations</h3>
          <button className="text-xs md:text-sm text-blue-600 font-medium hover:underline">View All</button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[500px]">
            <thead>
              <tr className="border-b-2 border-slate-100 text-slate-500 text-xs md:text-sm uppercase tracking-wider">
                <th className="p-3 md:p-4 font-semibold">User Name</th>
                <th className="p-3 md:p-4 font-semibold">Email Address</th>
                <th className="p-3 md:p-4 font-semibold text-center">Status</th>
                <th className="p-3 md:p-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm md:text-base">
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="p-3 md:p-4 font-medium text-slate-800">Felix Smith</td>
                <td className="p-3 md:p-4 text-slate-500">felix.smith@example.com</td>
                <td className="p-3 md:p-4 text-center">
                  <span className="bg-emerald-100 text-emerald-700 py-1 px-2 md:px-3 rounded-full text-[10px] md:text-xs font-bold">ACTIVE</span>
                </td>
                <td className="p-3 md:p-4 text-right">
                  <button className="text-slate-400 hover:text-blue-600 transition-colors">Edit</button>
                </td>
              </tr>
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="p-3 md:p-4 font-medium text-slate-800">Albert Flares</td>
                <td className="p-3 md:p-4 text-slate-500">albert.f@example.com</td>
                <td className="p-3 md:p-4 text-center">
                  <span className="bg-amber-100 text-amber-700 py-1 px-2 md:px-3 rounded-full text-[10px] md:text-xs font-bold">PENDING</span>
                </td>
                <td className="p-3 md:p-4 text-right">
                  <button className="text-slate-400 hover:text-blue-600 transition-colors">Edit</button>
                </td>
              </tr>
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="p-3 md:p-4 font-medium text-slate-800">Sarah Jenkins</td>
                <td className="p-3 md:p-4 text-slate-500">s.jenkins@example.com</td>
                <td className="p-3 md:p-4 text-center">
                  <span className="bg-emerald-100 text-emerald-700 py-1 px-2 md:px-3 rounded-full text-[10px] md:text-xs font-bold">ACTIVE</span>
                </td>
                <td className="p-3 md:p-4 text-right">
                  <button className="text-slate-400 hover:text-blue-600 transition-colors">Edit</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}