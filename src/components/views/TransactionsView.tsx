import React, { useState } from 'react';
import {
  Inbox,
  Send,
  FileText,
  Search,
  Filter,
  Plus,
  ArrowUpDown,
  Tag,
  Paperclip,
  Share2,
  Printer,
  Calendar,
  CheckCircle2,
  Clock,
  Building,
  User,
  ShieldCheck,
  AlertTriangle,
  QrCode,
  FileSignature,
  Trash2,
  Edit,
  ExternalLink
} from 'lucide-react';
import { DiwanTransaction, Referral, OrganizationSettings } from '../../types';
import { formatNumber, getPriorityMeta, getStatusMeta } from '../../utils/helpers';

interface TransactionsViewProps {
  settings: OrganizationSettings;
  transactions: DiwanTransaction[];
  onSaveTransaction: (tx: DiwanTransaction) => void;
  onDeleteTransaction: (id: string) => void;
  onOpenNewTransaction: () => void;
  onSelectForPrint: (tx: DiwanTransaction) => void;
  selectedTxFromProps?: DiwanTransaction | null;
}

export const TransactionsView: React.FC<TransactionsViewProps> = ({
  settings,
  transactions,
  onSaveTransaction,
  onDeleteTransaction,
  onOpenNewTransaction,
  onSelectForPrint,
  selectedTxFromProps
}) => {
  const [activeFilterTab, setActiveFilterTab] = useState<'all' | 'incoming' | 'outgoing' | 'internal'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
  const [selectedPriority, setSelectedPriority] = useState<string>('all');
  const [selectedTx, setSelectedTx] = useState<DiwanTransaction | null>(selectedTxFromProps || null);

  // New Referral State
  const [referralDept, setReferralDept] = useState('');
  const [referralUser, setReferralUser] = useState('');
  const [referralInstructions, setReferralInstructions] = useState('');
  const [showReferralForm, setShowReferralForm] = useState(false);

  const departments = ['الكل', 'رئاسة الديوان', 'الموارد البشرية', 'الشؤون القانونية', 'تقنية المعلومات', 'الاتصالات الإدارية', 'شؤون المراجعين', 'الشؤون المالية'];

  // Filter logic
  const filtered = transactions.filter((tx) => {
    if (activeFilterTab !== 'all' && tx.type !== activeFilterTab) return false;
    if (selectedDepartment !== 'all' && tx.department !== selectedDepartment) return false;
    if (selectedPriority !== 'all' && tx.priority !== selectedPriority) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchRef = tx.refNumber.toLowerCase().includes(q);
      const matchSubject = tx.subject.toLowerCase().includes(q);
      const matchSender = tx.senderOrRecipient.toLowerCase().includes(q);
      const matchDesc = tx.description.toLowerCase().includes(q);
      const matchTags = tx.tags.some((t) => t.toLowerCase().includes(q));
      if (!matchRef && !matchSubject && !matchSender && !matchDesc && !matchTags) return false;
    }
    return true;
  });

  const handleAddReferral = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTx || !referralDept || !referralInstructions) return;

    const newRef: Referral = {
      id: `ref-${Date.now()}`,
      department: referralDept,
      assignedTo: referralUser || 'مدير الإدارة',
      date: new Date().toISOString().split('T')[0],
      instructions: referralInstructions,
      status: 'pending'
    };

    const updated: DiwanTransaction = {
      ...selectedTx,
      status: 'referred',
      referrals: [...selectedTx.referrals, newRef]
    };

    onSaveTransaction(updated);
    setSelectedTx(updated);
    setReferralDept('');
    setReferralUser('');
    setReferralInstructions('');
    setShowReferralForm(false);
  };

  const handleToggleReferralStatus = (refId: string) => {
    if (!selectedTx) return;
    const updatedRefs = selectedTx.referrals.map((r) =>
      r.id === refId ? { ...r, status: r.status === 'completed' ? 'pending' : 'completed' } as Referral : r
    );
    const updated: DiwanTransaction = { ...selectedTx, referrals: updatedRefs };
    onSaveTransaction(updated);
    setSelectedTx(updated);
  };

  const handleUpdateStatus = (status: any) => {
    if (!selectedTx) return;
    const updated: DiwanTransaction = { ...selectedTx, status };
    onSaveTransaction(updated);
    setSelectedTx(updated);
  };

  return (
    <div className="space-y-6">
      {/* Header & Main Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-cairo font-bold text-xl text-slate-900 dark:text-white flex items-center gap-2">
            <Inbox className="w-6 h-6 text-emerald-600" />
            مركز المعاملات والوارد والصادر
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            سجل المراسلات الرسمية والاتصالات الإدارية وتتبع مسارات الإحالة
          </p>
        </div>

        <button
          id="btn-register-new-tx"
          onClick={onOpenNewTransaction}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs md:text-sm font-bold shadow-md shadow-emerald-700/20 transition-all hover:scale-105"
        >
          <Plus className="w-4 h-4" />
          قيد معاملة رسمية جديدة
        </button>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Main Types Tabs */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
            <button
              onClick={() => setActiveFilterTab('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeFilterTab === 'all'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              كافة المعاملات ({transactions.length})
            </button>
            <button
              onClick={() => setActiveFilterTab('incoming')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeFilterTab === 'incoming'
                  ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              الوارد العام ({transactions.filter((t) => t.type === 'incoming').length})
            </button>
            <button
              onClick={() => setActiveFilterTab('outgoing')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeFilterTab === 'outgoing'
                  ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              الصادر العام ({transactions.filter((t) => t.type === 'outgoing').length})
            </button>
            <button
              onClick={() => setActiveFilterTab('internal')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeFilterTab === 'internal'
                  ? 'bg-white dark:bg-slate-900 text-purple-700 dark:text-purple-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              المذكرات الداخلية ({transactions.filter((t) => t.type === 'internal').length})
            </button>
          </div>

          {/* Department and Priority Selectors */}
          <div className="flex items-center gap-2 flex-wrap">
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="px-3 py-1.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-emerald-500"
            >
              <option value="all">كافة الإدارات</option>
              {departments.filter((d) => d !== 'الكل').map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>

            <select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="px-3 py-1.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-emerald-500"
            >
              <option value="all">كافة درجات الأولوية</option>
              <option value="immediate">فوري وطارئ</option>
              <option value="urgent">عاجل وهام</option>
              <option value="top_secret">سري للغاية</option>
              <option value="normal">عادي</option>
            </select>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="بحث برقم القيد، الموضوع، اسم الجهة، الكلمات المفتاحية..."
            className="w-full pl-4 pr-10 py-2 text-xs md:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
          />
        </div>
      </div>

      {/* Grid: List (Left) and Detailed Drawer/Panel (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Transactions List (7 Cols) */}
        <div className="lg:col-span-7 space-y-3">
          {filtered.length === 0 ? (
            <div className="p-12 text-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-400">
              <Inbox className="w-12 h-12 mx-auto mb-3 text-slate-300 dark:text-slate-600" />
              <p className="font-cairo font-semibold text-base text-slate-600 dark:text-slate-300">
                لا توجد معاملات مطابقة للبحث
              </p>
              <p className="text-xs text-slate-400 mt-1">جرّب تغيير خيارات التصفية أو قيد معاملة جديدة</p>
            </div>
          ) : (
            filtered.map((tx) => {
              const priority = getPriorityMeta(tx.priority);
              const status = getStatusMeta(tx.status);
              const isSelected = selectedTx?.id === tx.id;

              return (
                <div
                  key={tx.id}
                  onClick={() => setSelectedTx(tx)}
                  className={`cursor-pointer p-4 rounded-2xl border transition-all space-y-3 ${
                    isSelected
                      ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-500 shadow-md ring-1 ring-emerald-500/50'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-sm'
                  }`}
                >
                  {/* Top Bar: Reference Number + Badges */}
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs font-bold text-slate-900 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-lg border border-slate-200 dark:border-slate-700">
                        {tx.refNumber}
                      </span>
                      <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${priority.badgeClass}`}>
                        {priority.label}
                      </span>
                      <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${status.badgeClass}`}>
                        {status.label}
                      </span>
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium">
                        {tx.type === 'incoming' ? 'وارد' : tx.type === 'outgoing' ? 'صادر' : 'داخلي'}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{tx.hijriDate || tx.date}</span>
                    </div>
                  </div>

                  {/* Subject and Description */}
                  <div>
                    <h3 className="font-cairo font-bold text-sm text-slate-900 dark:text-white leading-snug">
                      {tx.subject}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-1 font-light">
                      {tx.description}
                    </p>
                  </div>

                  {/* Bottom Meta */}
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                    <div className="flex items-center gap-1.5">
                      <Building className="w-3.5 h-3.5 text-slate-400" />
                      <span className="truncate max-w-[220px] font-medium text-slate-700 dark:text-slate-300">
                        {tx.senderOrRecipient}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      {tx.attachmentsCount > 0 && (
                        <span className="flex items-center gap-1 text-[11px] text-slate-500">
                          <Paperclip className="w-3 h-3" />
                          {tx.attachmentsCount} مرفقات
                        </span>
                      )}
                      {tx.referrals.length > 0 && (
                        <span className="text-[11px] font-semibold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/40 px-1.5 py-0.5 rounded">
                          {tx.referrals.length} إحالات
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Transaction Detail Panel (5 Cols) */}
        <div className="lg:col-span-5">
          {selectedTx ? (
            <div className="sticky top-20 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm p-5 space-y-5">
              {/* Header */}
              <div className="flex items-start justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    بطاقة المعاملة الرسمية
                  </span>
                  <h3 className="font-mono text-base font-bold text-slate-900 dark:text-white mt-0.5">
                    {selectedTx.refNumber}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onSelectForPrint(selectedTx)}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center gap-1 transition-all"
                    title="طباعة بطاقة المعاملة الرسمية"
                  >
                    <Printer className="w-4 h-4" />
                    <span>طباعة</span>
                  </button>
                  <button
                    onClick={() => onDeleteTransaction(selectedTx.id)}
                    className="p-2 rounded-xl text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors"
                    title="حذف المعاملة"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Status Selector */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  حالة المعاملة الحالية:
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['pending', 'in_progress', 'completed'] as const).map((st) => (
                    <button
                      key={st}
                      onClick={() => handleUpdateStatus(st)}
                      className={`py-1.5 px-2 rounded-lg text-xs font-bold transition-all ${
                        selectedTx.status === st
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                      }`}
                    >
                      {st === 'pending' ? 'بالانتظار' : st === 'in_progress' ? 'قيد الإجراء' : 'منجزة'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Transaction Metadata Summary */}
              <div className="space-y-3 bg-slate-50 dark:bg-slate-800/50 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">الموضوع:</span>
                  <span className="font-bold text-slate-900 dark:text-white text-left max-w-[230px]">
                    {selectedTx.subject}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">
                    {selectedTx.type === 'incoming' ? 'الجهة المورِّدة:' : 'الجهة المستلمة:'}
                  </span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {selectedTx.senderOrRecipient}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">الإدارة المعنية:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {selectedTx.department}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">تاريخ القيد:</span>
                  <span className="font-mono text-slate-800 dark:text-slate-200">
                    {selectedTx.hijriDate} ({selectedTx.date})
                  </span>
                </div>
                {selectedTx.signatory && (
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">الموقِّع / المعتمد:</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {selectedTx.signatory}
                    </span>
                  </div>
                )}
              </div>

              {/* Letter Body or Description */}
              {selectedTx.letterBody && (
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
                    نص الخطاب / المذكرة الرسمية:
                  </label>
                  <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-xs leading-relaxed text-slate-800 dark:text-slate-200 whitespace-pre-line font-amiri text-sm">
                    {selectedTx.letterBody}
                  </div>
                </div>
              )}

              {/* Referrals Section */}
              <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <h4 className="font-cairo font-bold text-xs text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Share2 className="w-3.5 h-3.5 text-purple-600" />
                    مسار الإحالات والتوجيهات ({selectedTx.referrals.length})
                  </h4>
                  <button
                    onClick={() => setShowReferralForm(!showReferralForm)}
                    className="text-xs font-bold text-emerald-600 hover:underline"
                  >
                    {showReferralForm ? 'إلغاء' : '+ إضافة إحالة'}
                  </button>
                </div>

                {/* New Referral Form */}
                {showReferralForm && (
                  <form onSubmit={handleAddReferral} className="p-3 rounded-xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800/60 space-y-2.5">
                    <div className="grid grid-cols-2 gap-2">
                      <select
                        value={referralDept}
                        onChange={(e) => setReferralDept(e.target.value)}
                        required
                        className="w-full text-xs p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                      >
                        <option value="">اختر الإدارة المحال إليها</option>
                        {departments.filter((d) => d !== 'الكل').map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                      <input
                        type="text"
                        value={referralUser}
                        onChange={(e) => setReferralUser(e.target.value)}
                        placeholder="اسم الموظف المختص (اختياري)"
                        className="w-full text-xs p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                      />
                    </div>
                    <textarea
                      value={referralInstructions}
                      onChange={(e) => setReferralInstructions(e.target.value)}
                      placeholder="التوجيهات والتعليمات للإدارة المحال إليها..."
                      required
                      rows={2}
                      className="w-full text-xs p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                    />
                    <button
                      type="submit"
                      className="w-full py-1.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-bold shadow-sm"
                    >
                      تأكيد إحالة المعاملة
                    </button>
                  </form>
                )}

                {/* Referrals List */}
                <div className="space-y-2">
                  {selectedTx.referrals.map((ref) => (
                    <div
                      key={ref.id}
                      className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 space-y-1.5 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-purple-700 dark:text-purple-300">
                          {ref.department} ({ref.assignedTo})
                        </span>
                        <button
                          onClick={() => handleToggleReferralStatus(ref.id)}
                          className={`text-[10px] px-2 py-0.5 rounded-full font-bold transition-all ${
                            ref.status === 'completed'
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                              : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                          }`}
                        >
                          {ref.status === 'completed' ? 'تم الإجراء' : 'قيد التنفيذ'}
                        </button>
                      </div>
                      <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                        {ref.instructions}
                      </p>
                      <div className="text-[10px] text-slate-400">تاريخ الإحالة: {ref.date}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center rounded-2xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 text-slate-400">
              <FileText className="w-10 h-10 mx-auto mb-2 text-slate-300 dark:text-slate-600" />
              <p className="font-semibold text-xs text-slate-500 dark:text-slate-400">
                اختر معاملة من القائمة لعرض كامل التفاصيل ومسار الإحالات والتوجيهات
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
