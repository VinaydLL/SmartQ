import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Clock, LogIn, LogOut, Ticket, History, ArrowLeft, User } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export const CustomerHeader: React.FC = () => {
  const location = useLocation();
  const isHome = location.pathname === '/' || location.pathname === '/customer';
  const { customer, isCustomerAuthenticated, customerLogout } = useAuth();

  return (
    <header className="bg-slate-900 text-white shadow-md sticky top-0 z-40 border-b border-slate-800">
      {/* SIH Hackathon & Gov Trust Bar */}
      <div className="bg-slate-950 px-4 py-1 text-xs font-medium text-slate-300 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center space-x-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>SIH 2026 • Problem ID: SIH26129 • QSPARK TEAM</span>
        </div>
        <div className="hidden sm:flex items-center space-x-4">
          <span className="text-slate-400">Public Healthcare Smart Queue Portal</span>
          <Link to="/admin/login" className="text-emerald-400 hover:text-emerald-300 transition-colors">
            Staff Portal
          </Link>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          {!isHome && (
            <button
              onClick={() => window.history.back()}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors mr-1"
              aria-label="Go Back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-extrabold text-lg tracking-wider text-white flex items-center space-x-1.5">
                <span>SMART</span>
                <span className="text-emerald-400">QUEUE</span>
              </div>
              <p className="text-[10px] text-slate-400 -mt-1 tracking-tight">AI Queue Prediction</p>
            </div>
          </Link>
        </div>

        {/* Action Quick Links */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          <Link
            to="/check-token"
            className="flex items-center space-x-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
          >
            <Ticket className="w-4 h-4 text-emerald-400" />
            <span className="hidden xs:inline">Check Token</span>
            <span className="xs:hidden">Token</span>
          </Link>

          <Link
            to="/customer/history"
            className="flex items-center space-x-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
          >
            <History className="w-4 h-4 text-slate-400" />
            <span className="hidden sm:inline">History</span>
          </Link>

          {isCustomerAuthenticated && customer ? (
            <div className="flex items-center space-x-1.5">
              <span className="hidden sm:inline-flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-800 text-emerald-300 border border-slate-700">
                <User className="w-3.5 h-3.5" />
                <span>{customer.full_name}</span>
              </span>
              <button
                onClick={customerLogout}
                title="Sign Out"
                className="flex items-center space-x-1 px-2.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
              >
                <LogOut className="w-4 h-4 text-slate-400" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          ) : (
            <Link
              to="/customer/login"
              className="flex items-center space-x-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white border border-emerald-500 transition-colors"
            >
              <LogIn className="w-4 h-4" />
              <span>Login</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};
