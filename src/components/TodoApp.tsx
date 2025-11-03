import React, { useState } from 'react';
import { TodoList } from './TodoList';
import { Counter } from './Counter';
import { Filter } from './Filter';
import { AddEditModal } from './AddEditModal';
import { ConfirmModal } from './ConfirmModal';
import { PlusIcon, TrashIcon, CheckIcon } from 'lucide-react';
export interface Todo {
  id: string;
  title: string;
  dueDate: string;
  completed: boolean;
}
export type FilterType = 'all' | 'active' | 'completed';
// Helper function to get date string in YYYY-MM-DD format
const getDateString = (daysFromNow: number) => {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  return date.toISOString().split('T')[0];
};
// Mock data with various due dates
const mockTodos: Todo[] = [{
  id: '1',
  title: 'Review project proposal and provide feedback to the team',
  dueDate: getDateString(0),
  completed: false
}, {
  id: '2',
  title: 'Complete quarterly report',
  dueDate: getDateString(1),
  completed: false
}, {
  id: '3',
  title: 'Schedule team meeting for next sprint planning',
  dueDate: getDateString(5),
  completed: false
}, {
  id: '4',
  title: 'Update documentation',
  dueDate: getDateString(-2),
  completed: true
}, {
  id: '5',
  title: 'Prepare presentation slides for client meeting and review with stakeholders',
  dueDate: getDateString(1),
  completed: false
}];
export function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>(mockTodos);
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [isAddEditModalOpen, setIsAddEditModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [selectedTodoIds, setSelectedTodoIds] = useState<Set<string>>(new Set());
  const handleAddTodo = (title: string, dueDate: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      title,
      dueDate,
      completed: false
    };
    setTodos([...todos, newTodo]);
    setIsAddEditModalOpen(false);
  };
  const handleEditTodo = (id: string, title: string, dueDate: string) => {
    setTodos(todos.map(todo => todo.id === id ? {
      ...todo,
      title,
      dueDate
    } : todo));
    setIsAddEditModalOpen(false);
    setEditingTodo(null);
  };
  const handleBulkDelete = () => {
    setIsConfirmModalOpen(true);
  };
  const confirmDelete = () => {
    setTodos(todos.filter(todo => !selectedTodoIds.has(todo.id)));
    setSelectedTodoIds(new Set());
    setIsConfirmModalOpen(false);
  };
  const handleBulkComplete = () => {
    setTodos(todos.map(todo => selectedTodoIds.has(todo.id) ? {
      ...todo,
      completed: true
    } : todo));
    setSelectedTodoIds(new Set());
  };
  const handleToggleSelect = (id: string) => {
    const newSelected = new Set(selectedTodoIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedTodoIds(newSelected);
  };
  const openAddModal = () => {
    setEditingTodo(null);
    setIsAddEditModalOpen(true);
  };
  const openEditModal = (todo: Todo) => {
    setEditingTodo(todo);
    setIsAddEditModalOpen(true);
  };
  const filteredTodos = todos.filter(todo => {
    if (activeFilter === 'active') return !todo.completed;
    if (activeFilter === 'completed') return todo.completed;
    return true;
  });
  const hasSelection = selectedTodoIds.size > 0;
  // Only show complete button when not in completed tab
  const showCompleteButton = activeFilter !== 'completed';
  return <div className="max-w-4xl mx-auto py-4 sm:py-8 px-4 h-screen flex flex-col">
      <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 flex flex-col h-full overflow-hidden">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4 sm:mb-6">
          Todo List
        </h1>
        <div className="mb-4 sm:mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <Counter total={todos.length} filtered={filteredTodos.length} />
          <Filter activeFilter={activeFilter} onFilterChange={setActiveFilter} />
        </div>
        <button onClick={openAddModal} className="w-full flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-4 rounded-lg transition-colors mb-4">
          <PlusIcon className="w-5 h-5" />
          Add New Todo
        </button>
        <div className="mb-4 flex flex-col sm:flex-row gap-3 p-4 bg-gray-50 border border-gray-200 rounded-lg">
          <span className={`flex-1 font-medium text-center sm:text-left ${hasSelection ? 'text-blue-700' : 'text-gray-400'}`}>
            {hasSelection ? `${selectedTodoIds.size} ${selectedTodoIds.size === 1 ? 'item' : 'items'} selected` : 'No items selected'}
          </span>
          <div className="flex gap-2 sm:gap-3">
            {showCompleteButton && <button onClick={handleBulkComplete} disabled={!hasSelection} className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-3 sm:px-4 py-2 bg-green-500 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-green-600 disabled:hover:bg-green-500">
                <CheckIcon className="w-4 h-4" />
                <span className="hidden sm:inline">Complete</span>
              </button>}
            <button onClick={handleBulkDelete} disabled={!hasSelection} className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-3 sm:px-4 py-2 bg-red-500 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-red-600 disabled:hover:bg-red-500">
              <TrashIcon className="w-4 h-4" />
              <span className="hidden sm:inline">Delete</span>
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto min-h-0">
          <TodoList todos={filteredTodos} selectedTodoIds={selectedTodoIds} onToggleSelect={handleToggleSelect} onEdit={openEditModal} />
        </div>
        <AddEditModal isOpen={isAddEditModalOpen} onClose={() => {
        setIsAddEditModalOpen(false);
        setEditingTodo(null);
      }} onSave={editingTodo ? handleEditTodo : handleAddTodo} editingTodo={editingTodo} />
        <ConfirmModal isOpen={isConfirmModalOpen} onClose={() => {
        setIsConfirmModalOpen(false);
      }} onConfirm={confirmDelete} />
      </div>
    </div>;
}