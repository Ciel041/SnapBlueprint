import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Users,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { KPI_SUMMARY } from '../../config/mockAnalytics.js';
import Badge from '../common/Badge.jsx';
import Card from '../common/Card.jsx';
import MotionWrapper from '../common/MotionWrapper.jsx';

/**
 * Staggered 4-card KPI overview row for the Admin Dashboard.
 */
export default function AnalyticsCards({ summary = KPI_SUMMARY }) {
  const navigate = useNavigate();

  const cards = [
    {
      key: 'learners',
      label: 'Total Learners',
      value: summary.totalLearners.value.toLocaleString(),
      icon: Users,
      iconClass: '',
      badgeVariant: 'done',
      badgeText: summary.totalLearners.trend,
      subText: summary.totalLearners.caption,
    },
    {
      key: 'steps',
      label: 'Steps Completed',
      value: summary.stepsCompleted.value.toLocaleString(),
      icon: CheckCircle2,
      iconClass: 'sb-kpi-card__icon--emerald',
      badgeVariant: 'accent',
      badgeText: summary.stepsCompleted.weeklyDelta,
      subText: summary.stepsCompleted.caption,
    },
    {
      key: 'websites',
      label: 'Websites Built',
      value: summary.websitesBuilt.value.toLocaleString(),
      icon: Globe,
      iconClass: '',
      badgeVariant: 'neutral',
      badgeText: `${summary.websitesBuilt.starterCount} Starter vs. ${summary.websitesBuilt.aiCount} Screenshot AI`,
      subText: 'Completed builds',
    },
    {
      key: 'followups',
      label: 'Pending Follow-Ups',
      value: summary.pendingFollowUps.value.toLocaleString(),
      icon: AlertCircle,
      iconClass: 'sb-kpi-card__icon--rose',
      badgeVariant: 'followup',
      badgeText: summary.pendingFollowUps.label,
      subText: 'Open queue',
      onClick: () => navigate('/admin/follow-ups?status=needs-followup'),
    },
  ];

  return (
    <MotionWrapper mode="stagger" className="sb-kpi-grid">
      {cards.map((item) => {
        const Icon = item.icon;
        const inner = (
          <Card hoverLift className="sb-kpi-card">
            <div className="sb-kpi-card__top">
              <span className="sb-kpi-card__label">{item.label}</span>
              <span className={`sb-kpi-card__icon ${item.iconClass}`.trim()} aria-hidden="true">
                <Icon size={17} />
              </span>
            </div>

            <div className="sb-kpi-card__value">{item.value}</div>

            <div className="sb-kpi-card__footer">
              <Badge variant={item.badgeVariant} dot={item.key === 'followups'}>
                {item.badgeText}
              </Badge>
              <span className="sb-kpi-card__sub">
                {item.subText}
                {item.onClick && <ArrowUpRight size={12} style={{ verticalAlign: '-1px', marginLeft: 3 }} />}
              </span>
            </div>
          </Card>
        );

        return (
          <MotionWrapper mode="item" key={item.key}>
            {item.onClick ? (
              <button
                type="button"
                className="sb-kpi-card--clickable"
                onClick={item.onClick}
                aria-label="Review pending follow-ups"
              >
                {inner}
              </button>
            ) : (
              inner
            )}
          </MotionWrapper>
        );
      })}
    </MotionWrapper>
  );
}
