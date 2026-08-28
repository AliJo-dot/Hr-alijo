import React, { useState } from 'react';
import {
  Settings,
  Building,
  Save,
  RotateCcw,
  Download,
  Upload,
  ShieldCheck,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import { OrganizationSettings } from '../../types';
import { storage } from '../../utils/storage';

interface SettingsViewProps {
  settings: OrganizationSettings;
  onUpdateSettings: (newSettings: OrganizationSettings) => void;
  onResetAllData: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  onUpdateSettings,
  onResetAllData
}) => {
  const [formState, setFormState] = useState<OrganizationSettings>(settings);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings(formState);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleExportBackup = () => {
    const data = JSON.stringify(storage.exportAllData(), null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `diwan_backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const content = event.target?.result as string;
        const parsed = JSON.parse(content);
        const ok = storage.importAllData(parsed);
        if (ok) {
          alert('تم استيراد النسخة الاحتياطية بنجاح!');
          window.location.reload();
        } else {
          alert('فشل استيراد النسخة، يرجى التأكد من صحة الملف.');
        }
      } catch (err) {
        alert('الملف غير صالح.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div>
        <h2 className="font-cairo font-bold text-xl text-slate-900 dark:text-white flex items-center gap-2">
          <Settings className="w-6 h-6 text-emerald-600" />
          إعدادات المنظومة وهوية الديوان
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          تخصيص بيانات الترويسة الرسمية، المعتمدين، الأختام الرقمية، والنسخ الاحتياطي
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Organization Information Box */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="font-cairo font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <Building className="w-5 h-5 text-emerald-600" />
            الهوية الرسمية والترويسة الحكومية
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="font-medium text-slate-500">اسم الدولة:</label>
              <input
                type="text"
                value={formState.countryName}
                onChange={(e) => setFormState({ ...formState, countryName: e.target.value })}
                required
                className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
              />
            </div>

            <div>
              <label className="font-medium text-slate-500">اسم المنظمة / الوزارة:</label>
              <input
                type="text"
                value={formState.organizationName}
                onChange={(e) => setFormState({ ...formState, organizationName: e.target.value })}
                required
                className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
              />
            </div>

            <div>
              <label className="font-medium text-slate-500">مسمى الديوان:</label>
              <input
                type="text"
                value={formState.diwanTitle}
                onChange={(e) => setFormState({ ...formState, diwanTitle: e.target.value })}
                required
                className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
              />
            </div>

            <div>
              <label className="font-medium text-slate-500">العملة الرسمية:</label>
              <input
                type="text"
                value={formState.currency}
                onChange={(e) => setFormState({ ...formState, currency: e.target.value })}
                required
                className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
              />
            </div>
          </div>
        </div>

        {/* Signatory and Seal Settings */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="font-cairo font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            الموقّع المعتمد والأختام الرقمية
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="font-medium text-slate-500">الموقّع المعتمد الافتراضي:</label>
              <input
                type="text"
                value={formState.defaultSignatory}
                onChange={(e) => setFormState({ ...formState, defaultSignatory: e.target.value })}
                required
                className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
              />
            </div>

            <div>
              <label className="font-medium text-slate-500">المسمى والصفة الرسمية للموقّع:</label>
              <input
                type="text"
                value={formState.signatoryTitle}
                onChange={(e) => setFormState({ ...formState, signatoryTitle: e.target.value })}
                required
                className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
              />
            </div>

            <div>
              <label className="font-medium text-slate-500">النص المعتمد داخل الختم الرسمي:</label>
              <input
                type="text"
                value={formState.sealText}
                onChange={(e) => setFormState({ ...formState, sealText: e.target.value })}
                required
                className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
              />
            </div>

            <div>
              <label className="font-medium text-slate-500">رقم الاتصال للاستعلامات:</label>
              <input
                type="text"
                value={formState.contactPhone}
                onChange={(e) => setFormState({ ...formState, contactPhone: e.target.value })}
                className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-mono"
              />
            </div>
          </div>
        </div>

        {/* Save button */}
        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-bold text-xs md:text-sm shadow-md transition-all flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>{savedSuccess ? 'تم حفظ التعديلات بنجاح!' : 'حفظ إعدادات المنظومة'}</span>
          </button>
        </div>
      </form>

      {/* Backup and Data Maintenance Section */}
      <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-4">
        <h3 className="font-cairo font-bold text-sm text-slate-900 dark:text-white">
          النسخ الاحتياطي وإدارة البيانات المحلية
        </h3>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleExportBackup}
            className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 hover:bg-slate-100"
          >
            <Download className="w-4 h-4 text-emerald-600" />
            تصدير نسخة احتياطية JSON
          </button>

          <label className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 hover:bg-slate-100 cursor-pointer">
            <Upload className="w-4 h-4 text-blue-600" />
            <span>استيراد نسخة احتياطية JSON</span>
            <input type="file" accept=".json" onChange={handleImportBackup} className="hidden" />
          </label>

          <button
            type="button"
            onClick={onResetAllData}
            className="px-4 py-2 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-xl text-xs font-bold text-rose-700 dark:text-rose-300 flex items-center gap-1.5 hover:bg-rose-100"
          >
            <RotateCcw className="w-4 h-4" />
            إعادة ضبط البيانات الافتراضية
          </button>
        </div>
      </div>
    </div>
  );
};
