import React from 'react';
import {
  LayoutDashboard,
  Inbox,
  FileSignature,
  ScrollText,
  Users,
  Clock,
  Banknote,
  Award,
  Landmark,
  HeartHandshake,
  CheckSquare,
  Sparkles,
  Settings,
  ChevronLeft,
  ShieldAlert,
  Building
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  onCloseMobile: () => void;
  counts: {
    transactions: number;
    employees: number;
    pendingLeaves: number;
    petitions: number;
    tasks: number;
    sessions: number;
  };
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  isOpen,
  onCloseMobile,
  counts
}) => {
  const navSections = [
    {
      title: 'الرئيسية والإشراف',
      items: [
        {
          id: 'dashboard',
          label: 'لوحة المؤشرات التنفيذية',
          icon: LayoutDashboard,
          badge: null
        }
      ]
    },
    {
      title: 'شؤون الديوان والمراسلات',
      items: [
        {
          id: 'transactions',
          label: 'الوارد والصادر والمعاملات',
          icon: Inbox,
          badge: counts.transactions > 0 ? `${counts.transactions}` : null
        },
        {
          id: 'letter-studio',
          label: 'صائغ ومطبوعات الخطابات',
          icon: FileSignature,
          badge: 'رسمي'
        },
        {
          id: 'decrees',
          label: 'القرارات والمراسيم والتعاميم',
          icon: ScrollText,
          badge: null
        },
        {
          id: 'council-sessions',
          label: 'مجلس الديوان والمحاضر',
          icon: Landmark,
          badge: counts.sessions > 0 ? `${counts.sessions}` : null
        }
      ]
    },
    {
      title: 'إدارة الإنسان وشؤون الكوادر',
      items: [
        {
          id: 'employees',
          label: 'سجل الكوادر والموظفين',
          icon: Users,
          badge: counts.employees > 0 ? `${counts.employees}` : null
        },
        {
          id: 'attendance-leaves',
          label: 'الحضور والدوام والإجازات',
          icon: Clock,
          badge: counts.pendingLeaves > 0 ? `${counts.pendingLeaves} معلق` : null,
          badgeColor: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
        },
        {
          id: 'payroll',
          label: 'مسير الرواتب والمستحقات',
          icon: Banknote,
          badge: null
        },
        {
          id: 'performance',
          label: 'تقييم الأداء والجدارات',
          icon: Award,
          badge: null
        }
      ]
    },
    {
      title: 'خدمة المجتمع والمتابعة',
      items: [
        {
          id: 'citizens-desk',
          label: 'شؤون المراجعين والمظالم',
          icon: HeartHandshake,
          badge: counts.petitions > 0 ? `${counts.petitions}` : null
        },
        {
          id: 'tasks',
          label: 'المهام والتكليفات الإدارية',
          icon: CheckSquare,
          badge: counts.tasks > 0 ? `${counts.tasks}` : null
        }
      ]
    },
    {
      title: 'الذكاء الإداري والنظام',
      items: [
        {
          id: 'ai-assistant',
          label: 'المساعد الإداري الذكي',
          icon: Sparkles,
          badge: 'Gemini AI',
          badgeColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700'
        },
        {
          id: 'settings',
          label: 'الإعدادات والنسخ الاحتياطي',
          icon: Settings,
          badge: null
        }
      ]
    }
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 right-0 z-50 w-72 bg-[#0f172a] text-slate-100 flex flex-col border-l border-slate-800/80 shadow-2xl transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Top Header in Sidebar */}
        <div className="p-5 border-b border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-600/25">
              <Building className="w-5 h-5" />
            </div>
            <div>
              <div className="font-cairo font-bold text-sm text-white tracking-tight">ديوان الإدارة</div>
              <div className="text-[11px] text-blue-400 font-medium">منظومة الإدارة والمراسلات</div>
            </div>
          </div>
          <button
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Navigation */}
        <div className="flex-1 overflow-y-auto py-4 px-3.5 space-y-5">
          {navSections.map((section, sIdx) => (
            <div key={sIdx} className="space-y-1">
              <h2 className="px-3 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                {section.title}
              </h2>
              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      id={`nav-item-${item.id}`}
                      onClick={() => {
                        setActiveTab(item.id);
                        onCloseMobile();
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                        isActive
                          ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30 font-bold shadow-sm'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/80'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        {isActive ? (
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0"></span>
                        ) : (
                          <Icon
                            className="w-4 h-4 text-slate-400 group-hover:text-blue-400 transition-colors"
                          />
                        )}
                        {isActive && <Icon className="w-4 h-4 text-blue-400" />}
                        <span className="truncate">{item.label}</span>
                      </div>
                      {item.badge && (
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                            item.badgeColor ||
                            (isActive
                              ? 'bg-blue-500/30 text-blue-200 border border-blue-400/40'
                              : 'bg-slate-800 text-slate-300 group-hover:bg-slate-700')
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom User Card / Status */}
        <div className="p-3.5 border-t border-slate-800/80 bg-[#0c1322]">
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-800/90 border border-slate-700/60 shadow-sm">
            <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-xs shadow-sm">
              ع.ذ
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] text-slate-400">المستخدم الحالي</div>
              <div className="text-xs font-bold text-white truncate">علي ذوقان</div>
              <div className="text-[10px] text-blue-400 font-semibold tracking-wide">مدير النظام • نشط</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
