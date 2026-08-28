import React, { useState } from 'react';
import {
  ScrollText,
  Plus,
  Search,
  Printer,
  Calendar,
  Award,
  CheckCircle2,
  FileCheck,
  Building,
  Shield,
  Trash2
} from 'lucide-react';
import { Decree, OrganizationSettings } from '../../types';
import { getTodayHijri } from '../../utils/helpers';

interface DecreesViewProps {
  settings: OrganizationSettings;
  decrees: Decree[];
  onSaveDecree: (decree: Decree) => void;
  onDeleteDecree: (id: string) => void;
}

export const DecreesView: React.FC<DecreesViewProps> = ({
  settings,
  decrees,
  onSaveDecree,
  onDeleteDecree
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDecree, setSelectedDecree] = useState<Decree | null>(decrees[0] || null);
  const [showNewModal, setShowNewModal] = useState(false);

  // New Decree State
  const [newTitle, setNewTitle] = useState('');
  const [newType, setNewType] = useState<'administrative_order' | 'circular' | 'royal_decree' | 'regulation'>('administrative_order');
  const [newContent, setNewContent] = useState('');
  const [newAudience, setNewAudience] = useState('كافة القطاعات والإدارات المعنية');

  const filtered = decrees.filter((d) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        d.decreeNumber.toLowerCase().includes(q) ||
        d.title.toLowerCase().includes(q) ||
        d.content.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleCreateDecree = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newContent) return;

    const created: Decree = {
      id: `dec-${Date.now()}`,
      decreeNumber: `ق/ديوان-١٤٤٨/${Math.floor(Math.random() * 90 + 10)}`,
      title: newTitle,
      type: newType,
      issuedDate: new Date().toISOString().split('T')[0],
      hijriDate: getTodayHijri(),
      effectiveDate: new Date().toISOString().split('T')[0],
      targetAudience: newAudience,
      content: newContent,
      signatory: settings.defaultSignatory,
      status: 'active',
      priority: 'high'
    };

    onSaveDecree(created);
    setSelectedDecree(created);
    setShowNewModal(false);
    setNewTitle('');
    setNewContent('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-cairo font-bold text-xl text-slate-900 dark:text-white flex items-center gap-2">
            <ScrollText className="w-6 h-6 text-emerald-600" />
            سجل القرارات والمراسيم والتعاميم الديوانية
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            الأرشيف المعتمد للقرارات الإدارية والتعاميم واللوائح التنظيمية النافذة
          </p>
        </div>

        <button
          onClick={() => setShowNewModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs md:text-sm font-bold shadow-md transition-all"
        >
          <Plus className="w-4 h-4" />
          إصدار قرار / تعميم جديد
        </button>
      </div>

      {/* Search */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="بحث برقم القرار، العنوان، أو نصوص اللوائح..."
            className="w-full pl-4 pr-10 py-2 text-xs md:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
          />
        </div>
      </div>

      {/* 2-Columns: List (5 Cols) and Viewer (7 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Decrees List */}
        <div className="lg:col-span-5 space-y-3">
          {filtered.map((dec) => {
            const isSelected = selectedDecree?.id === dec.id;
            return (
              <div
                key={dec.id}
                onClick={() => setSelectedDecree(dec)}
                className={`cursor-pointer p-4 rounded-2xl border transition-all space-y-2 ${
                  isSelected
                    ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-500 shadow-md ring-1 ring-emerald-500/40'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                    {dec.decreeNumber}
                  </span>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    نافذ وساري
                  </span>
                </div>
                <h3 className="font-cairo font-bold text-sm text-slate-900 dark:text-white line-clamp-2">
                  {dec.title}
                </h3>
                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <span>تاريخ الصدور: {dec.hijriDate || dec.issuedDate}</span>
                  <span className="text-emerald-700 font-semibold">{dec.signatory}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Decree Sheet Viewer */}
        <div className="lg:col-span-7">
          {selectedDecree ? (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    {selectedDecree.decreeNumber}
                  </span>
                  <h3 className="font-cairo font-bold text-base text-slate-900 dark:text-white mt-1">
                    {selectedDecree.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => window.print()}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center gap-1"
                  >
                    <Printer className="w-4 h-4" />
                    <span>طباعة القرار</span>
                  </button>
                  <button
                    onClick={() => onDeleteDecree(selectedDecree.id)}
                    className="p-2 rounded-xl text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Meta Box */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-xl text-xs">
                <div>
                  <span className="text-slate-400">تاريخ الصدور:</span>
                  <div className="font-bold text-slate-800 dark:text-slate-200 mt-0.5">
                    {selectedDecree.hijriDate}
                  </div>
                </div>
                <div>
                  <span className="text-slate-400">تاريخ النفاذ:</span>
                  <div className="font-bold text-slate-800 dark:text-slate-200 mt-0.5">
                    {selectedDecree.effectiveDate}
                  </div>
                </div>
                <div>
                  <span className="text-slate-400">الفئة الموجه إليها:</span>
                  <div className="font-bold text-slate-800 dark:text-slate-200 mt-0.5">
                    {selectedDecree.targetAudience}
                  </div>
                </div>
              </div>

              {/* Decree Content */}
              <div className="space-y-2">
                <div className="font-amiri font-bold text-center text-base text-emerald-950 dark:text-emerald-300">
                  بِسْمِ اللَّـهِ الرَّحْمَـٰنِ الرَّحِيمِ
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-700 text-sm md:text-base leading-loose font-amiri text-slate-900 dark:text-slate-100 whitespace-pre-line text-justify">
                  {selectedDecree.content}
                </div>
              </div>

              {/* Signatory Box */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="text-xs text-slate-400">
                  نسخة معتمدة ومحفوظة بالأرشيف الرقمي للديوان
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-slate-500">المصادق والمعتمد:</div>
                  <div className="font-cairo font-bold text-sm text-slate-900 dark:text-white mt-1">
                    {selectedDecree.signatory}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-12 text-center rounded-2xl bg-white dark:bg-slate-900 border border-dashed text-slate-400">
              اختر قراراً لعرض كامل نصه وبياناته
            </div>
          )}
        </div>
      </div>

      {/* New Decree Modal */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
          <div className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <h3 className="font-cairo font-bold text-base text-slate-900 dark:text-white">
              إصدار قرار إداري أو تعميم رسمي
            </h3>

            <form onSubmit={handleCreateDecree} className="space-y-3 text-xs">
              <div>
                <label className="font-medium text-slate-500">عنوان القرار / التعميم:</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="مثال: قرار بتشكيل لجنة الحوكمة والتحول الرقمي..."
                  required
                  className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-medium text-slate-500">النوع:</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as any)}
                    className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  >
                    <option value="administrative_order">قرار إداري</option>
                    <option value="circular">تعميم إداري</option>
                    <option value="royal_decree">مرسوم ديواني</option>
                    <option value="regulation">لائحة تنظيمية</option>
                  </select>
                </div>
                <div>
                  <label className="font-medium text-slate-500">الفئة المستهدفة:</label>
                  <input
                    type="text"
                    value={newAudience}
                    onChange={(e) => setNewAudience(e.target.value)}
                    className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="font-medium text-slate-500">نص القرار والحيثيات:</label>
                <textarea
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="بناءً على الصلاحيات المخولة لنا نظاماً، تقرر ما يلي: أولاً: ... ثانياً: ..."
                  rows={6}
                  required
                  className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl font-amiri text-sm"
                />
              </div>

              <div className="flex items-center justify-between pt-3 border-t">
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 text-white rounded-xl font-bold"
                >
                  اعتماد ونشر القرار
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
