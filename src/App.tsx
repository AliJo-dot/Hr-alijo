/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/views/DashboardView';
import { TransactionsView } from './components/views/TransactionsView';
import { OfficialLetterStudio } from './components/views/OfficialLetterStudio';
import { EmployeesView } from './components/views/EmployeesView';
import { AttendanceLeavesView } from './components/views/AttendanceLeavesView';
import { PayrollView } from './components/views/PayrollView';
import { DecreesView } from './components/views/DecreesView';
import { CouncilSessionsView } from './components/views/CouncilSessionsView';
import { CitizensDeskView } from './components/views/CitizensDeskView';
import { PerformanceView } from './components/views/PerformanceView';
import { TasksKanbanView } from './components/views/TasksKanbanView';
import { AiAssistantView } from './components/views/AiAssistantView';
import { SettingsView } from './components/views/SettingsView';

import { NewTransactionModal } from './components/modals/NewTransactionModal';
import { NewEmployeeModal } from './components/modals/NewEmployeeModal';
import { NewLeaveModal } from './components/modals/NewLeaveModal';
import { PrintTransactionSheetModal } from './components/modals/PrintTransactionSheetModal';

import { storage } from './utils/storage';
import {
  DiwanTransaction,
  Employee,
  AttendanceRecord,
  LeaveRequest,
  CouncilSession,
  VisitorPetition,
  PerformanceAppraisal,
  DiwanTask,
  Decree,
  OrganizationSettings,
  PayScaleCategory,
  PayrollBatchHistory
} from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Core Persistent State
  const [settings, setSettings] = useState<OrganizationSettings>(storage.getSettings());
  const [transactions, setTransactions] = useState<DiwanTransaction[]>(storage.getTransactions());
  const [employees, setEmployees] = useState<Employee[]>(storage.getEmployees());
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(storage.getAttendance());
  const [leaves, setLeaves] = useState<LeaveRequest[]>(storage.getLeaves());
  const [sessions, setSessions] = useState<CouncilSession[]>(storage.getSessions());
  const [petitions, setPetitions] = useState<VisitorPetition[]>(storage.getPetitions());
  const [appraisals, setAppraisals] = useState<PerformanceAppraisal[]>(storage.getAppraisals());
  const [tasks, setTasks] = useState<DiwanTask[]>(storage.getTasks());
  const [decrees, setDecrees] = useState<Decree[]>(storage.getDecrees());
  const [payScales, setPayScales] = useState<PayScaleCategory[]>(storage.getPayScales());
  const [payrollBatches, setPayrollBatches] = useState<PayrollBatchHistory[]>(storage.getPayrollBatches());

  // Modal States
  const [isNewTxModalOpen, setIsNewTxModalOpen] = useState(false);
  const [isNewEmpModalOpen, setIsNewEmpModalOpen] = useState(false);
  const [isNewLeaveModalOpen, setIsNewLeaveModalOpen] = useState(false);
  const [selectedTxForPrint, setSelectedTxForPrint] = useState<DiwanTransaction | null>(null);
  const [selectedPayslipEmp, setSelectedPayslipEmp] = useState<Employee | null>(null);
  const [selectedTxFromDashboard, setSelectedTxFromDashboard] = useState<DiwanTransaction | null>(null);

  // Toggle Dark Mode class on <html>
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Handlers for Transactions
  const handleSaveTransaction = (tx: DiwanTransaction) => {
    const updated = transactions.some((t) => t.id === tx.id)
      ? transactions.map((t) => (t.id === tx.id ? tx : t))
      : [tx, ...transactions];
    setTransactions(updated);
    storage.saveTransactions(updated);
  };

  const handleDeleteTransaction = (id: string) => {
    const updated = transactions.filter((t) => t.id !== id);
    setTransactions(updated);
    storage.saveTransactions(updated);
  };

  // Handlers for Employees
  const handleSaveEmployee = (emp: Employee) => {
    const updated = employees.some((e) => e.id === emp.id)
      ? employees.map((e) => (e.id === emp.id ? emp : e))
      : [emp, ...employees];
    setEmployees(updated);
    storage.saveEmployees(updated);
  };

  const handleDeleteEmployee = (id: string) => {
    const updated = employees.filter((e) => e.id !== id);
    setEmployees(updated);
    storage.saveEmployees(updated);
  };

  // Handlers for Attendance
  const handleSaveAttendance = (record: AttendanceRecord) => {
    const updated = [record, ...attendance];
    setAttendance(updated);
    storage.saveAttendance(updated);
  };

  // Handlers for Leaves
  const handleSaveLeaveRequest = (leave: LeaveRequest) => {
    const updated = [leave, ...leaves];
    setLeaves(updated);
    storage.saveLeaves(updated);
  };

  const handleApproveLeave = (leaveId: string, approvedBy: string) => {
    const targetLeave = leaves.find((l) => l.id === leaveId);
    if (!targetLeave) return;

    const updatedLeaves = leaves.map((l) =>
      l.id === leaveId ? { ...l, status: 'approved', approvedBy } as LeaveRequest : l
    );
    setLeaves(updatedLeaves);
    storage.saveLeaves(updatedLeaves);

    // Automatically update employee used leave balance
    const updatedEmployees = employees.map((e) => {
      if (e.id === targetLeave.employeeId) {
        return {
          ...e,
          leaveBalance: {
            ...e.leaveBalance,
            usedAnnual:
              targetLeave.leaveType === 'annual'
                ? e.leaveBalance.usedAnnual + targetLeave.totalDays
                : e.leaveBalance.usedAnnual,
            usedSick:
              targetLeave.leaveType === 'sick'
                ? e.leaveBalance.usedSick + targetLeave.totalDays
                : e.leaveBalance.usedSick,
            usedEmergency:
              targetLeave.leaveType === 'emergency'
                ? e.leaveBalance.usedEmergency + targetLeave.totalDays
                : e.leaveBalance.usedEmergency
          }
        };
      }
      return e;
    });
    setEmployees(updatedEmployees);
    storage.saveEmployees(updatedEmployees);
  };

  const handleRejectLeave = (leaveId: string) => {
    const updatedLeaves = leaves.map((l) =>
      l.id === leaveId ? { ...l, status: 'rejected' } as LeaveRequest : l
    );
    setLeaves(updatedLeaves);
    storage.saveLeaves(updatedLeaves);
  };

  // Handlers for Decrees
  const handleSaveDecree = (dec: Decree) => {
    const updated = decrees.some((d) => d.id === dec.id)
      ? decrees.map((d) => (d.id === dec.id ? dec : d))
      : [dec, ...decrees];
    setDecrees(updated);
    storage.saveDecrees(updated);
  };

  const handleDeleteDecree = (id: string) => {
    const updated = decrees.filter((d) => d.id !== id);
    setDecrees(updated);
    storage.saveDecrees(updated);
  };

  // Handlers for Council Sessions
  const handleSaveSession = (sess: CouncilSession) => {
    const updated = sessions.some((s) => s.id === sess.id)
      ? sessions.map((s) => (s.id === sess.id ? sess : s))
      : [sess, ...sessions];
    setSessions(updated);
    storage.saveSessions(updated);
  };

  // Handlers for Petitions
  const handleSavePetition = (pet: VisitorPetition) => {
    const updated = petitions.some((p) => p.id === pet.id)
      ? petitions.map((p) => (p.id === pet.id ? pet : p))
      : [pet, ...petitions];
    setPetitions(updated);
    storage.savePetitions(updated);
  };

  // Handlers for Appraisals
  const handleSaveAppraisal = (appr: PerformanceAppraisal) => {
    const updated = appraisals.some((a) => a.id === appr.id)
      ? appraisals.map((a) => (a.id === appr.id ? appr : a))
      : [appr, ...appraisals];
    setAppraisals(updated);
    storage.saveAppraisals(updated);
  };

  // Handlers for Tasks
  const handleSaveTask = (task: DiwanTask) => {
    const updated = tasks.some((t) => t.id === task.id)
      ? tasks.map((t) => (t.id === task.id ? task : t))
      : [task, ...tasks];
    setTasks(updated);
    storage.saveTasks(updated);
  };

  const handleDeleteTask = (id: string) => {
    const updated = tasks.filter((t) => t.id !== id);
    setTasks(updated);
    storage.saveTasks(updated);
  };

  // Handlers for Pay Scales & Payroll Batches
  const handleSavePayScale = (scale: PayScaleCategory) => {
    const updated = payScales.some((s) => s.id === scale.id)
      ? payScales.map((s) => (s.id === scale.id ? scale : s))
      : [scale, ...payScales];
    setPayScales(updated);
    storage.savePayScales(updated);
  };

  const handleSavePayrollBatch = (batch: PayrollBatchHistory) => {
    const updated = [batch, ...payrollBatches];
    setPayrollBatches(updated);
    storage.savePayrollBatches(updated);
  };

  // Settings
  const handleUpdateSettings = (newSettings: OrganizationSettings) => {
    setSettings(newSettings);
    storage.saveSettings(newSettings);
  };

  const handleResetAllData = () => {
    if (window.confirm('هل أنت متأكد من رغبتك في إعادة ضبط كافة البيانات إلى القيم الافتراضية؟')) {
      storage.resetToDefaults();
      window.location.reload();
    }
  };

  const handleNavigateToPayslip = (emp: Employee) => {
    setSelectedPayslipEmp(emp);
    setActiveTab('payroll');
  };

  const handleNavigateToTransaction = (tx: DiwanTransaction) => {
    setSelectedTxFromDashboard(tx);
    setActiveTab('transactions');
  };

  // Search State
  const [searchTerm, setSearchTerm] = useState('');

  // Counts for Sidebar Badges
  const pendingLeavesCount = leaves.filter((l) => l.status === 'pending').length;
  const pendingTasksCount = tasks.filter((t) => t.status !== 'completed').length;
  const pendingPetitionsCount = petitions.filter((p) => p.status === 'new' || p.status === 'under_review').length;
  const upcomingSessionsCount = sessions.filter((s) => s.status === 'upcoming').length;

  return (
    <div className="min-h-screen bg-[#f1f5f9] dark:bg-[#0b1120] text-[#1e293b] dark:text-slate-100 flex flex-col font-cairo antialiased transition-colors duration-200" dir="rtl">
      {/* Top Navigation Bar */}
      <Navbar
        settings={settings}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenNewTransaction={() => setIsNewTxModalOpen(true)}
        onOpenNewEmployee={() => setIsNewEmpModalOpen(true)}
        onOpenQuickSearch={() => {}}
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        isDarkMode={darkMode}
        toggleDarkMode={() => setDarkMode(!darkMode)}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      {/* Main Container Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Navigation Sidebar */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isOpen={sidebarOpen}
          onCloseMobile={() => setSidebarOpen(false)}
          counts={{
            transactions: transactions.length,
            employees: employees.length,
            pendingLeaves: pendingLeavesCount,
            petitions: pendingPetitionsCount,
            tasks: pendingTasksCount,
            sessions: upcomingSessionsCount
          }}
        />

        {/* Content Area */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
          {activeTab === 'dashboard' && (
            <DashboardView
              settings={settings}
              transactions={transactions}
              employees={employees}
              attendance={attendance}
              sessions={sessions}
              petitions={petitions}
              tasks={tasks}
              onNavigate={setActiveTab}
              onOpenNewTransaction={() => setIsNewTxModalOpen(true)}
              onOpenNewEmployee={() => setIsNewEmpModalOpen(true)}
              onSelectTransaction={handleNavigateToTransaction}
            />
          )}

          {activeTab === 'transactions' && (
            <TransactionsView
              settings={settings}
              transactions={transactions}
              onSaveTransaction={handleSaveTransaction}
              onDeleteTransaction={handleDeleteTransaction}
              onOpenNewTransaction={() => setIsNewTxModalOpen(true)}
              onSelectForPrint={(tx) => setSelectedTxForPrint(tx)}
              selectedTxFromProps={selectedTxFromDashboard}
            />
          )}

          {activeTab === 'letter-studio' && (
            <OfficialLetterStudio
              settings={settings}
              onSaveToTransactions={handleSaveTransaction}
            />
          )}

          {activeTab === 'employees' && (
            <EmployeesView
              settings={settings}
              employees={employees}
              appraisals={appraisals}
              leaves={leaves}
              onSaveEmployee={handleSaveEmployee}
              onDeleteEmployee={handleDeleteEmployee}
              onOpenNewEmployee={() => setIsNewEmpModalOpen(true)}
              onSelectForPayslip={handleNavigateToPayslip}
            />
          )}

          {activeTab === 'attendance' && (
            <AttendanceLeavesView
              settings={settings}
              attendance={attendance}
              leaves={leaves}
              employees={employees}
              onSaveAttendance={handleSaveAttendance}
              onSaveLeaveRequest={handleSaveLeaveRequest}
              onApproveLeave={handleApproveLeave}
              onRejectLeave={handleRejectLeave}
              onOpenNewLeaveModal={() => setIsNewLeaveModalOpen(true)}
            />
          )}

          {activeTab === 'payroll' && (
            <PayrollView
              settings={settings}
              employees={employees}
              payScales={payScales}
              payrollBatches={payrollBatches}
              onSavePayrollBatch={handleSavePayrollBatch}
              onSavePayScale={handleSavePayScale}
              selectedEmployeeForPayslip={selectedPayslipEmp}
            />
          )}

          {activeTab === 'decrees' && (
            <DecreesView
              settings={settings}
              decrees={decrees}
              onSaveDecree={handleSaveDecree}
              onDeleteDecree={handleDeleteDecree}
            />
          )}

          {activeTab === 'council-sessions' && (
            <CouncilSessionsView
              settings={settings}
              sessions={sessions}
              onSaveSession={handleSaveSession}
            />
          )}

          {activeTab === 'citizens-desk' && (
            <CitizensDeskView
              settings={settings}
              petitions={petitions}
              onSavePetition={handleSavePetition}
            />
          )}

          {activeTab === 'performance' && (
            <PerformanceView
              settings={settings}
              appraisals={appraisals}
              employees={employees}
              onSaveAppraisal={handleSaveAppraisal}
            />
          )}

          {activeTab === 'tasks' && (
            <TasksKanbanView
              tasks={tasks}
              employees={employees}
              onSaveTask={handleSaveTask}
              onDeleteTask={handleDeleteTask}
            />
          )}

          {activeTab === 'ai-assistant' && (
            <AiAssistantView settings={settings} />
          )}

          {activeTab === 'settings' && (
            <SettingsView
              settings={settings}
              onUpdateSettings={handleUpdateSettings}
              onResetAllData={handleResetAllData}
            />
          )}
        </main>
      </div>

      {/* Global Modals */}
      <NewTransactionModal
        settings={settings}
        isOpen={isNewTxModalOpen}
        onClose={() => setIsNewTxModalOpen(false)}
        onSave={handleSaveTransaction}
      />

      <NewEmployeeModal
        settings={settings}
        isOpen={isNewEmpModalOpen}
        onClose={() => setIsNewEmpModalOpen(false)}
        onSave={handleSaveEmployee}
      />

      <NewLeaveModal
        isOpen={isNewLeaveModalOpen}
        onClose={() => setIsNewLeaveModalOpen(false)}
        employees={employees}
        onSave={handleSaveLeaveRequest}
      />

      <PrintTransactionSheetModal
        settings={settings}
        transaction={selectedTxForPrint}
        isOpen={!!selectedTxForPrint}
        onClose={() => setSelectedTxForPrint(null)}
      />
    </div>
  );
}
