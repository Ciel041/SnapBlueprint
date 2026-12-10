import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { PROJECT_BREAKDOWN } from '../../config/mockAnalytics.js';
import Card from '../common/Card.jsx';

function BreakdownTooltip({ active, payload, total }) {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;
  const pct = total > 0 ? Math.round((item.completed / total) * 100) : 0;

  return (
    <div className="sb-chart-tooltip">
      <div className="sb-chart-tooltip__title">{item.name}</div>
      <div className="sb-chart-tooltip__row">
        <span>Completed</span>
        <span className="sb-chart-tooltip__val">{item.completed}</span>
      </div>
      <div className="sb-chart-tooltip__row">
        <span>Share</span>
        <span className="sb-chart-tooltip__val">{pct}%</span>
      </div>
    </div>
  );
}

/**
 * Donut chart displaying completed builds across starter blueprints and Screenshot AI.
 */
export default function ProjectBreakdownChart({ data = PROJECT_BREAKDOWN }) {
  const total = data.reduce((sum, item) => sum + item.completed, 0);

  return (
    <Card className="sb-chart-card">
      <div className="sb-chart-card__header">
        <div>
          <h2 className="sb-chart-card__title">Blueprint Mix</h2>
          <p className="sb-chart-card__subtitle">
            {total.toLocaleString()} total builds across 4 blueprints + AI
          </p>
        </div>
      </div>

      <div className="sb-chart-wrap" style={{ height: 210 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="completed"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={56}
              outerRadius={86}
              paddingAngle={3}
              stroke="none"
            >
              {data.map((entry) => (
                <Cell key={entry.id} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<BreakdownTooltip total={total} />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="sb-legend-list">
        {data.map((entry) => (
          <span key={entry.id} className="sb-legend-pill">
            <span
              className="sb-legend-pill__swatch"
              style={{ backgroundColor: entry.color }}
              aria-hidden="true"
            />
            <span>{entry.name}</span>
            <span className="sb-legend-pill__count">{entry.completed}</span>
          </span>
        ))}
      </div>
    </Card>
  );
}
