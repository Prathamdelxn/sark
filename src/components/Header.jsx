"use client";

import { Search, Bell, Menu } from 'lucide-react';

export function Header() {
  return (
    <header className="h-16 flex items-center justify-between px-6 bg-white border-b border-slate-200 shadow-sm z-10">
      <div className="flex items-center gap-4 flex-1">
        <button className="lg:hidden text-slate-500 hover:text-slate-900 transition-colors">
          <Menu className="h-6 w-6" />
        </button>
        
        <div className="max-w-md w-full relative hidden sm:block">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-lg leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 sm:text-sm transition-all duration-200"
            placeholder="Search products, orders, or customers..."
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 text-slate-400 hover:text-slate-500 hover:bg-slate-100 rounded-full transition-all duration-200">
          <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
          <Bell className="h-5 w-5" />
        </button>
        
        <div className="h-8 w-px bg-slate-200 mx-1" />
        
        <button className="flex items-center gap-3 hover:bg-slate-50 p-1.5 rounded-lg transition-colors">
          <div className="flex flex-col items-end hidden sm:block">
            <span className="text-sm font-medium text-slate-900 leading-none">Admin User</span>
            <span className="text-xs text-slate-500 mt-1">Store Manager</span>
          </div>
          <img
            className="h-8 w-8 rounded-full border border-slate-200 object-cover"
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
            alt="Admin avatar"
          />
        </button>
      </div>
    </header>
  );
}
