
import React from 'react';
import { Issue, IssueStatus } from '../types';

export interface IssueContextType {
  issues: Issue[];
  addIssue: (newIssue: Omit<Issue, 'id' | 'date' | 'status'>) => void;
  updateIssueStatus: (issueId: string, status: IssueStatus) => void;
}

export const IssueContext = React.createContext<IssueContextType | undefined>(undefined);
