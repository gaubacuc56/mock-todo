import React from 'react';
import { TodoItem } from './TodoItem';
import { Todo } from './TodoApp';
interface TodoListProps {
  todos: Todo[];
  selectedTodoIds: Set<string>;
  onToggleSelect: (id: string) => void;
  onEdit: (todo: Todo) => void;
}
export function TodoList({
  todos,
  selectedTodoIds,
  onToggleSelect,
  onEdit
}: TodoListProps) {
  if (todos.length === 0) {
    return <div className="text-center py-12 text-gray-400">
        <p className="text-lg">No todos to display</p>
      </div>;
  }
  return <div className="space-y-2">
      {todos.map(todo => <TodoItem key={todo.id} todo={todo} isSelected={selectedTodoIds.has(todo.id)} onToggleSelect={onToggleSelect} onEdit={onEdit} />)}
    </div>;
}