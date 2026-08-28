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
  PayrollBatchHistory,
  PayScaleCategory
} from '../types';
import {
  initialSettings,
  initialEmployees,
  initialTransactions,
  initialDecrees,
  initialAttendance,
  initialLeaveRequests,
  initialCouncilSessions,
  initialPetitions,
  initialTasks,
  initialAppraisals,
  initialPayrollBatches,
  initialPayScales
} from '../data/initialData';

const STORAGE_KEYS = {
  SETTINGS: 'diwan_settings_v1',
  EMPLOYEES: 'diwan_employees_v1',
  TRANSACTIONS: 'diwan_transactions_v1',
  DECREES: 'diwan_decrees_v1',
  ATTENDANCE: 'diwan_attendance_v1',
  LEAVES: 'diwan_leaves_v1',
  SESSIONS: 'diwan_sessions_v1',
  PETITIONS: 'diwan_petitions_v1',
  TASKS: 'diwan_tasks_v1',
  APPRAISALS: 'diwan_appraisals_v1',
  PAYROLL_BATCHES: 'diwan_payroll_batches_v1',
  PAY_SCALES: 'diwan_pay_scales_v1'
};

export const storage = {
  // Settings
  getSettings: (): OrganizationSettings => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return data ? JSON.parse(data) : initialSettings;
    } catch {
      return initialSettings;
    }
  },
  saveSettings: (settings: OrganizationSettings): void => {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  },

  // Employees
  getEmployees: (): Employee[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.EMPLOYEES);
      return data ? JSON.parse(data) : initialEmployees;
    } catch {
      return initialEmployees;
    }
  },
  saveEmployees: (employees: Employee[]): void => {
    localStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(employees));
  },

  // Transactions
  getTransactions: (): DiwanTransaction[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
      return data ? JSON.parse(data) : initialTransactions;
    } catch {
      return initialTransactions;
    }
  },
  saveTransactions: (transactions: DiwanTransaction[]): void => {
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
  },

  // Decrees
  getDecrees: (): Decree[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.DECREES);
      return data ? JSON.parse(data) : initialDecrees;
    } catch {
      return initialDecrees;
    }
  },
  saveDecrees: (decrees: Decree[]): void => {
    localStorage.setItem(STORAGE_KEYS.DECREES, JSON.stringify(decrees));
  },

  // Attendance
  getAttendance: (): AttendanceRecord[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.ATTENDANCE);
      return data ? JSON.parse(data) : initialAttendance;
    } catch {
      return initialAttendance;
    }
  },
  saveAttendance: (attendance: AttendanceRecord[]): void => {
    localStorage.setItem(STORAGE_KEYS.ATTENDANCE, JSON.stringify(attendance));
  },

  // Leaves
  getLeaves: (): LeaveRequest[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.LEAVES);
      return data ? JSON.parse(data) : initialLeaveRequests;
    } catch {
      return initialLeaveRequests;
    }
  },
  saveLeaves: (leaves: LeaveRequest[]): void => {
    localStorage.setItem(STORAGE_KEYS.LEAVES, JSON.stringify(leaves));
  },

  // Council Sessions
  getSessions: (): CouncilSession[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SESSIONS);
      return data ? JSON.parse(data) : initialCouncilSessions;
    } catch {
      return initialCouncilSessions;
    }
  },
  saveSessions: (sessions: CouncilSession[]): void => {
    localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions));
  },

  // Petitions
  getPetitions: (): VisitorPetition[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PETITIONS);
      return data ? JSON.parse(data) : initialPetitions;
    } catch {
      return initialPetitions;
    }
  },
  savePetitions: (petitions: VisitorPetition[]): void => {
    localStorage.setItem(STORAGE_KEYS.PETITIONS, JSON.stringify(petitions));
  },

  // Tasks
  getTasks: (): DiwanTask[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.TASKS);
      return data ? JSON.parse(data) : initialTasks;
    } catch {
      return initialTasks;
    }
  },
  saveTasks: (tasks: DiwanTask[]): void => {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  },

  // Appraisals
  getAppraisals: (): AppraisalRecord[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.APPRAISALS);
      return data ? JSON.parse(data) : initialAppraisals;
    } catch {
      return initialAppraisals;
    }
  },
  saveAppraisals: (appraisals: AppraisalRecord[]): void => {
    localStorage.setItem(STORAGE_KEYS.APPRAISALS, JSON.stringify(appraisals));
  },

  // Payroll Batches
  getPayrollBatches: (): PayrollBatchHistory[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PAYROLL_BATCHES);
      return data ? JSON.parse(data) : initialPayrollBatches;
    } catch {
      return initialPayrollBatches;
    }
  },
  savePayrollBatches: (batches: PayrollBatchHistory[]): void => {
    localStorage.setItem(STORAGE_KEYS.PAYROLL_BATCHES, JSON.stringify(batches));
  },

  // Pay Scales
  getPayScales: (): PayScaleCategory[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PAY_SCALES);
      return data ? JSON.parse(data) : initialPayScales;
    } catch {
      return initialPayScales;
    }
  },
  savePayScales: (scales: PayScaleCategory[]): void => {
    localStorage.setItem(STORAGE_KEYS.PAY_SCALES, JSON.stringify(scales));
  },

  // Export full DB
  exportAllData: () => {
    return {
      settings: storage.getSettings(),
      employees: storage.getEmployees(),
      transactions: storage.getTransactions(),
      decrees: storage.getDecrees(),
      attendance: storage.getAttendance(),
      leaves: storage.getLeaves(),
      sessions: storage.getSessions(),
      petitions: storage.getPetitions(),
      tasks: storage.getTasks(),
      appraisals: storage.getAppraisals(),
      payrollBatches: storage.getPayrollBatches(),
      payScales: storage.getPayScales(),
      exportDate: new Date().toISOString(),
      version: '1.0.0'
    };
  },

  // Import full DB
  importAllData: (data: any): boolean => {
    try {
      if (data.settings) storage.saveSettings(data.settings);
      if (data.employees) storage.saveEmployees(data.employees);
      if (data.transactions) storage.saveTransactions(data.transactions);
      if (data.decrees) storage.saveDecrees(data.decrees);
      if (data.attendance) storage.saveAttendance(data.attendance);
      if (data.leaves) storage.saveLeaves(data.leaves);
      if (data.sessions) storage.saveSessions(data.sessions);
      if (data.petitions) storage.savePetitions(data.petitions);
      if (data.tasks) storage.saveTasks(data.tasks);
      if (data.appraisals) storage.saveAppraisals(data.appraisals);
      if (data.payrollBatches) storage.savePayrollBatches(data.payrollBatches);
      if (data.payScales) storage.savePayScales(data.payScales);
      return true;
    } catch (e) {
      console.error('Failed to import database:', e);
      return false;
    }
  },

  // Reset to Defaults
  resetToDefaults: () => {
    localStorage.clear();
  }
};
