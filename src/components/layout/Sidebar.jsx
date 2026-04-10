import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, CheckSquare, Settings, LogOut, Sparkles } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Small utility function
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default function Sidebar({ isOpen, onClose }) {
  const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/' },
    { label: 'Habits', icon: CheckSquare, href: '/habits' },
    { label: 'AI Insights', icon: Sparkles, href: '/insights' },
  ];

  const bottomItems = [
    { label: 'Settings', icon: Settings, href: '#' },
    { label: 'Logout', icon: LogOut, href: '/login' },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-gray-900/50 z-30 md:hidden"
          onClick={onClose}
        />
      )}
      
      <aside className={cn(
        "fixed md:sticky top-0 left-0 z-40 h-screen w-64 bg-white border-r border-gray-100 flex flex-col transition-transform duration-300 ease-in-out shadow-sm",
        !isOpen && "-translate-x-full md:translate-x-0"
      )}>
        <div className="p-6 md:p-8 shrink-0 border-b border-gray-50">
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Menu</div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.href}
              onClick={onClose}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200",
                isActive 
                  ? "bg-indigo-50 text-indigo-700 shadow-sm shadow-indigo-100/50" 
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100">
          {bottomItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.href}
              className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-500 rounded-xl hover:bg-gray-50 hover:text-gray-900 transition-colors"
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </NavLink>
          ))}
        </div>
      </aside>
    </>
  );
}
