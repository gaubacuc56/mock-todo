import React, { useEffect, useState } from 'react';
import { Todo } from './TodoApp';
import { XIcon } from 'lucide-react';
interface AddEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (titleOrId: string, titleOrDueDate: string, dueDate?: string) => void;
  editingTodo: Todo | null;
}
export function AddEditModal({
  isOpen,
  onClose,
  onSave,
  editingTodo
}: AddEditModalProps) {
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('');
  // Get today's date in YYYY-MM-DD format for min attribute
  const today = new Date().toISOString().split('T')[0];
  useEffect(() => {
    if (editingTodo) {
      setTitle(editingTodo.title);
      setDueDate(editingTodo.dueDate);
    } else {
      setTitle('');
      setDueDate('');
    }
  }, [editingTodo, isOpen]);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && dueDate) {
      if (editingTodo) {
        onSave(editingTodo.id, title.trim(), dueDate);
      } else {
        onSave(title.trim(), dueDate);
      }
      setTitle('');
      setDueDate('');
    }
  };
  if (!isOpen) return null;
  return <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800">
            {editingTodo ? 'Edit Todo' : 'Add New Todo'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <XIcon className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
              Title
            </label>
            <input id="title" type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="Enter todo title" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" required />
          </div>
          <div>
            <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700 mb-2">
              Due Date
            </label>
            <input id="dueDate" type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} min={today} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" required />
          </div>
          <div className="flex gap-3 pt-4">
            <button type="button" onClick={onClose} className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              Cancel
            </button>
            <button type="submit" className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
              {editingTodo ? 'Save' : 'Add'}
            </button>
          </div>
        </form>
      </div>
    </div>;
}