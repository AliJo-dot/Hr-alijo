import React, { useState } from 'react';
import {
  Banknote,
  Printer,
  Download,
  Search,
  Building,
  CheckCircle2,
  FileText,
  DollarSign,
  ChevronLeft,
  X,
  Award,
  TrendingUp,
  Plus,
  History,
  Scale,
  ShieldAlert,
  Percent,
  Calendar,
  Layers,
  Send,
  AlertCircle,
  Clock,
  Sparkles,
  ArrowDownRight,
  ArrowUpRight,
  Filter
} from 'lucide-react';
import {
  Employee,
  OrganizationSettings,
  PayrollBatchHistory,
  PayScaleCategory,
  PayrollBonusDeduction,
  PayrollPaymentItem
} from '../../types';
import { formatCurrency, formatNumber, getTodayHijri } from '../../utils/helpers';

interface PayrollViewProps {
  settings: OrganizationSettings;
  employees: Employee[];
  payScales?: PayScaleCategory[];
  payrollBatches?: PayrollBatchHistory[];
  onSavePayrollBatch?: (batch: PayrollBatchHistory) => void;
  onSavePayScale?: (scale: PayScaleCategory) => void;
  selectedEmployeeForPayslip?: Employee | null;
}

export const PayrollView: React.FC<PayrollViewProps> = ({
  settings,
  employees,
  payScales = [],
  payrollBatches = [],
  onSavePayrollBatch,
  onSavePayScale,
  selectedEmployeeForPayslip
}) => {
  // Main Navigation Tabs in Payroll
  const [activeTab, setActiveTab] = useState<'monthly' | 'bonuses_deductions' | 'history' | 'scales'>('monthly');

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('all');
  const [payrollMonth, setPayrollMonth] = useState('أغسطس ٢٠٢٦');
  const [periodCode, setPeriodCode] = useState('2026-08');

  // Selected Payslip for Detailed Modal
  const [selectedPayslipEmp, setSelectedPayslipEmp] = useState<Employee | null>(selectedEmployeeForPayslip || null);

  // Selected Archived Batch for Inspection
  const [selectedBatchToView, setSelectedBatchToView] = useState<PayrollBatchHistory | null>(null);

  // Bonuses & Deductions local records
  const [bonusesDeductions, setBonusesDeductions] = useState<PayrollBonusDeduction[]>([
    {
      id: 'bd-1',
      employeeId: employees[0]?.id || 'emp-1',
      type: 'bonus',
      category: 'مكافأة تميز وإنجاز',
      amount: 3000,
      reason: 'تقديراً لإنجاز مشروع التحول الرقمي للديوان قبل الموعد المحدد',
      date: '2026-08-15',
      decreeRef: 'ق-م/١٤٤٨-٧٧'
    },
    {
      id: 'bd-2',
      employeeId: employees[2]?.id || 'emp-3',
      type: 'bonus',
      category: 'بدل انتداب وتكليف خارجي',
      amount: 2500,
      reason: 'مهمة رسمية لتمثيل الديوان في ورشة الحوكمة المؤسسية',
      date: '2026-08-18',
      decreeRef: 'أ-إ/١٤٤٨-١١٢'
    },
    {
      id: 'bd-3',
      employeeId: employees[1]?.id || 'emp-2',
      type: 'deduction',
      category: 'حسم تأخير غير مبرر',
      amount: 450,
      reason: 'تجاوز ساعات التأخير التراكمية دون عذر نظامي مقبول',
      date: '2026-08-20',
      decreeRef: 'إ-د/١٤٤٨-٤٣'
    }
  ]);

  // Modal State for New Bonus/Deduction
  const [showAddBonusModal, setShowAddBonusModal] = useState(false);
  const [bonusEmpId, setBonusEmpId] = useState(employees[0]?.id || '');
  const [bonusType, setBonusType] = useState<'bonus' | 'deduction'>('bonus');
  const [bonusCategory, setBonusCategory] = useState('مكافأة تميز وإنجاز');
  const [bonusAmount, setBonusAmount] = useState(1500);
  const [bonusReason, setBonusReason] = useState('مكافأة تشجيعية للأداء المتميز');
  const [bonusDecreeRef, setBonusDecreeRef] = useState('ق-م/١٤٤٨-٠٩');

  // Modal State for New Pay Scale
  const [showAddScaleModal, setShowAddScaleModal] = useState(false);
  const [newScaleName, setNewScaleName] = useState('');
  const [newScaleRole, setNewScaleRole] = useState('الكوادر التخصصية والتقنية');
  const [newScaleDesc, setNewScaleDesc] = useState('');

  // Processing batch confirmation state
  const [isProcessingBatch, setIsProcessingBatch] = useState(false);
  const [batchSuccessMessage, setBatchSuccessMessage] = useState('');

  // Calculation helpers
  const getEmployeeBonuses = (empId: string) => {
    return bonusesDeductions
      .filter((b) => b.employeeId === empId && b.type === 'bonus')
      .reduce((sum, b) => sum + b.amount, 0);
  };

  const getEmployeeCustomDeductions = (empId: string) => {
    return bonusesDeductions
      .filter((b) => b.employeeId === empId && b.type === 'deduction')
      .reduce((sum, b) => sum + b.amount, 0);
  };

  // Payroll Aggregates
  const totalBasic = employees.reduce((sum, e) => sum + e.basicSalary, 0);
  const totalHousing = employees.reduce((sum, e) => sum + e.allowances.housing, 0);
  const totalTransport = employees.reduce((sum, e) => sum + e.allowances.transport, 0);
  const totalLivingAndRole = employees.reduce(
    (sum, e) => sum + e.allowances.living + e.allowances.roleBonus,
    0
  );
  const totalCustomBonuses = employees.reduce((sum, e) => sum + getEmployeeBonuses(e.id), 0);
  const totalCustomDeductions = employees.reduce(
    (sum, e) => sum + getEmployeeCustomDeductions(e.id),
    0
  );
  const totalStatutoryDeductions = employees.reduce(
    (sum, e) => sum + e.deductions.insurance + e.deductions.pension,
    0
  );

  const grandTotalAllowances = totalHousing + totalTransport + totalLivingAndRole + totalCustomBonuses;
  const grandTotalDeductions = totalStatutoryDeductions + totalCustomDeductions;
  const grandTotalNet = totalBasic + grandTotalAllowances - grandTotalDeductions;

  // Filtered employees for table
  const filteredEmployees = employees.filter((emp) => {
    if (selectedDept !== 'all' && emp.department !== selectedDept) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = emp.name.toLowerCase().includes(q);
      const matchNum = emp.employeeNumber.toLowerCase().includes(q);
      const matchDept = emp.department.toLowerCase().includes(q);
      const matchTitle = emp.title.toLowerCase().includes(q);
      if (!matchName && !matchNum && !matchDept && !matchTitle) return false;
    }
    return true;
  });

  // Handle Add Bonus / Deduction
  const handleAddBonusDeduction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bonusEmpId || !bonusAmount) return;

    const newRecord: PayrollBonusDeduction = {
      id: `bd-${Date.now()}`,
      employeeId: bonusEmpId,
      type: bonusType,
      category: bonusCategory,
      amount: Number(bonusAmount),
      reason: bonusReason,
      date: new Date().toISOString().split('T')[0],
      decreeRef: bonusDecreeRef
    };

    setBonusesDeductions([newRecord, ...bonusesDeductions]);
    setShowAddBonusModal(false);
  };

  // Handle Batch Execution / Approval
  const handleExecutePayrollBatch = () => {
    if (
      !window.confirm(
        `هل تؤكد اعتماد وصرف مسير رواتب شهر (${payrollMonth}) بإجمالي صافي (${formatCurrency(
          grandTotalNet,
          settings.currency
        )}) لعدد (${employees.length}) موظف وإصدار ملف التحويل البنكي (SARIE/WPS)؟`
      )
    ) {
      return;
    }

    setIsProcessingBatch(true);

    setTimeout(() => {
      const items: PayrollPaymentItem[] = employees.map((emp) => {
        const customB = getEmployeeBonuses(emp.id);
        const customD = getEmployeeCustomDeductions(emp.id);
        const gross =
          emp.basicSalary +
          emp.allowances.housing +
          emp.allowances.transport +
          emp.allowances.living +
          emp.allowances.roleBonus +
          customB;
        const totalDed = emp.deductions.insurance + emp.deductions.pension + customD;
        const net = gross - totalDed;

        return {
          employeeId: emp.id,
          employeeNumber: emp.employeeNumber,
          name: emp.name,
          department: emp.department,
          title: emp.title,
          rankGrade: emp.rankGrade,
          basicSalary: emp.basicSalary,
          allowances: emp.allowances,
          customBonuses: customB,
          deductions: emp.deductions,
          customDeductions: customD,
          grossSalary: gross,
          totalDeductions: totalDed,
          netSalary: net,
          bankIban: emp.bankIban || 'SA9280000412891823910001',
          status: 'paid',
          payslipRef: `PAY-${periodCode.replace('-', '')}-${emp.employeeNumber}`
        };
      });

      const newBatch: PayrollBatchHistory = {
        id: `batch-${Date.now()}`,
        monthYear: payrollMonth,
        periodCode,
        dateProcessed: new Date().toISOString().split('T')[0],
        hijriDate: getTodayHijri(),
        totalEmployees: employees.length,
        totalBasic,
        totalAllowances: grandTotalAllowances,
        totalDeductions: grandTotalDeductions,
        totalNet: grandTotalNet,
        status: 'transferred',
        paymentReference: `SARIE-TX-١٤٤٨-${Math.floor(Math.random() * 90000 + 10000)}`,
        items,
        approvedBy: 'معالي رئيس الديوان'
      };

      if (onSavePayrollBatch) {
        onSavePayrollBatch(newBatch);
      }

      setIsProcessingBatch(false);
      setBatchSuccessMessage(`تم اعتماد وصرف مسير شهر ${payrollMonth} بنجاح وتحويل المستحقات للبنوك!`);
      setTimeout(() => setBatchSuccessMessage(''), 6000);
    }, 600);
  };

  // CSV Export for SARIE / Excel
  const handleExportCsv = () => {
    const headers =
      'الرقم الوظيفي,اسم الموظف,الإدارة,المسمى,المرتبة,الراتب الأساسي,بدل السكن,بدل النقل,البدلات الثابتة,المكافآت الإضافية,التأمينات والتقاعد,الاستقطاعات الإضافية,صافي الراتب,الآيبان البنكي\n';
    const rows = employees
      .map((e) => {
        const customB = getEmployeeBonuses(e.id);
        const customD = getEmployeeCustomDeductions(e.id);
        const fixedAll = e.allowances.living + e.allowances.roleBonus;
        const statDed = e.deductions.insurance + e.deductions.pension;
        const net =
          e.basicSalary +
          e.allowances.housing +
          e.allowances.transport +
          fixedAll +
          customB -
          (statDed + customD);
        return `${e.employeeNumber},"${e.name}",${e.department},"${e.title}",${e.rankGrade},${e.basicSalary},${e.allowances.housing},${e.allowances.transport},${fixedAll},${customB},${statDed},${customD},${net},${e.bankIban || ''}`;
      })
      .join('\n');

    const blob = new Blob(['\uFEFF' + headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `مسير_رواتب_${payrollMonth.replace(/ /g, '_')}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6" id="payroll-view">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-cairo font-bold text-xl text-slate-900 dark:text-white flex items-center gap-2">
            <Banknote className="w-6 h-6 text-emerald-600" />
            نظام الرواتب والتعويضات والمكافآت
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            أتمتة احتساب الأجور، إدارة المكافآت والحسومات، سلالم الرواتب، وسجل الدفعات البنكية
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCsv}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all"
          >
            <Download className="w-4 h-4" />
            تصدير ملف SARIE / Excel
          </button>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-sm"
          >
            <Printer className="w-4 h-4" />
            طباعة الكشف الرسمي
          </button>
        </div>
      </div>

      {/* Success Notification */}
      {batchSuccessMessage && (
        <div className="p-4 rounded-2xl bg-emerald-500 text-white flex items-center justify-between shadow-lg animate-fadeIn">
          <div className="flex items-center gap-2 font-bold text-xs md:text-sm">
            <CheckCircle2 className="w-5 h-5" />
            <span>{batchSuccessMessage}</span>
          </div>
          <button onClick={() => setBatchSuccessMessage('')} className="text-white/80 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Bento Grid KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>الرواتب الأساسية</span>
            <DollarSign className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-xl font-bold font-cairo font-mono text-slate-900 dark:text-white mt-2">
            {formatCurrency(totalBasic, settings.currency)}
          </div>
          <span className="text-[10px] text-slate-400 block mt-1">
            إجمالي لعدد {employees.length} موظف وكادر
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>إجمالي البدلات والمكافآت</span>
            <ArrowUpRight className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-xl font-bold font-cairo font-mono text-emerald-600 mt-2">
            {formatCurrency(grandTotalAllowances, settings.currency)}
          </div>
          <span className="text-[10px] text-slate-400 block mt-1">
            سكن ونقل ومكافآت تميز وبدلات منصب
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>الاستقطاعات التأمينية والحسومات</span>
            <ArrowDownRight className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-xl font-bold font-cairo font-mono text-rose-600 mt-2">
            - {formatCurrency(grandTotalDeductions, settings.currency)}
          </div>
          <span className="text-[10px] text-slate-400 block mt-1">
            تأمينات اجتماعية ١٠٪ وتقاعد ٩٪ وحسومات
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-800 to-slate-900 text-white border border-emerald-700 shadow-md">
          <div className="flex items-center justify-between text-xs text-emerald-200">
            <span>صافي التحويل البنكي الإجمالي</span>
            <Banknote className="w-4 h-4 text-amber-300" />
          </div>
          <div className="text-xl font-bold font-cairo font-mono text-amber-300 mt-2">
            {formatCurrency(grandTotalNet, settings.currency)}
          </div>
          <span className="text-[10px] text-emerald-200 block mt-1">
            شهر {payrollMonth} جاهز للتحويل
          </span>
        </div>
      </div>

      {/* Module Navigation Tabs */}
      <div className="flex items-center gap-2 p-1.5 bg-slate-200/80 dark:bg-slate-800 rounded-2xl overflow-x-auto">
        <button
          onClick={() => setActiveTab('monthly')}
          className={`flex items-center gap-2 py-2 px-4 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
            activeTab === 'monthly'
              ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          <Layers className="w-4 h-4" />
          مسير الرواتب الشهري الحالي
        </button>

        <button
          onClick={() => setActiveTab('bonuses_deductions')}
          className={`flex items-center gap-2 py-2 px-4 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
            activeTab === 'bonuses_deductions'
              ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          <Award className="w-4 h-4" />
          المكافآت والاستقطاعات ({bonusesDeductions.length})
        </button>

        <button
          onClick={() => setActiveTab('history')}
          className={`flex items-center gap-2 py-2 px-4 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
            activeTab === 'history'
              ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          <History className="w-4 h-4" />
          سجل وأرشيف المسيرات السابقة ({payrollBatches.length})
        </button>

        <button
          onClick={() => setActiveTab('scales')}
          className={`flex items-center gap-2 py-2 px-4 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
            activeTab === 'scales'
              ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          <Scale className="w-4 h-4" />
          سلالم الرواتب والمراتب والمزايا ({payScales.length})
        </button>
      </div>

      {/* TAB 1: CURRENT MONTHLY PAYROLL */}
      {activeTab === 'monthly' && (
        <div className="space-y-4">
          {/* Controls & Batch Action Bar */}
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3 flex-wrap flex-1">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="بحث باسم الكادر أو الرقم الوظيفي أو الإدارة..."
                  className="w-full pl-4 pr-10 py-2 text-xs bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>

              <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border"
              >
                <option value="all">كافة الإدارات</option>
                <option value="رئاسة الديوان">رئاسة الديوان</option>
                <option value="الموارد البشرية">الموارد البشرية</option>
                <option value="الشؤون القانونية">الشؤون القانونية</option>
                <option value="تقنية المعلومات">تقنية المعلومات</option>
                <option value="الاتصالات الإدارية">الاتصالات الإدارية</option>
                <option value="شؤون المراجعين">شؤون المراجعين</option>
                <option value="الشؤون المالية">الشؤون المالية</option>
              </select>

              <select
                value={payrollMonth}
                onChange={(e) => {
                  setPayrollMonth(e.target.value);
                  if (e.target.value === 'أغسطس ٢٠٢٦') setPeriodCode('2026-08');
                  if (e.target.value === 'سبتمبر ٢٠٢٦') setPeriodCode('2026-09');
                  if (e.target.value === 'أكتوبر ٢٠٢٦') setPeriodCode('2026-10');
                }}
                className="px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border font-bold text-emerald-700 dark:text-emerald-300"
              >
                <option value="أغسطس ٢٠٢٦">مسير شهر أغسطس ٢٠٢٦</option>
                <option value="سبتمبر ٢٠٢٦">مسير شهر سبتمبر ٢٠٢٦</option>
                <option value="أكتوبر ٢٠٢٦">مسير شهر أكتوبر ٢٠٢٦</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleExecutePayrollBatch}
                disabled={isProcessingBatch}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs shadow-md shadow-emerald-700/20 flex items-center gap-2 transition-all hover:scale-105"
              >
                <Send className="w-4 h-4" />
                {isProcessingBatch ? 'جارٍ اعتماد وتحويل المسير...' : 'اعتماد وصرف المسير البنكي'}
              </button>
            </div>
          </div>

          {/* Detailed Payroll Table */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="font-cairo font-bold text-sm text-slate-900 dark:text-white">
                كشف مسير رواتب شهر {payrollMonth} - ({filteredEmployees.length} موظف)
              </h3>
              <span className="text-xs text-emerald-600 font-bold bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                محسوب آلياً وفق سلم الرواتب والبدلات
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-right">
                <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 font-semibold border-b border-slate-100 dark:border-slate-800">
                  <tr>
                    <th className="p-3">الرقم الوظيفي</th>
                    <th className="p-3">اسم الكادر</th>
                    <th className="p-3">الإدارة / المرتبة</th>
                    <th className="p-3">الأساسي</th>
                    <th className="p-3">سكن (٢٥٪)</th>
                    <th className="p-3">نقل</th>
                    <th className="p-3">بدلات ثابتة</th>
                    <th className="p-3 text-emerald-600">مكافآت</th>
                    <th className="p-3 text-rose-600">تأمينات وتقاعد</th>
                    <th className="p-3 text-rose-600">حسومات</th>
                    <th className="p-3 text-emerald-700 dark:text-emerald-400 font-bold">الصافي</th>
                    <th className="p-3 text-center">الإجراء</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredEmployees.map((emp) => {
                    const customB = getEmployeeBonuses(emp.id);
                    const customD = getEmployeeCustomDeductions(emp.id);
                    const fixedAll = emp.allowances.living + emp.allowances.roleBonus;
                    const statDed = emp.deductions.insurance + emp.deductions.pension;
                    const gross =
                      emp.basicSalary +
                      emp.allowances.housing +
                      emp.allowances.transport +
                      fixedAll +
                      customB;
                    const totalDed = statDed + customD;
                    const net = gross - totalDed;

                    return (
                      <tr key={emp.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                        <td className="p-3 font-mono font-bold text-slate-700 dark:text-slate-300">
                          {emp.employeeNumber}
                        </td>
                        <td className="p-3 font-bold text-slate-900 dark:text-white">
                          <div>{emp.name}</div>
                          <span className="text-[10px] text-slate-400">{emp.title}</span>
                        </td>
                        <td className="p-3 text-slate-500">
                          {emp.department} • <span className="font-semibold text-emerald-600">{emp.rankGrade}</span>
                        </td>
                        <td className="p-3 font-mono font-semibold">{formatNumber(emp.basicSalary)}</td>
                        <td className="p-3 font-mono">{formatNumber(emp.allowances.housing)}</td>
                        <td className="p-3 font-mono">{formatNumber(emp.allowances.transport)}</td>
                        <td className="p-3 font-mono">{formatNumber(fixedAll)}</td>
                        <td className="p-3 font-mono text-emerald-600 font-bold">
                          {customB > 0 ? `+${formatNumber(customB)}` : '-'}
                        </td>
                        <td className="p-3 font-mono text-rose-600">- {formatNumber(statDed)}</td>
                        <td className="p-3 font-mono text-rose-600">
                          {customD > 0 ? `- ${formatNumber(customD)}` : '-'}
                        </td>
                        <td className="p-3 font-mono font-bold text-emerald-600 dark:text-emerald-400 text-sm">
                          {formatCurrency(net, settings.currency)}
                        </td>
                        <td className="p-3 text-center">
                          <button
                            onClick={() => setSelectedPayslipEmp(emp)}
                            className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950 dark:hover:bg-emerald-900 text-emerald-700 dark:text-emerald-300 font-bold text-[11px] transition-all"
                          >
                            قسيمة الراتب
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

      {/* TAB 2: BONUSES & DEDUCTIONS MANAGEMENT */}
      {activeTab === 'bonuses_deductions' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-cairo font-bold text-base text-slate-900 dark:text-white">
                إدارة المكافآت التشجيعية والاستقطاعات والجزاءات
              </h3>
              <p className="text-xs text-slate-500">
                تسجيل الحوافز، بدلات الانتداب، خارج الدوام، والحسومات مع ربطها بالقرارات الرسمية
              </p>
            </div>

            <button
              onClick={() => setShowAddBonusModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs shadow-md"
            >
              <Plus className="w-4 h-4" />
              إضافة مكافأة / استقطاع جديد
            </button>
          </div>

          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-right">
                <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 font-semibold border-b">
                  <tr>
                    <th className="p-3">الموظف المستفيد / المعني</th>
                    <th className="p-3">النوع والتصنيف</th>
                    <th className="p-3">المبلغ</th>
                    <th className="p-3">المبررات والسبب</th>
                    <th className="p-3">رقم مرجع القرار</th>
                    <th className="p-3">التاريخ</th>
                    <th className="p-3 text-center">الحذف</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {bonusesDeductions.map((bd) => {
                    const emp = employees.find((e) => e.id === bd.employeeId);
                    return (
                      <tr key={bd.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        <td className="p-3">
                          <div className="font-bold text-slate-900 dark:text-white">
                            {emp?.name || 'موظف بالديوان'}
                          </div>
                          <span className="text-[10px] text-slate-400 font-mono">
                            {emp?.employeeNumber || bd.employeeId}
                          </span>
                        </td>
                        <td className="p-3">
                          <span
                            className={`px-2.5 py-1 rounded-full font-bold text-[11px] ${
                              bd.type === 'bonus'
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                            }`}
                          >
                            {bd.category}
                          </span>
                        </td>
                        <td className="p-3 font-mono font-bold text-sm">
                          <span className={bd.type === 'bonus' ? 'text-emerald-600' : 'text-rose-600'}>
                            {bd.type === 'bonus' ? '+' : '-'} {formatCurrency(bd.amount, settings.currency)}
                          </span>
                        </td>
                        <td className="p-3 text-slate-600 dark:text-slate-300 max-w-xs">{bd.reason}</td>
                        <td className="p-3 font-mono text-emerald-700 dark:text-emerald-400">{bd.decreeRef}</td>
                        <td className="p-3 font-mono text-slate-500">{bd.date}</td>
                        <td className="p-3 text-center">
                          <button
                            onClick={() => {
                              setBonusesDeductions(bonusesDeductions.filter((item) => item.id !== bd.id));
                            }}
                            className="p-1 text-slate-400 hover:text-rose-600"
                            title="حذف البند"
                          >
                            <X className="w-4 h-4" />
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

      {/* TAB 3: BATCH PAYMENT HISTORY */}
      {activeTab === 'history' && (
        <div className="space-y-4">
          <div>
            <h3 className="font-cairo font-bold text-base text-slate-900 dark:text-white">
              أرشيف وسجل دفعات الرواتب المحولة (Batch History)
            </h3>
            <p className="text-xs text-slate-500">
              سجل الدفعات الشهرية المعتمدة مع أرقام مراجع التحويل البنكي SARIE وكشوف الحسابات
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {payrollBatches.map((batch) => (
              <div
                key={batch.id}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 hover:border-emerald-500/50 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-cairo font-bold text-base text-slate-900 dark:text-white">
                      مسير رواتب شهر {batch.monthYear}
                    </h4>
                    <span className="font-mono text-xs text-slate-400">
                      تاريخ المعالجة: {batch.dateProcessed} ({batch.hijriDate})
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-bold text-xs">
                    تم التحويل البنكي
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl text-center text-xs">
                  <div>
                    <span className="text-slate-400">عدد الموظفين</span>
                    <div className="font-bold text-slate-900 dark:text-white text-sm mt-0.5">
                      {batch.totalEmployees} موظف
                    </div>
                  </div>
                  <div>
                    <span className="text-slate-400">الاستقطاعات</span>
                    <div className="font-bold text-rose-600 font-mono text-sm mt-0.5">
                      - {formatNumber(batch.totalDeductions)}
                    </div>
                  </div>
                  <div>
                    <span className="text-slate-400">صافي المحول</span>
                    <div className="font-bold text-emerald-600 font-mono text-sm mt-0.5">
                      {formatNumber(batch.totalNet)} {settings.currency}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs pt-2 border-t text-slate-500">
                  <span className="font-mono">مرجع التحويل: {batch.paymentReference}</span>
                  <button
                    onClick={() => setSelectedBatchToView(batch)}
                    className="text-emerald-700 dark:text-emerald-400 font-bold hover:underline"
                  >
                    عرض تفاصيل المسير ({batch.items?.length || 0})
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: PAY SCALES & BENEFITS MATRIX */}
      {activeTab === 'scales' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-cairo font-bold text-base text-slate-900 dark:text-white">
                سلالم الرواتب والمراتب الوظيفية المعتمدة
              </h3>
              <p className="text-xs text-slate-500">
                جداول المراتب، الحد الأدنى والأعلى، العلاوة السنوية، والبدلات المقررة نظاماً
              </p>
            </div>

            <button
              onClick={() => setShowAddScaleModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs shadow-md"
            >
              <Plus className="w-4 h-4" />
              إضافة سلم رواتب جديد
            </button>
          </div>

          <div className="space-y-6">
            {payScales.map((scale) => (
              <div
                key={scale.id}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
              >
                <div className="flex items-start justify-between border-b pb-3">
                  <div>
                    <h4 className="font-cairo font-bold text-base text-slate-900 dark:text-white">
                      {scale.name}
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5">{scale.description}</p>
                  </div>
                  <span className="px-3 py-1 bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold text-xs rounded-full border border-emerald-200 dark:border-emerald-800">
                    {scale.targetRole}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-right">
                    <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 font-semibold">
                      <tr>
                        <th className="p-2.5">المرتبة / الرتبة</th>
                        <th className="p-2.5">الحد الأدنى للأساسي</th>
                        <th className="p-2.5">الحد الأعلى للأساسي</th>
                        <th className="p-2.5">بدل السكن</th>
                        <th className="p-2.5">بدل النقل</th>
                        <th className="p-2.5">العلاوة الدورية السنوية</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {scale.grades.map((g, idx) => (
                        <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                          <td className="p-2.5 font-bold text-slate-900 dark:text-white">{g.grade}</td>
                          <td className="p-2.5 font-mono text-slate-700 dark:text-slate-300">
                            {formatNumber(g.minBasic)} {settings.currency}
                          </td>
                          <td className="p-2.5 font-mono text-slate-700 dark:text-slate-300">
                            {formatNumber(g.maxBasic)} {settings.currency}
                          </td>
                          <td className="p-2.5 font-mono text-emerald-600 font-semibold">{g.housingRate}٪ من الأساسي</td>
                          <td className="p-2.5 font-mono text-slate-700 dark:text-slate-300">{formatNumber(g.transportFixed)} {settings.currency}</td>
                          <td className="p-2.5 font-mono text-emerald-700 dark:text-emerald-400 font-bold">
                            + {formatNumber(g.annualIncrement)} {settings.currency} / سنوياً
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* OFFICIAL CERTIFIED PAYSLIP MODAL */}
      {selectedPayslipEmp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
          <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 space-y-5 text-slate-950 font-cairo max-h-[92vh] overflow-y-auto">
            {/* Payslip Header */}
            <div className="flex items-start justify-between border-b pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-800 text-amber-300 font-bold text-xl flex items-center justify-center shadow-md">
                  د
                </div>
                <div>
                  <div className="text-xs text-emerald-800 font-bold">{settings.organizationName}</div>
                  <h3 className="font-bold text-base text-slate-900">
                    كشف وقسيمة راتب رسمي معتمد - {payrollMonth}
                  </h3>
                  <span className="font-mono text-[10px] text-slate-400">
                    مرجع القسيمة: PAY-202608-{selectedPayslipEmp.employeeNumber}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSelectedPayslipEmp(null)}
                className="p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Employee Information Card */}
            <div className="bg-slate-50 p-3.5 rounded-2xl text-xs space-y-2 border">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-slate-400 block text-[10px]">اسم الكادر:</span>
                  <strong className="text-slate-900 text-sm">{selectedPayslipEmp.name}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">الرقم الوظيفي / الهوية:</span>
                  <span className="font-mono font-bold text-slate-800">
                    {selectedPayslipEmp.employeeNumber} • {selectedPayslipEmp.nationalId}
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-2 border-t">
                <div>
                  <span className="text-slate-400 block text-[10px]">الإدارة / المسمى:</span>
                  <span className="text-slate-700 font-semibold">{selectedPayslipEmp.department} • {selectedPayslipEmp.title}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">المرتبة / الآيبان:</span>
                  <span className="font-bold text-emerald-700">{selectedPayslipEmp.rankGrade}</span>
                </div>
              </div>
            </div>

            {/* Earnings Breakdown */}
            <div className="space-y-2 text-xs">
              <div className="font-bold text-slate-800 border-b pb-1 flex items-center justify-between">
                <span>١. تفاصيل الاستحقاقات والبدلات:</span>
                <span className="text-[10px] text-slate-400">المبلغ بالريال السعودي</span>
              </div>

              <div className="flex justify-between py-1 border-b border-slate-100">
                <span>الراتب الأساسي المقرر:</span>
                <span className="font-mono font-bold">{formatCurrency(selectedPayslipEmp.basicSalary, settings.currency)}</span>
              </div>

              <div className="flex justify-between py-1 border-b border-slate-100 text-slate-600">
                <span>بدل السكن (٢٥٪ من الأساسي):</span>
                <span className="font-mono">{formatCurrency(selectedPayslipEmp.allowances.housing, settings.currency)}</span>
              </div>

              <div className="flex justify-between py-1 border-b border-slate-100 text-slate-600">
                <span>بدل النقل الثابت:</span>
                <span className="font-mono">{formatCurrency(selectedPayslipEmp.allowances.transport, settings.currency)}</span>
              </div>

              <div className="flex justify-between py-1 border-b border-slate-100 text-slate-600">
                <span>بدل المعيشة وطبيعة العمل:</span>
                <span className="font-mono">{formatCurrency(selectedPayslipEmp.allowances.living, settings.currency)}</span>
              </div>

              <div className="flex justify-between py-1 border-b border-slate-100 text-slate-600">
                <span>مكافأة المنصب / التميز:</span>
                <span className="font-mono">{formatCurrency(selectedPayslipEmp.allowances.roleBonus, settings.currency)}</span>
              </div>

              {getEmployeeBonuses(selectedPayslipEmp.id) > 0 && (
                <div className="flex justify-between py-1 border-b border-slate-100 text-emerald-700 font-bold bg-emerald-50 px-2 rounded-lg">
                  <span>مكافآت تشجيعية وانتدابات إضافية:</span>
                  <span className="font-mono">+{formatCurrency(getEmployeeBonuses(selectedPayslipEmp.id), settings.currency)}</span>
                </div>
              )}

              {/* Deductions Breakdown */}
              <div className="font-bold text-rose-700 border-b pt-3 pb-1 flex items-center justify-between">
                <span>٢. الاستقطاعات والحسومات:</span>
                <span className="text-[10px] text-rose-400">نظام التأمينات والتقاعد</span>
              </div>

              <div className="flex justify-between py-1 border-b border-slate-100 text-rose-600">
                <span>اشتراك التأمينات الاجتماعية (١٠٪):</span>
                <span className="font-mono">- {formatCurrency(selectedPayslipEmp.deductions.insurance, settings.currency)}</span>
              </div>

              <div className="flex justify-between py-1 border-b border-slate-100 text-rose-600">
                <span>صندوق التقاعد الحكومي (٩٪):</span>
                <span className="font-mono">- {formatCurrency(selectedPayslipEmp.deductions.pension, settings.currency)}</span>
              </div>

              {getEmployeeCustomDeductions(selectedPayslipEmp.id) > 0 && (
                <div className="flex justify-between py-1 border-b border-slate-100 text-rose-700 font-bold bg-rose-50 px-2 rounded-lg">
                  <span>حسومات تأخير / غياب إضافية:</span>
                  <span className="font-mono">- {formatCurrency(getEmployeeCustomDeductions(selectedPayslipEmp.id), settings.currency)}</span>
                </div>
              )}

              {/* Grand Total Net */}
              <div className="flex justify-between font-bold text-sm bg-emerald-50 p-4 rounded-2xl text-emerald-950 border border-emerald-300 mt-4">
                <div>
                  <span className="block">صافي الراتب المستحق للصرف:</span>
                  <span className="text-[10px] text-emerald-700 font-mono mt-0.5 block">
                    الآيبان: {selectedPayslipEmp.bankIban || 'SA9280000412891823910001'}
                  </span>
                </div>
                <span className="font-mono text-lg text-emerald-800">
                  {formatCurrency(
                    selectedPayslipEmp.basicSalary +
                      selectedPayslipEmp.allowances.housing +
                      selectedPayslipEmp.allowances.transport +
                      selectedPayslipEmp.allowances.living +
                      selectedPayslipEmp.allowances.roleBonus +
                      getEmployeeBonuses(selectedPayslipEmp.id) -
                      (selectedPayslipEmp.deductions.insurance +
                        selectedPayslipEmp.deductions.pension +
                        getEmployeeCustomDeductions(selectedPayslipEmp.id)),
                    settings.currency
                  )}
                </span>
              </div>
            </div>

            {/* Stamp & Signatory Preview */}
            <div className="pt-3 border-t flex items-center justify-between text-[11px] text-slate-500">
              <div>
                <span>اعتماد الشؤون المالية والموارد البشرية</span>
                <div className="font-bold text-slate-800 mt-1">الختم الإلكتروني الرسمي للديوان</div>
              </div>
              <div className="w-14 h-14 rounded-full border-2 border-dashed border-emerald-700 flex items-center justify-center text-emerald-800 font-bold text-[9px] text-center rotate-12">
                معتمد
                <br />
                ديوانياً
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="flex items-center justify-between pt-2 border-t text-xs">
              <button
                onClick={() => window.print()}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center gap-1.5 shadow-md"
              >
                <Printer className="w-4 h-4" />
                طباعة القسيمة الرسمية
              </button>
              <button
                onClick={() => setSelectedPayslipEmp(null)}
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: ADD BONUS OR DEDUCTION */}
      {showAddBonusModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <div className="flex items-start justify-between border-b pb-3">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-emerald-600" />
                <h3 className="font-cairo font-bold text-sm text-slate-900 dark:text-white">
                  تسجيل مكافأة / استقطاع مالي
                </h3>
              </div>
              <button onClick={() => setShowAddBonusModal(false)} className="text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddBonusDeduction} className="space-y-3.5 text-xs">
              <div>
                <label className="font-medium text-slate-500">اسم الموظف المعني:</label>
                <select
                  value={bonusEmpId}
                  onChange={(e) => setBonusEmpId(e.target.value)}
                  className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                >
                  {employees.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.name} ({emp.employeeNumber} - {emp.department})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-medium text-slate-500">نوع البند:</label>
                  <select
                    value={bonusType}
                    onChange={(e) => {
                      const t = e.target.value as 'bonus' | 'deduction';
                      setBonusType(t);
                      if (t === 'bonus') setBonusCategory('مكافأة تميز وإنجاز');
                      else setBonusCategory('حسم تأخير غير مبرر');
                    }}
                    className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  >
                    <option value="bonus">مكافأة / إضافة (+)</option>
                    <option value="deduction">استقطاع / حسم (-)</option>
                  </select>
                </div>

                <div>
                  <label className="font-medium text-slate-500">المبلغ (ريال):</label>
                  <input
                    type="number"
                    min="50"
                    required
                    value={bonusAmount}
                    onChange={(e) => setBonusAmount(Number(e.target.value))}
                    className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="font-medium text-slate-500">تصنيف البند:</label>
                <select
                  value={bonusCategory}
                  onChange={(e) => setBonusCategory(e.target.value)}
                  className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                >
                  {bonusType === 'bonus' ? (
                    <>
                      <option value="مكافأة تميز وإنجاز">مكافأة تميز وإنجاز</option>
                      <option value="بدل انتداب وتكليف خارجي">بدل انتداب وتكليف خارجي</option>
                      <option value="ساعات عمل إضافية (خارج دوام)">ساعات عمل إضافية (خارج دوام)</option>
                      <option value="مكافأة عضوية لجنة">مكافأة عضوية لجنة</option>
                    </>
                  ) : (
                    <>
                      <option value="حسم تأخير غير مبرر">حسم تأخير غير مبرر</option>
                      <option value="حسم غياب بدون عذر">حسم غياب بدون عذر</option>
                      <option value="استقطاع سلفة ديوانية">استقطاع سلفة ديوانية</option>
                      <option value="جزاء إداري نظامي">جزاء إداري نظامي</option>
                    </>
                  )}
                </select>
              </div>

              <div>
                <label className="font-medium text-slate-500">رقم مرجع القرار / الأمر الإداري:</label>
                <input
                  type="text"
                  value={bonusDecreeRef}
                  onChange={(e) => setBonusDecreeRef(e.target.value)}
                  placeholder="ق-م/١٤٤٨-٠٩"
                  className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl font-mono"
                />
              </div>

              <div>
                <label className="font-medium text-slate-500">الأسباب والمبررات الرسمية:</label>
                <textarea
                  value={bonusReason}
                  onChange={(e) => setBonusReason(e.target.value)}
                  rows={2}
                  required
                  className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>

              <div className="flex justify-between pt-3 border-t">
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl"
                >
                  حفظ واحتساب البند في المسير
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddBonusModal(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: VIEW ARCHIVED BATCH DETAILS */}
      {selectedBatchToView && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
          <div className="w-full max-w-3xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between border-b pb-3">
              <div>
                <h3 className="font-cairo font-bold text-base text-slate-900 dark:text-white">
                  أرشيف مسير شهر {selectedBatchToView.monthYear}
                </h3>
                <span className="font-mono text-xs text-slate-400">
                  مرجع التحويل: {selectedBatchToView.paymentReference} • المعتمد: {selectedBatchToView.approvedBy}
                </span>
              </div>
              <button onClick={() => setSelectedBatchToView(null)} className="text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-right">
                <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 font-semibold border-b">
                  <tr>
                    <th className="p-2.5">الموظف</th>
                    <th className="p-2.5">المرتبة</th>
                    <th className="p-2.5">الراتب الأساسي</th>
                    <th className="p-2.5">إجمالي البدلات</th>
                    <th className="p-2.5 text-rose-600">الاستقطاعات</th>
                    <th className="p-2.5 text-emerald-600 font-bold">الصافي المحول</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {selectedBatchToView.items.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="p-2.5">
                        <div className="font-bold text-slate-900 dark:text-white">{item.name}</div>
                        <span className="text-[10px] text-slate-400 font-mono">{item.employeeNumber}</span>
                      </td>
                      <td className="p-2.5">{item.rankGrade}</td>
                      <td className="p-2.5 font-mono">{formatNumber(item.basicSalary)}</td>
                      <td className="p-2.5 font-mono">{formatNumber(item.grossSalary - item.basicSalary)}</td>
                      <td className="p-2.5 font-mono text-rose-600">- {formatNumber(item.totalDeductions)}</td>
                      <td className="p-2.5 font-mono font-bold text-emerald-600">
                        {formatCurrency(item.netSalary, settings.currency)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-end pt-3 border-t">
              <button
                onClick={() => setSelectedBatchToView(null)}
                className="px-5 py-2 bg-slate-900 text-white font-bold rounded-xl text-xs"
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
