import React from 'react';
import { UploadCloud } from 'lucide-react';

export default function UploadDataPage() {
  return (
    <div className="animate-in slide-in-from-bottom-4 duration-500">
      <div className="mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800">Upload Data</h1>
        <p className="text-sm md:text-base text-slate-500 mt-2">Drag and drop raw smart meter data to establish a baseline.</p>
      </div>
      
      <div className="border-2 border-dashed border-slate-300 hover:border-blue-500 bg-white hover:bg-slate-50 transition-colors p-8 md:p-16 rounded-xl text-center group cursor-pointer mx-auto">
        <div className="bg-slate-100 w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6 group-hover:scale-110 transition-transform">
          <UploadCloud size={32} className="text-slate-400 group-hover:text-blue-500 md:w-10 md:h-10" />
        </div>
        <h3 className="text-lg md:text-xl font-bold text-slate-800 mb-2">Drag & Drop Files Here</h3>
        <p className="text-xs md:text-sm text-slate-500 mb-6 px-4">Supported formats: CSV, JSON, XML (Max 50MB)</p>
        <button className="px-5 py-2 md:px-6 md:py-3 bg-blue-600 text-white text-sm md:text-base font-medium rounded-md hover:bg-blue-700 transition-colors shadow-sm">
          Browse Files
        </button>
      </div>
    </div>
  );
}