import React, { useState } from 'react';
import {
  Award,
  Star,
  TrendingUp,
  User,
  Plus,
  CheckCircle,
  FileCheck,
  Search,
  Calendar,
  Building
} from 'lucide-react';
import { AppraisalRecord, Employee, OrganizationSettings } from '../../types';

interface PerformanceViewProps {
  settings: OrganizationSettings;
  appraisals: AppraisalRecord[];
  employees: Employee[];
  onSaveAppraisal: (appraisal: AppraisalRecord) => void;
}

export const PerformanceView: React.FC<PerformanceViewProps> = ({
  settings,
  appraisals,
  employees,
  onSaveAppraisal
}) => {
  const [selectedAppraisal, setSelectedAppraisal] = useState<AppraisalRecord | null>(appraisals[0] || null);
  const [showNewModal, setShowNewModal] = useState(false);

  // New Appraisal State
  const [selectedEmpId, setSelectedEmpId] = useState(employees[0]?.id || '');
  const [period, setPeriod] = useState('التقييم السنوي لعام ٢٠٢٦');
  const [discipline, setDiscipline] = useState(95);
  const [productivity, setProductivity] = useState(90);
  const [quality, setQuality] = useState(92);
  const [teamwork, setTeamwork] = useState(88);
  const [innovation, setInnovation] = useState(85);
  const [strengths, setStrengths] = useState('سرعة الاستجابة، الانضباط في المواعيد، الإتقان الإداري');
  const [improvements, setImprovements] = useState('حضور دورات القيادة التنفيذية المتقدمة');

  const getRatingBadge = (grade: string) => {
    switch (grade) {
      case 'ممتاز':
        return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300';
      case 'جيد جداً':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300';
      default:
        return 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300';
    }
  };

  const handleCreateAppraisal = (e: React.FormEvent) => {
    e.preventDefault();
    const emp = employees.find((e) => e.id === selectedEmpId);
    if (!emp) return;

    const overallScore = Math.round((discipline + productivity + quality + teamwork + innovation) / 5);

    let grade: 'ممتاز' | 'جيد جداً' | 'جيد' | 'مرضي' | 'بحاجة لتطوير' = 'ممتاز';
    if (overallScore >= 90) grade = 'ممتاز';
    else if (overallScore >= 80) grade = 'جيد جداً';
    else if (overallScore >= 70) grade = 'جيد';
    else if (overallScore >= 60) grade = 'مرضي';
    else grade = 'بحاجة لتطوير';

    const created: AppraisalRecord = {
      id: `appr-${Date.now()}`,
      employeeId: emp.id,
      employeeName: emp.name,
      department: emp.department,
      period,
      overallScore,
      grade,
      evaluatedBy: settings.defaultSignatory,
      evaluationDate: new Date().toISOString().split('T')[0],
      recommendations: 'الترشيح لبرنامج القيادات المستقبلية والمكافأة التميزية',
      strengths: strengths.split('،').map((s) => s.trim()),
      developmentAreas: improvements.split('،').map((s) => s.trim()),
      scores: {
        discipline,
        productivity,
        quality,
        teamwork,
        innovation
      }
    };

    onSaveAppraisal(created);
    setSelectedAppraisal(created);
    setShowNewModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-cairo font-bold text-xl text-slate-900 dark:text-white flex items-center gap-2">
            <Award className="w-6 h-6 text-emerald-600" />
            تقييم الأداء والجدارات الوظيفية
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            سجل تقييم الكفاءات الدورية، مصفوفة الجدارات، ونقاط التطوير والتميز
          </p>
        </div>

        <button
          onClick={() => setShowNewModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs md:text-sm font-bold shadow-md transition-all"
        >
          <Plus className="w-4 h-4" />
          إجراء تقييم أداء لموظف
        </button>
      </div>

      {/* Grid: Appraisals and Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Appraisals Cards List (5 Cols) */}
        <div className="lg:col-span-5 space-y-3">
          {appraisals.map((appr) => {
            const isSelected = selectedAppraisal?.id === appr.id;
            return (
              <div
                key={appr.id}
                onClick={() => setSelectedAppraisal(appr)}
                className={`cursor-pointer p-4 rounded-2xl border transition-all space-y-2.5 ${
                  isSelected
                    ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-500 shadow-md ring-1 ring-emerald-500/40'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 dark:text-white text-sm">
                    {appr.employeeName}
                  </span>
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${getRatingBadge(appr.grade)}`}>
                    {appr.grade} ({appr.overallScore}%)
                  </span>
                </div>

                <div className="text-xs text-slate-500">
                  {appr.department} • {appr.period}
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-emerald-600 h-full rounded-full transition-all"
                    style={{ width: `${appr.overallScore}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Detail Panel (7 Cols) */}
        <div className="lg:col-span-7">
          {selectedAppraisal ? (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="font-cairo font-bold text-lg text-slate-900 dark:text-white">
                    بطاقة تقييم الأداء: {selectedAppraisal.employeeName}
                  </h3>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {selectedAppraisal.department} • {selectedAppraisal.period}
                  </div>
                </div>

                <div className="text-center p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800">
                  <div className="text-2xl font-bold font-cairo text-emerald-600 dark:text-emerald-400">
                    {selectedAppraisal.overallScore}%
                  </div>
                  <div className="text-[10px] font-bold text-emerald-800 dark:text-emerald-300">
                    {selectedAppraisal.grade}
                  </div>
                </div>
              </div>

              {/* Competencies Breakdown */}
              <div className="space-y-3">
                <h4 className="font-cairo font-bold text-sm text-slate-900 dark:text-white">
                  تفصيل الجدارات والمعايير الوظيفية:
                </h4>
                <div className="space-y-2.5">
                  {[
                    { name: 'الانضباط والالتزام المؤسسي', score: selectedAppraisal.scores.discipline },
                    { name: 'جودة الإنجاز والإنتاجية', score: selectedAppraisal.scores.productivity },
                    { name: 'الدقة وجودة المخرجات', score: selectedAppraisal.scores.quality },
                    { name: 'العمل الجماعي وروح المبادرة', score: selectedAppraisal.scores.teamwork },
                    { name: 'الابتكار والتطوير الإداري', score: selectedAppraisal.scores.innovation }
                  ].map((comp, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="font-bold text-slate-800 dark:text-slate-200">{comp.name}</span>
                        <span className="font-mono font-bold text-emerald-600">{comp.score}%</span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="bg-emerald-600 h-full rounded-full"
                          style={{ width: `${comp.score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Strengths & Improvements */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 bg-emerald-50/50 dark:bg-emerald-950/20 rounded-xl border border-emerald-200 dark:border-emerald-800 space-y-1">
                  <div className="font-bold text-emerald-900 dark:text-emerald-300 flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5" />
                    أبرز نقاط التميز والقوة:
                  </div>
                  <ul className="list-disc list-inside text-slate-700 dark:text-slate-300 space-y-0.5">
                    {selectedAppraisal.strengths.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-3.5 bg-amber-50/50 dark:bg-amber-950/20 rounded-xl border border-amber-200 dark:border-amber-800 space-y-1">
                  <div className="font-bold text-amber-900 dark:text-amber-300 flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5" />
                    فرص التطوير المستهدفة:
                  </div>
                  <ul className="list-disc list-inside text-slate-700 dark:text-slate-300 space-y-0.5">
                    {selectedAppraisal.developmentAreas.map((imp, i) => (
                      <li key={i}>{imp}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="text-[11px] text-slate-400 pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between">
                <span>المقيم: {selectedAppraisal.evaluatedBy}</span>
                <span>تاريخ الاعتماد: {selectedAppraisal.evaluationDate}</span>
              </div>
            </div>
          ) : (
            <div className="p-12 text-center rounded-2xl bg-white dark:bg-slate-900 border border-dashed text-slate-400">
              اختر تقييم لعرض كامل تفاصيل الجدارات والنتائج
            </div>
          )}
        </div>
      </div>

      {/* New Appraisal Modal */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <h3 className="font-cairo font-bold text-base text-slate-900 dark:text-white">
              إجراء تقييم أداء جديد
            </h3>

            <form onSubmit={handleCreateAppraisal} className="space-y-3 text-xs">
              <div>
                <label className="font-medium text-slate-500">اختر الموظف:</label>
                <select
                  value={selectedEmpId}
                  onChange={(e) => setSelectedEmpId(e.target.value)}
                  className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                >
                  {employees.map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.name} ({e.department})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-medium text-slate-500">الفترة التقييمية:</label>
                <input
                  type="text"
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-medium text-slate-500">الانضباط (%): {discipline}</label>
                  <input
                    type="range"
                    min="60"
                    max="100"
                    value={discipline}
                    onChange={(e) => setDiscipline(Number(e.target.value))}
                    className="w-full mt-1 accent-emerald-600"
                  />
                </div>
                <div>
                  <label className="font-medium text-slate-500">الإنتاجية (%): {productivity}</label>
                  <input
                    type="range"
                    min="60"
                    max="100"
                    value={productivity}
                    onChange={(e) => setProductivity(Number(e.target.value))}
                    className="w-full mt-1 accent-emerald-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="font-medium text-slate-500">الجودة (%): {quality}</label>
                  <input
                    type="range"
                    min="60"
                    max="100"
                    value={quality}
                    onChange={(e) => setQuality(Number(e.target.value))}
                    className="w-full mt-1 accent-emerald-600"
                  />
                </div>
                <div>
                  <label className="font-medium text-slate-500">العمل الجماعي: {teamwork}</label>
                  <input
                    type="range"
                    min="60"
                    max="100"
                    value={teamwork}
                    onChange={(e) => setTeamwork(Number(e.target.value))}
                    className="w-full mt-1 accent-emerald-600"
                  />
                </div>
                <div>
                  <label className="font-medium text-slate-500">الابتكار: {innovation}</label>
                  <input
                    type="range"
                    min="60"
                    max="100"
                    value={innovation}
                    onChange={(e) => setInnovation(Number(e.target.value))}
                    className="w-full mt-1 accent-emerald-600"
                  />
                </div>
              </div>

              <div>
                <label className="font-medium text-slate-500">نقاط القوة (مفصولة بفاصلة):</label>
                <input
                  type="text"
                  value={strengths}
                  onChange={(e) => setStrengths(e.target.value)}
                  className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>

              <div>
                <label className="font-medium text-slate-500">فرص التطوير (مفصولة بفاصلة):</label>
                <input
                  type="text"
                  value={improvements}
                  onChange={(e) => setImprovements(e.target.value)}
                  className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>

              <div className="flex items-center justify-between pt-3 border-t">
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 text-white rounded-xl font-bold"
                >
                  حفظ واعتماد التقييم
                </button>
                <button
                  type="button"
                  onClick={() => setShowNewModal(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
