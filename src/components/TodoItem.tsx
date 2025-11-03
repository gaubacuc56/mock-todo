import React, { useEffect, useState, useRef } from 'react';
import { Todo } from './TodoApp';
import { EditIcon, ClockIcon } from 'lucide-react';
interface TodoItemProps {
  todo: Todo;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  onEdit: (todo: Todo) => void;
}
export function TodoItem({
  todo,
  isSelected,
  onToggleSelect,
  onEdit
}: TodoItemProps) {
  const titleRef = useRef<HTMLParagraphElement>(null);
  const [isTruncated, setIsTruncated] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  useEffect(() => {
    const element = titleRef.current;
    if (element) {
      setIsTruncated(element.scrollWidth > element.clientWidth);
    }
  }, [todo.title]);
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };
  // Calculate days until due
  const getDaysUntilDue = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dueDate = new Date(todo.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };
  const daysUntilDue = getDaysUntilDue();
  const isDueSoon = daysUntilDue <= 1 && daysUntilDue >= 0 && !todo.completed;
  return <div className={`flex items-center gap-3 p-4 rounded-lg border transition-colors ${isSelected ? 'bg-blue-50 border-blue-300' : 'bg-gray-50 border-gray-200 hover:border-gray-300'}`}>
      <input type="checkbox" checked={isSelected} onChange={() => onToggleSelect(todo.id)} className="w-5 h-5 rounded border-gray-300 text-blue-500 focus:ring-blue-500 flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <div className="relative">
          <div className="flex items-center gap-2">
            <p ref={titleRef} className={`font-medium text-gray-800 truncate flex-1 ${todo.completed ? 'line-through text-gray-400' : ''}`} onMouseEnter={() => isTruncated && setShowTooltip(true)} onMouseLeave={() => setShowTooltip(false)}>
              {todo.title}
            </p>
            {isDueSoon && <span className="flex items-center gap-1 px-2 py-1 bg-orange-100 text-orange-700 text-xs font-medium rounded-full whitespace-nowrap flex-shrink-0">
                <ClockIcon className="w-3 h-3" />
                Due Soon
              </span>}
          </div>
          {isTruncated && showTooltip && <div className="absolute bottom-full left-0 mb-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg shadow-lg z-10 whitespace-normal break-words w-64 max-w-[calc(100vw-2rem)]">
              {todo.title}
              <div className="absolute top-full left-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
            </div>}
        </div>
        <p className="text-sm text-gray-500 mt-1">
          Due: {formatDate(todo.dueDate)}
        </p>
      </div>
      <button onClick={() => onEdit(todo)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors flex-shrink-0" title="Edit">
        <EditIcon className="w-5 h-5" />
      </button>
    </div>;
}