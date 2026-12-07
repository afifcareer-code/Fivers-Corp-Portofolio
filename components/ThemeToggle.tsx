'use client';

import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { language } = useLanguage();
  const isDark = theme === 'dark';

  const label =
    language === 'id'
      ? isDark
        ? 'Beralih ke Mode Terang'
        : 'Beralih ke Mode Gelap'
      : isDark
      ? 'Switch to Light Mode'
      : 'Switch to Dark Mode';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-[#F5F7F4]/15 bg-[#151C17] text-[#F5F7F4] hover:border-[#C5F03C]/50 hover:text-[#C5F03C] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5F03C]"
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-[#F2B84B]" />
      ) : (
        <Moon className="w-4 h-4 text-[#3B6A08]" />
      )}
    </button>
  );
}
