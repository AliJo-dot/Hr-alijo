import React, { useState } from 'react';
import {
  X,
  UserPlus,
  Building,
  DollarSign,
  Award,
  Shield,
  Phone,
  Mail,
  MapPin,
  Heart,
  FileBadge,
  CreditCard,
  UserCheck
} from 'lucide-react';
import { Employee, OrganizationSettings, JobHistoryEntry } from '../../types';

interface NewEmployeeModalProps {
  settings: OrganizationSettings;
  isOpen: boolean;
  onClose: () => void;
  onSave: (employee: Employee) => void;
  initialData?: Employee | null;
}

export const NewEmployeeModal: React.FC<NewEmployeeModalProps> = ({
  settings,
  isOpen,
  onClose,
  onSave,
  initialData
}) => {
  if (!isOpen) return null;

  // Tabs for structured entry
  const [activeStep, setActiveStep] = useState<'personal' | 'job' | 'financial'>('personal');

  // Personal details
  const [name, setName] = useState(initialData?.name || '');
  const [nationalId, setNationalId] = useState(initialData?.nationalId || '10');
  const [birthDate, setBirthDate] = useState(initialData?.birthDate || '1992-05-15');
  const [nationality, setNationality] = useState(initialData?.nationality || 'سعودي');
  const [maritalStatus, setMaritalStatus] = useState<'متزوج' | 'أعزب' | 'أخرى'>(
    (initialData?.maritalStatus as any) || 'متزوج'
  );
  const [email, setEmail] = useState(initialData?.email || '');
  const [phone, setPhone] = useState(initialData?.phone || '055');
  const [address, setAddress] = useState(initialData?.address || 'الرياض، المملكة العربية السعودية');

  // Emergency contact
  const [emergencyName, setEmergencyName] = useState(initialData?.emergencyContact?.name || '');
  const [emergencyRel, setEmergencyRel] = useState(initialData?.emergencyContact?.relationship || 'شقيق');
  const [emergencyPhone, setEmergencyPhone] = useState(initialData?.emergencyContact?.phone || '050');

  // Job details
  const [department, setDepartment] = useState(initialData?.department || 'الموارد البشرية');
  const [title, setTitle] = useState(initialData?.title || '');
  const [rankGrade, setRankGrade] = useState(initialData?.rankGrade || 'المرتبة العاشرة');
  const [roleCategory, setRoleCategory] = useState<'executive' | 'specialist' | 'administrative' | 'advisor'>(
    initialData?.roleCategory || 'administrative'
  );
  const [joinDate, setJoinDate] = useState(
    initialData?.joinDate || new Date().toISOString().split('T')[0]
  );
  const [qualifications, setQualifications] = useState(
    initialData?.qualifications || 'بكالوريوس إدارة أعمال وماجستير إدارة عامة'
  );

  // Financial details
  const [basicSalary, setBasicSalary] = useState(initialData?.basicSalary || 14000);
  const [housing, setHousing] = useState(initialData?.allowances?.housing || 3500);
  const [transport, setTransport] = useState(initialData?.allowances?.transport || 1000);
  const [living, setLiving] = useState(initialData?.allowances?.living || 800);
  const [roleBonus, setRoleBonus] = useState(initialData?.allowances?.roleBonus || 1200);
  const [bankIban, setBankIban] = useState(
    initialData?.bankIban || 'SA9280000412891823910008'
  );

  const departments = [
    'رئاسة الديوان',
    'الموارد البشرية',
    'الشؤون القانونية',
    'تقنية المعلومات',
    'الاتصالات الإدارية',
    'شؤون المراجعين',
    'الشؤون المالية'
  ];

  const ranks = [
    'المرتبة الممتازة',
    'المرتبة الخامسة عشرة',
    'المرتبة الرابعة عشرة',
    'المرتبة الثالثة عشرة',
    'المرتبة الثانية عشرة',
    'المرتبة الحادية عشرة',
    'المرتبة العاشرة',
    'المرتبة التاسعة',
    'المرتبة الثامنة',
    'المرتبة السابعة',
    'المرتبة السادسة'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !title.trim()) {
      setActiveStep('personal');
      return;
    }

    const insurance = Math.round(Number(basicSalary) * 0.1);
    const pension = Math.round(Number(basicSalary) * 0.09);

    const empNum = initialData?.employeeNumber || `DW-${Math.floor(Math.random() * 9000 + 1000)}`;

    const initialHistoryEntry: JobHistoryEntry = {
      id: `jh-${Date.now()}`,
      title,
      department,
      rankGrade,
      startDate: joinDate,
      reasonForChange: initialData ? 'تحديث وتعديل الملف الوظيفي' : 'التعيين ومباشرة العمل بالديوان',
      decreeRef: `ق-ت/${joinDate.replace(/-/g, '')}`
    };

    const newEmp: Employee = {
      id: initialData?.id || `emp-${Date.now()}`,
      employeeNumber: empNum,
      name,
      nationalId,
      birthDate,
      nationality,
      maritalStatus,
      email: email || `${empNum.toLowerCase()}@diwan.gov.sa`,
      phone,
      address,
      emergencyContact: {
        name: emergencyName || 'جهة اتصال طوارئ',
        relationship: emergencyRel,
        phone: emergencyPhone
      },
      department,
      title,
      rankGrade,
      roleCategory,
      joinDate,
      basicSalary: Number(basicSalary),
      bankIban,
      performanceRating: initialData?.performanceRating || 4.8,
      allowances: {
        housing: Number(housing),
        transport: Number(transport),
        living: Number(living),
        roleBonus: Number(roleBonus)
      },
      deductions: {
        insurance,
        pension,
        other: 0
      },
      leaveBalance: initialData?.leaveBalance || {
        annual: 36,
        usedAnnual: 0,
        sick: 30,
        usedSick: 0,
        emergency: 5,
        usedEmergency: 0
      },
      qualifications,
      status: initialData?.status || 'active',
      jobHistory: initialData?.jobHistory?.length
        ? initialData.jobHistory
        : [initialHistoryEntry]
    };

    onSave(newEmp);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
      <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-cairo font-bold text-base text-slate-900 dark:text-white">
                {initialData ? 'تعديل وتحديث ملف الكادر' : 'إنشاء ملف كادر وموظف جديد'}
              </h3>
              <p className="text-xs text-slate-500">
                تسجيل البيانات الشخصية، السجل الوظيفي، والبدلات والمستحقات المالية
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Navigation */}
        <div className="flex items-center gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl">
          <button
            type="button"
            onClick={() => setActiveStep('personal')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
              activeStep === 'personal'
                ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            ١. البيانات الشخصية والاتصال
          </button>
          <button
            type="button"
            onClick={() => setActiveStep('job')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
              activeStep === 'job'
                ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            ٢. الوظيفة والمرتبة والسجل
          </button>
          <button
            type="button"
            onClick={() => setActiveStep('financial')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
              activeStep === 'financial'
                ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            ٣. سلم الراتب والبدلات
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {/* STEP 1: PERSONAL DETAILS */}
          {activeStep === 'personal' && (
            <div className="space-y-3.5 animate-fadeIn">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="font-medium text-slate-700 dark:text-slate-300">الاسم الثلاثي / الرباعي الكريم *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="مثال: عبد العزيز بن فهد آل محمود"
                    className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-medium text-slate-700 dark:text-slate-300">رقم الهوية الوطنية / الإقامة *</label>
                  <input
                    type="text"
                    required
                    value={nationalId}
                    onChange={(e) => setNationalId(e.target.value)}
                    placeholder="10xxxxxxxx"
                    className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="font-medium text-slate-700 dark:text-slate-300">تاريخ الميلاد</label>
                  <input
                    type="date"
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-medium text-slate-700 dark:text-slate-300">الجنسية</label>
                  <input
                    type="text"
                    value={nationality}
                    onChange={(e) => setNationality(e.target.value)}
                    className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-medium text-slate-700 dark:text-slate-300">الحالة الاجتماعية</label>
                  <select
                    value={maritalStatus}
                    onChange={(e) => setMaritalStatus(e.target.value as any)}
                    className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  >
                    <option value="متزوج">متزوج</option>
                    <option value="أعزب">أعزب</option>
                    <option value="أخرى">أخرى</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-medium text-slate-700 dark:text-slate-300">البريد الإلكتروني الرسمي</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="user@diwan.gov.sa"
                    className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-medium text-slate-700 dark:text-slate-300">رقم الهاتف الجوال</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="05xxxxxxxx"
                    className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="font-medium text-slate-700 dark:text-slate-300">العنوان الوطني / السكن</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="الرياض - حي النخيل - شارع..."
                  className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>

              {/* Emergency Contact */}
              <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
                <span className="font-bold text-slate-700 dark:text-slate-200 block flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5 text-rose-500" />
                  بيانات الاتصال في حالات الطوارئ:
                </span>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="text-[10px] text-slate-400">اسم القريب:</label>
                    <input
                      type="text"
                      value={emergencyName}
                      onChange={(e) => setEmergencyName(e.target.value)}
                      placeholder="الاسم"
                      className="w-full mt-0.5 p-2 bg-white dark:bg-slate-900 border rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400">صلة القرابة:</label>
                    <input
                      type="text"
                      value={emergencyRel}
                      onChange={(e) => setEmergencyRel(e.target.value)}
                      placeholder="شقيق / والد / زوج"
                      className="w-full mt-0.5 p-2 bg-white dark:bg-slate-900 border rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400">هاتف الطوارئ:</label>
                    <input
                      type="tel"
                      value={emergencyPhone}
                      onChange={(e) => setEmergencyPhone(e.target.value)}
                      placeholder="05xxxxxxxx"
                      className="w-full mt-0.5 p-2 bg-white dark:bg-slate-900 border rounded-lg text-xs font-mono"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: JOB & CAREER DETAILS */}
          {activeStep === 'job' && (
            <div className="space-y-3.5 animate-fadeIn">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-medium text-slate-700 dark:text-slate-300">الإدارة العامة التابع لها *</label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  >
                    {departments.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-medium text-slate-700 dark:text-slate-300">المسمى الوظيفي الرسمي *</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="مثال: مستشار شؤون الإنسان والأنظمة"
                    className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="font-medium text-slate-700 dark:text-slate-300">المرتبة / الرتبة</label>
                  <select
                    value={rankGrade}
                    onChange={(e) => setRankGrade(e.target.value)}
                    className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  >
                    {ranks.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-medium text-slate-700 dark:text-slate-300">التصنيف الوظيفي</label>
                  <select
                    value={roleCategory}
                    onChange={(e) => setRoleCategory(e.target.value as any)}
                    className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  >
                    <option value="executive">قيادي تنفيذي</option>
                    <option value="advisor">مستشار ديواني</option>
                    <option value="specialist">أخصائي / خبير</option>
                    <option value="administrative">إداري</option>
                  </select>
                </div>
                <div>
                  <label className="font-medium text-slate-700 dark:text-slate-300">تاريخ التعيين والالتحاق</label>
                  <input
                    type="date"
                    value={joinDate}
                    onChange={(e) => setJoinDate(e.target.value)}
                    className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="font-medium text-slate-700 dark:text-slate-300">المؤهلات العلمية والشهادات المهنية</label>
                <textarea
                  value={qualifications}
                  onChange={(e) => setQualifications(e.target.value)}
                  rows={3}
                  placeholder="المؤهلات، الجامعات، والشهادات الاحترافية..."
                  className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>
            </div>
          )}

          {/* STEP 3: FINANCIAL & PAYROLL */}
          {activeStep === 'financial' && (
            <div className="space-y-3.5 animate-fadeIn">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-medium text-slate-700 dark:text-slate-300">الراتب الأساسي (ريال) *</label>
                  <input
                    type="number"
                    required
                    min="1000"
                    value={basicSalary}
                    onChange={(e) => setBasicSalary(Number(e.target.value))}
                    className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl font-mono text-emerald-600 font-bold"
                  />
                </div>
                <div>
                  <label className="font-medium text-slate-700 dark:text-slate-300">رقم الآيبان البنكي (IBAN)</label>
                  <input
                    type="text"
                    value={bankIban}
                    onChange={(e) => setBankIban(e.target.value)}
                    placeholder="SA..."
                    className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl font-mono"
                  />
                </div>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2.5">
                <span className="font-bold text-slate-700 dark:text-slate-200 block">
                  البدلات الشهرية المستحقة:
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <div>
                    <label className="text-[10px] text-slate-400">بدل السكن (ريال):</label>
                    <input
                      type="number"
                      value={housing}
                      onChange={(e) => setHousing(Number(e.target.value))}
                      className="w-full mt-0.5 p-2 bg-white dark:bg-slate-900 border rounded-lg font-mono text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400">بدل النقل (ريال):</label>
                    <input
                      type="number"
                      value={transport}
                      onChange={(e) => setTransport(Number(e.target.value))}
                      className="w-full mt-0.5 p-2 bg-white dark:bg-slate-900 border rounded-lg font-mono text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400">بدل المعيشة / الطبيعة:</label>
                    <input
                      type="number"
                      value={living}
                      onChange={(e) => setLiving(Number(e.target.value))}
                      className="w-full mt-0.5 p-2 bg-white dark:bg-slate-900 border rounded-lg font-mono text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400">مكافأة المنصب / التميز:</label>
                    <input
                      type="number"
                      value={roleBonus}
                      onChange={(e) => setRoleBonus(Number(e.target.value))}
                      className="w-full mt-0.5 p-2 bg-white dark:bg-slate-900 border rounded-lg font-mono text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* Net Salary Preview */}
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 rounded-xl border border-emerald-200 dark:border-emerald-800 flex items-center justify-between">
                <div>
                  <span className="text-slate-600 dark:text-slate-300 font-medium">صافي الراتب التقديري:</span>
                  <p className="text-[10px] text-slate-400">شاملاً البدلات بعد استقطاع التأمينات والتقاعد (19%)</p>
                </div>
                <div className="text-base font-bold font-mono text-emerald-700 dark:text-emerald-400">
                  {(
                    Number(basicSalary) +
                    Number(housing) +
                    Number(transport) +
                    Number(living) +
                    Number(roleBonus) -
                    Math.round(Number(basicSalary) * 0.19)
                  ).toLocaleString('en-US')}{' '}
                  {settings.currency}
                </div>
              </div>
            </div>
          )}

          {/* Buttons Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              {activeStep !== 'personal' && (
                <button
                  type="button"
                  onClick={() => setActiveStep(activeStep === 'financial' ? 'job' : 'personal')}
                  className="px-3 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs"
                >
                  السابق
                </button>
              )}
              {activeStep !== 'financial' && (
                <button
                  type="button"
                  onClick={() => setActiveStep(activeStep === 'personal' ? 'job' : 'financial')}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs"
                >
                  التالي
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="submit"
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs shadow-md transition-all flex items-center gap-1.5"
              >
                <UserCheck className="w-4 h-4" />
                {initialData ? 'حفظ التعديلات' : 'اعتماد وحفظ الملف'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold"
              >
                إلغاء
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
