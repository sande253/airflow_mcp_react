import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { MdAnalytics } from 'react-icons/md';
import { RiSearchFill } from "react-icons/ri";
import { GrEmergency } from "react-icons/gr";
import { Moon, Sun } from 'lucide-react';

const navLinks = [
  { path: '/chatbot', icon: GrEmergency, label: 'Chatbot' },
  { path: '/analytics', icon: RiSearchFill, label: 'DAG_details' },
  { path: '/charts', icon: MdAnalytics, label: 'Analytics' },
];

const COLLAPSED_WIDTH = 80;
const EXPANDED_WIDTH = 244;

const Sidebar = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDark(prev => {
      const newDark = !prev;
      if (newDark) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      }
      return newDark;
    });
  };

  return (
    <aside
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ width: isHovered ? EXPANDED_WIDTH : COLLAPSED_WIDTH }}
      className="h-screen bg-white dark:bg-gray-900 shadow-xl flex-shrink-0 transition-all duration-300 ease-in-out overflow-hidden border-r border-gray-200 dark:border-gray-800 flex flex-col"
    >
      {/* Reserved space at the top - replaces logo height */}
      <div className="h-20 flex items-center justify-center border-b border-gray-200 dark:border-gray-700">
        {/* Optional: You can put a small icon here if you want */}
       <div className="w-11 h-11 bg-gray-200 dark:bg-gray-700 rounded-lg" /> 
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-8 overflow-y-auto">
        {/* Section Title */}
        <div
          className={`mb-6 px-2 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest transition-all duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transitionDelay: isHovered ? '150ms' : '0ms' }}
        >
          {isHovered && 'Dashboard'}
        </div>

        <ul className="space-y-3">
          {navLinks.map(({ path, icon: Icon, label }) => (
            <li key={path}>
              <NavLink
                to={path}
                className={({ isActive }) =>
                  `flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-150 group font-medium text-base relative ${
                    isActive
                      ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-200 shadow-lw dark:hover:bg-gray-800 hover:shadow-md'
                  }`
                }
                title={!isHovered ? label : ''}
              >
                <Icon className="text-2xl flex-shrink-0 transition-transform group-hover:scale-110" />
                <span
                  className={`whitespace-nowrap overflow-hidden transition-all duration-500 ease-in-out ${
                    isHovered
                      ? 'opacity-100 translate-x-0 max-w-xs'
                      : 'opacity-0 -translate-x-4 max-w-0'
                  }`}
                  style={{ transitionDelay: isHovered ? '50ms' : '0ms' }}
                >
                  {label}
                </span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Dark Mode Toggle - Bottom */}
      <div className="px-4 py-6 border-t border-gray-200 dark:border-gray-700">
        <button
          onClick={toggleDarkMode}
          className="flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 group font-medium text-base w-full text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:shadow-md"
          title={!isHovered ? (isDark ? 'Light Mode' : 'Dark Mode') : ''}
        >
          {isDark ? (
            <Sun className="text-2xl flex-shrink-0 transition-transform group-hover:scale-110" />
          ) : (
            <Moon className="text-2xl flex-shrink-0 transition-transform group-hover:scale-110" />
          )}
          <span
            className={`whitespace-nowrap overflow-hidden transition-all duration-500 ease-in-out ${
              isHovered
                ? 'opacity-100 translate-x-0 max-w-xs'
                : 'opacity-0 -translate-x-4 max-w-0'
            }`}
            style={{ transitionDelay: isHovered ? '270ms' : '0ms' }}
          >
            {isDark ? 'Light Mode' : 'Dark Mode'}
          </span>
        </button>
      </div>

      {/* Hover indicator bar */}
      <div
        className={`absolute inset-y-0 right-0 w-1 bg-gradient-to-b from-blue--500 to-purple-600 transition-all duration-500 ${
          isHovered ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-50'
        }`}
        style={{ transformOrigin: 'top' }}
      />
    </aside>
  );
};

export default Sidebar;