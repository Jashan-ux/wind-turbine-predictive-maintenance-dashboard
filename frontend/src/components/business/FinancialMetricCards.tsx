import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Target, AlertTriangle } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { useCountUp } from '../../hooks/useCountUp';

const DONUT_DATA = [
  { name: 'Gearbox', value: 1200, color: '#2979FF' },
  { name: 'Blade', value: 890, color: '#00C853' },
  { name: 'Generator', value: 650, color: '#FF9100' },
  { name: 'Other', value: 960, color: '#9CA3AF' },
];

function SavingsCard() {
  const monthly = useCountUp(124);
  const quarterly = useCountUp(389);
  const ytd = useCountUp(3700);

  return (
    <div className="industrial-card p-5">
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-montserrat font-600 uppercase tracking-wider" style={{ color: 'var(--color-text-secondary)' }}>
          Savings Realized
        </p>
        <DollarSign size={16} style={{ color: '#00C853' }} />
      </div>
      <div className="space-y-2">
        <div className="flex justify-between items-baseline">
          <span className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>This Month</span>
          <span className="font-mono font-bold text-sm" style={{ color: '#00C853' }}>${monthly}M</span>
        </div>
        <div className="flex justify-between items-baseline">
          <span className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>This Quarter</span>
          <span className="font-mono font-bold text-sm" style={{ color: '#00C853' }}>${quarterly}M</span>
        </div>
        <div className="flex justify-between items-baseline">
          <span className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>YTD</span>
          <span className="font-mono font-bold text-xl" style={{ color: '#00C853' }}>${ytd}M</span>
        </div>
        <div className="flex items-center gap-1 mt-1">
          <TrendingUp size={12} style={{ color: '#00C853' }} />
          <span className="text-xs font-mono" style={{ color: '#00C853' }}>+15% vs target</span>
        </div>
      </div>
    </div>
  );
}

function CostAvoidanceCard() {
  return (
    <div className="industrial-card p-5">
      <div className="flex items-center justify-between mb-2">
        <p className="text-xs font-montserrat font-600 uppercase tracking-wider" style={{ color: 'var(--color-text-secondary)' }}>
          Cost Avoidance
        </p>
        <span className="text-xs font-mono font-bold" style={{ color: '#2979FF' }}>78,494 failures prevented</span>
      </div>
      <ResponsiveContainer width="100%" height={120}>
        <PieChart>
          <Pie data={DONUT_DATA} cx="50%" cy="50%" innerRadius={30} outerRadius={50} dataKey="value" paddingAngle={2}>
            {DONUT_DATA.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ backgroundColor: 'var(--color-bg-card)', border: '1px solid var(--color-border)', borderRadius: '8px', fontSize: '11px' }}
            formatter={(v: number) => [`$${v}M`, '']}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="grid grid-cols-2 gap-1 mt-1">
        {DONUT_DATA.map((d, i) => (
          <div key={i} className="flex items-center gap-1.5 text-xs">
            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: d.color }} />
            <span style={{ color: 'var(--color-text-secondary)' }}>{d.name}: <span className="font-mono font-bold" style={{ color: d.color }}>${d.value}M</span></span>
          </div>
        ))}
      </div>
    </div>
  );
}

function FalseAlarmCard() {
  const alarms = useCountUp(113409);
  const cost = useCountUp(226);

  return (
    <div className="industrial-card p-5">
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-montserrat font-600 uppercase tracking-wider" style={{ color: 'var(--color-text-secondary)' }}>
          False Alarm Cost
        </p>
        <AlertTriangle size={16} style={{ color: '#FF9100' }} />
      </div>
      <div className="space-y-2">
        <div className="flex justify-between items-baseline">
          <span className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>Total Alarms</span>
          <span className="font-mono font-bold text-sm" style={{ color: '#FF9100' }}>{alarms.toLocaleString()}</span>
        </div>
        <div className="flex justify-between items-baseline">
          <span className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>Cost Incurred</span>
          <span className="font-mono font-bold text-xl" style={{ color: '#FF9100' }}>${cost}M</span>
        </div>
        <div className="flex justify-between items-baseline">
          <span className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>Cost per Alarm</span>
          <span className="font-mono text-sm" style={{ color: 'var(--color-text-primary)' }}>$2,000</span>
        </div>
        <div className="flex items-center gap-1 mt-1">
          <TrendingDown size={12} style={{ color: '#00C853' }} />
          <span className="text-xs font-mono" style={{ color: '#00C853' }}>↓5% last month</span>
        </div>
      </div>
    </div>
  );
}

function RoiCard() {
  const roi = useCountUp(52757);
  const netSavings = useCountUp(3693);

  return (
    <div className="industrial-card p-5">
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-montserrat font-600 uppercase tracking-wider" style={{ color: 'var(--color-text-secondary)' }}>
          ROI Metrics
        </p>
        <Target size={16} style={{ color: '#2979FF' }} />
      </div>
      <div className="space-y-2">
        <div className="flex justify-between items-baseline">
          <span className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>Net Savings</span>
          <span className="font-mono font-bold text-sm" style={{ color: '#00C853' }}>${netSavings}M</span>
        </div>
        <div className="flex justify-between items-baseline">
          <span className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>ROI</span>
          <span className="font-mono font-bold text-xl" style={{ color: '#2979FF' }}>{roi.toLocaleString()}%</span>
        </div>
        <div className="flex justify-between items-baseline">
          <span className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>Payback Period</span>
          <span className="font-mono font-bold text-sm" style={{ color: '#00C853' }}>3 days</span>
        </div>
        <div className="flex items-center gap-1 mt-1">
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ backgroundColor: 'rgba(0,200,83,0.15)', color: '#00C853' }}>
            Top 1% Industry
          </span>
        </div>
      </div>
    </div>
  );
}

export default function FinancialMetricCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <SavingsCard />
      <CostAvoidanceCard />
      <FalseAlarmCard />
      <RoiCard />
    </div>
  );
}
