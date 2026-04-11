import React from 'react';
import { Download, FileText, FileSpreadsheet } from 'lucide-react';

export default function ReportDownloadPage() {
  return (
    <div className="animate-in slide-in-from-bottom-4 duration-500">
      <div className="mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800">Final Output</h1>
        <p className="text-sm md:text-base text-slate-500 mt-2">Export your AI-processed monthly analysis reports in your preferred format.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        
        {/* PDF Format Option */}
        <div className="p-6 md:p-8 bg-white rounded-xl text-center shadow-sm border border-slate-200 hover:shadow-lg transition-all group">
          <div className="w-16 h-16 md:w-20 md:h-20 mx-auto bg-red-50 rounded-2xl flex items-center justify-center mb-4 md:mb-6 group-hover:bg-red-100 transition-colors">
            <FileText size={32} className="text-red-500 md:w-10 md:h-10" />
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-2">PDF Report</h3>
          <p className="text-sm md:text-base text-slate-500 mb-6 md:mb-8">A cleanly formatted, professional document perfect for printing or emailing to management.</p>
          <button className="w-full py-3 bg-red-500 text-white text-sm md:text-base font-medium rounded-lg hover:bg-red-600 transition-colors shadow flex items-center justify-center gap-2">
            <Download size={18} /> Download PDF
          </button>
        </div>

        {/* Excel Format Option */}
        <div className="p-6 md:p-8 bg-white rounded-xl text-center shadow-sm border border-slate-200 hover:shadow-lg transition-all group">
          <div className="w-16 h-16 md:w-20 md:h-20 mx-auto bg-emerald-50 rounded-2xl flex items-center justify-center mb-4 md:mb-6 group-hover:bg-emerald-100 transition-colors">
            <FileSpreadsheet size={32} className="text-emerald-600 md:w-10 md:h-10" />
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-2">Excel Format</h3>
          <p className="text-sm md:text-base text-slate-500 mb-6 md:mb-8">Raw structured data (.xlsx) ready for custom graphing and further data analysis.</p>
          <button className="w-full py-3 bg-emerald-600 text-white text-sm md:text-base font-medium rounded-lg hover:bg-emerald-700 transition-colors shadow flex items-center justify-center gap-2">
            <Download size={18} /> Export to Excel
          </button>
        </div>
        
      </div>
    </div>
  );
}