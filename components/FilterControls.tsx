
import React from 'react';
import { IssueCategory, IssueStatus } from '../types';

interface FilterControlsProps {
    categoryFilter: IssueCategory | 'all';
    setCategoryFilter: (value: IssueCategory | 'all') => void;
    statusFilter: IssueStatus | 'all';
    setStatusFilter: (value: IssueStatus | 'all') => void;
}

const FilterControls: React.FC<FilterControlsProps> = ({ categoryFilter, setCategoryFilter, statusFilter, setStatusFilter }) => {
    return (
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
                <label htmlFor="category-filter" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Filter by Category</label>
                <select 
                    id="category-filter" 
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value as IssueCategory | 'all')}
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                >
                    <option value="all">All Categories</option>
                    {Object.values(IssueCategory).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
            </div>
            <div className="flex-1">
                <label htmlFor="status-filter" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Filter by Status</label>
                <select 
                    id="status-filter" 
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as IssueStatus | 'all')}
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                >
                    <option value="all">All Statuses</option>
                    {Object.values(IssueStatus).map(stat => <option key={stat} value={stat}>{stat}</option>)}
                </select>
            </div>
        </div>
    );
}

export default FilterControls;
