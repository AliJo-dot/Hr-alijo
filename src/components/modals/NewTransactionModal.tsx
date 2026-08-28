import React, { useState } from 'react';
import { X, Inbox, Send, Building, Tag, FileText, AlertTriangle, Shield } from 'lucide-react';
import { DiwanTransaction, OrganizationSettings } from '../../types';
import { generateRefNumber, getTodayHijri } from '../../utils/helpers';

interface NewTransactionModalProps {
  settings: OrganizationSettings;
  isOpen: boolean;
  onClose: () => void;
  onSave: (tx: DiwanTransaction) => void;
}

export const NewTransactionModal: React.FC<NewTransactionModalProps> = ({
  settings,
  isOpen,
  onClose,
  onSave
}) => {
  if (!isOpen) return null;

  const [type, setType] = useState<'incoming' | 'outgoing' | 'internal'>('incoming');
  const [refNumber, setRefNumber] = useState(generateRefNumber('incoming'));
  const [subject, setSubject] = useState('');
  const [senderOrRecipient, setSenderOrRecipient] = useState('');
  const [department, setDepartment] = useState('رئاسة الديوان');
  const [priority, setPriority] = useState<'normal' | 'urgent' | 'immediate' | 'top_secret'>('normal');
  const [description, setDescription] = useState('');
  const [letterBody, setLetterBody] = useState('');
  const [attachmentsCount, setAttachmentsCount] = useState(1);
  const [category, setCategory] = useState('مراسلات عامة');

  const departments = [
    'رئاسة الديوان',
    'الموارد البشرية',
    'الشؤون القانونية',
    'تقنية المعلومات',
    'الاتصالات الإدارية',
    'شؤون المراجعين',
    'الشؤون المالية'
  ];

  const handleTypeChange = (newType: 'incoming' | 'outgoing' | 'internal') => {
    setType(newType);
    setRefNumber(generateRefNumber(newType));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !senderOrRecipient) return;

    const newTx: DiwanTransaction = {
      id: `tx-${Date.now()}`,
      refNumber,
      type,
      subject,
      senderOrRecipient,
      department,
      priority,
      status: 'pending',
      date: new Date().toISOString().split('T')[0],
      hijriDate: getTodayHijri(),
      description,
      letterBody,
      attachmentsCount: Number(attachmentsCount),
      tags: [category, priority === 'top_secret' ? 'سري' : ''],
      referrals: [],
      officialSeal: true,
      signatory: settings.defaultSignatory,
      category
    };

    onSave(newTx);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
      <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
              <Inbox className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-cairo font-bold text-base text-slate-900 dark:text-white">
                قيد معاملة رسمية جديدة
              </h3>
              <p className="text-xs text-slate-500">
                تسجيل المعاملات الواردة والصادرة بالاتصالات الإدارية
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-full text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {/* Type Selector */}
          <div>
            <label className="font-medium text-slate-500">نوع القيد والمراسلة:</label>
            <div className="grid grid-cols-3 gap-2 mt-1.5">
              {[
                { id: 'incoming', label: 'معاملة واردة' },
                { id: 'outgoing', label: 'معاملة صادرة' },
                { id: 'internal', label: 'مذكرة داخلية' }
              ].map((t) => (
                <button
                  type="button"
                  key={t.id}
                  onClick={() => handleTypeChange(t.id as any)}
                  className={`py-2 px-3 rounded-xl font-bold transition-all ${
                    type === t.id
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-medium text-slate-500">رقم القيد الآلي:</label>
              <input
                type="text"
                value={refNumber}
                onChange={(e) => setRefNumber(e.target.value)}
                required
                className="w-full mt-1 p-2.5 font-mono font-bold bg-slate-50 dark:bg-slate-800 border rounded-xl"
              />
            </div>

            <div>
              <label className="font-medium text-slate-500">
                {type === 'incoming' ? 'الجهة المورِّدة (المرسل):' : 'الجهة الموجه إليها (المستلم):'}
              </label>
              <input
                type="text"
                value={senderOrRecipient}
                onChange={(e) => setSenderOrRecipient(e.target.value)}
                placeholder="مثال: وزارة الموارد البشرية، إمارة المنطقة..."
                required
                className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
              />
            </div>
          </div>

          <div>
            <label className="font-medium text-slate-500">موضوع المعاملة:</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="اكتب عنوان وموضوع المعاملة بدقة..."
              required
              className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="font-medium text-slate-500">الإدارة المعنية:</label>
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
              <label className="font-medium text-slate-500">درجة الأولوية والسرية:</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as any)}
                className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
              >
                <option value="normal">عادي</option>
                <option value="urgent">عاجل وهام</option>
                <option value="immediate">فوري وطارئ</option>
                <option value="top_secret">سري للغاية</option>
              </select>
            </div>

            <div>
              <label className="font-medium text-slate-500">عدد المرفقات:</label>
              <input
                type="number"
                min="0"
                value={attachmentsCount}
                onChange={(e) => setAttachmentsCount(Number(e.target.value))}
                className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl font-mono"
              />
            </div>
          </div>

          <div>
            <label className="font-medium text-slate-500">ملخص ومحتوى المعاملة:</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="شرح موجز عن مضمون المعاملة والتوجيه المطلوب..."
              rows={3}
              className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
            />
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="submit"
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold shadow-md transition-all"
            >
              تأكيد قيد المعاملة
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-medium"
            >
              إلغاء
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
