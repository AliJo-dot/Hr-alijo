import React, { useState, useEffect } from 'react';
import { X, Calendar, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import { LeaveRequest, Employee, LeaveType } from '../../types';

interface NewLeaveModalProps {
  isOpen: boolean;
  onClose: () => void;
  employees: Employee[];
  onSave: (leave: LeaveRequest) => void;
}

export const NewLeaveModal: React.FC<NewLeaveModalProps> = ({
  isOpen,
  onClose,
  employees,
  onSave
}) => {
  if (!isOpen) return null;

  const [employeeId, setEmployeeId] = useState(employees[0]?.id || '');
  const [leaveType, setLeaveType] = useState<LeaveType>('annual');
  const [startDate, setStartDate] = useState('2026-09-01');
  const [endDate, setEndDate] = useState('2026-09-05');
  const [totalDays, setTotalDays] = useState(5);
  const [reason, setReason] = useState('إجازة اعتيادية سنوية مجدولة');

  const selectedEmp = employees.find((e) => e.id === employeeId);

  // Auto calculate duration in days
  useEffect(() => {
    if (startDate && endDate) {
      const s = new Date(startDate);
      const e = new Date(endDate);
      const diffTime = e.getTime() - s.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
      if (diffDays > 0) {
        setTotalDays(diffDays);
      }
    }
  }, [startDate, endDate]);

  const availableBalance = selectedEmp
    ? leaveType === 'annual'
      ? selectedEmp.leaveBalance.annual - selectedEmp.leaveBalance.usedAnnual
      : leaveType === 'sick'
      ? selectedEmp.leaveBalance.sick - selectedEmp.leaveBalance.usedSick
      : leaveType === 'emergency'
      ? selectedEmp.leaveBalance.emergency - selectedEmp.leaveBalance.usedEmergency
      : 30
    : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEmp) return;

    const newLeave: LeaveRequest = {
      id: `lev-${Date.now()}`,
      employeeId: selectedEmp.id,
      employeeName: selectedEmp.name,
      department: selectedEmp.department,
      leaveType,
      startDate,
      endDate,
      totalDays: Number(totalDays),
      reason,
      status: 'pending',
      appliedDate: new Date().toISOString().split('T')[0]
    };

    onSave(newLeave);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
      <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
        <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 flex items-center justify-center">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-cairo font-bold text-base text-slate-900 dark:text-white">
                تقديم طلب إجازة رسمي
              </h3>
              <p className="text-xs text-slate-500">
                تسجيل طلب الإجازة وإحالته لصاحب الصلاحية للاعتماد النظامي
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <div>
            <label className="font-medium text-slate-500">اسم الموظف طالب الإجازة:</label>
            <select
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
              className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100"
            >
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.name} ({emp.department} - الرتبة: {emp.rankGrade || 'المرتبة العاشرة'})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-medium text-slate-500">نوع الإجازة:</label>
              <select
                value={leaveType}
                onChange={(e) => setLeaveType(e.target.value as any)}
                className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100"
              >
                <option value="annual">اعتيادية سنوية</option>
                <option value="sick">مرضية</option>
                <option value="emergency">اضطرارية</option>
                <option value="training">تدريبية / دراسية</option>
                <option value="hajj">حج وعمرة</option>
                <option value="maternity">أمومة / رعاية مولود</option>
                <option value="unpaid">إجازة استثنائية بدون راتب</option>
              </select>
            </div>

            <div>
              <label className="font-medium text-slate-500">عدد الأيام المطلوبة:</label>
              <input
                type="number"
                min="1"
                max="90"
                value={totalDays}
                onChange={(e) => setTotalDays(Number(e.target.value))}
                className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-mono text-slate-900 dark:text-slate-100"
              />
            </div>
          </div>

          {/* Balance Preview Card */}
          {selectedEmp && (
            <div className="p-3 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl flex items-center justify-between">
              <span className="text-slate-500">الرصيد المتاح لهذا النوع:</span>
              <span className="font-bold font-mono text-emerald-600 dark:text-emerald-400">
                {availableBalance} يوم متاح
              </span>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-medium text-slate-500">تاريخ البداية:</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="font-medium text-slate-500">تاريخ العودة والانتهاء:</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100"
              />
            </div>
          </div>

          <div>
            <label className="font-medium text-slate-500">سبب ومبررات الإجازة:</label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={3}
              required
              placeholder="اكتب المبررات الرسمية لطلب الإجازة..."
              className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100"
            />
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
            <button
              type="submit"
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs shadow-md transition-all"
            >
              إرسال طلب الإجازة للاعتماد
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold"
            >
              إلغاء
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
