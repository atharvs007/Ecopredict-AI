import React from 'react';
import { Download, FileText, Database } from 'lucide-react';

export default function ReportDownloadPage() {
  return (
    <div className="animate-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Final Output</h1>
        <p className="text-slate-500 mt-2">Data validated and ready for integration. Export your monthly analysis reports.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-8 bg-white rounded-xl text-center shadow-sm border border-slate-200 hover:shadow-lg transition-all group">
          <div className="w-20 h-20 mx-auto bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-100 transition-colors">
            <FileText size={40} className="text-emerald-500" />
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-2">CSV Format</h3>
          <p className="text-slate-500 mb-8">Standard comma-separated values for Excel or Google Sheets.</p>
          <button className="w-full py-3 bg-emerald-500 text-white font-medium rounded-lg hover:bg-emerald-600 transition-colors shadow flex items-center justify-center gap-2">
            <Download size={20} /> Download CSV
          </button>
        </div>

        <div className="p-8 bg-white rounded-xl text-center shadow-sm border border-slate-200 hover:shadow-lg transition-all group">
          <div className="w-20 h-20 mx-auto bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-100 transition-colors">
            <Database size={40} className="text-blue-500" />
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-2">JSON Format</h3>
          <p className="text-slate-500 mb-8">Structured data payload ready for API or database ingestion.</p>
          <button className="w-full py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow flex items-center justify-center gap-2">
            <Download size={20} /> Export JSON
          </button>
        </div>
      </div>
    </div>
  );
}
