import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Badge from '../components/common/Badge.jsx';
import Button from '../components/common/Button.jsx';
import Card from '../components/common/Card.jsx';
import AnalyticsCards from '../components/dashboard/AnalyticsCards.jsx';
import ProgressChart from '../components/dashboard/ProgressChart.jsx';
import ProjectBreakdownChart from '../components/dashboard/ProjectBreakdownChart.jsx';
import { KPI_SUMMARY } from '../config/mockAnalytics.js';
import { useProjectProgress } from '../context/ProjectProgressContext.jsx';
import '../styles/dashboard.css';

const STATUS_META = {
  done: { label: 'Completed', variant: 'done' },
  'in-progress': { label: 'In Progress', variant: 'progress' },
  'needs-followup': { label: 'Needs Follow-Up', variant: 'followup' },
};

/**
 * Clean White Admin Dashboard overview combining live follow-up KPIs and charts.
 */
export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const { learnerRecords, pendingFollowUpsCount } = useProjectProgress();

  const liveSummary = {
    ...KPI_SUMMARY,
    pendingFollowUps: {
      ...KPI_SUMMARY.pendingFollowUps,
      value: pendingFollowUpsCount,
    },
  };

  return (
    <div className="sb-dashboard">
      <AnalyticsCards summary={liveSummary} />

      <div className="sb-charts-grid">
        <ProgressChart />
        <ProjectBreakdownChart />
      </div>

      <Card>
        <div className="sb-activity-header">
          <div>
            <h2 className="sb-chart-card__title">Recent Learner Activity</h2>
            <p className="sb-chart-card__subtitle">
              Latest blueprint milestones and follow-up flags
            </p>
          </div>

          <Button
            variant="secondary"
            size="sm"
            onClick={() => navigate('/admin/follow-ups')}
          >
            <span>View All Follow-Ups</span>
            <ArrowRight size={14} />
          </Button>
        </div>

        <div className="sb-activity-list">
          {learnerRecords.slice(0, 5).map((entry) => {
            const statusInfo = STATUS_META[entry.status] || { label: 'Active', variant: 'neutral' };
            return (
              <div key={entry.id} className="sb-activity-row">
                <div className="sb-activity-row__main">
                  <div className="sb-activity-row__learner">{entry.learnerName}</div>
                  <div className="sb-activity-row__meta">
                    {entry.activeProject} · Step {entry.completedSteps} of {entry.totalSteps}
                  </div>
                </div>

                <div className="sb-activity-row__right">
                  <span className="sb-activity-row__time">{entry.lastActivity}</span>
                  <Badge variant={statusInfo.variant} dot>
                    {statusInfo.label}
                  </Badge>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
