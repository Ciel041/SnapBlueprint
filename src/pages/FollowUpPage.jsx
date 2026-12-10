import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import FollowUpList from '../components/followup/FollowUpList.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useProjectProgress } from '../context/ProjectProgressContext.jsx';
import '../styles/dashboard.css';

const VALID_STATUSES = {
  user: new Set(['all', 'completed', 'in-progress', 'pending']),
  admin: new Set(['all', 'done', 'needs-followup', 'in-progress']),
};

/**
 * Role-aware Follow-Up List page supporting ?status= URL pre-filtering.
 */
export default function FollowUpPage() {
  const { user } = useAuth();
  const mode = user?.role === 'admin' ? 'admin' : 'user';
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [sourceFilter, setSourceFilter] = useState('all');

  const {
    userTasks,
    learnerRecords,
    toggleStepStatus,
    updateUserNote,
    updateAdminNote,
    flagForFollowUp,
    markLearnerVerified,
  } = useProjectProgress();

  const paramStatus = searchParams.get('status');
  const statusFilter = VALID_STATUSES[mode].has(paramStatus) ? paramStatus : 'all';

  const handleStatusChange = (nextStatus) => {
    const next = new URLSearchParams(searchParams);
    if (nextStatus === 'all') next.delete('status');
    else next.set('status', nextStatus);
    setSearchParams(next, { replace: true });
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSourceFilter('all');
    handleStatusChange('all');
  };

  return (
    <FollowUpList
      mode={mode}
      items={mode === 'admin' ? learnerRecords : userTasks}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      statusFilter={statusFilter}
      onStatusChange={handleStatusChange}
      sourceFilter={sourceFilter}
      onSourceChange={setSourceFilter}
      onResetFilters={handleResetFilters}
      onToggleStep={toggleStepStatus}
      onSaveNote={mode === 'admin' ? updateAdminNote : updateUserNote}
      onFlagFollowUp={flagForFollowUp}
      onMarkVerified={markLearnerVerified}
    />
  );
}
