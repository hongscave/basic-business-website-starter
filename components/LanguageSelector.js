'use client'; // Required for interactivity

import { useState, useEffect, useRef } from 'react';
import { supportedLocales } from '@/context/constants';
import Link from 'next/link';

export default function LanguageSelector() {
  const [isOpen, setIsOpen] = useState(false); // DEFAULT TO FALSE
  const dropdownRef = useRef(null);

  // Close the dropdown if clicking outside (Good UX)
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button" // Standard practice
        onClick={() => setIsOpen(!isOpen)} // TOGGLE ACTION
        className="flex items-center space-x-2 bg-transparent hover:text-primary-600 transition-colors rounded-md p-2"
        aria-label="Language selector"
      >
        <span className="font-medium">EN</span>
        <svg 
          className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* CONDITIONAL RENDERING: Only show if isOpen is true */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg z-50 origin-top-right">
          <div className="py-1">
            {supportedLocales.map((locale) => (
              <Link
                key={locale}
                href={`/${locale}`}
                onClick={() => setIsOpen(false)} // Close after selection
                className={`block px-4 py-2 text-sm text-slate-700 hover:bg-primary-50 hover:text-primary-600 ${
                  locale === 'en' ? 'font-medium bg-primary-50' : ''
                }`}
              >
                {locale.toUpperCase()}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}