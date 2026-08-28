import React, { useState } from 'react';
import {
  FileSignature,
  Sparkles,
  Printer,
  Save,
  QrCode,
  Shield,
  Send,
  Building,
  RefreshCw,
  Copy,
  Check,
  Award,
  Calendar,
  Layers
} from 'lucide-react';
import { OrganizationSettings, DiwanTransaction } from '../../types';
import { getTodayHijri, getTodayGregorian, generateRefNumber } from '../../utils/helpers';

interface OfficialLetterStudioProps {
  settings: OrganizationSettings;
  onSaveToTransactions: (tx: DiwanTransaction) => void;
}

export const OfficialLetterStudio: React.FC<OfficialLetterStudioProps> = ({
  settings,
  onSaveToTransactions
}) => {
  const [docType, setDocType] = useState<'letter' | 'decision' | 'circular' | 'response'>('letter');
  const [recipient, setRecipient] = useState('أصحاب المعالي والسعادة / الموقرين');
  const [subject, setSubject] = useState('بشأن تنظيم وتطوير سير المعاملات الإدارية بالديوان');
  const [refNumber, setRefNumber] = useState(generateRefNumber('outgoing'));
  const [hijriDate, setHijriDate] = useState(getTodayHijri());
  const [gregorianDate, setGregorianDate] = useState(new Date().toISOString().split('T')[0]);
  const [attachmentsText, setAttachmentsText] = useState('مرفق جدول المعايير واللوائح');
  const [signatoryName, setSignatoryName] = useState(settings.defaultSignatory);
  const [signatoryTitle, setSignatoryTitle] = useState(settings.signatoryTitle);
  const [department, setDepartment] = useState('رئاسة الديوان');
  const [includeSeal, setIncludeSeal] = useState(true);
  const [includeQr, setIncludeQr] = useState(true);

  // Letter Body
  const [bodyText, setBodyText] = useState(
    `السلام عليكم ورحمة الله وبركاته،،،\n\nإشارة إلى التوجيهات الكريمة بشأن تطوير كفاءة الأداء الإداري والتحول الرقمي الشامل لجميع المراسلات الصادرة والواردة بالديوان العام؛\n\nنود إحاطة سعادتكم باعتماد المنظومة الرقمية الموحدة وتفعيل الربط الإلكتروني المباشر لخدمة الكوادر وتسهيل معاملات المراجعين والمواطنين، اعتباراً من غرة الشهر القادم.\n\nنأمل من سعادتكم التكرم بالإيعاز للمختصين لديكم بالاطلاع وموافقتنا بالمرشحين لحضور ورشة العمل التعريفية.\n\nشاكرين ومقدرين لكم حسن التعاون المستمر والدائم.\n\nوتفضلوا بقبول فائق التحية والاحترام والتقدير،،،`
  );

  // AI Prompting
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiTone, setAiTone] = useState('رسمي ديواني رفيع');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Trigger Gemini AI generation via server endpoint
  const handleGenerateWithAi = async () => {
    if (!aiPrompt.trim() && !subject.trim()) return;
    setIsAiLoading(true);
    try {
      const response = await fetch('/api/ai/draft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: docType,
          subject,
          recipient,
          prompt: aiPrompt || subject,
          tone: aiTone
        })
      });
      const data = await response.json();
      if (data.text) {
        setBodyText(data.text);
      }
    } catch (e) {
      console.error('AI draft failed:', e);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleSaveAsTransaction = () => {
    const newTx: DiwanTransaction = {
      id: `tx-${Date.now()}`,
      refNumber,
      type: 'outgoing',
      subject,
      senderOrRecipient: recipient,
      department,
      priority: 'normal',
      status: 'completed',
      date: gregorianDate,
      hijriDate,
      description: subject,
      letterBody: bodyText,
      attachmentsCount: attachmentsText ? 1 : 0,
      tags: ['صادر رسمي', docType],
      referrals: [],
      officialSeal: includeSeal,
      signatory: signatoryName,
      category: 'خطابات رسمية'
    };

    onSaveToTransactions(newTx);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(bodyText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-cairo font-bold text-xl text-slate-900 dark:text-white flex items-center gap-2">
            <FileSignature className="w-6 h-6 text-emerald-600" />
            صائغ ومطبوعات الخطابات والقرارات الرسمية
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            صياغة الخطابات والمذكرات بالترويسة المعتمدة والأختام الرقمية والطباعة A4
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs md:text-sm font-bold shadow-md transition-all"
          >
            <Printer className="w-4 h-4" />
            طباعة الوثيقة الرسمية
          </button>
          <button
            onClick={handleSaveAsTransaction}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs md:text-sm font-bold shadow-md transition-all"
          >
            <Save className="w-4 h-4" />
            {savedSuccess ? 'تم الحفظ في الصادر!' : 'حفظ في الصادر العام'}
          </button>
        </div>
      </div>

      {/* 2-Columns Studio: Left Configuration & AI, Right Live A4 Sheet Preview */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Left Column: Form & AI Assistant Tools (5 Cols) */}
        <div className="xl:col-span-5 space-y-4 no-print">
          {/* Document Type Selector */}
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-200">نوع الوثيقة الرسمية:</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'letter', label: 'خطاب رسمي' },
                { id: 'decision', label: 'قرار ديواني' },
                { id: 'circular', label: 'تعميم إداري' },
                { id: 'response', label: 'رد على استدعاء' }
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setDocType(t.id as any)}
                  className={`py-2 px-2 rounded-xl text-xs font-bold transition-all ${
                    docType === t.id
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Main Form Fields */}
            <div className="space-y-3 pt-2">
              <div>
                <label className="text-xs font-medium text-slate-500">الجهة / الموجه إليه:</label>
                <input
                  type="text"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  className="w-full mt-1 p-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-slate-500">الموضوع:</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full mt-1 p-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-medium text-slate-500">رقم الصادر:</label>
                  <input
                    type="text"
                    value={refNumber}
                    onChange={(e) => setRefNumber(e.target.value)}
                    className="w-full mt-1 p-2 font-mono text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500">المرفقات:</label>
                  <input
                    type="text"
                    value={attachmentsText}
                    onChange={(e) => setAttachmentsText(e.target.value)}
                    placeholder="بدون مرفقات"
                    className="w-full mt-1 p-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-medium text-slate-500">اسم الموقِّع المعتمد:</label>
                  <input
                    type="text"
                    value={signatoryName}
                    onChange={(e) => setSignatoryName(e.target.value)}
                    className="w-full mt-1 p-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500">صفة الموقِّع:</label>
                  <input
                    type="text"
                    value={signatoryTitle}
                    onChange={(e) => setSignatoryTitle(e.target.value)}
                    className="w-full mt-1 p-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                  />
                </div>
              </div>

              {/* Toggles for Seal & QR */}
              <div className="flex items-center gap-4 pt-2">
                <label className="flex items-center gap-2 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeSeal}
                    onChange={(e) => setIncludeSeal(e.target.checked)}
                    className="rounded text-emerald-600 focus:ring-emerald-500"
                  />
                  <span>إظهار الختم الرسمي الذهبي</span>
                </label>
                <label className="flex items-center gap-2 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeQr}
                    onChange={(e) => setIncludeQr(e.target.checked)}
                    className="rounded text-emerald-600 focus:ring-emerald-500"
                  />
                  <span>رمز التحقق الرقمي QR</span>
                </label>
              </div>
            </div>
          </div>

          {/* AI Drafting Assistant Box */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-950/20 via-slate-900 to-slate-950 border border-emerald-800/40 text-white shadow-md space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-amber-300 text-xs font-bold">
                <Sparkles className="w-4 h-4 animate-pulse" />
                <span>المساعد الذكي للصياغة الإدارية والبلاغة</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Gemini 3.7
              </span>
            </div>

            <textarea
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="اكتب فكرة الخطاب، البنود المطلوبة، أو التوجيهات وسيقوم المساعد بصياغتها بأسلوب ديواني رفيع..."
              rows={3}
              className="w-full p-2.5 text-xs rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder-slate-400 focus:ring-2 focus:ring-emerald-500"
            />

            <div className="flex items-center justify-between gap-2">
              <select
                value={aiTone}
                onChange={(e) => setAiTone(e.target.value)}
                className="text-xs p-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-200"
              >
                <option value="رسمي ديواني رفيع">نبرة: رسمية ديوانية رفيعة</option>
                <option value="قرار إداري ملزم">نبرة: قرار إداري ملزم</option>
                <option value="تعميم تنظيمي عاجل">نبرة: تعميم تنظيمي</option>
                <option value="رد لطيف على مراجع">نبرة: رد دبلوماسي على مراجع</option>
              </select>

              <button
                onClick={handleGenerateWithAi}
                disabled={isAiLoading}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-all disabled:opacity-50"
              >
                <Sparkles className="w-3.5 h-3.5" />
                {isAiLoading ? 'جاري الصياغة...' : 'توليد الصياغة الآن'}
              </button>
            </div>
          </div>

          {/* Editable Text Area for the body */}
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
                محرر نص الخطاب / المذكرة:
              </label>
              <button
                onClick={handleCopyText}
                className="flex items-center gap-1 text-xs text-emerald-600 hover:underline font-semibold"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'تم النسخ' : 'نسخ النص'}
              </button>
            </div>
            <textarea
              value={bodyText}
              onChange={(e) => setBodyText(e.target.value)}
              rows={8}
              className="w-full p-3 text-xs md:text-sm leading-relaxed bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-100 font-amiri"
            />
          </div>
        </div>

        {/* Right Column: High-Fidelity Royal A4 Print Sheet Preview (7 Cols) */}
        <div className="xl:col-span-7">
          <div
            id="official-letter-sheet"
            className="w-full bg-white text-slate-950 p-8 sm:p-12 rounded-2xl shadow-xl border border-slate-300 min-h-[850px] flex flex-col justify-between relative overflow-hidden font-cairo print:p-0 print:border-none print:shadow-none print:rounded-none"
          >
            {/* Top Emblem & Header */}
            <div>
              <div className="flex items-center justify-between border-b-2 border-emerald-800/80 pb-4">
                {/* Right Header Side (RTL) */}
                <div className="text-right space-y-1">
                  <div className="font-bold text-sm text-emerald-900">{settings.countryName}</div>
                  <div className="font-bold text-xs text-slate-800">{settings.organizationName}</div>
                  <div className="text-xs text-slate-600">{department}</div>
                </div>

                {/* Center Royal Crest */}
                <div className="text-center space-y-1 flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full border-2 border-amber-600 bg-amber-50 flex items-center justify-center text-amber-800 shadow-inner">
                    <Building className="w-7 h-7" />
                  </div>
                  <div className="font-amiri font-bold text-sm tracking-wider text-emerald-950">
                    الديوان العام
                  </div>
                </div>

                {/* Left Header Side: Ref, Hijri, Gregorian, Attachments */}
                <div className="text-left space-y-1 text-xs font-mono">
                  <div>
                    <span className="text-slate-500 font-sans ml-1">الرقم:</span>
                    <span className="font-bold text-slate-900">{refNumber}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-sans ml-1">التاريخ:</span>
                    <span className="font-bold text-slate-900">{hijriDate}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-sans ml-1">الموافق:</span>
                    <span className="text-slate-700">{gregorianDate}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-sans ml-1">المرفقات:</span>
                    <span className="text-slate-700 font-sans">{attachmentsText || 'لا يوجد'}</span>
                  </div>
                </div>
              </div>

              {/* Bismillah Header */}
              <div className="text-center my-6">
                <p className="font-amiri text-lg font-bold text-emerald-950 tracking-wide">
                  بِسْمِ اللَّـهِ الرَّحْمَـٰنِ الرَّحِيمِ
                </p>
              </div>

              {/* Recipient Greeting */}
              <div className="space-y-2 mt-4">
                <div className="font-cairo font-bold text-base text-slate-900">
                  {recipient}
                </div>
                <div className="text-xs font-bold text-emerald-900 inline-block border-b border-emerald-900/40 pb-0.5">
                  الموضوع: {subject}
                </div>
              </div>

              {/* Letter Body in Amiri Typography */}
              <div className="mt-6 text-justify text-base leading-loose font-amiri text-slate-900 whitespace-pre-line px-2">
                {bodyText}
              </div>
            </div>

            {/* Bottom Signatory & Seal Section */}
            <div className="mt-12 pt-6 border-t border-slate-200">
              <div className="flex items-end justify-between">
                {/* QR Code and Barcode */}
                {includeQr && (
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-16 bg-slate-50 border border-slate-300 p-1 rounded-lg flex items-center justify-center">
                      <QrCode className="w-14 h-14 text-slate-800" />
                    </div>
                    <div className="text-[10px] text-slate-500 space-y-0.5">
                      <div className="font-bold text-slate-700">وثيقة إلكترونية معتمدة</div>
                      <div>امسح الرمز للتحقق من صحة القيد</div>
                      <div className="font-mono text-emerald-800">{refNumber}</div>
                    </div>
                  </div>
                )}

                {/* Official Golden Seal */}
                {includeSeal && (
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full border-4 border-amber-600/80 bg-amber-50/50 flex flex-col items-center justify-center text-center p-1 shadow-sm rotate-6">
                      <Award className="w-6 h-6 text-amber-700 mb-0.5" />
                      <span className="text-[9px] font-bold text-amber-900 leading-tight">
                        {settings.sealText}
                      </span>
                    </div>
                  </div>
                )}

                {/* Signatory Name and Title */}
                <div className="text-left space-y-1 min-w-[200px]">
                  <div className="text-xs font-bold text-slate-600">{signatoryTitle}</div>
                  <div className="font-cairo font-bold text-sm text-slate-900 mt-2">
                    {signatoryName}
                  </div>
                  <div className="font-amiri text-xs text-emerald-800 italic pt-1">
                    [تم الاعتماد والتوقيع الرقمي]
                  </div>
                </div>
              </div>

              {/* Bottom Footer Note */}
              <div className="mt-8 text-center text-[10px] text-slate-400 border-t border-slate-100 pt-2 font-mono flex items-center justify-between">
                <span>{settings.organizationName} - الأمانة العامة</span>
                <span>صفحة ١ من ١</span>
                <span>هاتف: {settings.contactPhone}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
