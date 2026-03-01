import React, { useState } from 'react';
import { CheckCircle, Clock, Wrench, Package, Calendar } from 'lucide-react';
import type { TurbineMetrics } from '../../backend';
import { toast } from 'sonner';

interface MaintenanceRecommendationsPanelProps {
  turbine: TurbineMetrics;
}

const PRIORITY_GROUPS = [
  {
    priority: 1,
    label: 'Within 24 Hours',
    color: '#D50000',
    bgColor: 'rgba(213,0,0,0.08)',
    actions: [
      'Inspect gearbox — temperature anomaly detected',
      'Check lubricant levels and oil quality',
      'Listen for unusual bearing noise',
    ],
    estimatedTime: '3 hours',
  },
  {
    priority: 2,
    label: 'Within 7 Days',
    color: '#FF9100',
    bgColor: 'rgba(255,145,0,0.08)',
    actions: [
      'Schedule vibration analysis',
      'Inspect coupling alignment',
      'Review oil sample results',
    ],
    estimatedTime: '2 hours',
  },
  {
    priority: 3,
    label: 'Next Scheduled Maintenance',
    color: '#2979FF',
    bgColor: 'rgba(41,121,255,0.08)',
    actions: [
      'Plan gearbox oil change',
      'Inspect cooling system',
      'Calibrate temperature sensors',
    ],
    estimatedTime: '4 hours',
    dueIn: '14 days',
  },
];

const REQUIRED_PARTS = [
  { name: 'Gearbox oil (20L)', status: 'In Stock', color: '#00C853' },
  { name: 'Filters (2x)', status: 'Order Needed', color: '#FF9100' },
  { name: 'Temperature sensor', status: 'Available', color: '#2979FF' },
];

export default function MaintenanceRecommendationsPanel({ turbine }: MaintenanceRecommendationsPanelProps) {
  const [scheduled, setScheduled] = useState(false);

  const handleSchedule = () => {
    setScheduled(true);
    toast.success(`Maintenance scheduled for ${turbine.id}`, {
      description: 'Work order created. Technician will be notified within 1 hour.',
    });
  };

  return (
    <div
      className="rounded-xl p-5 flex flex-col gap-4"
      style={{ backgroundColor: 'var(--color-bg-card)', border: '1px solid var(--color-border)' }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Wrench size={16} style={{ color: 'var(--color-accent-blue)' }} />
          <h3 className="font-montserrat font-700 text-sm" style={{ color: 'var(--color-text-primary)' }}>
            Maintenance Recommendations
          </h3>
        </div>
        <button
          className="btn-primary text-xs py-2 px-4"
          style={{ minHeight: '36px', opacity: scheduled ? 0.6 : 1 }}
          onClick={handleSchedule}
          disabled={scheduled}
        >
          <Calendar size={12} />
          {scheduled ? 'Scheduled ✓' : 'Schedule Now'}
        </button>
      </div>

      {/* Priority groups */}
      <div className="space-y-3">
        {PRIORITY_GROUPS.map(group => (
          <div
            key={group.priority}
            className="rounded-lg p-3"
            style={{ backgroundColor: group.bgColor, border: `1px solid ${group.color}30` }}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span
                  className="text-xs font-bold px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: `${group.color}20`, color: group.color }}
                >
                  P{group.priority}
                </span>
                <span className="text-xs font-montserrat font-600" style={{ color: group.color }}>
                  {group.label}
                </span>
              </div>
              <div className="flex items-center gap-1 text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                <Clock size={10} />
                <span className="font-mono">{group.estimatedTime}</span>
                {group.dueIn && <span className="ml-1">• Due in {group.dueIn}</span>}
              </div>
            </div>
            <ul className="space-y-1">
              {group.actions.map((action, i) => (
                <li key={i} className="flex items-start gap-2 text-xs" style={{ color: 'var(--color-text-primary)' }}>
                  <CheckCircle size={10} className="mt-0.5 flex-shrink-0" style={{ color: group.color }} />
                  {action}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Required parts */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <Package size={14} style={{ color: 'var(--color-text-secondary)' }} />
          <span className="text-xs font-montserrat font-600 uppercase tracking-wide" style={{ color: 'var(--color-text-secondary)' }}>
            Required Parts
          </span>
        </div>
        <div className="space-y-1.5">
          {REQUIRED_PARTS.map((part, i) => (
            <div key={i} className="flex items-center justify-between text-xs">
              <span style={{ color: 'var(--color-text-primary)' }}>{part.name}</span>
              <span
                className="font-semibold px-2 py-0.5 rounded-full"
                style={{ backgroundColor: `${part.color}15`, color: part.color }}
              >
                {part.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
