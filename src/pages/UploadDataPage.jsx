import React from 'react';
import { UploadCloud } from 'lucide-react';

export default function UploadDataPage() {
  return (
    <div className="animate-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Upload Data</h1>
        <p className="text-slate-500 mt-2">Drag and drop raw smart meter data to establish a baseline.</p>
      </div>
      
      <div className="border-2 border-dashed border-slate-300 hover:border-blue-500 bg-white hover:bg-slate-50 transition-colors p-16 rounded-xl text-center group cursor-pointer">
        <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
          <UploadCloud size={40} className="text-slate-400 group-hover:text-blue-500" />
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">Drag & Drop Files Here</h3>
        <p className="text-slate-500 mb-6">Supported formats: CSV, JSON, XML (Max 50MB)</p>
        <button className="px-6 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors shadow-sm">
          Browse Files
        </button>
      </div>
    </div>
  );
}
