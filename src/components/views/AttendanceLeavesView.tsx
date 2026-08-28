import React, { useState } from 'react';
import {
  Clock,
  Calendar,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Plus,
  Search,
  UserCheck,
  Building,
  UserX,
  FileText,
  Filter,
  Check,
  X,
  Printer,
  Download,
  CalendarDays,
  ShieldCheck,
  User,
  CheckSquare,
  Sparkles,
  Info
} from 'lucide-react';
import { AttendanceRecord, LeaveRequest, Employee, OrganizationSettings, LeaveType } from '../../types';
import { getStatusMeta, getTodayHijri, formatNumber } from '../../utils/helpers';

interface AttendanceLeavesViewProps {
  settings: OrganizationSettings;
  attendance: AttendanceRecord[];
  leaves: LeaveRequest[];
  employees: Employee[];
  onSaveAttendance: (record: AttendanceRecord) => void;
  onSaveLeaveRequest: (leave: LeaveRequest) => void;
  onApproveLeave: (leaveId: string, approvedBy: string) => void;
  onRejectLeave: (leaveId: string, rejectionReason?: string) => void;
  onOpenNewLeaveModal: () => void;
}

export const AttendanceLeavesView: React.FC<AttendanceLeavesViewProps> = ({
  settings,
  attendance,
  leaves,
  employees,
  onSaveAttendance,
  onSaveLeaveRequest,
  onApproveLeave,
  onRejectLeave,
  onOpenNewLeaveModal
}) => {
  const [activeTab, setActiveTab] = useState<'leaves' | 'attendance' | 'balances'>('leaves');
  const [selectedDept, setSelectedDept] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Approval Modal State
  const [leaveToApprove, setLeaveToApprove] = useState<LeaveRequest | null>(null);
  const [approvalNotes, setApprovalNotes] = useState('');
  const [reviewerName, setReviewerName] = useState(settings.defaultSignatory);

  // Reject Modal State
  const [leaveToReject, setLeaveToReject] = useState<LeaveRequest | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');

  // Printable Leave Decision
  const [selectedLeaveForPrint, setSelectedLeaveForPrint] = useState<LeaveRequest | null>(null);

  // Quick Punch State
  const [selectedEmpForPunch, setSelectedEmpForPunch] = useState(employees[0]?.id || '');
  const [punchStatus, setPunchStatus] = useState<'present' | 'late' | 'excused' | 'absent'>('present');
  const [punchNote, setPunchNote] = useState('');
  const [customCheckIn, setCustomCheckIn] = useState(
    new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })
  );

  const todayStr = new Date().toISOString().split('T')[0];

  const handleQuickPunch = (e: React.FormEvent) => {
    e.preventDefault();
    const emp = employees.find((e) => e.id === selectedEmpForPunch);
    if (!emp) return;

    const newRecord: AttendanceRecord = {
      id: `att-${Date.now()}`,
      employeeId: emp.id,
      employeeName: emp.name,
      department: emp.department,
      date: todayStr,
      checkIn: customCheckIn,
      checkOut: '15:30',
      status: punchStatus,
      hoursWorked: punchStatus === 'absent' ? 0 : punchStatus === 'late' ? 6.5 : 7.5,
      notes: punchNote || (punchStatus === 'present' ? 'تحضير اعتيادي بالمنظومة' : 'تسجيل إداري')
    };

    onSaveAttendance(newRecord);
    setPunchNote('');
  };

  const handleConfirmApproval = () => {
    if (!leaveToApprove) return;
    onApproveLeave(leaveToApprove.id, reviewerName);
    setLeaveToApprove(null);
    setApprovalNotes('');
  };

  const handleConfirmRejection = () => {
    if (!leaveToReject) return;
    onRejectLeave(leaveToReject.id, rejectionReason);
    setLeaveToReject(null);
    setRejectionReason('');
  };

  const departments = [
    'الكل',
    'رئاسة الديوان',
    'الموارد البشرية',
    'الشؤون القانونية',
    'تقنية المعلومات',
    'الاتصالات الإدارية',
    'شؤون المراجعين',
    'الشؤون المالية'
  ];

  // Filtering leaves
  const filteredLeaves = leaves.filter((leave) => {
    if (selectedDept !== 'all' && leave.department !== selectedDept) return false;
    if (selectedStatus !== 'all' && leave.status !== selectedStatus) return false;
    if (selectedType !== 'all' && leave.leaveType !== selectedType) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchEmp = leave.employeeName.toLowerCase().includes(q);
      const matchDept = leave.department.toLowerCase().includes(q);
      const matchReason = leave.reason.toLowerCase().includes(q);
      if (!matchEmp && !matchDept && !matchReason) return false;
    }
    return true;
  });

  // KPI Calculations
  const presentCount = attendance.filter((a) => a.status === 'present').length;
  const lateCount = attendance.filter((a) => a.status === 'late').length;
  const pendingLeavesCount = leaves.filter((l) => l.status === 'pending').length;
  const approvedLeavesCount = leaves.filter((l) => l.status === 'approved').length;

  const getLeaveTypeBadge = (type: LeaveType) => {
    switch (type) {
      case 'annual':
        return { label: 'اعتيادية سنوية', cls: 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300 border-blue-200' };
      case 'sick':
        return { label: 'مرضية', cls: 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300 border-amber-200' };
      case 'emergency':
        return { label: 'اضطرارية', cls: 'bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300 border-purple-200' };
      case 'training':
        return { label: 'تدريبية / دراسية', cls: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-200' };
      case 'hajj':
        return { label: 'حج / عمرة', cls: 'bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300 border-teal-200' };
      case 'maternity':
        return { label: 'أمومة / أبوة', cls: 'bg-pink-50 text-pink-700 dark:bg-pink-950 dark:text-pink-300 border-pink-200' };
      case 'unpaid':
        return { label: 'بدون راتب', cls: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-300' };
      default:
        return { label: type, cls: 'bg-slate-50 text-slate-700' };
    }
  };

  const handleExportLeavesCsv = () => {
    const headers = 'رقم الطلب,اسم الموظف,الإدارة,نوع الإجازة,تاريخ البداية,تاريخ الانتهاء,المدة بالأيام,الحالة,السبب,المعتمد\n';
    const rows = leaves
      .map((l) => {
        const typeMeta = getLeaveTypeBadge(l.leaveType);
        return `"${l.id}","${l.employeeName}","${l.department}","${typeMeta.label}","${l.startDate}","${l.endDate}",${l.totalDays},"${l.status}","${l.reason}","${l.approvedBy || '-'}"`;
      })
      .join('\n');

    const blob = new Blob(['\uFEFF' + headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `سجل_طلبات_الإجازات_${todayStr}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6" id="attendance-leaves-view">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-cairo font-bold text-xl text-slate-900 dark:text-white flex items-center gap-2">
            <CalendarDays className="w-6 h-6 text-emerald-600" />
            إدارة الإجازات والغياب وسجل الدوام
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            تقديم طلبات الإجازات، بوابات اعتماد أصحاب الصلاحية، متابعة الأرصدة وساعات الحضور
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportLeavesCsv}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all"
          >
            <Download className="w-4 h-4" />
            تصدير الكشف
          </button>

          <button
            id="btn-new-leave"
            onClick={onOpenNewLeaveModal}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs md:text-sm font-bold shadow-md shadow-emerald-700/20 transition-all hover:scale-105"
          >
            <Plus className="w-4 h-4" />
            تقديم طلب إجازة جديد
          </button>
        </div>
      </div>

      {/* Bento Grid KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500">طلبات معلقة للاعتماد</div>
            <div className="text-2xl font-bold font-cairo text-purple-600 dark:text-purple-400 mt-1">
              {pendingLeavesCount}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 flex items-center justify-center">
            <FileText className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500">إجازات معتمدة وسارية</div>
            <div className="text-2xl font-bold font-cairo text-blue-600 dark:text-blue-400 mt-1">
              {approvedLeavesCount}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500">حضور اليوم بالديوان</div>
            <div className="text-2xl font-bold font-cairo text-emerald-600 mt-1">{presentCount}</div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center">
            <UserCheck className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500">حالات تأخير / استئذان</div>
            <div className="text-2xl font-bold font-cairo text-amber-600 mt-1">{lateCount}</div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-600 flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Bento Navigation Tabs */}
      <div className="flex items-center gap-2 p-1.5 bg-slate-200/70 dark:bg-slate-800/80 rounded-2xl max-w-xl">
        <button
          id="tab-leaves-management"
          onClick={() => setActiveTab('leaves')}
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
            activeTab === 'leaves'
              ? 'bg-white dark:bg-slate-900 text-purple-700 dark:text-purple-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          <FileText className="w-4 h-4" />
          طلبات واعتماد الإجازات ({leaves.length})
        </button>

        <button
          id="tab-leave-balances"
          onClick={() => setActiveTab('balances')}
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
            activeTab === 'balances'
              ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          <Calendar className="w-4 h-4" />
          أرصدة الكوادر المتاحة
        </button>

        <button
          id="tab-attendance-log"
          onClick={() => setActiveTab('attendance')}
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
            activeTab === 'attendance'
              ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          <Clock className="w-4 h-4" />
          التحضير والدوام اليومي
        </button>
      </div>

      {/* TAB 1: LEAVE REQUESTS & APPROVALS */}
      {activeTab === 'leaves' && (
        <div className="space-y-5">
          {/* Filters Bar */}
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="بحث باسم الموظف، الإدارة، سبب الإجازة..."
                  className="w-full pl-4 pr-10 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
                />
              </div>

              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
              >
                <option value="all">كافة الحالات</option>
                <option value="pending">بانتظار الاعتماد ({pendingLeavesCount})</option>
                <option value="approved">معتمدة ومقبولة</option>
                <option value="rejected">مرفوضة</option>
              </select>

              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
              >
                <option value="all">كافة أنواع الإجازات</option>
                <option value="annual">اعتيادية سنوية</option>
                <option value="sick">مرضية</option>
                <option value="emergency">اضطرارية</option>
                <option value="training">تدريبية / دراسية</option>
                <option value="hajj">حج / عمرة</option>
                <option value="maternity">أمومة / رعاية مولود</option>
                <option value="unpaid">بدون راتب</option>
              </select>

              <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
              >
                {departments.map((d) => (
                  <option key={d} value={d === 'الكل' ? 'all' : d}>
                    {d === 'الكل' ? 'كافة الإدارات' : d}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Pending Approval Priority Alert if pending items exist */}
          {pendingLeavesCount > 0 && selectedStatus === 'all' && (
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-600 flex items-center justify-center">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-cairo font-bold text-xs text-amber-900 dark:text-amber-300">
                    تنبيه أصحاب الصلاحية: توجد ({pendingLeavesCount}) طلبات إجازة بانتظار البت والاعتماد
                  </h4>
                  <p className="text-[11px] text-amber-700 dark:text-amber-400 mt-0.5">
                    يرجى مراجعة مبررات الطلب والأرصدة المتبقية لكل موظف وتأكيد الاعتماد أو الرفض مسبباً
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Leaves Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredLeaves.map((leave) => {
              const statusMeta = getStatusMeta(leave.status);
              const typeMeta = getLeaveTypeBadge(leave.leaveType);
              const emp = employees.find((e) => e.id === leave.employeeId);

              const availableAnnual = emp ? emp.leaveBalance.annual - emp.leaveBalance.usedAnnual : 0;
              const availableSick = emp ? emp.leaveBalance.sick - emp.leaveBalance.usedSick : 0;
              const availableEmergency = emp ? emp.leaveBalance.emergency - emp.leaveBalance.usedEmergency : 0;

              return (
                <div
                  key={leave.id}
                  className={`p-5 rounded-2xl bg-white dark:bg-slate-900 border transition-all shadow-sm flex flex-col justify-between space-y-4 ${
                    leave.status === 'pending'
                      ? 'border-purple-300 dark:border-purple-800 ring-1 ring-purple-400/30'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-cairo font-bold text-sm text-slate-900 dark:text-white">
                          {leave.employeeName}
                        </h4>
                        <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                          <Building className="w-3 h-3 text-slate-400" />
                          {leave.department}
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-1">
                        <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold border ${statusMeta.badgeClass}`}>
                          {statusMeta.label}
                        </span>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${typeMeta.cls}`}>
                          {typeMeta.label}
                        </span>
                      </div>
                    </div>

                    <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl text-xs space-y-2">
                      <div className="flex justify-between items-center text-slate-700 dark:text-slate-300">
                        <span className="text-slate-500 flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          الفترة والمدة:
                        </span>
                        <span className="font-bold font-mono text-emerald-700 dark:text-emerald-400">
                          {leave.totalDays} أيام
                        </span>
                      </div>
                      <div className="text-[11px] font-mono text-slate-500 flex justify-between">
                        <span>من: {leave.startDate}</span>
                        <span>إلى: {leave.endDate}</span>
                      </div>
                      <div className="pt-1.5 border-t border-slate-200 dark:border-slate-700">
                        <span className="text-[11px] text-slate-500 block mb-0.5">سبب الإجازة:</span>
                        <p className="text-slate-800 dark:text-slate-200 text-xs leading-relaxed">
                          {leave.reason}
                        </p>
                      </div>

                      {/* Employee Live Balance Indicator */}
                      {emp && (
                        <div className="pt-2 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between text-[10px]">
                          <span className="text-slate-400">الرصيد الاعتيادي المتاح:</span>
                          <span className="font-bold font-mono text-blue-600 dark:text-blue-400">
                            {availableAnnual} يوم
                          </span>
                        </div>
                      )}
                    </div>

                    {leave.approvalNotes && (
                      <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-[11px] text-slate-600 dark:text-slate-300">
                        <span className="font-bold block text-slate-700 dark:text-slate-200">ملاحظات الاعتماد:</span>
                        {leave.approvalNotes}
                      </div>
                    )}
                  </div>

                  {/* Actions / Status Footer */}
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                    {leave.status === 'pending' ? (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setLeaveToApprove(leave);
                            setApprovalNotes('');
                          }}
                          className="flex-1 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-all"
                        >
                          <Check className="w-3.5 h-3.5" />
                          قبول واعتماد
                        </button>

                        <button
                          onClick={() => {
                            setLeaveToReject(leave);
                            setRejectionReason('');
                          }}
                          className="py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300 text-xs font-bold flex items-center justify-center gap-1 transition-all"
                        >
                          <X className="w-3.5 h-3.5" />
                          رفض
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between text-[11px] text-slate-500">
                        <div>
                          <span>تاريخ التقديم: {leave.appliedDate}</span>
                          {leave.approvedBy && <span className="block font-medium text-slate-700 dark:text-slate-300">المعتمد: {leave.approvedBy}</span>}
                        </div>

                        {leave.status === 'approved' && (
                          <button
                            onClick={() => setSelectedLeaveForPrint(leave)}
                            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold transition-all"
                          >
                            <Printer className="w-3 h-3" />
                            قرار الإجازة
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {filteredLeaves.length === 0 && (
            <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
              <CalendarDays className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="font-cairo font-bold text-slate-700 dark:text-slate-300">لا توجد طلبات إجازة تطابق البحث</h3>
              <p className="text-xs text-slate-400">يمكنك تعديل معايير الفلترة أو تقديم طلب إجازة جديد</p>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: LEAVE BALANCES OVERVIEW */}
      {activeTab === 'balances' && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="font-cairo font-bold text-sm text-slate-900 dark:text-white">
                  سجل أرصدة الإجازات الرسمية لمنسوبي الديوان
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  تفاصيل الرصيد السنوي المستحق، المستهلك، والمتبقي لكل كادر
                </p>
              </div>
              <span className="text-xs font-bold text-slate-500 font-mono">
                {employees.length} موظف
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-right">
                <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 font-semibold border-b border-slate-100 dark:border-slate-800">
                  <tr>
                    <th className="p-3">الرقم الوظيفي</th>
                    <th className="p-3">اسم الكادر</th>
                    <th className="p-3">الإدارة</th>
                    <th className="p-3 text-center">السنوية (مستحق / مستهلك)</th>
                    <th className="p-3 text-center text-blue-700 dark:text-blue-400 font-bold">المتبقي السنوي</th>
                    <th className="p-3 text-center">المرضية (متاح)</th>
                    <th className="p-3 text-center">الاضطرارية (متاح)</th>
                    <th className="p-3 text-center">إجراء سريع</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {employees.map((emp) => {
                    const remAnnual = emp.leaveBalance.annual - emp.leaveBalance.usedAnnual;
                    const remSick = emp.leaveBalance.sick - emp.leaveBalance.usedSick;
                    const remEmergency = emp.leaveBalance.emergency - emp.leaveBalance.usedEmergency;

                    return (
                      <tr key={emp.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                        <td className="p-3 font-mono font-bold text-slate-700 dark:text-slate-300">{emp.employeeNumber}</td>
                        <td className="p-3 font-bold text-slate-900 dark:text-white">{emp.name}</td>
                        <td className="p-3 text-slate-600 dark:text-slate-300">{emp.department}</td>
                        <td className="p-3 text-center font-mono">
                          {emp.leaveBalance.annual} / <span className="text-amber-600">{emp.leaveBalance.usedAnnual}</span>
                        </td>
                        <td className="p-3 text-center font-mono font-bold text-emerald-600 text-sm">
                          {remAnnual} يوم
                        </td>
                        <td className="p-3 text-center font-mono text-slate-600 dark:text-slate-300">
                          {remSick} يوم
                        </td>
                        <td className="p-3 text-center font-mono text-slate-600 dark:text-slate-300">
                          {remEmergency} يوم
                        </td>
                        <td className="p-3 text-center">
                          <button
                            onClick={onOpenNewLeaveModal}
                            className="px-2.5 py-1 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300 font-bold transition-all"
                          >
                            طلب إجازة
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: ATTENDANCE & PUNCH LOG */}
      {activeTab === 'attendance' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Attendance Table (8 Cols) */}
          <div className="lg:col-span-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="font-cairo font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-600" />
                سجل دوام اليوم: {getTodayHijri()}
              </h3>
              <span className="text-xs text-slate-500 font-mono">{todayStr}</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-right">
                <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 font-semibold border-b border-slate-100 dark:border-slate-800">
                  <tr>
                    <th className="p-3">الموظف</th>
                    <th className="p-3">الإدارة</th>
                    <th className="p-3">تسجيل الدخول</th>
                    <th className="p-3">الانصراف</th>
                    <th className="p-3">الحالة</th>
                    <th className="p-3">ساعات العمل</th>
                    <th className="p-3">ملاحظات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {attendance.map((rec) => {
                    const statusMeta = getStatusMeta(rec.status);
                    return (
                      <tr key={rec.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                        <td className="p-3 font-bold text-slate-900 dark:text-white">{rec.employeeName}</td>
                        <td className="p-3 text-slate-600 dark:text-slate-300">{rec.department}</td>
                        <td className="p-3 font-mono text-emerald-600 font-bold">{rec.checkIn || '--:--'}</td>
                        <td className="p-3 font-mono text-slate-500">{rec.checkOut || '--:--'}</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold border ${statusMeta.badgeClass}`}>
                            {statusMeta.label}
                          </span>
                        </td>
                        <td className="p-3 font-mono text-slate-700 dark:text-slate-300">{rec.hoursWorked} س</td>
                        <td className="p-3 text-slate-500 text-[11px]">{rec.notes || '-'}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick Punch Terminal (4 Cols) */}
          <div className="lg:col-span-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm p-5 space-y-4">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
              <Clock className="w-5 h-5" />
              <h3 className="font-cairo font-bold text-sm text-slate-900 dark:text-white">
                منظومة التحضير السريع والدوام
              </h3>
            </div>

            <form onSubmit={handleQuickPunch} className="space-y-3">
              <div>
                <label className="text-xs font-medium text-slate-500">اختر الموظف:</label>
                <select
                  value={selectedEmpForPunch}
                  onChange={(e) => setSelectedEmpForPunch(e.target.value)}
                  className="w-full mt-1 p-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-200"
                >
                  {employees.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.name} ({emp.title})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-medium text-slate-500">حالة الحضور:</label>
                  <select
                    value={punchStatus}
                    onChange={(e) => setPunchStatus(e.target.value as any)}
                    className="w-full mt-1 p-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-200"
                  >
                    <option value="present">حاضر (دوام منتظم)</option>
                    <option value="late">تأخير بعذر</option>
                    <option value="excused">استئذان رسمي</option>
                    <option value="absent">غياب بدون عذر</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-medium text-slate-500">وقت البصمة:</label>
                  <input
                    type="time"
                    value={customCheckIn}
                    onChange={(e) => setCustomCheckIn(e.target.value)}
                    className="w-full mt-1 p-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-500">ملاحظات التحضير:</label>
                <input
                  type="text"
                  value={punchNote}
                  onChange={(e) => setPunchNote(e.target.value)}
                  placeholder="مثال: حضور مبكر، مهمة عمل خارجية..."
                  className="w-full mt-1 p-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-200"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center justify-center gap-1.5"
              >
                <UserCheck className="w-4 h-4" />
                تسجيل التحضير اللحظي
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: APPROVE LEAVE */}
      {leaveToApprove && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 flex items-center justify-center">
                  <Check className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-cairo font-bold text-base text-slate-900 dark:text-white">
                    اعتماد وموافقة على طلب الإجازة
                  </h3>
                  <p className="text-xs text-slate-500">إصدار قرار الموافقة وخصم المدة من رصيد الكادر</p>
                </div>
              </div>
              <button onClick={() => setLeaveToApprove(null)} className="p-1 text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-500">الموظف:</span>
                <span className="font-bold text-slate-900 dark:text-white">{leaveToApprove.employeeName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">نوع الإجازة:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  {getLeaveTypeBadge(leaveToApprove.leaveType).label}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">المدة المطلوبة:</span>
                <span className="font-bold text-emerald-600 font-mono">{leaveToApprove.totalDays} أيام</span>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-medium text-slate-500">اسم صاحب الصلاحية المعتمد:</label>
                <input
                  type="text"
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>

              <div>
                <label className="font-medium text-slate-500">ملاحظات وتوجيهات الاعتماد (اختياري):</label>
                <textarea
                  value={approvalNotes}
                  onChange={(e) => setApprovalNotes(e.target.value)}
                  rows={2}
                  placeholder="مثال: تمت الموافقة وتكليف الزميل بتسيير المهام..."
                  className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t">
              <button
                onClick={handleConfirmApproval}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                تأكيد الاعتماد والخصم من الرصيد
              </button>
              <button
                onClick={() => setLeaveToApprove(null)}
                className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: REJECT LEAVE */}
      {leaveToReject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-rose-100 dark:bg-rose-950 text-rose-700 flex items-center justify-center">
                  <X className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-cairo font-bold text-base text-slate-900 dark:text-white">
                    رفض طلب الإجازة
                  </h3>
                  <p className="text-xs text-slate-500">تسجيل أسباب الرفض وإشعار الموظف</p>
                </div>
              </div>
              <button onClick={() => setLeaveToReject(null)} className="p-1 text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <p className="text-slate-600 dark:text-slate-400">
                أنت على وشك رفض طلب إجازة الموظف <strong className="text-slate-900 dark:text-white">{leaveToReject.employeeName}</strong>.
              </p>

              <div>
                <label className="font-medium text-slate-500">سبب الرفض وملاحظات الإدارة:</label>
                <textarea
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  rows={3}
                  required
                  placeholder="مثال: حاجة العمل والارتباط بوفود رسمية خلال هذه الفترة..."
                  className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t">
              <button
                onClick={handleConfirmRejection}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl text-xs flex items-center gap-1.5"
              >
                <X className="w-4 h-4" />
                تأكيد رفض الطلب
              </button>
              <button
                onClick={() => setLeaveToReject(null)}
                className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: PRINTABLE LEAVE DECISION SHEET */}
      {selectedLeaveForPrint && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
          <div className="w-full max-w-2xl bg-white text-slate-900 rounded-3xl shadow-2xl border border-slate-300 p-8 space-y-6 max-h-[90vh] overflow-y-auto">
            {/* Decision Header */}
            <div className="border-b-2 border-slate-900 pb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold font-cairo text-slate-900">{settings.organizationName}</h2>
                <h3 className="text-sm font-semibold text-slate-700">{settings.diwanTitle}</h3>
                <p className="text-xs text-slate-500">الإدارة العامة لشؤون الإنسان والموارد البشرية</p>
              </div>
              <div className="text-left font-mono text-xs space-y-1">
                <div>الرقم: ق-إج/{selectedLeaveForPrint.id.replace('lev-', '')}</div>
                <div>التاريخ: {getTodayHijri()}</div>
                <div>الموافق: {todayStr}</div>
              </div>
            </div>

            {/* Decision Title */}
            <div className="text-center py-2 bg-slate-100 rounded-xl">
              <h3 className="font-cairo font-bold text-base text-slate-900">
                قرار منح إجازة رسمية معتمد
              </h3>
            </div>

            {/* Decision Body */}
            <div className="space-y-4 text-xs leading-relaxed">
              <p>
                بناءً على الطلب المقدم من الموظف/ <strong>{selectedLeaveForPrint.employeeName}</strong>، التابع لإدارة <strong>{selectedLeaveForPrint.department}</strong>؛
              </p>
              <p>
                وبعد التحقق من توافر الرصيد النظامي وموافقة صاحب الصلاحية؛ تقرر ما يلي:
              </p>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <div><strong>نوع الإجازة:</strong> {getLeaveTypeBadge(selectedLeaveForPrint.leaveType).label}</div>
                  <div><strong>المدة المقررة:</strong> {selectedLeaveForPrint.totalDays} يوماً</div>
                  <div><strong>تاريخ البدء:</strong> {selectedLeaveForPrint.startDate}</div>
                  <div><strong>تاريخ العودة ومباشرة العمل:</strong> {selectedLeaveForPrint.endDate}</div>
                </div>
                <div className="pt-2 border-t border-slate-200">
                  <strong>مبررات الإجازة:</strong> {selectedLeaveForPrint.reason}
                </div>
              </div>

              <p>
                على الإدارة العامة للشؤون المالية والإدارية إثبات ذلك بالسجلات ومباشرة الموظف بعد انتهاء مدة الإجازة المحددة.
              </p>
            </div>

            {/* Signature & Seal */}
            <div className="pt-6 flex items-end justify-between border-t border-slate-200">
              <div className="text-center">
                <div className="w-24 h-24 rounded-full border-2 border-dashed border-emerald-700/60 flex flex-col items-center justify-center p-2 text-center text-[10px] text-emerald-800 font-bold">
                  <span>{settings.sealText}</span>
                  <ShieldCheck className="w-5 h-5 text-emerald-700 mt-1" />
                </div>
              </div>

              <div className="text-center space-y-1">
                <div className="text-xs text-slate-500">{settings.signatoryTitle}</div>
                <div className="text-sm font-bold font-cairo">{selectedLeaveForPrint.approvedBy || settings.defaultSignatory}</div>
                <div className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  موقع وموثق رقمياً
                </div>
              </div>
            </div>

            {/* Print & Close Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-200">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 hover:bg-slate-800"
              >
                <Printer className="w-4 h-4" />
                طباعة القرار الرسمي
              </button>

              <button
                onClick={() => setSelectedLeaveForPrint(null)}
                className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl text-xs hover:bg-slate-200"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
