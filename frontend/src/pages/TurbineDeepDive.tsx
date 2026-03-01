import React, { useState } from 'react';
import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetTurbine } from '../hooks/useQueries';
import { MOCK_TURBINES } from '../lib/mockData';
import QuickStatsBar from '../components/turbine/QuickStatsBar';
import HealthScoreChart from '../components/turbine/HealthScoreChart';
import FailureProbabilityChart from '../components/turbine/FailureProbabilityChart';
import RulPredictionChart from '../components/turbine/RulPredictionChart';
import SensorGrid from '../components/turbine/SensorGrid';
import ShapExplanationPanel from '../components/turbine/ShapExplanationPanel';
import MaintenanceRecommendationsPanel from '../components/turbine/MaintenanceRecommendationsPanel';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Skeleton } from '../components/ui/skeleton';

export default function TurbineDeepDive() {
  const params = useParams({ from: '/turbine/$id' });
  const navigate = useNavigate();
  const turbineId = params.id || 'T-00';
  const [brushRange, setBrushRange] = useState<[number, number] | null>(null);

  const { data: turbine, isLoading } = useGetTurbine(turbineId);
  const displayTurbine = turbine || MOCK_TURBINES.find(t => t.id === turbineId) || MOCK_TURBINES[0];

  const handleTurbineChange = (id: string) => {
    navigate({ to: '/turbine/$id', params: { id } });
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="font-montserrat font-800 text-xl" style={{ color: 'var(--color-text-primary)' }}>
            Turbine Deep Dive
          </h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--color-text-secondary)' }}>
            Engineer-level diagnostics & sensor analysis
          </p>
        </div>
        <Select value={turbineId} onValueChange={handleTurbineChange}>
          <SelectTrigger
            className="w-40 font-mono text-sm"
            style={{ backgroundColor: 'var(--color-bg-card)', borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}
          >
            <SelectValue placeholder="Select turbine" />
          </SelectTrigger>
          <SelectContent style={{ backgroundColor: 'var(--color-bg-card)', borderColor: 'var(--color-border)' }}>
            {MOCK_TURBINES.map(t => (
              <SelectItem key={t.id} value={t.id} className="font-mono text-sm">
                {t.id}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          <Skeleton className="h-20 rounded-xl" />
          <Skeleton className="h-64 rounded-xl" />
        </div>
      ) : (
        <>
          <QuickStatsBar turbine={displayTurbine} />

          {/* Time series charts */}
          <div className="space-y-4">
            <HealthScoreChart turbine={displayTurbine} brushRange={brushRange} onBrushChange={setBrushRange} />
            <FailureProbabilityChart turbine={displayTurbine} brushRange={brushRange} />
            <RulPredictionChart turbine={displayTurbine} brushRange={brushRange} />
          </div>

          {/* Sensor grid */}
          <SensorGrid turbine={displayTurbine} />

          {/* SHAP + Maintenance side by side */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
            <ShapExplanationPanel turbine={displayTurbine} />
            <MaintenanceRecommendationsPanel turbine={displayTurbine} />
          </div>
        </>
      )}
    </div>
  );
}
