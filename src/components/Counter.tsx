import React from 'react';
import { CheckCircleIcon } from 'lucide-react';
interface CounterProps {
  total: number;
  filtered: number;
}
export function Counter({
  total,
  filtered
}: CounterProps) {
  return <div className="flex items-center gap-2 text-gray-700">
      <CheckCircleIcon className="w-5 h-5 text-blue-500" />
      <span className="font-medium">
        {filtered} of {total} {total === 1 ? 'todo' : 'todos'}
      </span>
    </div>;
}