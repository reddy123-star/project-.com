
import React, { useState, useCallback, useMemo } from 'react';
import { Issue, IssueStatus } from './types';
import { SAMPLE_ISSUES } from './constants';
import Header from './components/Header';
import IssueForm from './components/IssueForm';
import IssueList from './components/IssueList';
import AdminDashboard from './components/AdminDashboard';
import { IssueContext, IssueContextType } from './context/IssueContext';

export type View = 'submit' | 'view' | 'admin';

const App: React.FC = () => {
  const [view, setView] = useState<View>('view');
  const [issues, setIssues] = useState<Issue[]>(SAMPLE_ISSUES);

  const addIssue = useCallback((newIssue: Omit<Issue, 'id' | 'date' | 'status'>) => {
    const issue: Issue = {
      ...newIssue,
      id: new Date().getTime().toString(),
      date: new Date().toISOString(),
      status: IssueStatus.Pending,
    };
    setIssues(prevIssues => [issue, ...prevIssues]);
    setView('view'); // Switch to view after submission
  }, []);

  const updateIssueStatus = useCallback((issueId: string, status: IssueStatus) => {
    setIssues(prevIssues =>
      prevIssues.map(issue =>
        issue.id === issueId ? { ...issue, status } : issue
      )
    );
  }, []);

  const contextValue: IssueContextType = useMemo(() => ({
    issues,
    addIssue,
    updateIssueStatus,
  }), [issues, addIssue, updateIssueStatus]);

  return (
    <IssueContext.Provider value={contextValue}>
      <div className="min-h-screen text-gray-800 dark:text-gray-200">
        <Header currentView={view} setView={setView} />
        <main className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto">
          {view === 'submit' && <IssueForm />}
          {view === 'view' && <IssueList />}
          {view === 'admin' && <AdminDashboard />}
        </main>
      </div>
    </IssueContext.Provider>
  );
};

export default App;
