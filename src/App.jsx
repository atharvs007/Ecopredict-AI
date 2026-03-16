import React, { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Leaf, Shield, LayoutDashboard, LogIn, UserPlus, 
  Home, UploadCloud, TrendingUp, AlertTriangle, Lightbulb, Download, Menu, X
} from 'lucide-react';

import HomePage from './pages/HomePage';
import RegistrationPage from './pages/RegistrationPage';
import LoginPage from './pages/LoginPage';
import UserDashboard from './pages/UserDashboard';
import UploadDataPage from './pages/UploadDataPage';
import PredictionPage from './pages/PredictionPage';
import AnomalyDetectionPage from './pages/AnomalyDetectionPage';
import EnergyTipsPage from './pages/EnergyTipsPage';
import ReportDownloadPage from './pages/ReportDownloadPage';
import AdminPanel from './pages/AdminPanel';

export default function App() {
  const location = useLocation();
  const currentPath = location.pathname;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isDashboardArea = ['/dashboard', '/upload', '/prediction', '/anomaly', '/tips', '/report', '/admin'].includes(currentPath);

  // Helper to close mobile menu when a link is clicked
  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800">
      
      {/* TOP NAVBAR */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Logo */}
            <Link to="/" onClick={closeMenu} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Leaf size={28} className="text-emerald-500" />
              <span className="font-bold text-xl text-slate-800 tracking-tight">EcoPredict AI</span>
            </Link>

            {/* Desktop Nav Actions */}
            <div className="hidden md:flex items-center gap-4">
              {currentPath === '/' && (
                <div className="flex items-center gap-3 mr-4 border-r border-slate-200 pr-6">
                  <Link to="/dashboard" className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
                    <LayoutDashboard size={18} /> User Dashboard
                  </Link>
                  <Link to="/admin" className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">
                    <Shield size={18} /> Admin Dashboard
                  </Link>
                </div>
              )}
              <Link to="/login" className="flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors">
                <LogIn size={18} /> Login
              </Link>
              <Link to="/register" className="flex items-center gap-2 text-sm font-medium bg-emerald-500 text-white px-4 py-2 rounded-md hover:bg-emerald-600 transition-colors shadow-sm">
                <UserPlus size={18} /> Register
              </Link>
            </div>

            {/* Mobile Menu Toggle Button */}
            <button 
              className="md:hidden p-2 text-slate-600 hover:text-slate-900 focus:outline-none"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 shadow-lg absolute w-full left-0">
            <div className="px-4 pt-2 pb-4 space-y-1 flex flex-col max-h-[80vh] overflow-y-auto">
              <MobileNavItem to="/" icon={<Home size={18}/>} label="Home" onClick={closeMenu} currentPath={currentPath} />
              
              <div className="my-2 border-t border-slate-100 pt-2">
                <p className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Account</p>
                <MobileNavItem to="/login" icon={<LogIn size={18}/>} label="Login" onClick={closeMenu} currentPath={currentPath} />
                <MobileNavItem to="/register" icon={<UserPlus size={18}/>} label="Register" onClick={closeMenu} currentPath={currentPath} />
              </div>

              <div className="my-2 border-t border-slate-100 pt-2">
                <p className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Dashboard</p>
                <MobileNavItem to="/dashboard" icon={<LayoutDashboard size={18}/>} label="User Dashboard" onClick={closeMenu} currentPath={currentPath} />
                <MobileNavItem to="/upload" icon={<UploadCloud size={18}/>} label="Upload Data" onClick={closeMenu} currentPath={currentPath} />
                <MobileNavItem to="/prediction" icon={<TrendingUp size={18}/>} label="Prediction" onClick={closeMenu} currentPath={currentPath} />
                <MobileNavItem to="/anomaly" icon={<AlertTriangle size={18}/>} label="Anomaly Detection" onClick={closeMenu} currentPath={currentPath} />
                <MobileNavItem to="/tips" icon={<Lightbulb size={18}/>} label="Energy Tips" onClick={closeMenu} currentPath={currentPath} />
                <MobileNavItem to="/report" icon={<Download size={18}/>} label="Report Download" onClick={closeMenu} currentPath={currentPath} />
                <MobileNavItem to="/admin" icon={<Shield size={18}/>} label="Admin Panel" onClick={closeMenu} currentPath={currentPath} />
              </div>
            </div>
          </div>
        )}
      </header>

      {/* MAIN LAYOUT */}
      <div className="flex flex-1 overflow-hidden relative">
        
        {/* DESKTOP SIDEBAR */}
        {isDashboardArea && (
          <aside className="w-64 bg-slate-800 text-slate-300 flex-shrink-0 overflow-y-auto hidden md:block">
            <div className="p-4">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Menu</p>
              <ul className="space-y-1">
                <SidebarItem icon={<Home size={18}/>} label="Home" path="/" currentPath={currentPath} />
                <SidebarItem icon={<LayoutDashboard size={18}/>} label="Dashboard" path="/dashboard" currentPath={currentPath} />
                <SidebarItem icon={<UploadCloud size={18}/>} label="Upload Data" path="/upload" currentPath={currentPath} />
                <SidebarItem icon={<TrendingUp size={18}/>} label="Prediction" path="/prediction" currentPath={currentPath} />
                <SidebarItem icon={<AlertTriangle size={18}/>} label="Anomaly Detection" path="/anomaly" currentPath={currentPath} />
                <SidebarItem icon={<Lightbulb size={18}/>} label="Energy Tips" path="/tips" currentPath={currentPath} />
                <SidebarItem icon={<Download size={18}/>} label="Report Download" path="/report" currentPath={currentPath} />
                
                <div className="mt-8 mb-4">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Administration</p>
                  <SidebarItem icon={<Shield size={18}/>} label="Admin Panel" path="/admin" currentPath={currentPath} />
                </div>
              </ul>
            </div>
          </aside>
        )}

        {/* PAGE CONTENT AREA */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-10 w-full">
          <div className="max-w-5xl mx-auto w-full">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/register" element={<RegistrationPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/dashboard" element={<UserDashboard />} />
              <Route path="/upload" element={<UploadDataPage />} />
              <Route path="/prediction" element={<PredictionPage />} />
              <Route path="/anomaly" element={<AnomalyDetectionPage />} />
              <Route path="/tips" element={<EnergyTipsPage />} />
              <Route path="/report" element={<ReportDownloadPage />} />
              <Route path="/admin" element={<AdminPanel />} />
            </Routes>
          </div>
        </main>

      </div>
    </div>
  );
}

// Reusable Components
function SidebarItem({ icon, label, path, currentPath }) {
  const active = currentPath === path;
  return (
    <li>
      <Link to={path} className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-left ${active ? 'bg-blue-600 text-white font-medium' : 'hover:bg-slate-700 hover:text-white'}`}>
        {icon}
        {label}
      </Link>
    </li>
  );
}

function MobileNavItem({ to, icon, label, onClick, currentPath }) {
  const active = currentPath === to;
  return (
    <Link to={to} onClick={onClick} className={`flex items-center gap-3 px-3 py-3 rounded-md transition-colors ${active ? 'bg-blue-50 text-blue-600 font-medium' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}>
      {icon}
      {label}
    </Link>
  );
}