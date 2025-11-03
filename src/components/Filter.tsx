import React from 'react';
import { FilterType } from './TodoApp';
interface FilterProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}
export function Filter({
  activeFilter,
  onFilterChange
}: FilterProps) {
  const filters: {
    value: FilterType;
    label: string;
  }[] = [{
    value: 'all',
    label: 'All'
  }, {
    value: 'active',
    label: 'Active'
  }, {
    value: 'completed',
    label: 'Completed'
  }];
  return <div className="flex flex-wrap gap-2 w-full sm:w-auto">
      {filters.map(filter => <button key={filter.value} onClick={() => onFilterChange(filter.value)} className={`flex-1 sm:flex-initial px-4 py-2 rounded-lg font-medium transition-colors ${activeFilter === filter.value ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
          {filter.label}
        </button>)}
    </div>;
}