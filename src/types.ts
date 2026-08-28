export type TransactionType = 'incoming' | 'outgoing' | 'internal' | 'decree';
export type PriorityLevel = 'normal' | 'urgent' | 'immediate' | 'top_secret';
export type TransactionStatus = 'pending' | 'in_progress' | 'completed' | 'referred' | 'archived';

export interface Referral {
  id: string;
  department: string;
  assignedTo: string;
  date: string;
  instructions: string;
  status: 'pending' | 'completed';
  replyNotes?: string;
}

export interface DiwanTransaction {
  id: string;
  refNumber: string;
  type: TransactionType;
  subject: string;
  senderOrRecipient: string;
  department: string;
  priority: PriorityLevel;
  status: TransactionStatus;
  date: string;
  hijriDate: string;
  description: string;
  letterBody?: string;
  attachmentsCount: number;
  tags: string[];
  referrals: Referral[];
  officialSeal: boolean;
  signatory: string;
  dueDate?: string;
  category: string;
}

export interface EmployeeAllowances {
  housing: number;
  transport: number;
  living: number;
  roleBonus: number;
}

export interface EmployeeDeductions {
  insurance: number;
  pension: number;
  other: number;
}

export interface LeaveBalance {
  annual: number;
  usedAnnual: number;
  sick: number;
  usedSick: number;
  emergency: number;
  usedEmergency: number;
}

export type RoleCategory = 'executive' | 'administrative' | 'advisor' | 'specialist' | 'officer' | 'technician';

export interface JobHistoryEntry {
  id: string;
  title: string;
  department: string;
  rankGrade: string;
  startDate: string;
  endDate?: string;
  changeReason?: string; // e.g. 'ترقية سنوية', 'تعيين', 'نقل إداري', 'تكليف'
  reasonForChange?: string;
  decreeRef?: string;
}

export interface Employee {
  id: string;
  employeeNumber: string;
  name: string;
  nationalId: string;
  birthDate?: string;
  nationality?: string;
  maritalStatus?: 'single' | 'married' | 'other';
  address?: string;
  emergencyContact?: {
    name: string;
    relationship: string;
    phone: string;
  };
  title: string;
  department: string;
  rankGrade: string;
  joinDate: string;
  email: string;
  phone: string;
  bankIban?: string;
  basicSalary: number;
  allowances: EmployeeAllowances;
  deductions: EmployeeDeductions;
  leaveBalance: LeaveBalance;
  status: 'active' | 'on_leave' | 'suspended';
  roleCategory: RoleCategory;
  performanceRating: number; // 1 to 5
  qualifications: string;
  jobHistory?: JobHistoryEntry[];
  notes?: string;
  avatarUrl?: string;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  date: string;
  checkIn: string;
  checkOut: string;
  status: 'present' | 'late' | 'absent' | 'excused' | 'on_leave';
  hoursWorked: number;
  notes?: string;
}

export type LeaveType = 'annual' | 'sick' | 'emergency' | 'hajj' | 'unpaid' | 'training' | 'maternity';

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  totalDays: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  appliedDate: string;
  approvalNotes?: string;
  approvedBy?: string;
  approvalDate?: string;
}

export interface PayrollBonusDeduction {
  id: string;
  employeeId: string;
  type: 'bonus' | 'deduction';
  category: string; // 'مكافأة تميز', 'بدل انتداب', 'ساعات إضافية', 'خصم تأخير', 'خصم غياب', 'قسط سلفة'
  amount: number;
  reason: string;
  date: string;
  decreeRef?: string;
}

export interface PayrollPaymentItem {
  employeeId: string;
  employeeNumber: string;
  name: string;
  department: string;
  title: string;
  rankGrade: string;
  basicSalary: number;
  allowances: EmployeeAllowances;
  customBonuses: number;
  deductions: EmployeeDeductions;
  customDeductions: number;
  grossSalary: number;
  totalDeductions: number;
  netSalary: number;
  bankIban: string;
  status: 'paid' | 'pending' | 'on_hold';
  payslipRef: string;
}

export interface PayrollBatchHistory {
  id: string;
  monthYear: string; // e.g. "أغسطس ٢٠٢٦"
  periodCode: string; // e.g. "2026-08"
  dateProcessed: string;
  hijriDate: string;
  totalEmployees: number;
  totalBasic: number;
  totalAllowances: number;
  totalDeductions: number;
  totalNet: number;
  status: 'transferred' | 'approved' | 'draft';
  paymentReference: string;
  items: PayrollPaymentItem[];
  approvedBy: string;
}

export interface PayScaleGrade {
  grade: string;
  minBasic: number;
  maxBasic: number;
  housingRate: number; // percentage or fixed
  transportFixed: number;
  annualIncrement: number;
  description: string;
}

export interface PayScaleCategory {
  id: string;
  name: string;
  targetRole: string;
  description: string;
  grades: PayScaleGrade[];
}

export interface Decree {
  id: string;
  decreeNumber: string;
  title: string;
  type: 'royal_decree' | 'administrative_order' | 'circular' | 'regulation';
  issuedDate: string;
  hijriDate: string;
  effectiveDate: string;
  targetAudience: string;
  content: string;
  signatory: string;
  status: 'active' | 'superseded' | 'draft';
  priority: 'high' | 'normal';
}

export interface AgendaItem {
  id: string;
  topic: string;
  presenter: string;
  durationMin: number;
  status: 'discussed' | 'approved' | 'postponed';
  notes?: string;
}

export interface CouncilSession {
  id: string;
  sessionNumber: string;
  title: string;
  date: string;
  hijriDate: string;
  time: string;
  location: string;
  attendees: string[];
  agendaItems: AgendaItem[];
  resolutions: string[];
  minutesText: string;
  status: 'upcoming' | 'ongoing' | 'concluded';
}

export type PetitionType = 'petition' | 'complaint' | 'meeting_request' | 'recommendation' | 'aid_request';

export interface VisitorPetition {
  id: string;
  trackingCode: string;
  visitorName: string;
  nationalId: string;
  phone: string;
  city: string;
  type: PetitionType;
  subject: string;
  description: string;
  date: string;
  hijriDate: string;
  status: 'new' | 'under_review' | 'referred' | 'resolved' | 'rejected';
  assignedToDept?: string;
  officialReply?: string;
  appointmentDate?: string;
  priority: 'normal' | 'urgent';
}

export interface DiwanTask {
  id: string;
  title: string;
  assignedTo: string;
  assignedToName: string;
  department: string;
  dueDate: string;
  priority: 'urgent' | 'high' | 'medium' | 'low';
  status: 'todo' | 'in_progress' | 'review' | 'completed';
  relatedTransactionRef?: string;
  description: string;
  tags: string[];
}

export interface AppraisalRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  period: string; // e.g. 2026 Q2 or 2026 Annual
  evaluatedBy: string;
  evaluationDate: string;
  scores: {
    discipline: number; // 0-100
    productivity: number; // 0-100
    quality: number; // 0-100
    teamwork: number; // 0-100
    innovation: number; // 0-100
  };
  overallScore: number;
  grade: 'ممتاز' | 'جيد جداً' | 'جيد' | 'مرضي' | 'بحاجة لتطوير';
  recommendations: string;
  strengths: string[];
  developmentAreas: string[];
}

export type PerformanceAppraisal = AppraisalRecord;

export interface OrganizationSettings {
  organizationName: string;
  diwanTitle: string;
  countryName: string;
  headerSubtitle: string;
  defaultSignatory: string;
  signatoryTitle: string;
  currency: string;
  sealText: string;
  printHeaderVisible: boolean;
  contactEmail: string;
  contactPhone: string;
}
