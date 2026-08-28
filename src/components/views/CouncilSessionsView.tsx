import React, { useState } from 'react';
import {
  Landmark,
  Calendar,
  Clock,
  Users,
  Plus,
  FileCheck2,
  CheckCircle,
  AlertCircle,
  FileText,
  Printer,
  ChevronLeft,
  X
} from 'lucide-react';
import { CouncilSession, OrganizationSettings } from '../../types';

interface CouncilSessionsViewProps {
  settings: OrganizationSettings;
  sessions: CouncilSession[];
  onSaveSession: (session: CouncilSession) => void;
}

export const CouncilSessionsView: React.FC<CouncilSessionsViewProps> = ({
  settings,
  sessions,
  onSaveSession
}) => {
  const [selectedSession, setSelectedSession] = useState<CouncilSession | null>(sessions[0] || null);
  const [showNewModal, setShowNewModal] = useState(false);

  // New Session State
  const [newTitle, setNewTitle] = useState('');
  const [newLocation, setNewLocation] = useState('قاعة الاجتماعات الرئيسية - ديوان الرئاسة');
  const [newTime, setNewTime] = useState('10:00 صباحاً');
  const [newAgenda, setNewAgenda] = useState('');

  const handleCreateSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;

    const items = newAgenda
      .split('\n')
      .filter((line) => line.trim())
      .map((topic, i) => ({
        id: `ag-${i + 1}`,
        topic,
        presenter: 'رئيس الإدارة المعنية',
        durationMin: 20,
        status: 'approved' as const
      }));

    const created: CouncilSession = {
      id: `sess-${Date.now()}`,
      sessionNumber: `جلسة ${sessions.length + 1} - دورة ١٤٤٨`,
      title: newTitle,
      date: new Date().toISOString().split('T')[0],
      hijriDate: '١٥ ربيع الأول ١٤٤٨ هـ',
      time: newTime,
      location: newLocation,
      status: 'upcoming',
      attendees: [
        settings.defaultSignatory,
        'د. فيصل بن عبدالله الراجحي',
        'م. عبدالرحمن بن خالد المنصور',
        'أ. سارة بنت عبدالعزيز التميمي'
      ],
      agendaItems: items.length > 0 ? items : [{ id: 'ag-1', topic: newTitle, presenter: 'الأمانة العامة', durationMin: 30, status: 'approved' }],
      resolutions: [],
      minutesText: `عُقدت الجلسة في موعدها برئاسة ${settings.defaultSignatory} وتمت مناقشة البنود المدرجة على جدول الأعمال.`
    };

    onSaveSession(created);
    setSelectedSession(created);
    setShowNewModal(false);
    setNewTitle('');
    setNewAgenda('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-cairo font-bold text-xl text-slate-900 dark:text-white flex items-center gap-2">
            <Landmark className="w-6 h-6 text-emerald-600" />
            مجلس الديوان وإدارة الجلسات والمحاضر
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            جدولة الجلسات الدورية، اعتماد جداول الأعمال، وتوثيق التوصيات والمحاضر الرسمية
          </p>
        </div>

        <button
          onClick={() => setShowNewModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs md:text-sm font-bold shadow-md transition-all"
        >
          <Plus className="w-4 h-4" />
          دعوة لانعقاد جلسة جديدة
        </button>
      </div>

      {/* Grid: Sessions list and detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sessions (5 Cols) */}
        <div className="lg:col-span-5 space-y-3">
          {sessions.map((sess) => {
            const isSelected = selectedSession?.id === sess.id;
            return (
              <div
                key={sess.id}
                onClick={() => setSelectedSession(sess)}
                className={`cursor-pointer p-4 rounded-2xl border transition-all space-y-2.5 ${
                  isSelected
                    ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-500 shadow-md ring-1 ring-emerald-500/40'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                    {sess.sessionNumber}
                  </span>
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                      sess.status === 'concluded'
                        ? 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    }`}
                  >
                    {sess.status === 'concluded' ? 'منعقدة وموثقة' : 'جلسة قادمة'}
                  </span>
                </div>

                <h3 className="font-cairo font-bold text-sm text-slate-900 dark:text-white">
                  {sess.title}
                </h3>

                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{sess.hijriDate} ({sess.time})</span>
                  </div>
                  <span>{sess.agendaItems.length} بنود</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Session Full Detail (7 Cols) */}
        <div className="lg:col-span-7">
          {selectedSession ? (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    {selectedSession.sessionNumber}
                  </span>
                  <h3 className="font-cairo font-bold text-lg text-slate-900 dark:text-white mt-0.5">
                    {selectedSession.title}
                  </h3>
                  <div className="text-xs text-slate-500 mt-1">
                    المقر: {selectedSession.location}
                  </div>
                </div>

                <button
                  onClick={() => window.print()}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center gap-1"
                >
                  <Printer className="w-4 h-4" />
                  <span>طباعة المحضر</span>
                </button>
              </div>

              {/* Agenda Items */}
              <div className="space-y-3">
                <h4 className="font-cairo font-bold text-sm text-slate-900 dark:text-white">
                  جدول الأعمال المعتمد:
                </h4>
                <div className="space-y-2">
                  {selectedSession.agendaItems.map((item, idx) => (
                    <div
                      key={item.id}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700 flex items-start justify-between gap-3 text-xs"
                    >
                      <div className="flex items-start gap-2">
                        <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-bold flex items-center justify-center text-[10px] shrink-0">
                          {idx + 1}
                        </span>
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white">{item.topic}</div>
                          <div className="text-slate-500 text-[11px] mt-0.5">
                            المتحدث / العارض: {item.presenter}
                          </div>
                        </div>
                      </div>
                      <span className="font-mono text-slate-400">{item.durationMin} دقيقة</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Attendees */}
              <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <h4 className="font-cairo font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-emerald-600" />
                  أعضاء المجلس والحضور:
                </h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {selectedSession.attendees.map((att, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between"
                    >
                      <div>
                        <div className="font-bold text-slate-800 dark:text-slate-200">{att}</div>
                      </div>
                      <CheckCircle className="w-4 h-4 text-emerald-600" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Resolutions */}
              {selectedSession.resolutions.length > 0 && (
                <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <h4 className="font-cairo font-bold text-sm text-slate-900 dark:text-white">
                    القرارات والتوصيات الصادرة عن الجلسة:
                  </h4>
                  <div className="space-y-2">
                    {selectedSession.resolutions.map((res, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 rounded-xl text-xs space-y-1"
                      >
                        <div className="font-bold text-emerald-950 dark:text-emerald-300">
                          توصية {idx + 1}: {res}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="p-12 text-center rounded-2xl bg-white dark:bg-slate-900 border border-dashed text-slate-400">
              اختر جلسة لعرض كامل تفاصيل جدول الأعمال والمحضر
            </div>
          )}
        </div>
      </div>

      {/* New Session Modal */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <h3 className="font-cairo font-bold text-base text-slate-900 dark:text-white">
              جدولة انعقاد جلسة مجلس ديوان
            </h3>

            <form onSubmit={handleCreateSession} className="space-y-3 text-xs">
              <div>
                <label className="font-medium text-slate-500">عنوان الجلسة:</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="مثال: الجلسة الاعتيادية لمناقشة خطة التحول الرقمي..."
                  required
                  className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-medium text-slate-500">وقت الانعقاد:</label>
                  <input
                    type="text"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-medium text-slate-500">المقر والقاعة:</label>
                  <input
                    type="text"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="font-medium text-slate-500">بنود جدول الأعمال (بند في كل سطر):</label>
                <textarea
                  value={newAgenda}
                  onChange={(e) => setNewAgenda(e.target.value)}
                  placeholder="البند الأول: مناقشة الميزانية التقديرية&#10;البند الثاني: مراجعة الهيكل التنظيمي"
                  rows={4}
                  className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>

              <div className="flex items-center justify-between pt-3 border-t">
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 text-white rounded-xl font-bold"
                >
                  اعتماد جدول الجلسة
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
