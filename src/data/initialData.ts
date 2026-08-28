import {
  DiwanTransaction,
  Employee,
  AttendanceRecord,
  LeaveRequest,
  Decree,
  CouncilSession,
  VisitorPetition,
  DiwanTask,
  AppraisalRecord,
  OrganizationSettings,
  PayScaleCategory,
  PayrollBatchHistory
} from '../types';

export const initialSettings: OrganizationSettings = {
  organizationName: 'المملكة - الديوان العام ورئاسة الشؤون الإدارية',
  diwanTitle: 'ديوان الرئاسة العامة وإدارة شؤون الإنسان والكوادر',
  countryName: 'المملكة',
  headerSubtitle: 'الأمانة العامة • مركز الاتصالات الإدارية والوارد والصادر',
  defaultSignatory: 'معالي الدكتور / عبد العزيز بن فهد آل محمود',
  signatoryTitle: 'رئيس الديوان العام والمستشار الخاص',
  currency: 'ر.س',
  sealText: 'الديوان العام • معتمد رسمياً • إدارة المراسلات',
  printHeaderVisible: true,
  contactEmail: 'diwan-office@gov.sa',
  contactPhone: '+966 11 400 8800'
};

export const initialEmployees: Employee[] = [
  {
    id: 'emp-01',
    employeeNumber: 'DW-1001',
    name: 'معالي د. عبد العزيز بن فهد آل محمود',
    nationalId: '1029384756',
    birthDate: '1975-04-12',
    nationality: 'سعودي',
    maritalStatus: 'married',
    address: 'الرياض - حي النخيل - شارع الأمير تركي',
    emergencyContact: {
      name: 'فهد آل محمود',
      relationship: 'شقيق',
      phone: '+966 50 999 8877'
    },
    title: 'رئيس الديوان العام والمستشار الإداري',
    department: 'رئاسة الديوان',
    rankGrade: 'المرتبة الممتازة',
    joinDate: '2015-01-15',
    email: 'a.al-mahmoud@diwan.gov',
    phone: '+966 50 111 2233',
    basicSalary: 45000,
    allowances: { housing: 10000, transport: 3000, living: 2000, roleBonus: 5000 },
    deductions: { insurance: 4500, pension: 4050, other: 0 },
    leaveBalance: { annual: 36, usedAnnual: 8, sick: 15, usedSick: 0, emergency: 5, usedEmergency: 1 },
    status: 'active',
    roleCategory: 'executive',
    performanceRating: 5,
    qualifications: 'دكتوراه في الإدارة العامة والحوكمة المؤسسية',
    notes: 'القيادة الاستراتيجية للديوان والإشراف على كافة القطاعات',
    jobHistory: [
      {
        id: 'jh-01',
        title: 'رئيس الديوان العام والمستشار الخاص',
        department: 'رئاسة الديوان',
        rankGrade: 'المرتبة الممتازة',
        startDate: '2021-03-01',
        changeReason: 'تعيين بأمر ملكي سامي',
        decreeRef: 'أ/١٤٤٢/٠٨'
      },
      {
        id: 'jh-02',
        title: 'نائب رئيس الديوان للشؤون التنفيذية',
        department: 'رئاسة الديوان',
        rankGrade: 'المرتبة الخامسة عشرة',
        startDate: '2015-01-15',
        endDate: '2021-02-28',
        changeReason: 'تعيين',
        decreeRef: 'ق/١٤٣٦/١٩'
      }
    ]
  },
  {
    id: 'emp-02',
    employeeNumber: 'DW-1002',
    name: 'سعادة الأستاذة / نورة بنت خالد التميمي',
    nationalId: '1092837465',
    birthDate: '1984-09-20',
    nationality: 'سعودية',
    maritalStatus: 'married',
    address: 'الرياض - حي الياسمين - طريق أنس بن مالك',
    emergencyContact: {
      name: 'خالد التميمي',
      relationship: 'والد',
      phone: '+966 55 111 4455'
    },
    title: 'مديرة عامة - الإدارة العامة لشؤون الإنسان والموارد البشرية',
    department: 'الموارد البشرية',
    rankGrade: 'المرتبة الرابعة عشرة',
    joinDate: '2018-04-01',
    email: 'n.altamimi@diwan.gov',
    phone: '+966 55 222 3344',
    basicSalary: 28000,
    allowances: { housing: 7000, transport: 2000, living: 1500, roleBonus: 3500 },
    deductions: { insurance: 2800, pension: 2520, other: 0 },
    leaveBalance: { annual: 30, usedAnnual: 5, sick: 15, usedSick: 1, emergency: 5, usedEmergency: 0 },
    status: 'active',
    roleCategory: 'executive',
    performanceRating: 4.9,
    qualifications: 'ماجستير في إدارة الموارد البشرية التنفيذية (SHRM-SCP)',
    notes: 'مسؤولة عن التخطيط الوظيفي وسلم الكوادر ومؤشرات السعادة المؤسسية',
    jobHistory: [
      {
        id: 'jh-03',
        title: 'مديرة عامة للموارد البشرية',
        department: 'الموارد البشرية',
        rankGrade: 'المرتبة الرابعة عشرة',
        startDate: '2022-01-01',
        changeReason: 'ترقية استثنائية وجدارة',
        decreeRef: 'ق-٢٢/٨٠'
      },
      {
        id: 'jh-04',
        title: 'مديرة إدارة المواهب والتعاقب الوظيفي',
        department: 'الموارد البشرية',
        rankGrade: 'المرتبة الثانية عشرة',
        startDate: '2018-04-01',
        endDate: '2021-12-31',
        changeReason: 'تعيين أولي'
      }
    ]
  },
  {
    id: 'emp-03',
    employeeNumber: 'DW-1003',
    name: 'المستشار القانوني / سلطان بن محمد الشهري',
    nationalId: '1038475619',
    birthDate: '1980-11-05',
    nationality: 'سعودي',
    maritalStatus: 'married',
    address: 'الرياض - حي حطين',
    emergencyContact: {
      name: 'محمد الشهري',
      relationship: 'أخ',
      phone: '+966 53 888 1122'
    },
    title: 'رئيس الإدارة القانونية وأمانة القرارات',
    department: 'الشؤون القانونية',
    rankGrade: 'المرتبة الثالثة عشرة',
    joinDate: '2017-09-10',
    email: 's.alshehri@diwan.gov',
    phone: '+966 53 444 5566',
    basicSalary: 24000,
    allowances: { housing: 6000, transport: 1800, living: 1200, roleBonus: 3000 },
    deductions: { insurance: 2400, pension: 2160, other: 0 },
    leaveBalance: { annual: 30, usedAnnual: 12, sick: 15, usedSick: 0, emergency: 5, usedEmergency: 0 },
    status: 'active',
    roleCategory: 'advisor',
    performanceRating: 4.8,
    qualifications: 'ماجستير في القانون المقارن والأنظمة الإدارية',
    notes: 'تدقيق المراسلات والقرارات والمذكرات الرسمية',
    jobHistory: [
      {
        id: 'jh-05',
        title: 'رئيس الإدارة القانونية',
        department: 'الشؤون القانونية',
        rankGrade: 'المرتبة الثالثة عشرة',
        startDate: '2020-05-15',
        changeReason: 'ترقية بالمسابقة الوظيفية'
      }
    ]
  },
  {
    id: 'emp-04',
    employeeNumber: 'DW-1004',
    name: 'المهندس / فيصل بن عمر القحطاني',
    nationalId: '1047586920',
    birthDate: '1988-02-18',
    nationality: 'سعودي',
    maritalStatus: 'married',
    address: 'الرياض - حي الملقا',
    emergencyContact: {
      name: 'عمر القحطاني',
      relationship: 'والد',
      phone: '+966 54 999 0011'
    },
    title: 'مدير مركز تقنية المعلومات والتحول الرقمي',
    department: 'تقنية المعلومات',
    rankGrade: 'المرتبة الثانية عشرة',
    joinDate: '2020-02-15',
    email: 'f.alqahtani@diwan.gov',
    phone: '+966 54 555 6677',
    basicSalary: 22000,
    allowances: { housing: 5500, transport: 1500, living: 1000, roleBonus: 2500 },
    deductions: { insurance: 2200, pension: 1980, other: 0 },
    leaveBalance: { annual: 30, usedAnnual: 6, sick: 15, usedSick: 2, emergency: 5, usedEmergency: 1 },
    status: 'active',
    roleCategory: 'specialist',
    performanceRating: 4.9,
    qualifications: 'بكالوريوس هندسة برمجيات وشهادة أمن سيبراني معتمدة',
    notes: 'المشرف على منظومة الأرشفة الإلكترونية والربط الحكومي',
    jobHistory: [
      {
        id: 'jh-06',
        title: 'مدير التحول الرقمي',
        department: 'تقنية المعلومات',
        rankGrade: 'المرتبة الثانية عشرة',
        startDate: '2020-02-15',
        changeReason: 'استقطاب كفاءات تخصصية'
      }
    ]
  },
  {
    id: 'emp-05',
    employeeNumber: 'DW-1005',
    name: 'الأستاذ / طارق بن سعد الغامدي',
    nationalId: '1058697031',
    birthDate: '1987-07-14',
    nationality: 'سعودي',
    maritalStatus: 'married',
    address: 'الرياض - حي العقيق',
    emergencyContact: {
      name: 'سعد الغامدي',
      relationship: 'والد',
      phone: '+966 56 333 4455'
    },
    title: 'رئيس قسم الاتصالات الإدارية والوارد والصادر',
    department: 'الاتصالات الإدارية',
    rankGrade: 'المرتبة الحادية عشرة',
    joinDate: '2019-06-20',
    email: 't.alghamdi@diwan.gov',
    phone: '+966 56 666 7788',
    basicSalary: 18500,
    allowances: { housing: 4600, transport: 1200, living: 1000, roleBonus: 1500 },
    deductions: { insurance: 1850, pension: 1665, other: 0 },
    leaveBalance: { annual: 30, usedAnnual: 10, sick: 15, usedSick: 0, emergency: 5, usedEmergency: 2 },
    status: 'active',
    roleCategory: 'administrative',
    performanceRating: 4.7,
    qualifications: 'بكالوريوس إدارة أعمال ودبلوم إدارة وثائق ومحفوظات',
    notes: 'تسجيل وقيد وتدقيق كافة المعاملات الواردة والصادرة',
    jobHistory: [
      {
        id: 'jh-07',
        title: 'رئيس قسم الاتصالات الإدارية',
        department: 'الاتصالات الإدارية',
        rankGrade: 'المرتبة الحادية عشرة',
        startDate: '2022-06-01',
        changeReason: 'ترقية نظامية'
      }
    ]
  },
  {
    id: 'emp-06',
    employeeNumber: 'DW-1006',
    name: 'الأستاذة / ريم بنت عبد الله العتيبي',
    nationalId: '1069708142',
    birthDate: '1993-03-25',
    nationality: 'سعودية',
    maritalStatus: 'single',
    address: 'الرياض - حي الرمال',
    emergencyContact: {
      name: 'عبدالله العتيبي',
      relationship: 'والد',
      phone: '+966 57 222 1100'
    },
    title: 'أخصائية استقطاب وجدارات وتطوير بشري',
    department: 'الموارد البشرية',
    rankGrade: 'المرتبة التاسعة',
    joinDate: '2021-11-01',
    email: 'r.alotaibi@diwan.gov',
    phone: '+966 57 777 8899',
    basicSalary: 14000,
    allowances: { housing: 3500, transport: 1000, living: 800, roleBonus: 1000 },
    deductions: { insurance: 1400, pension: 1260, other: 0 },
    leaveBalance: { annual: 30, usedAnnual: 4, sick: 15, usedSick: 0, emergency: 5, usedEmergency: 0 },
    status: 'active',
    roleCategory: 'specialist',
    performanceRating: 4.6,
    qualifications: 'بكالوريوس إدارة موارد بشرية',
    notes: 'الإشراف على ملفات التدريب والتقييم السنوي للكوادر',
    jobHistory: [
      {
        id: 'jh-08',
        title: 'أخصائية تطوير واستقطاب',
        department: 'الموارد البشرية',
        rankGrade: 'المرتبة التاسعة',
        startDate: '2021-11-01',
        changeReason: 'تعيين جديد'
      }
    ]
  },
  {
    id: 'emp-07',
    employeeNumber: 'DW-1007',
    name: 'الأستاذ / ماجد بن إبراهيم الدوسري',
    nationalId: '1070819253',
    birthDate: '1990-10-10',
    nationality: 'سعودي',
    maritalStatus: 'married',
    address: 'الرياض - حي السويدي',
    emergencyContact: {
      name: 'إبراهيم الدوسري',
      relationship: 'والد',
      phone: '+966 58 123 4567'
    },
    title: 'مدير شؤون المراجعين وخدمة المواطنين',
    department: 'شؤون المراجعين',
    rankGrade: 'المرتبة العاشرة',
    joinDate: '2020-08-15',
    email: 'm.aldossari@diwan.gov',
    phone: '+966 58 888 9900',
    basicSalary: 16000,
    allowances: { housing: 4000, transport: 1200, living: 900, roleBonus: 1200 },
    deductions: { insurance: 1600, pension: 1440, other: 0 },
    leaveBalance: { annual: 30, usedAnnual: 14, sick: 15, usedSick: 1, emergency: 5, usedEmergency: 1 },
    status: 'active',
    roleCategory: 'administrative',
    performanceRating: 4.5,
    qualifications: 'بكالوريوس علاقات عامة وإعلام',
    notes: 'استقبال طلبات الاستدعاء ومتابعة شكاوى المواطنين والمستفيدين',
    jobHistory: [
      {
        id: 'jh-09',
        title: 'مدير شؤون المراجعين',
        department: 'شؤون المراجعين',
        rankGrade: 'المرتبة العاشرة',
        startDate: '2020-08-15',
        changeReason: 'تعيين'
      }
    ]
  }
];

export const initialTransactions: DiwanTransaction[] = [
  {
    id: 'tx-01',
    refNumber: 'وارد-١٤٤٧/٠٩٢٣',
    type: 'incoming',
    subject: 'طلب اعتماد المخطط الاستراتيجي لتطوير الكوادر القيادية لعام ٢٠٢٦',
    senderOrRecipient: 'وزارة الموارد البشرية والتنمية الاجتماعية',
    department: 'الموارد البشرية',
    priority: 'urgent',
    status: 'in_progress',
    date: '2026-08-25',
    hijriDate: '١٠ صفر ١٤٤٨',
    description: 'إحالة المخطط التدريبي المتكامل للقيادات التنفيذية وتخصيص الميزانية التشغيلية للدورات المعتمدة.',
    letterBody: 'نهديكم أطيب التحيات، ونرفق لسعادتكم مشروع الخطة الوطنية للقيادات الإدارية للديوان، آملين الاطلاع والتكرم بالموافقة.',
    attachmentsCount: 4,
    tags: ['استراتيجية', 'تدريب', 'قيادات'],
    referrals: [
      {
        id: 'ref-1',
        department: 'الموارد البشرية',
        assignedTo: 'الأستاذة نورة التميمي',
        date: '2026-08-25',
        instructions: 'دراسة الاحتياج ومطابقة الميزانية مع إدارة الشؤون المالية',
        status: 'pending'
      }
    ],
    officialSeal: true,
    signatory: 'وكيل الوزارة للتخطيط',
    dueDate: '2026-09-05',
    category: 'تخطيط وتطوير'
  },
  {
    id: 'tx-02',
    refNumber: 'صادر-١٤٤٧/٠٤١٢',
    type: 'outgoing',
    subject: 'برقية جوابية بشأن تسهيل معاملات المستثمرين وربط المنظومة الرقمية',
    senderOrRecipient: 'مجلس الغرف واتحاد الغرف التجارية',
    department: 'رئاسة الديوان',
    priority: 'immediate',
    status: 'completed',
    date: '2026-08-26',
    hijriDate: '١١ صفر ١٤٤٨',
    description: 'تأكيد التوجيهات السامية بالتكامل التقني السريع وتدشين البوابة الموحدة للمعاملات التجارية.',
    letterBody: `بسم الله الرحمن الرحيم\nسعادة رئيس مجلس إدارة اتحاد الغرف المحترم\nالسلام عليكم ورحمة الله وبركاته،،،\n\nإشارة إلى كتابكم ذي الرقم (غ-٨٨٢) والمتعلق بالربط الإلكتروني للمعاملات والخدمات الاستثمارية؛\n\nنود إحاطتكم بصدور التوجيه الكريم بتشكيل فريق عمل مشترك من ديوان الرئاسة وإدارة التحول الرقمي لإنجاز الربط الكامل خلال (٣٠) يوماً وتذليل كافة العقبات الإجرائية.\n\nوتفضلوا بقبول خالص الاحترام والتقدير،،،\n\nرئيس الديوان العام`,
    attachmentsCount: 2,
    tags: ['ربط رقمي', 'استثمار', 'برقية'],
    referrals: [],
    officialSeal: true,
    signatory: 'معالي د. عبد العزيز بن فهد آل محمود',
    category: 'مراسلات خارجية'
  },
  {
    id: 'tx-03',
    refNumber: 'وارد-١٤٤٧/٠٩٤٥',
    type: 'incoming',
    subject: 'تقرير التدقيق المالي والإداري للربع الثاني وسلامة الإجراءات',
    senderOrRecipient: 'هيئة الرقابة ومكافحة الفساد',
    department: 'الشؤون القانونية',
    priority: 'top_secret',
    status: 'referred',
    date: '2026-08-27',
    hijriDate: '١٢ صفر ١٤٤٨',
    description: 'التقرير الدوري السري حول مؤشرات الالتزام باللوائح والأنظمة المالية والإدارية داخل قطاعات الديوان.',
    letterBody: 'سري للغاية - للعرض المباشر على معالي رئيس الديوان.',
    attachmentsCount: 5,
    tags: ['سري', 'رقابة', 'تدقيق'],
    referrals: [
      {
        id: 'ref-2',
        department: 'الشؤون القانونية',
        assignedTo: 'المستشار سلطان الشهري',
        date: '2026-08-27',
        instructions: 'إعداد مذكرة قانونية شاملة للعرض على مجلس الديوان',
        status: 'pending'
      }
    ],
    officialSeal: true,
    signatory: 'نائب رئيس الهيئة للرقابة',
    dueDate: '2026-09-02',
    category: 'رقابة ومراجعة'
  },
  {
    id: 'tx-04',
    refNumber: 'داخلي-١٤٤٧/٠١١٨',
    type: 'internal',
    subject: 'مذكرة داخلية بشأن تحديث لائحة الإجازات والعمل عن بُعد للكوادر',
    senderOrRecipient: 'الإدارة العامة للموارد البشرية',
    department: 'رئاسة الديوان',
    priority: 'normal',
    status: 'in_progress',
    date: '2026-08-28',
    hijriDate: '١٣ صفر ١٤٤٨',
    description: 'اقتراح معايير جديدة تتيح العمل المرن ليومين شهرياً للوظائف الإدارية والتقنية التي لا تتطلب الحضور الدائم.',
    letterBody: 'نرفع لمعاليكم المسودة المحدثة للائحة العمل المرن متضمنة مؤشرات الإنتاجية وضوابط التحضير الذكي.',
    attachmentsCount: 1,
    tags: ['موارد بشرية', 'لوائح', 'مرونة العمل'],
    referrals: [],
    officialSeal: false,
    signatory: 'نورة بنت خالد التميمي',
    category: 'شؤون الموظفين'
  }
];

export const initialDecrees: Decree[] = [
  {
    id: 'dec-01',
    decreeNumber: 'ق/ديوان-١٤٤٧/١٢',
    title: 'قرار رئيس الديوان بإنشاء وحدة الحوكمة المؤسسية والتميز الإداري',
    type: 'administrative_order',
    issuedDate: '2026-08-01',
    hijriDate: '١٦ محرم ١٤٤٨',
    effectiveDate: '2026-08-15',
    targetAudience: 'كافة الإدارات والقطاعات بالديوان',
    content: `بناءً على الصلاحيات المخولة لنا نظاماً، وحرصاً على رفع كفاءة الأداء المؤسسي وضبط الإجراءات وسرعة إنجاز المعاملات:\n\nأولاً: تنشأ بالديوان العام وحدة تنظيمية بمستوى إدارة تسمى "وحدة الحوكمة المؤسسية والتميز الإداري" ترتبط مباشرة برئيس الديوان.\n\nثانياً: تكلف الإدارة العامة للموارد البشرية بتوفير الكوادر المتخصصة خلال ثلاثين يوماً.\n\nثالثاً: يبلغ هذا القرار لمن يلزم لاعتماده والعمل بموجبه من تاريخ صدوره.`,
    signatory: 'معالي د. عبد العزيز بن فهد آل محمود',
    status: 'active',
    priority: 'high'
  },
  {
    id: 'dec-02',
    decreeNumber: 'ت/ديوان-١٤٤٧/٠٩',
    title: 'تعميم إداري بشأن التحول الرقمي الكامل في المعاملات والتوقيع الإلكتروني',
    type: 'circular',
    issuedDate: '2026-08-10',
    hijriDate: '٢٥ محرم ١٤٤٨',
    effectiveDate: '2026-08-20',
    targetAudience: 'جميع منسوبي الديوان',
    content: `تأكيداً على أهمية استكمال التحول الرقمي البيئي وإيقاف التداول الورقي للمراسلات الداخلية؛ يعتمد التوقيع والختم الرقمي عبر المنظومة لجميع المذكرات والقرارات الصادرة.`,
    signatory: 'مدير عام الديوان',
    status: 'active',
    priority: 'normal'
  }
];

export const initialAttendance: AttendanceRecord[] = [
  {
    id: 'att-01',
    employeeId: 'emp-01',
    employeeName: 'معالي د. عبد العزيز بن فهد آل محمود',
    department: 'رئاسة الديوان',
    date: '2026-08-28',
    checkIn: '07:45',
    checkOut: '16:30',
    status: 'present',
    hoursWorked: 8.75,
    notes: 'حضور مبكر واجتماع مجلس الديوان'
  },
  {
    id: 'att-02',
    employeeId: 'emp-02',
    employeeName: 'سعادة الأستاذة / نورة بنت خالد التميمي',
    department: 'الموارد البشرية',
    date: '2026-08-28',
    checkIn: '07:55',
    checkOut: '15:15',
    status: 'present',
    hoursWorked: 7.33,
    notes: 'دوام منتظم'
  },
  {
    id: 'att-03',
    employeeId: 'emp-03',
    employeeName: 'المستشار القانوني / سلطان بن محمد الشهري',
    department: 'الشؤون القانونية',
    date: '2026-08-28',
    checkIn: '08:10',
    checkOut: '15:30',
    status: 'present',
    hoursWorked: 7.33,
    notes: 'جلسة تدقيق عقود'
  },
  {
    id: 'att-04',
    employeeId: 'emp-04',
    employeeName: 'المهندس / فيصل بن عمر القحطاني',
    department: 'تقنية المعلومات',
    date: '2026-08-28',
    checkIn: '08:00',
    checkOut: '16:00',
    status: 'present',
    hoursWorked: 8.0,
    notes: 'صيانة ومتابعة خوادم المنظومة'
  },
  {
    id: 'att-05',
    employeeId: 'emp-05',
    employeeName: 'الأستاذ / طارق بن سعد الغامدي',
    department: 'الاتصالات الإدارية',
    date: '2026-08-28',
    checkIn: '07:30',
    checkOut: '15:00',
    status: 'present',
    hoursWorked: 7.5,
    notes: 'استلام البريد الرسمي الصباحي'
  },
  {
    id: 'att-06',
    employeeId: 'emp-06',
    employeeName: 'الأستاذة / ريم بنت عبد الله العتيبي',
    department: 'الموارد البشرية',
    date: '2026-08-28',
    checkIn: '08:25',
    checkOut: '15:30',
    status: 'late',
    hoursWorked: 7.08,
    notes: 'تأخير بعذر مروري'
  },
  {
    id: 'att-07',
    employeeId: 'emp-07',
    employeeName: 'الأستاذ / ماجد بن إبراهيم الدوسري',
    department: 'شؤون المراجعين',
    date: '2026-08-28',
    checkIn: '07:50',
    checkOut: '15:30',
    status: 'present',
    hoursWorked: 7.66,
    notes: 'استقبال الوفود والمراجعين في بهو الديوان'
  }
];

export const initialLeaveRequests: LeaveRequest[] = [
  {
    id: 'lev-01',
    employeeId: 'emp-06',
    employeeName: 'الأستاذة / ريم بنت عبد الله العتيبي',
    department: 'الموارد البشرية',
    leaveType: 'annual',
    startDate: '2026-09-10',
    endDate: '2026-09-15',
    totalDays: 5,
    reason: 'إجازة اعتيادية سنوية مجدولة',
    status: 'approved',
    appliedDate: '2026-08-24',
    approvalNotes: 'تمت الموافقة وتكليف الزميل بتغطية المهام',
    approvedBy: 'نورة بنت خالد التميمي',
    approvalDate: '2026-08-25'
  },
  {
    id: 'lev-02',
    employeeId: 'emp-05',
    employeeName: 'الأستاذ / طارق بن سعد الغامدي',
    department: 'الاتصالات الإدارية',
    leaveType: 'emergency',
    startDate: '2026-09-01',
    endDate: '2026-09-02',
    totalDays: 2,
    reason: 'ظرف عائلي طارئ ومرافقة طبية',
    status: 'pending',
    appliedDate: '2026-08-27',
    approvalNotes: ''
  },
  {
    id: 'lev-03',
    employeeId: 'emp-04',
    employeeName: 'المهندس / فيصل بن عمر القحطاني',
    department: 'تقنية المعلومات',
    leaveType: 'training',
    startDate: '2026-09-15',
    endDate: '2026-09-18',
    totalDays: 4,
    reason: 'حضور المؤتمر الدولي للذكاء الاصطناعي والحوسبة السحابية الحكومية',
    status: 'pending',
    appliedDate: '2026-08-28',
    approvalNotes: ''
  },
  {
    id: 'lev-04',
    employeeId: 'emp-03',
    employeeName: 'المستشار القانوني / سلطان بن محمد الشهري',
    department: 'الشؤون القانونية',
    leaveType: 'sick',
    startDate: '2026-08-10',
    endDate: '2026-08-12',
    totalDays: 3,
    reason: 'إجازة مرضية مع تقرير طبي معتمد من المستشفى التخصصي',
    status: 'approved',
    appliedDate: '2026-08-09',
    approvalNotes: 'معتمد بموجب التقرير الطبي رقم 88291',
    approvedBy: 'معالي د. عبد العزيز بن فهد آل محمود',
    approvalDate: '2026-08-09'
  },
  {
    id: 'lev-05',
    employeeId: 'emp-07',
    employeeName: 'الأستاذ / ماجد بن إبراهيم الدوسري',
    department: 'شؤون المراجعين',
    leaveType: 'annual',
    startDate: '2026-08-01',
    endDate: '2026-08-05',
    totalDays: 5,
    reason: 'إجازة سنوية اعتيادية',
    status: 'rejected',
    appliedDate: '2026-07-25',
    approvalNotes: 'تعذر الموافقة لتزامنها مع استقبال الوفود الرسمية بالديوان',
    approvedBy: 'نورة بنت خالد التميمي',
    approvalDate: '2026-07-26'
  }
];

export const initialCouncilSessions: CouncilSession[] = [
  {
    id: 'ses-01',
    sessionNumber: 'جلسة-١٤٤٨/٠٨',
    title: 'الجلسة الدورية الثامنة لمجلس الديوان واللجنة التنفيذية العليا',
    date: '2026-08-30',
    hijriDate: '١٥ صفر ١٤٤٨',
    time: '10:00 ص',
    location: 'قاعة الاجتماعات الرئيسية - قصر المؤتمرات والمجالس بالديوان',
    attendees: [
      'معالي د. عبد العزيز آل محمود (رئيس المجلس)',
      'أ. نورة التميمي (عضو ومقرر)',
      'المستشار سلطان الشهري (عضو قانوني)',
      'م. فيصل القحطاني (عضو تقني)',
      'أ. ماجد الدوسري (أمانة المجلس)'
    ],
    agendaItems: [
      {
        id: 'ag-1',
        topic: 'استعراض تقرير الأداء المالي للربع الثاني وخطة ترشيد الإنفاق',
        presenter: 'الإدارة العامة للشؤون المالية',
        durationMin: 30,
        status: 'discussed'
      },
      {
        id: 'ag-2',
        topic: 'مشروع الربط الإلكتروني المباشر مع المنصات الوطنية والمعاملات الحكومية',
        presenter: 'م. فيصل القحطاني',
        durationMin: 45,
        status: 'approved'
      },
      {
        id: 'ag-3',
        topic: 'مراجعة طلبات الترقية الاستثنائية والبدلات للكوادر المتميزة',
        presenter: 'أ. نورة التميمي',
        durationMin: 40,
        status: 'approved'
      }
    ],
    resolutions: [
      'اعتماد خطة الترشيد مع الحفاظ على الحوافز التشغيلية.',
      'تخصيص ميزانية استثنائية لمنظومة الأمان السيبراني.',
      'الموافقة على ترقية ٤ موظفين حصلوا على تقدير ممتاز لثلاث سنوات متتالية.'
    ],
    minutesText: 'عقد المجلس جلسته برئاسة معالي رئيس الديوان، حيث نوقشت البنود المدرجة بجدول الأعمال وأوصى المجلس بما ورد أعلاه.',
    status: 'upcoming'
  }
];

export const initialPetitions: VisitorPetition[] = [
  {
    id: 'pet-01',
    trackingCode: 'طلب-٢٠٢٦-٧٨٢',
    visitorName: 'خالد بن عبد الرحمن السبيعي',
    nationalId: '1081920394',
    phone: '+966 50 333 4455',
    city: 'الرياض',
    type: 'petition',
    subject: 'طلب منحة تدريبية وتسهيل إجراءات ابتعاث داخلي لأصحاب الهمم',
    description: 'المواطن خريج هندسة حاسب بمعدل امتياز ويطلب التوجيه بتسهيل انضمامه للبرنامج الوطني المعتمد.',
    date: '2026-08-25',
    hijriDate: '١٠ صفر ١٤٤٨',
    status: 'under_review',
    assignedToDept: 'الموارد البشرية',
    officialReply: 'تم قيد الطلب وتوجيهه للإدارة المختصة لدراسة إمكانية إلحاقه بالبرنامج.',
    priority: 'urgent'
  },
  {
    id: 'pet-02',
    trackingCode: 'طلب-٢٠٢٦-٧٨٣',
    visitorName: 'أميرة بنت ناصر الدريبي',
    nationalId: '1092837411',
    phone: '+966 55 777 1122',
    city: 'جدة',
    type: 'meeting_request',
    subject: 'طلب مقابلة معالي رئيس الديوان لتقديم مبادرة مجتمعية للشباب',
    description: 'عرض مقترح مبادرة الحاضنات الريادية التطوعية لتأهيل الكوادر الوطنية حديثة التخرج.',
    date: '2026-08-26',
    hijriDate: '١١ صفر ١٤٤٨',
    status: 'resolved',
    assignedToDept: 'شؤون المراجعين',
    officialReply: 'تم تحديد موعد مقابلة يوم الأربعاء القادم الساعة ١١ صباحاً بقاعة الاستقبال.',
    appointmentDate: '2026-09-02T11:00',
    priority: 'normal'
  },
  {
    id: 'pet-03',
    trackingCode: 'طلب-٢٠٢٦-٧٨٤',
    visitorName: 'سعود بن محمد الهاجري',
    nationalId: '1037281940',
    phone: '+966 54 888 2233',
    city: 'الدمام',
    type: 'complaint',
    subject: 'استفسار وتظلم بشأن تأخر استلام إفادة المعاملة رقم (و-٤٠٢)',
    description: 'يرجو الإفادة عن مسار المعاملة الخاصة بإثبات الملكية وتحديد مسار الإحالة للجهة المختصة.',
    date: '2026-08-27',
    hijriDate: '١٢ صفر ١٤٤٨',
    status: 'referred',
    assignedToDept: 'الاتصالات الإدارية',
    officialReply: 'المعاملة قيد التدقيق النهائي لدى الشؤون القانونية وسيتم إرسال رسالة نصية بالنتيجة فور اعتمادها.',
    priority: 'urgent'
  }
];

export const initialTasks: DiwanTask[] = [
  {
    id: 'tsk-01',
    title: 'صياغة مسودة قرار اللائحة التنفيذية لمركز الوثائق والمحفوظات',
    assignedTo: 'emp-03',
    assignedToName: 'سلطان بن محمد الشهري',
    department: 'الشؤون القانونية',
    dueDate: '2026-09-01',
    priority: 'urgent',
    status: 'in_progress',
    relatedTransactionRef: 'وارد-١٤٤٧/٠٩٤٥',
    description: 'مراجعة الصياغة التشريعية والتأكد من مطابقتها لمعايير المركز الوطني للوثائق والمحفوظات.',
    tags: ['لوائح', 'قانوني', 'عاجل']
  },
  {
    id: 'tsk-02',
    title: 'إعداد كشوفات مسير رواتب شهر أغسطس والبدلات الإضافية',
    assignedTo: 'emp-02',
    assignedToName: 'نورة بنت خالد التميمي',
    department: 'الموارد البشرية',
    dueDate: '2026-08-29',
    priority: 'urgent',
    status: 'in_progress',
    description: 'تدقيق ساعات العمل الإضافي وخصومات الغياب واعتماد التحويلات البنكية لمنسوبي الديوان.',
    tags: ['رواتب', 'مالية', 'شهرية']
  },
  {
    id: 'tsk-03',
    title: 'تجهيز قاعة المجلس والمحاضر لجدول أعمال الجلسة الدورية الثامنة',
    assignedTo: 'emp-05',
    assignedToName: 'طارق بن سعد الغامدي',
    department: 'الاتصالات الإدارية',
    dueDate: '2026-08-30',
    priority: 'high',
    status: 'todo',
    description: 'طباعة ملفات الجلسة وتجهيز الشاشات التفاعلية وأجهزة التصويت الإلكتروني.',
    tags: ['مجلس', 'تنظيم', 'أمانة']
  },
  {
    id: 'tsk-04',
    title: 'تطوير لوحة المؤشرات البيانية لمعاملات الوارد والصادر اللحظية',
    assignedTo: 'emp-04',
    assignedToName: 'فيصل بن عمر القحطاني',
    department: 'تقنية المعلومات',
    dueDate: '2026-09-05',
    priority: 'medium',
    status: 'review',
    description: 'ربط بيانات المعاملات بمؤشرات قياس سرعة الإنجاز وزمن الاستجابة للمعاملات العاجلة.',
    tags: ['تقنية', 'مؤشرات', 'تطوير']
  },
  {
    id: 'tsk-05',
    title: 'إرسال الخطابات الرسمية المعتمدة للجهات الحكومية الخارجية',
    assignedTo: 'emp-05',
    assignedToName: 'طارق بن سعد الغامدي',
    department: 'الاتصالات الإدارية',
    dueDate: '2026-08-28',
    priority: 'high',
    status: 'completed',
    relatedTransactionRef: 'صادر-١٤٤٧/٠٤١٢',
    description: 'تصدير البرقية الجوابية وتوثيق رقم الصادر وتأكيد الاستلام عبر المنصة الإلكترونية.',
    tags: ['صادر', 'إرسال', 'منجز']
  }
];

export const initialAppraisals: AppraisalRecord[] = [
  {
    id: 'apr-01',
    employeeId: 'emp-04',
    employeeName: 'المهندس / فيصل بن عمر القحطاني',
    department: 'تقنية المعلومات',
    period: 'التقييم السنوي ٢٠٢٦',
    evaluatedBy: 'معالي د. عبد العزيز بن فهد آل محمود',
    evaluationDate: '2026-08-15',
    scores: {
      discipline: 98,
      productivity: 96,
      quality: 99,
      teamwork: 95,
      innovation: 97
    },
    overallScore: 97,
    grade: 'ممتاز',
    recommendations: 'التوصية بمنحه نوط التميز الوظيفي وترشيحه للإشراف على البنية السحابية الحكومية.',
    strengths: ['الاستجابة الفورية للأعطال', 'ابتكار حلول أتمتة المعاملات', 'القيادة الفنية للفرق'],
    developmentAreas: ['التوسع في قيادة ورش العمل التعريفية للقطاعات']
  },
  {
    id: 'apr-02',
    employeeId: 'emp-02',
    employeeName: 'سعادة الأستاذة / نورة بنت خالد التميمي',
    department: 'الموارد البشرية',
    period: 'التقييم السنوي ٢٠٢٦',
    evaluatedBy: 'معالي د. عبد العزيز بن فهد آل محمود',
    evaluationDate: '2026-08-18',
    scores: {
      discipline: 99,
      productivity: 98,
      quality: 97,
      teamwork: 99,
      innovation: 94
    },
    overallScore: 97.4,
    grade: 'ممتاز',
    recommendations: 'صرف مكافأة تميز قيادي واعتماد خطة التحول لبيئة عمل جاذبة.',
    strengths: ['دقة التخطيط الاستراتيجي للقوى العاملة', 'معدلات رضا وظيفي عالية بالديوان'],
    developmentAreas: ['تعزيز برامج الإرشاد المهني للكوادر المستجدة']
  }
];

export const initialPayScales: PayScaleCategory[] = [
  {
    id: 'scale-exec',
    name: 'سلم رواتب الكوادر القيادية والتنفيذية',
    targetRole: 'القيادات العليا وأصحاب المراتب الممتازة والعليا',
    description: 'يغطي شاغلي المرتبة الممتازة والمراتب الخامسة عشرة والرابعة عشرة مع البدلات القيادية والتنفيذية.',
    grades: [
      {
        grade: 'المرتبة الممتازة',
        minBasic: 40000,
        maxBasic: 55000,
        housingRate: 0.25,
        transportFixed: 3000,
        annualIncrement: 1500,
        description: 'رؤساء الديوان ونواب الوزراء والمستشارون الخاصون'
      },
      {
        grade: 'المرتبة الخامسة عشرة',
        minBasic: 32000,
        maxBasic: 42000,
        housingRate: 0.25,
        transportFixed: 2500,
        annualIncrement: 1200,
        description: 'وكلاء الديوان والأمناء العامون المساعدون'
      },
      {
        grade: 'المرتبة الرابعة عشرة',
        minBasic: 26000,
        maxBasic: 34000,
        housingRate: 0.25,
        transportFixed: 2000,
        annualIncrement: 1000,
        description: 'المديرون العامون ورؤساء القطاعات المركزية'
      }
    ]
  },
  {
    id: 'scale-advisors',
    name: 'سلم رواتب المستشارين والخبراء القانونيين',
    targetRole: 'المستشارون الإداريون والقانونيون وخبراء الحوكمة',
    description: 'مخصص للكوادر الاستشارية المتخصصة في صياغة التشريعات والقرارات السيادية.',
    grades: [
      {
        grade: 'مستشار أول / المرتبة الثالثة عشرة',
        minBasic: 22000,
        maxBasic: 29000,
        housingRate: 0.25,
        transportFixed: 1800,
        annualIncrement: 900,
        description: 'المستشارون القانونيون ومقررو المجالس'
      },
      {
        grade: 'مستشار مشارك / المرتبة الثانية عشرة',
        minBasic: 18000,
        maxBasic: 24000,
        housingRate: 0.25,
        transportFixed: 1500,
        annualIncrement: 800,
        description: 'خبراء الأنظمة والتدقيق المؤسسي'
      }
    ]
  },
  {
    id: 'scale-tech',
    name: 'سلم رواتب الوظائف التخصصية والتقنية',
    targetRole: 'مهندسو البرمجيات، أخصائيو الأمن السيبراني، ونظم المعلومات',
    description: 'يمنح بدلات طبيعة عمل تخصصية لدعم استقطاب الكفاءات الرقمية الوطنية.',
    grades: [
      {
        grade: 'كبير مهندسين / أخصائي أول (المرتبة ١٢)',
        minBasic: 20000,
        maxBasic: 27000,
        housingRate: 0.25,
        transportFixed: 1500,
        annualIncrement: 850,
        description: 'مدراء التحول الرقمي ومهندسو البنية السحابية'
      },
      {
        grade: 'أخصائي تقني / مطور نظم (المرتبة ١٠)',
        minBasic: 15000,
        maxBasic: 21000,
        housingRate: 0.25,
        transportFixed: 1200,
        annualIncrement: 700,
        description: 'محللو النظم ومسؤولو الحماية والأمن السيبراني'
      },
      {
        grade: 'أخصائي استقطاب وتطوير (المرتبة ٩)',
        minBasic: 12000,
        maxBasic: 17000,
        housingRate: 0.25,
        transportFixed: 1000,
        annualIncrement: 600,
        description: 'أخصائيو الموارد البشرية والجدارات'
      }
    ]
  },
  {
    id: 'scale-admin',
    name: 'سلم الكوادر الإدارية وشؤون الاتصالات والمراجعين',
    targetRole: 'شاغلو الوظائف الإدارية، الاتصالات الإدارية، وخدمة المستفيدين',
    description: 'مخصص للعمليات المساندة والاتصالات الصادرة والواردة وشؤون المراجعين.',
    grades: [
      {
        grade: 'مدير إدارة إدارية (المرتبة ١٠-١١)',
        minBasic: 16000,
        maxBasic: 22000,
        housingRate: 0.25,
        transportFixed: 1200,
        annualIncrement: 650,
        description: 'مدراء شؤون المراجعين والاتصالات الإدارية'
      },
      {
        grade: 'مشرف إداري (المرتبة ٨-٩)',
        minBasic: 11000,
        maxBasic: 15000,
        housingRate: 0.25,
        transportFixed: 1000,
        annualIncrement: 500,
        description: 'مشرفو التسجيل والوثائق وقيد الوارد والصادر'
      },
      {
        grade: 'أخصائي مساند (المرتبة ٦-٧)',
        minBasic: 8000,
        maxBasic: 12000,
        housingRate: 0.25,
        transportFixed: 800,
        annualIncrement: 400,
        description: 'أمناء السر ومساعدو الدعم الإداري'
      }
    ]
  }
];

export const initialPayrollBatches: PayrollBatchHistory[] = [
  {
    id: 'pr-batch-2026-08',
    monthYear: 'أغسطس ٢٠٢٦',
    periodCode: '2026-08',
    dateProcessed: '2026-08-25',
    hijriDate: '١٠ صفر ١٤٤٨',
    totalEmployees: 7,
    totalBasic: 167500,
    totalAllowances: 57400,
    totalDeductions: 33495,
    totalNet: 191405,
    status: 'transferred',
    paymentReference: 'SAR-WPS-20260825-9921',
    approvedBy: 'معالي د. عبد العزيز بن فهد آل محمود',
    items: [
      {
        employeeId: 'emp-01',
        employeeNumber: 'DW-1001',
        name: 'معالي د. عبد العزيز بن فهد آل محمود',
        department: 'رئاسة الديوان',
        title: 'رئيس الديوان العام والمستشار الإداري',
        rankGrade: 'المرتبة الممتازة',
        basicSalary: 45000,
        allowances: { housing: 10000, transport: 3000, living: 2000, roleBonus: 5000 },
        customBonuses: 0,
        deductions: { insurance: 4500, pension: 4050, other: 0 },
        customDeductions: 0,
        grossSalary: 65000,
        totalDeductions: 8550,
        netSalary: 56450,
        bankIban: 'SA9280000412891823910001',
        status: 'paid',
        payslipRef: 'PS-202608-01'
      },
      {
        employeeId: 'emp-02',
        employeeNumber: 'DW-1002',
        name: 'سعادة الأستاذة / نورة بنت خالد التميمي',
        department: 'الموارد البشرية',
        title: 'مديرة عامة - الإدارة العامة لشؤون الإنسان والموارد البشرية',
        rankGrade: 'المرتبة الرابعة عشرة',
        basicSalary: 28000,
        allowances: { housing: 7000, transport: 2000, living: 1500, roleBonus: 3500 },
        customBonuses: 2000,
        deductions: { insurance: 2800, pension: 2520, other: 0 },
        customDeductions: 0,
        grossSalary: 44000,
        totalDeductions: 5320,
        netSalary: 38680,
        bankIban: 'SA9280000412891823910002',
        status: 'paid',
        payslipRef: 'PS-202608-02'
      },
      {
        employeeId: 'emp-03',
        employeeNumber: 'DW-1003',
        name: 'المستشار القانوني / سلطان بن محمد الشهري',
        department: 'الشؤون القانونية',
        title: 'رئيس الإدارة القانونية وأمانة القرارات',
        rankGrade: 'المرتبة الثالثة عشرة',
        basicSalary: 24000,
        allowances: { housing: 6000, transport: 1800, living: 1200, roleBonus: 3000 },
        customBonuses: 0,
        deductions: { insurance: 2400, pension: 2160, other: 0 },
        customDeductions: 0,
        grossSalary: 36000,
        totalDeductions: 4560,
        netSalary: 31440,
        bankIban: 'SA9280000412891823910003',
        status: 'paid',
        payslipRef: 'PS-202608-03'
      },
      {
        employeeId: 'emp-04',
        employeeNumber: 'DW-1004',
        name: 'المهندس / فيصل بن عمر القحطاني',
        department: 'تقنية المعلومات',
        title: 'مدير مركز تقنية المعلومات والتحول الرقمي',
        rankGrade: 'المرتبة الثانية عشرة',
        basicSalary: 22000,
        allowances: { housing: 5500, transport: 1500, living: 1000, roleBonus: 2500 },
        customBonuses: 1500,
        deductions: { insurance: 2200, pension: 1980, other: 0 },
        customDeductions: 0,
        grossSalary: 34000,
        totalDeductions: 4180,
        netSalary: 29820,
        bankIban: 'SA9280000412891823910004',
        status: 'paid',
        payslipRef: 'PS-202608-04'
      },
      {
        employeeId: 'emp-05',
        employeeNumber: 'DW-1005',
        name: 'الأستاذ / طارق بن سعد الغامدي',
        department: 'الاتصالات الإدارية',
        title: 'رئيس قسم الاتصالات الإدارية والوارد والصادر',
        rankGrade: 'المرتبة الحادية عشرة',
        basicSalary: 18500,
        allowances: { housing: 4600, transport: 1200, living: 1000, roleBonus: 1500 },
        customBonuses: 0,
        deductions: { insurance: 1850, pension: 1665, other: 0 },
        customDeductions: 0,
        grossSalary: 26800,
        totalDeductions: 3515,
        netSalary: 23285,
        bankIban: 'SA9280000412891823910005',
        status: 'paid',
        payslipRef: 'PS-202608-05'
      },
      {
        employeeId: 'emp-06',
        employeeNumber: 'DW-1006',
        name: 'الأستاذة / ريم بنت عبد الله العتيبي',
        department: 'الموارد البشرية',
        title: 'أخصائية استقطاب وجدارات وتطوير بشري',
        rankGrade: 'المرتبة التاسعة',
        basicSalary: 14000,
        allowances: { housing: 3500, transport: 1000, living: 800, roleBonus: 1000 },
        customBonuses: 0,
        deductions: { insurance: 1400, pension: 1260, other: 0 },
        customDeductions: 0,
        grossSalary: 20300,
        totalDeductions: 2660,
        netSalary: 17640,
        bankIban: 'SA9280000412891823910006',
        status: 'paid',
        payslipRef: 'PS-202608-06'
      },
      {
        employeeId: 'emp-07',
        employeeNumber: 'DW-1007',
        name: 'الأستاذ / ماجد بن إبراهيم الدوسري',
        department: 'شؤون المراجعين',
        title: 'مدير شؤون المراجعين وخدمة المواطنين',
        rankGrade: 'المرتبة العاشرة',
        basicSalary: 16000,
        allowances: { housing: 4000, transport: 1200, living: 900, roleBonus: 1200 },
        customBonuses: 0,
        deductions: { insurance: 1600, pension: 1440, other: 0 },
        customDeductions: 0,
        grossSalary: 23300,
        totalDeductions: 3040,
        netSalary: 20260,
        bankIban: 'SA9280000412891823910007',
        status: 'paid',
        payslipRef: 'PS-202608-07'
      }
    ]
  },
  {
    id: 'pr-batch-2026-07',
    monthYear: 'يوليو ٢٠٢٦',
    periodCode: '2026-07',
    dateProcessed: '2026-07-25',
    hijriDate: '٩ محرم ١٤٤٨',
    totalEmployees: 7,
    totalBasic: 167500,
    totalAllowances: 57400,
    totalDeductions: 33495,
    totalNet: 191405,
    status: 'transferred',
    paymentReference: 'SAR-WPS-20260725-8812',
    approvedBy: 'معالي د. عبد العزيز بن فهد آل محمود',
    items: []
  }
];
