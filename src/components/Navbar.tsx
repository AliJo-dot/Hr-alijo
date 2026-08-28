import React, { useState, useEffect } from 'react';
import {
  Search,
  Bell,
  Sparkles,
  Printer,
  Calendar,
  Building2,
  Menu,
  Moon,
  Sun,
  Shield,
  FilePlus,
  UserPlus,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { getTodayHijri, getTodayGregorian } from '../utils/helpers';
import { OrganizationSettings } from '../types';

interface NavbarProps {
  settings: OrganizationSettings;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenNewTransaction: () => void;
  onOpenNewEmployee: () => void;
  onOpenQuickSearch: () => void;
  toggleSidebar: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  settings,
  activeTab,
  setActiveTab,
  onOpenNewTransaction,
  onOpenNewEmployee,
  toggleSidebar,
  isDarkMode,
  toggleDarkMode,
  searchTerm,
  setSearchTerm
}) => {
  const [timeStr, setTimeStr] = useState('');
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-30 bg-white/95 dark:bg-[#0f172a]/95 backdrop-blur border-b border-slate-200/80 dark:border-slate-800 transition-colors">
      <div className="px-4 lg:px-6 py-3 flex items-center justify-between gap-3">
        {/* Left Side (RTL Start): Toggle & Brand */}
        <div className="flex items-center gap-3">
          <button
            id="btn-toggle-sidebar"
            onClick={toggleSidebar}
            className="lg:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
            title="تبديل القائمة الجانبية"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-blue-600/20">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-cairo font-bold text-base md:text-lg text-slate-900 dark:text-white leading-tight">
                  {settings.diwanTitle || 'ديوان الإدارة'}
                </h1>
                <span className="hidden sm:inline-flex px-2 py-0.5 text-[11px] font-semibold rounded-full bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                  منظومة موحدة
                </span>
              </div>
              <p className="hidden md:block text-xs text-slate-500 dark:text-slate-400 font-medium">
                {settings.headerSubtitle || 'نظرة عامة على المؤسسة وسير الأعمال'}
              </p>
            </div>
          </div>
        </div>

        {/* Center: Live Search Field */}
        <div className="flex-1 max-w-md mx-2 hidden sm:block">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="input-global-search"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="ابحث برقم المعاملة، الاسم، الموضوع، الموظف..."
              className="w-full pl-4 pr-10 py-2 text-xs md:text-sm bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-100 placeholder-slate-400 transition-all"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Right Side: Hijri Clock, Quick Action, Theme, AI */}
        <div className="flex items-center gap-2">
          {/* Hijri & Gregorian Badge */}
          <div className="hidden xl:flex flex-col text-left text-xs bg-slate-50 dark:bg-slate-800/60 px-3 py-1.5 rounded-xl border border-slate-200/80 dark:border-slate-700">
            <div className="flex items-center gap-1.5 text-blue-700 dark:text-blue-300 font-semibold">
              <Calendar className="w-3.5 h-3.5" />
              <span>{getTodayHijri()}</span>
            </div>
            <div className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
              <Clock className="w-3 h-3" />
              <span>{getTodayGregorian()} • {timeStr}</span>
            </div>
          </div>

          {/* AI Assistant Quick Trigger */}
          <button
            id="btn-ai-quick-trigger"
            onClick={() => setActiveTab('ai-assistant')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all shadow-sm ${
              activeTab === 'ai-assistant'
                ? 'bg-blue-600 text-white border-blue-500 shadow-blue-500/20'
                : 'bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800/60'
            }`}
            title="المساعد الإداري الذكي"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-500 dark:text-blue-400 animate-pulse" />
            <span className="hidden md:inline">المساعد الذكي</span>
          </button>

          {/* Quick Create Dropdown / Buttons */}
          <div className="flex items-center gap-1.5">
            <button
              id="btn-new-transaction"
              onClick={onOpenNewTransaction}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-medium transition-all shadow-md shadow-blue-500/20"
              title="معاملة جديدة"
            >
              <FilePlus className="w-3.5 h-3.5" />
              <span className="hidden lg:inline font-bold">معاملة جديدة +</span>
            </button>

            <button
              id="btn-new-employee"
              onClick={onOpenNewEmployee}
              className="hidden sm:flex items-center gap-1 px-3 py-2 bg-white border border-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-medium shadow-sm transition-all"
              title="إضافة موظف"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">إضافة كادر</span>
            </button>
          </div>

          {/* Print Screen button */}
          <button
            id="btn-print-screen"
            onClick={() => window.print()}
            className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
            title="طباعة الصفحة الحالية"
          >
            <Printer className="w-4 h-4" />
          </button>

          {/* Dark Mode Toggle */}
          <button
            id="btn-toggle-darkmode"
            onClick={toggleDarkMode}
            className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
            title={isDarkMode ? 'الوضع النهاري' : 'الوضع الليلي'}
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
          </button>
        </div>
      </div>
    </header>
  );
};
