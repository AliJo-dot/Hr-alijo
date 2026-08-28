// Helper functions for Diwan & Human Resources App

export function formatCurrency(amount: number, currency: string = 'ر.س'): string {
  return `${amount.toLocaleString('ar-SA')} ${currency}`;
}

export function formatNumber(num: number): string {
  return num.toLocaleString('ar-SA');
}

export function getTodayHijri(): string {
  // Approximate Hijri representation or formatted locale
  try {
    const d = new Date();
    return new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(d);
  } catch (e) {
    return '١٣ صفر ١٤٤٨ هـ';
  }
}

export function getTodayGregorian(): string {
  const d = new Date();
  return new Intl.DateTimeFormat('ar-SA', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(d);
}

export function generateRefNumber(type: 'incoming' | 'outgoing' | 'internal' | 'decree'): string {
  const year = '١٤٤٨';
  const randomNum = Math.floor(Math.random() * 9000 + 1000).toLocaleString('ar-SA');
  switch (type) {
    case 'incoming':
      return `وارد-${year}/${randomNum}`;
    case 'outgoing':
      return `صادر-${year}/${randomNum}`;
    case 'internal':
      return `داخلي-${year}/${randomNum}`;
    case 'decree':
      return `قرار-${year}/${randomNum}`;
  }
}

export function generateTrackingCode(): string {
  const random = Math.floor(Math.random() * 900 + 100);
  return `طلب-٢٠٢٦-${random}`;
}

export function getPriorityMeta(priority: string) {
  switch (priority) {
    case 'top_secret':
      return {
        label: 'سري للغاية',
        badgeClass: 'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800',
        dotClass: 'bg-rose-500'
      };
    case 'immediate':
      return {
        label: 'فوري / طارئ',
        badgeClass: 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800',
        dotClass: 'bg-amber-500'
      };
    case 'urgent':
      return {
        label: 'عاجل وهام',
        badgeClass: 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-950/50 dark:text-orange-300 dark:border-orange-800',
        dotClass: 'bg-orange-500'
      };
    case 'high':
      return {
        label: 'أولوية عالية',
        badgeClass: 'bg-indigo-100 text-indigo-800 border-indigo-200 dark:bg-indigo-950/50 dark:text-indigo-300 dark:border-indigo-800',
        dotClass: 'bg-indigo-500'
      };
    default:
      return {
        label: 'عادي',
        badgeClass: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
        dotClass: 'bg-slate-400'
      };
  }
}

export function getStatusMeta(status: string) {
  switch (status) {
    case 'completed':
    case 'resolved':
    case 'approved':
    case 'active':
    case 'present':
      return {
        label: 'منجز / معتمد',
        badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800',
        dotClass: 'bg-emerald-500'
      };
    case 'in_progress':
    case 'under_review':
    case 'ongoing':
      return {
        label: 'قيد الإجراء',
        badgeClass: 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-800',
        dotClass: 'bg-blue-500'
      };
    case 'referred':
      return {
        label: 'محال للإدارة',
        badgeClass: 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-950/50 dark:text-purple-300 dark:border-purple-800',
        dotClass: 'bg-purple-500'
      };
    case 'pending':
    case 'upcoming':
    case 'new':
    case 'todo':
      return {
        label: 'جديد / بالانتظار',
        badgeClass: 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800',
        dotClass: 'bg-amber-500'
      };
    case 'late':
      return {
        label: 'متأخر',
        badgeClass: 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-950/50 dark:text-orange-300 dark:border-orange-800',
        dotClass: 'bg-orange-500'
      };
    case 'absent':
    case 'rejected':
    case 'suspended':
      return {
        label: 'مرفوض / غائب',
        badgeClass: 'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800',
        dotClass: 'bg-rose-500'
      };
    case 'on_leave':
    case 'excused':
      return {
        label: 'في إجازة',
        badgeClass: 'bg-teal-100 text-teal-800 border-teal-200 dark:bg-teal-950/50 dark:text-teal-300 dark:border-teal-800',
        dotClass: 'bg-teal-500'
      };
    default:
      return {
        label: status,
        badgeClass: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
        dotClass: 'bg-slate-400'
      };
  }
}

export function printElement(elementId: string, title?: string) {
  const content = document.getElementById(elementId);
  if (!content) {
    window.print();
    return;
  }
  window.print();
}

export function downloadJson(data: any, filename: string) {
  const jsonStr = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
