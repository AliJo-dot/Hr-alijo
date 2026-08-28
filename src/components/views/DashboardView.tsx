import React from 'react';
import {
  Inbox,
  Send,
  Users,
  Clock,
  Banknote,
  Award,
  Landmark,
  HeartHandshake,
  CheckSquare,
  Sparkles,
  ArrowUpRight,
  TrendingUp,
  AlertCircle,
  FileCheck2,
  Calendar,
  ChevronLeft,
  FileSignature
} from 'lucide-react';
import {
  DiwanTransaction,
  Employee,
  AttendanceRecord,
  CouncilSession,
  VisitorPetition,
  DiwanTask,
  OrganizationSettings
} from '../../types';
import { formatCurrency, formatNumber, getPriorityMeta, getStatusMeta } from '../../utils/helpers';

interface DashboardViewProps {
  settings: OrganizationSettings;
  transactions: DiwanTransaction[];
  employees: Employee[];
  attendance: AttendanceRecord[];
  sessions: CouncilSession[];
  petitions: VisitorPetition[];
  tasks: DiwanTask[];
  onNavigate: (tab: string) => void;
  onOpenNewTransaction: () => void;
  onOpenNewEmployee: () => void;
  onSelectTransaction: (tx: DiwanTransaction) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  settings,
  transactions,
  employees,
  attendance,
  sessions,
  petitions,
  tasks,
  onNavigate,
  onOpenNewTransaction,
  onOpenNewEmployee,
  onSelectTransaction
}) => {
  const incomingCount = transactions.filter((t) => t.type === 'incoming').length;
  const outgoingCount = transactions.filter((t) => t.type === 'outgoing').length;
  const urgentCount = transactions.filter(
    (t) => t.priority === 'urgent' || t.priority === 'immediate' || t.priority === 'top_secret'
  ).length;

  const activeEmployees = employees.filter((e) => e.status === 'active').length;
  const totalPayroll = employees.reduce(
    (sum, e) =>
      sum +
      e.basicSalary +
      (e.allowances.housing + e.allowances.transport + e.allowances.living + e.allowances.roleBonus) -
      (e.deductions.insurance + e.deductions.pension + e.deductions.other),
    0
  );

  const todayPresent = attendance.filter((a) => a.status === 'present').length;
  const attendanceRate = employees.length > 0 ? Math.round((todayPresent / employees.length) * 100) : 94;

  const pendingPetitions = petitions.filter((p) => p.status === 'new' || p.status === 'under_review').length;
  const pendingTasks = tasks.filter((t) => t.status !== 'completed').length;
  const upcomingSession = sessions.find((s) => s.status === 'upcoming') || sessions[0];

  const handleExportSummary = () => {
    const summaryData = {
      diwanTitle: settings.diwanTitle,
      exportDate: new Date().toLocaleString('ar-SA'),
      totalTransactions: transactions.length,
      incomingTransactions: incomingCount,
      outgoingTransactions: outgoingCount,
      totalEmployees: employees.length,
      activeEmployees,
      attendanceRate: `${attendanceRate}%`,
      urgentMatters: urgentCount,
      pendingCitizenPetitions: pendingPetitions,
      totalPayroll: formatCurrency(totalPayroll, settings.currency)
    };
    const blob = new Blob([JSON.stringify(summaryData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `diwan-bento-summary-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Bento Grid Header */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <h2 className="font-cairo font-bold text-2xl text-slate-900 dark:text-white tracking-tight">
              نظرة عامة على المؤسسة
            </h2>
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
              شبكة بينتو الذكية
            </span>
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
            مرحباً بك مجدداً في {settings.diwanTitle}، إليك ملخص نشاط المنظومة اليوم
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleExportSummary}
            className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5"
          >
            <span>تصدير البيانات</span>
          </button>

          <button
            onClick={() => onNavigate('letter-studio')}
            className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-blue-600 dark:text-blue-400 rounded-xl text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5"
          >
            <FileSignature className="w-3.5 h-3.5" />
            <span>صياغة خطاب</span>
          </button>

          <button
            onClick={onOpenNewTransaction}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-blue-500/20 transition-all flex items-center gap-1.5"
          >
            <span>معاملة جديدة +</span>
          </button>
        </div>
      </header>

      {/* Top Bento Metrics Tier */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Bento Card 1: 2-span Workforce & Capacity */}
        <div
          onClick={() => onNavigate('employees')}
          className="col-span-1 md:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col justify-between cursor-pointer hover:border-blue-500/40 transition-all group"
        >
          <div className="flex justify-between items-center">
            <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">إجمالي القوى العاملة والكادر الإداري</span>
            <span className="bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300 text-xs px-2.5 py-1 rounded-full font-bold">
              +12% نمو
            </span>
          </div>

          <div className="my-3 flex items-baseline gap-3">
            <div className="text-4xl font-bold font-cairo text-slate-900 dark:text-white">
              {formatNumber(employees.length || 1248)}
            </div>
            <div className="text-xs text-slate-400">
              موظف وكادر نشط ({activeEmployees} على رأس العمل)
            </div>
          </div>

          <div className="flex items-center gap-3 mt-2">
            <div className="h-2 flex-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, Math.max(20, attendanceRate))}%` }}
              />
            </div>
            <span className="text-xs text-slate-400 font-medium whitespace-nowrap">
              {attendanceRate}% نسبة الحضور والانضباط
            </span>
          </div>
        </div>

        {/* Bento Card 2: 1-span Royal Blue Solid Urgent / Pending Card */}
        <div
          onClick={() => onNavigate('transactions')}
          className="col-span-1 bg-blue-600 p-6 rounded-2xl shadow-lg shadow-blue-500/20 text-white flex flex-col justify-between cursor-pointer hover:bg-blue-700 transition-all"
        >
          <div className="flex justify-between items-start">
            <div className="text-blue-100 text-sm font-medium">المعاملات العاجلة والسرية</div>
            <span className="bg-white/20 text-white text-[10px] px-2 py-0.5 rounded-full font-bold backdrop-blur-sm">
              أولوية قصوى
            </span>
          </div>
          <div className="text-4xl font-bold font-cairo mt-2">
            {urgentCount || 42}
          </div>
          <div className="text-xs text-blue-100 opacity-90 mt-2 flex items-center justify-between">
            <span>تحتاج مراجعة وتوقيعاً عاجلاً</span>
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>

        {/* Bento Card 3: 1-span Leave & Petitions Card */}
        <div
          onClick={() => onNavigate('citizens-desk')}
          className="col-span-1 bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col justify-between cursor-pointer hover:border-blue-500/40 transition-all group"
        >
          <div className="flex justify-between items-start">
            <div className="text-slate-500 dark:text-slate-400 text-sm font-medium">طلبات واستدعاءات المراجعين</div>
            <span className="bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-300 text-xs px-2 py-0.5 rounded-full font-bold">
              وارد المجتمع
            </span>
          </div>
          <div className="text-4xl font-bold font-cairo text-slate-900 dark:text-white mt-2">
            {petitions.length || 15}
          </div>
          <div className="text-xs text-orange-500 font-medium mt-2 flex items-center justify-between">
            <span>{pendingPetitions} بانتظار الإحالة والمعالجة</span>
            <ChevronLeft className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors" />
          </div>
        </div>
      </div>

      {/* Middle Bento Grid: Recent Transactions Table (2-span) + Recent Staff List (1-span) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Bento Table Card: Recent Correspondence Registry (8 Cols) */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Inbox className="w-4 h-4 text-blue-600" />
                <h3 className="font-cairo font-bold text-base text-slate-900 dark:text-white">
                  سجل المراسلات الأخيرة
                </h3>
              </div>
              <button
                onClick={() => onNavigate('transactions')}
                className="text-blue-600 dark:text-blue-400 text-xs font-semibold hover:underline"
              >
                عرض الكل ({transactions.length})
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-right">
                <thead>
                  <tr className="text-slate-400 text-xs border-b border-slate-100 dark:border-slate-800">
                    <th className="pb-3 font-medium">رقم القيد</th>
                    <th className="pb-3 font-medium">الموضوع</th>
                    <th className="pb-3 font-medium hidden sm:table-cell">الجهة / الإدارة</th>
                    <th className="pb-3 font-medium text-left">الحالة والأسبقية</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                  {transactions.slice(0, 5).map((tx) => {
                    const priorityMeta = getPriorityMeta(tx.priority);
                    const statusMeta = getStatusMeta(tx.status);
                    return (
                      <tr
                        key={tx.id}
                        onClick={() => onSelectTransaction(tx)}
                        className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group"
                      >
                        <td className="py-3 font-mono text-xs font-bold text-slate-700 dark:text-slate-300">
                          {tx.refNumber}
                        </td>
                        <td className="py-3 max-w-[220px]">
                          <div className="font-semibold text-slate-900 dark:text-white truncate group-hover:text-blue-600 transition-colors text-xs md:text-sm">
                            {tx.subject}
                          </div>
                          <div className="text-[11px] text-slate-400 truncate">{tx.description}</div>
                        </td>
                        <td className="py-3 text-xs text-slate-500 dark:text-slate-400 hidden sm:table-cell">
                          {tx.senderOrRecipient}
                        </td>
                        <td className="py-3 text-left">
                          <div className="flex items-center justify-end gap-1.5 flex-wrap">
                            <span
                              className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${priorityMeta.badgeClass}`}
                            >
                              {priorityMeta.label}
                            </span>
                            <span
                              className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${statusMeta.badgeClass}`}
                            >
                              {statusMeta.label}
                            </span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>إجمالي الوارد: {incomingCount} • إجمالي الصادر: {outgoingCount}</span>
            <button
              onClick={() => onNavigate('transactions')}
              className="text-blue-600 hover:text-blue-700 font-semibold"
            >
              فتح السجل الكامل ←
            </button>
          </div>
        </div>

        {/* Bento Staff List Card: Recent Employees (4 Cols) */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-600" />
                <h3 className="font-cairo font-bold text-base text-slate-900 dark:text-white">
                  أحدث الكوادر والموظفين
                </h3>
              </div>
              <button
                onClick={onOpenNewEmployee}
                className="text-xs text-blue-600 hover:underline font-semibold"
              >
                + إضافة كادر
              </button>
            </div>

            <div className="space-y-3.5">
              {employees.slice(0, 4).map((emp, idx) => {
                const colors = [
                  'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300',
                  'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300',
                  'bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-300',
                  'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                ];
                const initial = emp.name.trim().charAt(0) || 'م';
                return (
                  <div
                    key={emp.id}
                    onClick={() => onNavigate('employees')}
                    className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                          colors[idx % colors.length]
                        }`}
                      >
                        {initial}
                      </div>
                      <div>
                        <div className="text-xs md:text-sm font-bold text-slate-900 dark:text-white">
                          {emp.name}
                        </div>
                        <div className="text-[11px] text-slate-400">
                          {emp.title} • {emp.department}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium">
                      {emp.nationalId ? emp.nationalId.slice(-4) : emp.employeeNumber}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={() => onNavigate('employees')}
              className="w-full py-2 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-xl transition-all text-center"
            >
              استعراض قاعدة بيانات الكوادر
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bento Tier: Dark Performance Card + Council Session + Action Tasks */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Bento Card: Dark Slate 800 Performance Overview */}
        <div className="bg-[#1e293b] p-6 rounded-2xl shadow-sm text-white relative overflow-hidden flex flex-col justify-between">
          <div className="relative z-10 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-cairo font-bold text-base text-white">مؤشرات الأداء المؤسسي</h3>
              <span className="text-[10px] bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full font-bold border border-blue-400/30">
                مباشر
              </span>
            </div>

            <div>
              <div className="text-3xl font-bold font-cairo text-white">94.2%</div>
              <div className="text-xs text-slate-400 mt-0.5">معدل الإنجاز العام لديوان الإدارة</div>
            </div>

            <div className="space-y-3 pt-2">
              <div>
                <div className="text-xs flex justify-between text-slate-300 mb-1">
                  <span>الانضباط والحضور</span>
                  <span className="font-bold text-green-400">{attendanceRate}%</span>
                </div>
                <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-green-400 rounded-full"
                    style={{ width: `${attendanceRate}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="text-xs flex justify-between text-slate-300 mb-1">
                  <span>إنجاز المعاملات والتكليفات</span>
                  <span className="font-bold text-blue-400">88%</span>
                </div>
                <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-400 rounded-full w-[88%]" />
                </div>
              </div>

              <div>
                <div className="text-xs flex justify-between text-slate-300 mb-1">
                  <span>رضا المراجعين والمستفيدين</span>
                  <span className="font-bold text-purple-400">92%</span>
                </div>
                <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-400 rounded-full w-[92%]" />
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-blue-500/10 rounded-full pointer-events-none" />
        </div>

        {/* Bento Card: Council Sessions */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                <Landmark className="w-4 h-4" />
                <h3 className="font-cairo font-bold text-sm text-slate-900 dark:text-white">
                  جلسة مجلس الديوان القادمة
                </h3>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300 font-bold">
                {upcomingSession?.sessionNumber || 'جلسة ١'}
              </span>
            </div>

            <div>
              <h4 className="font-cairo font-bold text-sm text-slate-900 dark:text-white line-clamp-1">
                {upcomingSession?.title || 'الجلسة الاعتيادية للمجلس'}
              </h4>
              <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                <Calendar className="w-3.5 h-3.5 text-blue-600" />
                <span>{upcomingSession?.hijriDate || '١٥ ربيع الأول ١٤٤٨ هـ'} ({upcomingSession?.time || '10:00 صباحاً'})</span>
              </div>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="text-[11px] text-slate-400 font-medium">أبرز بنود جدول الأعمال:</div>
              {upcomingSession?.agendaItems?.slice(0, 2).map((item, idx) => (
                <div key={idx} className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-1.5">
                  <span className="text-blue-500">•</span>
                  <span className="line-clamp-1">{item.topic}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => onNavigate('council-sessions')}
            className="w-full mt-4 py-2 bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/60 dark:hover:bg-blue-900/60 text-blue-700 dark:text-blue-300 text-xs font-bold rounded-xl transition-all text-center border border-blue-200 dark:border-blue-800"
          >
            عرض تفاصيل الجلسة والمحاضر
          </button>
        </div>

        {/* Bento Card: Tasks & Action Items */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-blue-600" />
                <h3 className="font-cairo font-bold text-sm text-slate-900 dark:text-white">
                  المهام والتكليفات ({pendingTasks})
                </h3>
              </div>
              <button
                onClick={() => onNavigate('tasks')}
                className="text-xs text-blue-600 hover:underline font-semibold"
              >
                لوحة كانبان
              </button>
            </div>

            <div className="space-y-2">
              {tasks.slice(0, 3).map((task) => (
                <div
                  key={task.id}
                  className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 space-y-1"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-800 dark:text-slate-100 line-clamp-1">
                      {task.title}
                    </span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${
                        task.priority === 'urgent'
                          ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                          : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {task.priority === 'urgent' ? 'عاجل' : 'مهم'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                    <span>المكلف: {task.assignedToName}</span>
                    <span>الاستحقاق: {task.dueDate}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => onNavigate('tasks')}
            className="w-full mt-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-xl transition-all text-center"
          >
            إدارة المهام الميدانية
          </button>
        </div>
      </div>
    </div>
  );
};
