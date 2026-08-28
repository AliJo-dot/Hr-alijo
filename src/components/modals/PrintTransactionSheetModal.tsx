import React from 'react';
import { X, Printer, QrCode, Building, Award, CheckCircle2 } from 'lucide-react';
import { DiwanTransaction, OrganizationSettings } from '../../types';
import { getPriorityMeta, getStatusMeta } from '../../utils/helpers';

interface PrintTransactionSheetModalProps {
  settings: OrganizationSettings;
  transaction: DiwanTransaction | null;
  isOpen: boolean;
  onClose: () => void;
}

export const PrintTransactionSheetModal: React.FC<PrintTransactionSheetModalProps> = ({
  settings,
  transaction,
  isOpen,
  onClose
}) => {
  if (!isOpen || !transaction) return null;

  const priority = getPriorityMeta(transaction.priority);
  const status = getStatusMeta(transaction.status);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 space-y-6 text-slate-950 max-h-[95vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b pb-3 no-print">
          <div className="font-cairo font-bold text-sm text-slate-900">
            معاينة بطاقة الإحالة والتتبع الرسمية للمعاملة
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-md"
            >
              <Printer className="w-4 h-4" />
              طباعة البطاقة الرسمية
            </button>
            <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-slate-600">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Official Paper Sheet */}
        <div className="border-2 border-slate-800 p-8 rounded-2xl space-y-6 font-cairo bg-white">
          {/* Header */}
          <div className="flex items-center justify-between border-b-2 border-slate-800 pb-4">
            <div className="space-y-0.5 text-right text-xs">
              <div className="font-bold text-slate-900">{settings.countryName}</div>
              <div className="font-bold text-slate-800">{settings.organizationName}</div>
              <div className="text-slate-600">إدارة الاتصالات الإدارية والوارد والصادر</div>
            </div>

            <div className="text-center space-y-1">
              <div className="w-12 h-12 rounded-full border border-slate-800 flex items-center justify-center mx-auto text-slate-800">
                <Building className="w-6 h-6" />
              </div>
              <div className="font-bold text-xs">بطاقة إحالة ومتابعة معاملة</div>
            </div>

            <div className="text-left font-mono text-xs space-y-1">
              <div>
                <span className="font-sans ml-1 text-slate-500">رقم القيد:</span>
                <span className="font-bold">{transaction.refNumber}</span>
              </div>
              <div>
                <span className="font-sans ml-1 text-slate-500">التاريخ:</span>
                <span>{transaction.hijriDate}</span>
              </div>
              <div>
                <span className="font-sans ml-1 text-slate-500">النوع:</span>
                <span>{transaction.type === 'incoming' ? 'وارد' : 'صادر'}</span>
              </div>
            </div>
          </div>

          {/* Barcode & Summary */}
          <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border text-xs">
            <div className="space-y-1.5">
              <div>
                <span className="text-slate-500 ml-1">الموضوع:</span>
                <span className="font-bold text-slate-900">{transaction.subject}</span>
              </div>
              <div>
                <span className="text-slate-500 ml-1">
                  {transaction.type === 'incoming' ? 'الجهة المورِّدة:' : 'الموجه إليه:'}
                </span>
                <span className="font-semibold">{transaction.senderOrRecipient}</span>
              </div>
              <div>
                <span className="text-slate-500 ml-1">الإدارة المختصة:</span>
                <span className="font-semibold">{transaction.department}</span>
              </div>
            </div>

            <div className="space-y-1.5 border-r pr-4">
              <div>
                <span className="text-slate-500 ml-1">درجة الأولوية:</span>
                <span className="font-bold text-emerald-800">{priority.label}</span>
              </div>
              <div>
                <span className="text-slate-500 ml-1">المرفقات:</span>
                <span>{transaction.attachmentsCount} ملفات</span>
              </div>
              <div>
                <span className="text-slate-500 ml-1">حالة المعاملة:</span>
                <span className="font-bold">{status.label}</span>
              </div>
            </div>
          </div>

          {/* Referrals Matrix Table */}
          <div className="space-y-2 text-xs">
            <div className="font-bold text-slate-900">سجل الإحالات والتوجيهات الإدارية:</div>
            <table className="w-full border-collapse border border-slate-300 text-right">
              <thead className="bg-slate-100 font-bold">
                <tr>
                  <th className="border border-slate-300 p-2">#</th>
                  <th className="border border-slate-300 p-2">المحال إليه</th>
                  <th className="border border-slate-300 p-2">التوجيه الإداري</th>
                  <th className="border border-slate-300 p-2">تاريخ الإحالة</th>
                  <th className="border border-slate-300 p-2">التوقيع والإجراء</th>
                </tr>
              </thead>
              <tbody>
                {transaction.referrals.length > 0 ? (
                  transaction.referrals.map((r, idx) => (
                    <tr key={r.id}>
                      <td className="border border-slate-300 p-2 text-center">{idx + 1}</td>
                      <td className="border border-slate-300 p-2 font-semibold">
                        {r.department} ({r.assignedTo})
                      </td>
                      <td className="border border-slate-300 p-2">{r.instructions}</td>
                      <td className="border border-slate-300 p-2 font-mono">{r.date}</td>
                      <td className="border border-slate-300 p-2 text-center">
                        {r.status === 'completed' ? 'تم الإنجاز' : 'قيد المتابعة'}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="border border-slate-300 p-4 text-center text-slate-400">
                      لم يتم تسجيل إحالات سابقة على هذه المعاملة
                    </td>
                  </tr>
                )}
                {/* Empty rows for manual writing/signature */}
                <tr>
                  <td className="border border-slate-300 p-3 text-center">١</td>
                  <td className="border border-slate-300 p-3"></td>
                  <td className="border border-slate-300 p-3"></td>
                  <td className="border border-slate-300 p-3"></td>
                  <td className="border border-slate-300 p-3"></td>
                </tr>
                <tr>
                  <td className="border border-slate-300 p-3 text-center">٢</td>
                  <td className="border border-slate-300 p-3"></td>
                  <td className="border border-slate-300 p-3"></td>
                  <td className="border border-slate-300 p-3"></td>
                  <td className="border border-slate-300 p-3"></td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Footer QR and Stamp */}
          <div className="flex items-center justify-between pt-4 border-t-2 border-slate-800">
            <div className="flex items-center gap-2">
              <QrCode className="w-12 h-12 text-slate-800" />
              <div className="text-[10px] text-slate-500">
                <div>رمز تتبع المعاملة الآلي</div>
                <div className="font-mono">{transaction.refNumber}</div>
              </div>
            </div>

            <div className="text-left text-xs space-y-1">
              <div className="text-slate-500 font-bold">ختم الاتصالات الإدارية:</div>
              <div className="w-20 h-20 rounded-full border-2 border-dashed border-slate-400 flex items-center justify-center text-[10px] text-slate-400">
                الختم الرسمي
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
