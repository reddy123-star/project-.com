
import React from 'react';
import { Issue, IssueStatus } from '../types';

const statusStyles: Record<IssueStatus, { bg: string, text: string, dot: string }> = {
  [IssueStatus.Pending]: { bg: 'bg-yellow-100 dark:bg-yellow-900', text: 'text-yellow-800 dark:text-yellow-200', dot: 'bg-yellow-500' },
  [IssueStatus.InProgress]: { bg: 'bg-blue-100 dark:bg-blue-900', text: 'text-blue-800 dark:text-blue-200', dot: 'bg-blue-500' },
  [IssueStatus.Resolved]: { bg: 'bg-green-100 dark:bg-green-900', text: 'text-green-800 dark:text-green-200', dot: 'bg-green-500' },
};

const IssueCard: React.FC<{ issue: Issue }> = ({ issue }) => {
  const { bg, text, dot } = statusStyles[issue.status];
  const formattedDate = new Date(issue.date).toLocaleDateString();

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden flex flex-col transition-transform hover:scale-105 duration-300">
      {issue.imageUrl && (
        <img src={issue.imageUrl} alt={issue.title} className="w-full h-48 object-cover" />
      )}
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
            <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">{issue.category}</p>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${bg} ${text}`}>
                <svg className={`-ml-0.5 mr-1.5 h-2 w-2 ${dot}`} fill="currentColor" viewBox="0 0 8 8">
                    <circle cx="4" cy="4" r="3" />
                </svg>
                {issue.status}
            </span>
        </div>
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 flex-grow">{issue.title}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{issue.description.substring(0, 100)}{issue.description.length > 100 && '...'}</p>
        <div className="mt-auto pt-4 border-t border-gray-200 dark:border-gray-700 flex justify-between items-center text-xs text-gray-500 dark:text-gray-400">
            <span>Reported on: {formattedDate}</span>
            {issue.location && <span>Geolocated</span>}
        </div>
      </div>
    </div>
  );
};

export default IssueCard;
