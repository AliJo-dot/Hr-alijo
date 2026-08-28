import React, { useState } from 'react';
import {
  CheckSquare,
  Plus,
  Clock,
  User,
  Calendar,
  AlertCircle,
  CheckCircle2,
  Trash2
} from 'lucide-react';
import { DiwanTask, Employee } from '../../types';

interface TasksKanbanViewProps {
  tasks: DiwanTask[];
  employees: Employee[];
  onSaveTask: (task: DiwanTask) => void;
  onDeleteTask: (id: string) => void;
}

export const TasksKanbanView: React.FC<TasksKanbanViewProps> = ({
  tasks,
  employees,
  onSaveTask,
  onDeleteTask
}) => {
  const [showNewModal, setShowNewModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newAssignedEmpId, setNewAssignedEmpId] = useState(employees[0]?.id || '');
  const [newDueDate, setNewDueDate] = useState('2026-09-05');
  const [newPriority, setNewPriority] = useState<'normal' | 'urgent'>('normal');

  const columns = [
    { id: 'todo', label: 'مهام قيد الانتظار', bg: 'bg-slate-100 dark:bg-slate-800/60' },
    { id: 'in_progress', label: 'قيد التنفيذ والمتابعة', bg: 'bg-blue-50/50 dark:bg-blue-950/20' },
    { id: 'completed', label: 'تم الإنجاز بنجاح', bg: 'bg-emerald-50/50 dark:bg-emerald-950/20' }
  ];

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;

    const emp = employees.find((e) => e.id === newAssignedEmpId);

    const created: DiwanTask = {
      id: `task-${Date.now()}`,
      title: newTitle,
      description: newDesc,
      assignedToName: emp?.name || 'مدير الإدارة',
      assignedTo: emp?.id || 'emp-1',
      department: emp?.department || 'رئاسة الديوان',
      dueDate: newDueDate,
      priority: newPriority,
      status: 'todo',
      tags: ['ديوان']
    };

    onSaveTask(created);
    setShowNewModal(false);
    setNewTitle('');
    setNewDesc('');
  };

  const handleMoveStatus = (task: DiwanTask, newStatus: 'todo' | 'in_progress' | 'completed') => {
    onSaveTask({ ...task, status: newStatus });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-cairo font-bold text-xl text-slate-900 dark:text-white flex items-center gap-2">
            <CheckSquare className="w-6 h-6 text-emerald-600" />
            لوحة التكليفات والمهام الإدارية
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            إدارة تدفق العمل، تفويض المهام بين الإدارات، وتتبع مؤشرات إنجاز التكليفات
          </p>
        </div>

        <button
          onClick={() => setShowNewModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs md:text-sm font-bold shadow-md transition-all"
        >
          <Plus className="w-4 h-4" />
          إسناد تكليف جديد
        </button>
      </div>

      {/* Kanban Board Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map((col) => {
          const colTasks = tasks.filter((t) => t.status === col.id);

          return (
            <div
              key={col.id}
              className={`p-4 rounded-3xl border border-slate-200 dark:border-slate-800 ${col.bg} space-y-4 min-h-[500px] flex flex-col`}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-cairo font-bold text-sm text-slate-900 dark:text-white">
                  {col.label}
                </h3>
                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-full bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 shadow-sm border border-slate-200 dark:border-slate-700">
                  {colTasks.length}
                </span>
              </div>

              <div className="space-y-3 flex-1">
                {colTasks.map((task) => (
                  <div
                    key={task.id}
                    className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          task.priority === 'urgent'
                            ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                            : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {task.priority === 'urgent' ? 'عاجل ومهم' : 'اعتيادي'}
                      </span>
                      <button
                        onClick={() => onDeleteTask(task.id)}
                        className="text-slate-300 hover:text-rose-500"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div>
                      <h4 className="font-cairo font-bold text-sm text-slate-900 dark:text-white">
                        {task.title}
                      </h4>
                      {task.description && (
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                          {task.description}
                        </p>
                      )}
                    </div>

                    <div className="p-2 bg-slate-50 dark:bg-slate-800/60 rounded-xl text-xs space-y-1">
                      <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                        <User className="w-3 h-3 text-slate-400" />
                        <span className="font-semibold">{task.assignedToName}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-500 text-[11px]">
                        <Calendar className="w-3 h-3 text-slate-400" />
                        <span>موعد التسليم: {task.dueDate}</span>
                      </div>
                    </div>

                    {/* Move Actions */}
                    <div className="flex items-center gap-1 pt-1 border-t border-slate-100 dark:border-slate-800">
                      {task.status !== 'todo' && (
                        <button
                          onClick={() => handleMoveStatus(task, 'todo')}
                          className="text-[10px] px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-slate-200"
                        >
                          للانتظار
                        </button>
                      )}
                      {task.status !== 'in_progress' && (
                        <button
                          onClick={() => handleMoveStatus(task, 'in_progress')}
                          className="text-[10px] px-2 py-1 bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 rounded-lg hover:bg-blue-200"
                        >
                          قيد التنفيذ
                        </button>
                      )}
                      {task.status !== 'completed' && (
                        <button
                          onClick={() => handleMoveStatus(task, 'completed')}
                          className="text-[10px] px-2 py-1 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 rounded-lg hover:bg-emerald-200"
                        >
                          اكتمال
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* New Task Modal */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <h3 className="font-cairo font-bold text-base text-slate-900 dark:text-white">
              إسناد تكليف أو مهمة إدارية
            </h3>

            <form onSubmit={handleCreateTask} className="space-y-3 text-xs">
              <div>
                <label className="font-medium text-slate-500">عنوان التكليف:</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="مثال: إعداد التقرير الربعي لمصروفات الديوان..."
                  required
                  className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>

              <div>
                <label className="font-medium text-slate-500">تفاصيل ومخرجات المهمة:</label>
                <textarea
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  rows={3}
                  className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-medium text-slate-500">المكلف بالتنفيذ:</label>
                  <select
                    value={newAssignedEmpId}
                    onChange={(e) => setNewAssignedEmpId(e.target.value)}
                    className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  >
                    {employees.map((e) => (
                      <option key={e.id} value={e.id}>
                        {e.name} ({e.title})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-medium text-slate-500">تاريخ الإنجاز المطلوب:</label>
                  <input
                    type="date"
                    value={newDueDate}
                    onChange={(e) => setNewDueDate(e.target.value)}
                    className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="font-medium text-slate-500">درجة الأهمية:</label>
                <select
                  value={newPriority}
                  onChange={(e) => setNewPriority(e.target.value as any)}
                  className="w-full mt-1 p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                >
                  <option value="normal">عادي</option>
                  <option value="urgent">عاجل وفوري</option>
                </select>
              </div>

              <div className="flex items-center justify-between pt-3 border-t">
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 text-white rounded-xl font-bold"
                >
                  تأكيد إسناد المهمة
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
