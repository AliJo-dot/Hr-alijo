import React, { useState } from 'react';
import {
  Users,
  Search,
  Filter,
  UserPlus,
  Mail,
  Phone,
  Briefcase,
  Award,
  Calendar,
  Building,
  DollarSign,
  Shield,
  Edit,
  Trash2,
  FileText,
  CheckCircle2,
  Clock,
  ChevronLeft,
  X,
  MapPin,
  Heart,
  TrendingUp,
  FileBadge,
  LayoutGrid,
  List,
  Sparkles,
  Plus,
  CreditCard,
  History,
  Star
} from 'lucide-react';
import {
  Employee,
  OrganizationSettings,
  JobHistoryEntry,
  AppraisalRecord,
  LeaveRequest
} from '../../types';
import { formatCurrency, formatNumber } from '../../utils/helpers';
import { NewEmployeeModal } from '../modals/NewEmployeeModal';

interface EmployeesViewProps {
  settings: OrganizationSettings;
  employees: Employee[];
  appraisals?: AppraisalRecord[];
  leaves?: LeaveRequest[];
  onSaveEmployee: (employee: Employee) => void;
  onDeleteEmployee: (id: string) => void;
  onOpenNewEmployee: () => void;
  onSelectForPayslip: (employee: Employee) => void;
}

export const EmployeesView: React.FC<EmployeesViewProps> = ({
  settings,
  employees,
  appraisals = [],
  leaves = [],
  onSaveEmployee,
  onDeleteEmployee,
  onOpenNewEmployee,
  onSelectForPayslip
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('all');
  const [selectedRole, setSelectedRole] = useState('all');
  const [selectedRank, setSelectedRank] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  // Selected Employee for Detailed Profile Drawer/Modal
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [profileTab, setProfileTab] = useState<'personal' | 'history' | 'salary' | 'performance' | 'leaves'>('personal');

  // Edit Employee State
  const [employeeToEdit, setEmployeeToEdit] = useState<Employee | null>(null);

  // New Career Progression Entry State
  const [showAddHistoryModal, setShowAddHistoryModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDept, setNewDept] = useState('الموارد البشرية');
  const [newRank, setNewRank] = useState('المرتبة الحادية عشرة');
  const [newReason, setNewReason] = useState('ترقية استثنائية بناءً على الأداء المتميز');
  const [newDecreeRef, setNewDecreeRef] = useState('ق-ت/١٤٤٨-٠١');
  const [newHistoryDate, setNewHistoryDate] = useState(new Date().toISOString().split('T')[0]);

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

  const ranks = [
    'الكل',
    'المرتبة الممتازة',
    'المرتبة الخامسة عشرة',
    'المرتبة الرابعة عشرة',
    'المرتبة الثالثة عشرة',
    'المرتبة الثانية عشرة',
    'المرتبة الحادية عشرة',
    'المرتبة العاشرة',
    'المرتبة التاسعة',
    'المرتبة الثامنة',
    'المرتبة السابعة'
  ];

  const filtered = employees.filter((emp) => {
    if (selectedDept !== 'all' && emp.department !== selectedDept) return false;
    if (selectedRole !== 'all' && emp.roleCategory !== selectedRole) return false;
    if (selectedRank !== 'all' && emp.rankGrade !== selectedRank) return false;
    if (selectedStatus !== 'all' && emp.status !== selectedStatus) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = emp.name.toLowerCase().includes(q);
      const matchNum = emp.employeeNumber.toLowerCase().includes(q);
      const matchTitle = emp.title.toLowerCase().includes(q);
      const matchEmail = emp.email.toLowerCase().includes(q);
      const matchNatId = (emp.nationalId || '').includes(q);
      const matchPhone = (emp.phone || '').includes(q);
      if (!matchName && !matchNum && !matchTitle && !matchEmail && !matchNatId && !matchPhone) return false;
    }
    return true;
  });

  // Role Badges
  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'executive':
        return { label: 'قيادي تنفيذي', cls: 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 border-purple-200' };
      case 'advisor':
        return { label: 'مستشار ديواني', cls: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border-amber-200' };
      case 'specialist':
        return { label: 'أخصائي / خبير', cls: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 border-blue-200' };
      default:
        return { label: 'إداري', cls: 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300 border-slate-200' };
    }
  };

  // KPIs
  const totalSalaries = employees.reduce((acc, emp) => {
    const gross =
      emp.basicSalary +
      emp.allowances.housing +
      emp.allowances.transport +
      emp.allowances.living +
      emp.allowances.roleBonus;
    return acc + gross;
  }, 0);

  const activeCount = employees.filter((e) => e.status === 'active').length;
  const onLeaveCount = employees.filter((e) => e.status === 'on_leave').length;

  const handleAddJobHistoryEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEmployee) return;

    const newEntry: JobHistoryEntry = {
      id: `jh-${Date.now()}`,
      title: newTitle || selectedEmployee.title,
      department: newDept,
      rankGrade: newRank,
      startDate: newHistoryDate,
      reasonForChange: newReason,
      decreeRef: newDecreeRef
    };

    const updatedEmployee: Employee = {
      ...selectedEmployee,
      title: newTitle || selectedEmployee.title,
      department: newDept,
      rankGrade: newRank,
      jobHistory: [newEntry, ...(selectedEmployee.jobHistory || [])]
    };

    onSaveEmployee(updatedEmployee);
    setSelectedEmployee(updatedEmployee);
    setShowAddHistoryModal(false);
  };

  // Connect employee appraisals
  const getEmployeeAppraisals = (empId: string) => {
    return appraisals.filter((a) => a.employeeId === empId);
  };

  // Connect employee leaves
  const getEmployeeLeaves = (empId: string) => {
    return leaves.filter((l) => l.employeeId === empId);
  };

  return (
    <div className="space-y-6" id="employees-view">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-cairo font-bold text-xl text-slate-900 dark:text-white flex items-center gap-2">
            <Users className="w-6 h-6 text-emerald-600" />
            إدارة الكوادر وشؤون الإنسان
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            السجلات الشخصية والوظيفية، التدرج المهني، سلم الرواتب، وتقارير الأداء
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* View Mode Toggle */}
          <div className="flex items-center p-1 bg-slate-200/80 dark:bg-slate-800 rounded-xl">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-all ${
                viewMode === 'grid'
                  ? 'bg-white dark:bg-slate-900 text-emerald-600 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
              title="عرض الشبكة (Bento Grid)"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg transition-all ${
                viewMode === 'table'
                  ? 'bg-white dark:bg-slate-900 text-emerald-600 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
              title="عرض الجدول المفصل"
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          <button
            id="btn-add-emp"
            onClick={onOpenNewEmployee}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs md:text-sm font-bold shadow-md shadow-emerald-700/20 transition-all hover:scale-105"
          >
            <UserPlus className="w-4 h-4" />
            إضافة كادر جديد
          </button>
        </div>
      </div>

      {/* Bento Grid KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500">إجمالي الكوادر</div>
            <div className="text-2xl font-bold font-cairo text-slate-900 dark:text-white mt-1">
              {employees.length}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500">على رأس العمل</div>
            <div className="text-2xl font-bold font-cairo text-emerald-600 mt-1">
              {activeCount}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500">في إجازة رسمية</div>
            <div className="text-2xl font-bold font-cairo text-amber-600 mt-1">
              {onLeaveCount}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-600 flex items-center justify-center">
            <Calendar className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500">إجمالي مسير الرواتب الشهري</div>
            <div className="text-xl font-bold font-cairo font-mono text-emerald-700 dark:text-emerald-400 mt-1">
              {formatNumber(totalSalaries)} {settings.currency}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="بحث بالاسم، الرقم الوظيفي، الهوية الوطنية، المسمى، الهاتف..."
              className="w-full pl-4 pr-10 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
            />
          </div>

          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
          >
            <option value="all">كافة الإدارات</option>
            {departments.filter((d) => d !== 'الكل').map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>

          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
          >
            <option value="all">كافة التصنيفات</option>
            <option value="executive">قيادي تنفيذي</option>
            <option value="advisor">مستشار</option>
            <option value="specialist">أخصائي / خبير</option>
            <option value="administrative">إداري</option>
          </select>

          <select
            value={selectedRank}
            onChange={(e) => setSelectedRank(e.target.value)}
            className="px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
          >
            <option value="all">كافة المراتب</option>
            {ranks.filter((r) => r !== 'الكل').map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
          >
            <option value="all">كافة حالات الخدمة</option>
            <option value="active">على رأس العمل</option>
            <option value="on_leave">في إجازة</option>
            <option value="suspended">مكلف خارجي</option>
          </select>
        </div>
      </div>

      {/* VIEW MODE: BENTO GRID CARDS */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((emp) => {
            const roleBadge = getRoleBadge(emp.roleCategory);
            const totalGross =
              emp.basicSalary +
              emp.allowances.housing +
              emp.allowances.transport +
              emp.allowances.living +
              emp.allowances.roleBonus;
            const totalDeductions = emp.deductions.insurance + emp.deductions.pension + emp.deductions.other;
            const netSalary = totalGross - totalDeductions;
            const empAppraisals = getEmployeeAppraisals(emp.id);

            return (
              <div
                key={emp.id}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 hover:shadow-md transition-all space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  {/* Top Row: Avatar & Status */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-700 to-slate-900 text-amber-300 font-bold text-base flex items-center justify-center shadow-md">
                        {emp.name.split(' ')[0][0] || 'م'}
                      </div>
                      <div>
                        <h3 className="font-cairo font-bold text-sm text-slate-900 dark:text-white line-clamp-1">
                          {emp.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                            {emp.employeeNumber}
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${roleBadge.cls}`}>
                            {roleBadge.label}
                          </span>
                        </div>
                      </div>
                    </div>

                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        emp.status === 'active'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      }`}
                    >
                      {emp.status === 'active' ? 'على رأس العمل' : 'في إجازة'}
                    </span>
                  </div>

                  {/* Job Title and Department */}
                  <div className="space-y-1.5 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl text-xs">
                    <div className="flex items-center justify-between text-slate-700 dark:text-slate-200 font-medium">
                      <span className="text-slate-400">المسمى:</span>
                      <span className="truncate max-w-[180px] font-semibold">{emp.title}</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-700 dark:text-slate-200">
                      <span className="text-slate-400">الإدارة / المرتبة:</span>
                      <span>
                        {emp.department} • <span className="font-bold text-emerald-600">{emp.rankGrade}</span>
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-slate-700 dark:text-slate-200">
                      <span className="text-slate-400">صافي الراتب:</span>
                      <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                        {formatCurrency(netSalary, settings.currency)}
                      </span>
                    </div>
                  </div>

                  {/* Contact & History quick note */}
                  <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-1.5 truncate">
                      <Phone className="w-3 h-3 text-slate-400" />
                      <span className="truncate">{emp.phone}</span>
                    </div>
                    <div className="flex items-center gap-1.5 truncate">
                      <Award className="w-3 h-3 text-amber-500" />
                      <span>تقييم: {emp.performanceRating || 4.8} / 5</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
                  <button
                    onClick={() => {
                      setSelectedEmployee(emp);
                      setProfileTab('personal');
                    }}
                    className="text-emerald-700 dark:text-emerald-400 hover:underline font-bold"
                  >
                    الملف الشامل والسجل
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => onSelectForPayslip(emp)}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-[11px]"
                      title="عرض كشف الراتب"
                    >
                      كشف الراتب
                    </button>

                    <button
                      onClick={() => setEmployeeToEdit(emp)}
                      className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                      title="تعديل الملف"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => {
                        if (window.confirm(`هل أنت متأكد من رغبتك في حذف ملف الموظف (${emp.name})؟`)) {
                          onDeleteEmployee(emp.id);
                        }
                      }}
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950 rounded-lg transition-colors"
                      title="حذف الموظف"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* VIEW MODE: TABLE VIEW */}
      {viewMode === 'table' && (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-right">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 font-semibold border-b border-slate-100 dark:border-slate-800">
                <tr>
                  <th className="p-3">الرقم الوظيفي</th>
                  <th className="p-3">اسم الكادر</th>
                  <th className="p-3">الهوية الوطنية</th>
                  <th className="p-3">الإدارة والمسمى</th>
                  <th className="p-3">المرتبة</th>
                  <th className="p-3">صافي الراتب</th>
                  <th className="p-3">تاريخ التعيين</th>
                  <th className="p-3">الحالة</th>
                  <th className="p-3 text-center">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filtered.map((emp) => {
                  const totalGross =
                    emp.basicSalary +
                    emp.allowances.housing +
                    emp.allowances.transport +
                    emp.allowances.living +
                    emp.allowances.roleBonus;
                  const totalDeductions = emp.deductions.insurance + emp.deductions.pension;
                  const netSalary = totalGross - totalDeductions;

                  return (
                    <tr key={emp.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="p-3 font-mono font-bold text-slate-700 dark:text-slate-300">{emp.employeeNumber}</td>
                      <td className="p-3 font-bold text-slate-900 dark:text-white">{emp.name}</td>
                      <td className="p-3 font-mono text-slate-500">{emp.nationalId}</td>
                      <td className="p-3 text-slate-700 dark:text-slate-200">
                        {emp.title} <span className="text-slate-400">({emp.department})</span>
                      </td>
                      <td className="p-3 font-bold text-emerald-600">{emp.rankGrade}</td>
                      <td className="p-3 font-mono font-bold text-slate-900 dark:text-white">
                        {formatCurrency(netSalary, settings.currency)}
                      </td>
                      <td className="p-3 font-mono text-slate-500">{emp.joinDate}</td>
                      <td className="p-3">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            emp.status === 'active'
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {emp.status === 'active' ? 'على رأس العمل' : 'إجازة'}
                        </span>
                      </td>
                      <td className="p-3 text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            onClick={() => {
                              setSelectedEmployee(emp);
                              setProfileTab('personal');
                            }}
                            className="px-2 py-1 rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 font-bold"
                          >
                            الملف
                          </button>
                          <button
                            onClick={() => setEmployeeToEdit(emp)}
                            className="p-1 text-slate-400 hover:text-emerald-600"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* DETAILED EMPLOYEE PROFILE MODAL / DRAWER */}
      {selectedEmployee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
          <div className="w-full max-w-3xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5 max-h-[92vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-700 to-slate-900 text-amber-300 font-bold text-xl flex items-center justify-center shadow-lg">
                  {selectedEmployee.name.split(' ')[0][0]}
                </div>
                <div>
                  <h3 className="font-cairo font-bold text-lg text-slate-900 dark:text-white">
                    {selectedEmployee.name}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    {selectedEmployee.title} • {selectedEmployee.department} •{' '}
                    <span className="font-bold text-emerald-600">{selectedEmployee.rankGrade}</span>
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedEmployee(null)}
                className="p-1.5 rounded-full text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Profile Navigation Tabs */}
            <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl overflow-x-auto">
              <button
                onClick={() => setProfileTab('personal')}
                className={`py-2 px-3 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  profileTab === 'personal'
                    ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                ١. البيانات الشخصية
              </button>
              <button
                onClick={() => setProfileTab('history')}
                className={`py-2 px-3 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  profileTab === 'history'
                    ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                ٢. السجل الوظيفي والترقيات ({selectedEmployee.jobHistory?.length || 1})
              </button>
              <button
                onClick={() => setProfileTab('salary')}
                className={`py-2 px-3 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  profileTab === 'salary'
                    ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                ٣. الراتب والبدلات
              </button>
              <button
                onClick={() => setProfileTab('performance')}
                className={`py-2 px-3 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  profileTab === 'performance'
                    ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                ٤. تقييمات الأداء ({getEmployeeAppraisals(selectedEmployee.id).length})
              </button>
              <button
                onClick={() => setProfileTab('leaves')}
                className={`py-2 px-3 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  profileTab === 'leaves'
                    ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                ٥. رصيد الإجازات
              </button>
            </div>

            {/* TAB 1: PERSONAL & CONTACT INFO */}
            {profileTab === 'personal' && (
              <div className="space-y-4 text-xs">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                    <span className="text-slate-400">الرقم الوظيفي:</span>
                    <div className="font-bold font-mono text-slate-900 dark:text-white mt-1">
                      {selectedEmployee.employeeNumber}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                    <span className="text-slate-400">الهوية الوطنية:</span>
                    <div className="font-bold font-mono text-slate-900 dark:text-white mt-1">
                      {selectedEmployee.nationalId}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                    <span className="text-slate-400">تاريخ الميلاد:</span>
                    <div className="font-bold text-slate-900 dark:text-white mt-1">
                      {selectedEmployee.birthDate || '١٩٨٨-٠٤-١٢'}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                    <span className="text-slate-400">الجنسية:</span>
                    <div className="font-bold text-slate-900 dark:text-white mt-1">
                      {selectedEmployee.nationality || 'سعودي'}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                    <span className="text-slate-400">الحالة الاجتماعية:</span>
                    <div className="font-bold text-slate-900 dark:text-white mt-1">
                      {selectedEmployee.maritalStatus || 'متزوج'}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                    <span className="text-slate-400">تاريخ التعيين:</span>
                    <div className="font-bold font-mono text-slate-900 dark:text-white mt-1">
                      {selectedEmployee.joinDate}
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 space-y-2">
                  <h4 className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-emerald-600" />
                    بيانات الاتصال والعنوان:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <span className="text-slate-400">البريد الإلكتروني:</span>
                      <div className="font-mono text-slate-800 dark:text-slate-200 mt-0.5">{selectedEmployee.email}</div>
                    </div>
                    <div>
                      <span className="text-slate-400">رقم الهاتف الجوال:</span>
                      <div className="font-mono text-slate-800 dark:text-slate-200 mt-0.5">{selectedEmployee.phone}</div>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-700">
                    <span className="text-slate-400">العنوان الوطني / السكن:</span>
                    <div className="text-slate-800 dark:text-slate-200 mt-0.5">{selectedEmployee.address || 'الرياض - المملكة العربية السعودية'}</div>
                  </div>
                </div>

                {/* Emergency Contact */}
                {selectedEmployee.emergencyContact && (
                  <div className="p-4 rounded-2xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900 space-y-2">
                    <h4 className="font-bold text-rose-900 dark:text-rose-300 flex items-center gap-1.5">
                      <Heart className="w-3.5 h-3.5 text-rose-500" />
                      بيانات الطوارئ (Emergency Contact):
                    </h4>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <span className="text-slate-400">الاسم:</span>
                        <div className="font-bold text-slate-800 dark:text-slate-200">{selectedEmployee.emergencyContact.name}</div>
                      </div>
                      <div>
                        <span className="text-slate-400">صلة القرابة:</span>
                        <div className="text-slate-800 dark:text-slate-200">{selectedEmployee.emergencyContact.relationship}</div>
                      </div>
                      <div>
                        <span className="text-slate-400">هاتف الطوارئ:</span>
                        <div className="font-mono font-bold text-rose-700 dark:text-rose-400">{selectedEmployee.emergencyContact.phone}</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Qualifications */}
                <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl space-y-1">
                  <span className="font-bold text-slate-700 dark:text-slate-300">المؤهلات العلمية والخبرات:</span>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    {selectedEmployee.qualifications}
                  </p>
                </div>
              </div>
            )}

            {/* TAB 2: JOB HISTORY & CAREER PROGRESSION */}
            {profileTab === 'history' && (
              <div className="space-y-4 text-xs">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                    <History className="w-4 h-4 text-emerald-600" />
                    التسلسل الوظيفي والترقيات والقرارات:
                  </h4>

                  <button
                    onClick={() => {
                      setNewTitle(selectedEmployee.title);
                      setNewDept(selectedEmployee.department);
                      setNewRank(selectedEmployee.rankGrade);
                      setShowAddHistoryModal(true);
                    }}
                    className="flex items-center gap-1 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition-all"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    إضافة ترقية / تغيير وظيفي
                  </button>
                </div>

                <div className="space-y-3">
                  {selectedEmployee.jobHistory && selectedEmployee.jobHistory.length > 0 ? (
                    selectedEmployee.jobHistory.map((item, idx) => (
                      <div
                        key={item.id}
                        className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2 relative"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h5 className="font-cairo font-bold text-sm text-slate-900 dark:text-white">
                              {item.title}
                            </h5>
                            <div className="text-slate-500 mt-0.5">
                              {item.department} • <span className="font-bold text-emerald-600">{item.rankGrade}</span>
                            </div>
                          </div>
                          <span className="font-mono font-bold text-slate-500 bg-white dark:bg-slate-900 px-2 py-0.5 rounded-lg border">
                            {item.startDate}
                          </span>
                        </div>

                        <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between text-slate-600 dark:text-slate-300">
                          <div>
                            <strong>سبب التغيير:</strong> {item.reasonForChange}
                          </div>
                          {item.decreeRef && (
                            <span className="font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-md">
                              مرجع القرار: {item.decreeRef}
                            </span>
                          )}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
                      <div className="flex justify-between">
                        <span className="font-bold text-slate-900 dark:text-white">{selectedEmployee.title}</span>
                        <span className="font-mono text-slate-500">{selectedEmployee.joinDate}</span>
                      </div>
                      <p className="text-slate-500">التعيين الأساسي ومباشرة العمل بالديوان</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 3: SALARY & BENEFITS */}
            {profileTab === 'salary' && (
              <div className="space-y-4 text-xs">
                <div className="p-4 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-700 dark:text-slate-200 font-bold text-sm">الراتب الأساسي:</span>
                    <span className="font-bold font-mono text-slate-900 dark:text-white text-base">
                      {formatCurrency(selectedEmployee.basicSalary, settings.currency)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-emerald-200 dark:border-emerald-800 text-slate-600 dark:text-slate-300">
                    <div className="flex justify-between">
                      <span>بدل السكن (٢٥٪):</span>
                      <span className="font-mono font-semibold">{formatCurrency(selectedEmployee.allowances.housing, settings.currency)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>بدل النقل:</span>
                      <span className="font-mono font-semibold">{formatCurrency(selectedEmployee.allowances.transport, settings.currency)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>بدل المعيشة / الطبيعة:</span>
                      <span className="font-mono font-semibold">{formatCurrency(selectedEmployee.allowances.living, settings.currency)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>مكافأة المنصب / التميز:</span>
                      <span className="font-mono font-semibold">{formatCurrency(selectedEmployee.allowances.roleBonus, settings.currency)}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-emerald-200 dark:border-emerald-800 flex justify-between text-rose-600">
                    <span>إجمالي الاستقطاعات النظامية (تأمينات اجتماعية ١٠٪ + تقاعد ٩٪):</span>
                    <span className="font-mono font-bold">
                      - {formatCurrency(selectedEmployee.deductions.insurance + selectedEmployee.deductions.pension, settings.currency)}
                    </span>
                  </div>

                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl flex items-center justify-between border border-emerald-300 dark:border-emerald-700">
                    <div>
                      <span className="text-slate-500 font-bold block">صافي الراتب المحول للحساب:</span>
                      <span className="font-mono text-[10px] text-slate-400">آيبان: {selectedEmployee.bankIban || 'SA9280000412891823910001'}</span>
                    </div>
                    <span className="text-lg font-bold font-mono text-emerald-700 dark:text-emerald-400">
                      {formatCurrency(
                        selectedEmployee.basicSalary +
                          selectedEmployee.allowances.housing +
                          selectedEmployee.allowances.transport +
                          selectedEmployee.allowances.living +
                          selectedEmployee.allowances.roleBonus -
                          (selectedEmployee.deductions.insurance + selectedEmployee.deductions.pension),
                        settings.currency
                      )}
                    </span>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={() => {
                      onSelectForPayslip(selectedEmployee);
                      setSelectedEmployee(null);
                    }}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl flex items-center gap-1.5 shadow-md"
                  >
                    <FileText className="w-4 h-4" />
                    إصدار ومعاينة كشف الراتب الرسمي
                  </button>
                </div>
              </div>
            )}

            {/* TAB 4: PERFORMANCE REVIEWS */}
            {profileTab === 'performance' && (
              <div className="space-y-4 text-xs">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                    <Star className="w-4 h-4 text-amber-500" />
                    سجل تقييم الأداء والجدارات الوظيفية:
                  </h4>
                </div>

                {getEmployeeAppraisals(selectedEmployee.id).length > 0 ? (
                  getEmployeeAppraisals(selectedEmployee.id).map((appr) => (
                    <div
                      key={appr.id}
                      className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h5 className="font-cairo font-bold text-sm text-slate-900 dark:text-white">
                            {appr.period}
                          </h5>
                          <span className="text-slate-400 text-[11px]">المقيّم: {appr.evaluatedBy}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                            {appr.grade} ({appr.overallScore}٪)
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-5 gap-2 text-center text-[10px]">
                        <div className="p-2 bg-white dark:bg-slate-900 rounded-lg border">
                          <span className="text-slate-400 block">الانضباط</span>
                          <strong className="text-slate-800 dark:text-slate-200 text-xs font-mono">{appr.scores.discipline}٪</strong>
                        </div>
                        <div className="p-2 bg-white dark:bg-slate-900 rounded-lg border">
                          <span className="text-slate-400 block">الإنتاجية</span>
                          <strong className="text-slate-800 dark:text-slate-200 text-xs font-mono">{appr.scores.productivity}٪</strong>
                        </div>
                        <div className="p-2 bg-white dark:bg-slate-900 rounded-lg border">
                          <span className="text-slate-400 block">الجودة</span>
                          <strong className="text-slate-800 dark:text-slate-200 text-xs font-mono">{appr.scores.quality}٪</strong>
                        </div>
                        <div className="p-2 bg-white dark:bg-slate-900 rounded-lg border">
                          <span className="text-slate-400 block">العمل الجماعي</span>
                          <strong className="text-slate-800 dark:text-slate-200 text-xs font-mono">{appr.scores.teamwork}٪</strong>
                        </div>
                        <div className="p-2 bg-white dark:bg-slate-900 rounded-lg border">
                          <span className="text-slate-400 block">الابتكار</span>
                          <strong className="text-slate-800 dark:text-slate-200 text-xs font-mono">{appr.scores.innovation}٪</strong>
                        </div>
                      </div>

                      <div className="p-3 bg-white dark:bg-slate-900 rounded-xl space-y-1 border">
                        <span className="font-bold text-slate-700 dark:text-slate-300">التوصيات القيادية:</span>
                        <p className="text-slate-600 dark:text-slate-300">{appr.recommendations}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-6 text-center bg-slate-50 dark:bg-slate-800/60 rounded-2xl space-y-1">
                    <p className="text-slate-500">لا توجد تقييمات سنوية مسجلة لهذا الموظف حتى الآن.</p>
                    <p className="text-[11px] text-slate-400">التقييم التقديري الافتراضي: 4.8 / 5 (ممتاز)</p>
                  </div>
                )}
              </div>
            )}

            {/* TAB 5: LEAVES & ATTENDANCE */}
            {profileTab === 'leaves' && (
              <div className="space-y-4 text-xs">
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-3 rounded-2xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800">
                    <span className="text-slate-500">الاعتيادية السنوية</span>
                    <div className="text-lg font-bold font-mono text-blue-700 dark:text-blue-400 mt-1">
                      {selectedEmployee.leaveBalance.annual - selectedEmployee.leaveBalance.usedAnnual} يوم
                    </div>
                    <span className="text-[10px] text-slate-400">من أصل {selectedEmployee.leaveBalance.annual} يوم</span>
                  </div>

                  <div className="p-3 rounded-2xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800">
                    <span className="text-slate-500">الإجازة المرضية</span>
                    <div className="text-lg font-bold font-mono text-amber-700 dark:text-amber-400 mt-1">
                      {selectedEmployee.leaveBalance.sick - selectedEmployee.leaveBalance.usedSick} يوم
                    </div>
                    <span className="text-[10px] text-slate-400">من أصل {selectedEmployee.leaveBalance.sick} يوم</span>
                  </div>

                  <div className="p-3 rounded-2xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800">
                    <span className="text-slate-500">الإجازة الاضطرارية</span>
                    <div className="text-lg font-bold font-mono text-purple-700 dark:text-purple-400 mt-1">
                      {selectedEmployee.leaveBalance.emergency - selectedEmployee.leaveBalance.usedEmergency} يوم
                    </div>
                    <span className="text-[10px] text-slate-400">من أصل {selectedEmployee.leaveBalance.emergency} يوم</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h5 className="font-bold text-slate-800 dark:text-slate-200">سجل طلبات الإجازة للموظف:</h5>
                  {getEmployeeLeaves(selectedEmployee.id).length > 0 ? (
                    getEmployeeLeaves(selectedEmployee.id).map((l) => (
                      <div
                        key={l.id}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border flex items-center justify-between"
                      >
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white">
                            إجازة {l.leaveType === 'annual' ? 'اعتيادية' : l.leaveType === 'sick' ? 'مرضية' : 'اضطرارية'} ({l.totalDays} أيام)
                          </div>
                          <span className="text-[11px] text-slate-500">من {l.startDate} إلى {l.endDate}</span>
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            l.status === 'approved'
                              ? 'bg-emerald-100 text-emerald-800'
                              : l.status === 'pending'
                              ? 'bg-purple-100 text-purple-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {l.status === 'approved' ? 'معتمدة' : l.status === 'pending' ? 'بانتظار الاعتماد' : 'مرفوضة'}
                        </span>
                      </div>
                    ))
                  ) : (
                    <p className="text-slate-400 text-center py-3">لا توجد طلبات إجازة سابقة مسجلة في هذا النظام.</p>
                  )}
                </div>
              </div>
            )}

            {/* Footer Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => {
                  setEmployeeToEdit(selectedEmployee);
                  setSelectedEmployee(null);
                }}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold flex items-center gap-1.5"
              >
                <Edit className="w-4 h-4" />
                تعديل الملف
              </button>

              <button
                onClick={() => setSelectedEmployee(null)}
                className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: ADD CAREER PROGRESSION ENTRY */}
      {showAddHistoryModal && selectedEmployee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <div className="flex items-start justify-between border-b pb-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
                <h3 className="font-cairo font-bold text-sm text-slate-900 dark:text-white">
                  إضافة ترقية / تدرج وظيفي جديد
                </h3>
              </div>
              <button onClick={() => setShowAddHistoryModal(false)} className="text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddJobHistoryEntry} className="space-y-3 text-xs">
              <div>
                <label className="font-medium text-slate-500">المسمى الجديد:</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-medium text-slate-500">الإدارة:</label>
                  <select
                    value={newDept}
                    onChange={(e) => setNewDept(e.target.value)}
                    className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  >
                    {departments.filter((d) => d !== 'الكل').map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-medium text-slate-500">المرتبة:</label>
                  <select
                    value={newRank}
                    onChange={(e) => setNewRank(e.target.value)}
                    className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  >
                    {ranks.filter((r) => r !== 'الكل').map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-medium text-slate-500">تاريخ المباشرة:</label>
                  <input
                    type="date"
                    value={newHistoryDate}
                    onChange={(e) => setNewHistoryDate(e.target.value)}
                    className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-medium text-slate-500">رقم مرجع القرار:</label>
                  <input
                    type="text"
                    value={newDecreeRef}
                    onChange={(e) => setNewDecreeRef(e.target.value)}
                    placeholder="ق-ت/١٤٤٨-٠١"
                    className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="font-medium text-slate-500">سبب التغيير / مبررات الترقية:</label>
                <input
                  type="text"
                  required
                  value={newReason}
                  onChange={(e) => setNewReason(e.target.value)}
                  className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>

              <div className="flex justify-between pt-3 border-t">
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl"
                >
                  حفظ وتحديث السجل
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddHistoryModal(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT EMPLOYEE MODAL (Reusing NewEmployeeModal with initialData) */}
      {employeeToEdit && (
        <NewEmployeeModal
          settings={settings}
          isOpen={true}
          onClose={() => setEmployeeToEdit(null)}
          onSave={(emp) => {
            onSaveEmployee(emp);
            setEmployeeToEdit(null);
          }}
          initialData={employeeToEdit}
        />
      )}
    </div>
  );
};
