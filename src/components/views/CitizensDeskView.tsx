import React, { useState } from 'react';
import {
  HeartHandshake,
  User,
  Phone,
  Calendar,
  Search,
  Plus,
  Filter,
  CheckCircle,
  Clock,
  Send,
  MessageSquare,
  AlertTriangle,
  Building,
  Printer
} from 'lucide-react';
import { VisitorPetition, OrganizationSettings, PetitionType } from '../../types';
import { getPriorityMeta, getStatusMeta, getTodayHijri } from '../../utils/helpers';

interface CitizensDeskViewProps {
  settings: OrganizationSettings;
  petitions: VisitorPetition[];
  onSavePetition: (petition: VisitorPetition) => void;
}

export const CitizensDeskView: React.FC<CitizensDeskViewProps> = ({
  settings,
  petitions,
  onSavePetition
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPetition, setSelectedPetition] = useState<VisitorPetition | null>(petitions[0] || null);
  const [showNewModal, setShowNewModal] = useState(false);

  // New Petition state
  const [visitorName, setVisitorName] = useState('');
  const [nationalId, setNationalId] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('الرياض');
  const [type, setType] = useState<PetitionType>('petition');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [assignedDept, setAssignedDept] = useState('شؤون المراجعين');

  // Response reply state
  const [replyText, setReplyText] = useState('');

  const filtered = petitions.filter((p) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        p.trackingCode.toLowerCase().includes(q) ||
        p.visitorName.toLowerCase().includes(q) ||
        p.subject.toLowerCase().includes(q) ||
        p.nationalId.includes(q)
      );
    }
    return true;
  });

  const handleCreatePetition = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visitorName || !subject || !description) return;

    const created: VisitorPetition = {
      id: `pet-${Date.now()}`,
      trackingCode: `استدعاء-١٤٤٨/${Math.floor(Math.random() * 900 + 100)}`,
      visitorName,
      nationalId: nationalId || '١١٠٠٠٠٠٠٠٠',
      phone: phone || '0500000000',
      city: city || 'الرياض',
      type,
      subject,
      description,
      date: new Date().toISOString().split('T')[0],
      hijriDate: getTodayHijri(),
      status: 'new',
      assignedToDept: assignedDept,
      priority: 'normal'
    };

    onSavePetition(created);
    setSelectedPetition(created);
    setShowNewModal(false);
    setVisitorName('');
    setSubject('');
    setDescription('');
  };

  const handleAddOfficialResponse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPetition || !replyText.trim()) return;

    const updated: VisitorPetition = {
      ...selectedPetition,
      status: 'resolved',
      officialReply: replyText
    };

    onSavePetition(updated);
    setSelectedPetition(updated);
    setReplyText('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-cairo font-bold text-xl text-slate-900 dark:text-white flex items-center gap-2">
            <HeartHandshake className="w-6 h-6 text-emerald-600" />
            شؤون المراجعين والمظالم والاستدعاءات
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            استقبال طلبات المواطنين والمراجعين، معالجة الاستدعاءات والعرائض، والردود الرسمية
          </p>
        </div>

        <button
          onClick={() => setShowNewModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs md:text-sm font-bold shadow-md transition-all"
        >
          <Plus className="w-4 h-4" />
          تسجيل استدعاء / طلب مراجع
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
            placeholder="بحث برقم الاستدعاء، اسم المراجع، رقم الهوية، أو موضوع الطلب..."
            className="w-full pl-4 pr-10 py-2 text-xs md:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
          />
        </div>
      </div>

      {/* 2-Cols: List & Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Petitions List (5 Cols) */}
        <div className="lg:col-span-5 space-y-3">
          {filtered.map((pet) => {
            const isSelected = selectedPetition?.id === pet.id;
            const statusMeta = getStatusMeta(pet.status);

            return (
              <div
                key={pet.id}
                onClick={() => setSelectedPetition(pet)}
                className={`cursor-pointer p-4 rounded-2xl border transition-all space-y-2.5 ${
                  isSelected
                    ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-500 shadow-md ring-1 ring-emerald-500/40'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                    {pet.trackingCode}
                  </span>
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${statusMeta.badgeClass}`}>
                    {statusMeta.label}
                  </span>
                </div>

                <div>
                  <h3 className="font-cairo font-bold text-sm text-slate-900 dark:text-white line-clamp-1">
                    {pet.subject}
                  </h3>
                  <div className="text-xs text-slate-500 mt-0.5">
                    المراجع: <span className="font-bold text-slate-700 dark:text-slate-300">{pet.visitorName}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <span>تاريخ التقديم: {pet.date}</span>
                  <span className="text-purple-600 font-semibold">{pet.assignedToDept}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Petition Detail & Response Desk (7 Cols) */}
        <div className="lg:col-span-7">
          {selectedPetition ? (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    {selectedPetition.trackingCode}
                  </span>
                  <h3 className="font-cairo font-bold text-base text-slate-900 dark:text-white mt-0.5">
                    {selectedPetition.subject}
                  </h3>
                </div>

                <button
                  onClick={() => window.print()}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center gap-1"
                >
                  <Printer className="w-4 h-4" />
                  <span>طباعة الاستدعاء</span>
                </button>
              </div>

              {/* Citizen Details */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 dark:bg-slate-800/50 p-3.5 rounded-xl text-xs">
                <div>
                  <span className="text-slate-400">اسم المراجع:</span>
                  <div className="font-bold text-slate-900 dark:text-white mt-0.5">
                    {selectedPetition.visitorName}
                  </div>
                </div>
                <div>
                  <span className="text-slate-400">الهوية الوطنية:</span>
                  <div className="font-mono font-bold text-slate-900 dark:text-white mt-0.5">
                    {selectedPetition.nationalId}
                  </div>
                </div>
                <div>
                  <span className="text-slate-400">رقم الاتصال:</span>
                  <div className="font-mono text-slate-900 dark:text-white mt-0.5">
                    {selectedPetition.phone}
                  </div>
                </div>
                <div>
                  <span className="text-slate-400">المدينة:</span>
                  <div className="font-bold text-slate-900 dark:text-white mt-0.5">
                    {selectedPetition.city}
                  </div>
                </div>
              </div>

              {/* Details of Petition */}
              <div className="space-y-1.5 text-xs">
                <span className="font-bold text-slate-700 dark:text-slate-300">
                  شرح الطلب ومضمون الاستدعاء:
                </span>
                <p className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl leading-relaxed text-slate-800 dark:text-slate-200 text-sm">
                  {selectedPetition.description}
                </p>
              </div>

              {/* Official Response Box */}
              {selectedPetition.officialReply ? (
                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-emerald-900 dark:text-emerald-300 flex items-center gap-1.5">
                      <CheckCircle className="w-4 h-4" />
                      الرد والقرار الرسمي المعتمد:
                    </span>
                    <span className="text-slate-400">{selectedPetition.hijriDate}</span>
                  </div>
                  <p className="text-slate-800 dark:text-slate-200 leading-relaxed font-amiri text-sm">
                    {selectedPetition.officialReply}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleAddOfficialResponse} className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    صياغة الرد الرسمي أو التوجيه الديواني للمراجع:
                  </label>
                  <textarea
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="اكتب التوجيه أو الرد الرسمي الموجه لصاحب الاستدعاء..."
                    rows={3}
                    required
                    className="w-full p-2.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                  />
                  <button
                    type="submit"
                    className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold"
                  >
                    اعتماد الرد وإغلاق الاستدعاء
                  </button>
                </form>
              )}
            </div>
          ) : (
            <div className="p-12 text-center rounded-2xl bg-white dark:bg-slate-900 border border-dashed text-slate-400">
              اختر استدعاء لمراجعة بياناته وإصدار الرد الرسمي
            </div>
          )}
        </div>
      </div>

      {/* New Petition Modal */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <h3 className="font-cairo font-bold text-base text-slate-900 dark:text-white">
              تسجيل استدعاء أو طلب مراجع جديد
            </h3>

            <form onSubmit={handleCreatePetition} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-medium text-slate-500">اسم المراجع الكامل:</label>
                  <input
                    type="text"
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                    required
                    className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-medium text-slate-500">رقم الهوية الوطنية:</label>
                  <input
                    type="text"
                    value={nationalId}
                    onChange={(e) => setNationalId(e.target.value)}
                    className="w-full mt-1 p-2 font-mono bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="font-medium text-slate-500">رقم الهاتف:</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full mt-1 p-2 font-mono bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-medium text-slate-500">المدينة:</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-medium text-slate-500">نوع الاستدعاء:</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as any)}
                    className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  >
                    <option value="petition">طلب خدمة ديوانية</option>
                    <option value="complaint">تظلم / شكوى</option>
                    <option value="meeting_request">طلب مقابلة معالي الرئيس</option>
                    <option value="recommendation">مقترح وتوصية تطويرية</option>
                    <option value="aid_request">طلب إعانة ومساعدة</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-medium text-slate-500">موضوع الاستدعاء:</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                  className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>

              <div>
                <label className="font-medium text-slate-500">شرح وتفاصيل الطلب:</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  required
                  className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>

              <div className="flex items-center justify-between pt-3 border-t">
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 text-white rounded-xl font-bold"
                >
                  قيد الاستدعاء بالمنظومة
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
