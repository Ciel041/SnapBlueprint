import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { WEEKLY_ACTIVITY } from '../../config/mockAnalytics.js';
import Card from '../common/Card.jsx';

const RANGES = [
  { id: '7w', label: '7 Weeks', count: 7 },
  { id: '4w', label: '4 Weeks', count: 4 },
];

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const row = payload[0].payload;

  return (
    <div className="sb-chart-tooltip">
      <div className="sb-chart-tooltip__title">Week of {label}</div>
      <div className="sb-chart-tooltip__row">
        <span>Steps Completed</span>
        <span className="sb-chart-tooltip__val">{row.stepsCompleted.toLocaleString()}</span>
      </div>
      <div className="sb-chart-tooltip__row">
        <span>Screenshot AI Snaps</span>
        <span className="sb-chart-tooltip__val">{row.aiSnapsCreated}</span>
      </div>
    </div>
  );
}

/**
 * Weekly completed steps AreaChart styled in the 3-color Cobalt/Ink/Paper palette.
 */
export default function ProgressChart({ data = WEEKLY_ACTIVITY }) {
  const [range, setRange] = useState('7w');
  const activeCount = RANGES.find((r) => r.id === range)?.count || 7;
  const chartData = data.slice(-activeCount);

  return (
    <Card className="sb-chart-card">
      <div className="sb-chart-card__header">
        <div>
          <h2 className="sb-chart-card__title">Weekly Step Velocity</h2>
          <p className="sb-chart-card__subtitle">
            Completed blueprint milestones across all learners
          </p>
        </div>

        <div className="sb-range-pills" role="tablist" aria-label="Timeframe">
          {RANGES.map((opt) => (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={range === opt.id}
              className={`sb-range-pill ${range === opt.id ? 'is-active' : ''}`}
              onClick={() => setRange(opt.id)}
            >
              {range === opt.id && (
                <motion.span
                  layoutId="progressRangePill"
                  className="sb-range-pill__bg"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
              <span className="sb-range-pill__label">{opt.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="sb-chart-wrap" style={{ height: 270 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 8, right: 8, left: -14, bottom: 0 }}>
            <defs>
              <linearGradient id="sbStepsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0047FF" stopOpacity={0.24} />
                <stop offset="95%" stopColor="#0047FF" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="#E5DEC9" />
            <XAxis
              dataKey="week"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#666872', fontSize: 12 }}
              dy={8}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#666872', fontSize: 12 }}
            />
            <Tooltip content={<ChartTooltip />} />
            <Area
              type="monotone"
              dataKey="stepsCompleted"
              stroke="#0047FF"
              strokeWidth={2.5}
              fill="url(#sbStepsGradient)"
              activeDot={{ r: 5, fill: '#111216', stroke: '#F2ECE1', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
