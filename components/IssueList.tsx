
import React, { useState, useContext, useMemo } from 'react';
import { IssueContext } from '../context/IssueContext';
import { IssueCategory, IssueStatus } from '../types';
import IssueCard from './IssueCard';
import FilterControls from './FilterControls';

const IssueList: React.FC = () => {
  const context = useContext(IssueContext);
  if (!context) throw new Error('IssueList must be used within an IssueProvider');
  const { issues } = context;

  const [categoryFilter, setCategoryFilter] = useState<IssueCategory | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<IssueStatus | 'all'>('all');

  const filteredIssues = useMemo(() => {
    return issues.filter(issue => {
      const categoryMatch = categoryFilter === 'all' || issue.category === categoryFilter;
      const statusMatch = statusFilter === 'all' || issue.status === statusFilter;
      return categoryMatch && statusMatch;
    });
  }, [issues, categoryFilter, statusFilter]);

  return (
    <div className="space-y-6">
      <FilterControls 
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
      />
      {filteredIssues.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredIssues.map(issue => (
            <IssueCard key={issue.id} issue={issue} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg shadow-md">
          <h3 className="text-xl font-medium text-gray-700 dark:text-gray-300">No issues found.</h3>
          <p className="mt-2 text-gray-500 dark:text-gray-400">Try adjusting your filters or submitting a new issue!</p>
        </div>
      )}
    </div>
  );
};

export default IssueList;
