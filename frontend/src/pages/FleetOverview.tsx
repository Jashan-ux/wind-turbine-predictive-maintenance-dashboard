import React from 'react';
import { useGetAllTurbines } from '../hooks/useQueries';
import KpiCardGrid from '../components/fleet/KpiCardGrid';
import WindFarmMap from '../components/fleet/WindFarmMap';
import RiskPriorityQueue from '../components/fleet/RiskPriorityQueue';
import { Skeleton } from '../components/ui/skeleton';
import { MOCK_TURBINES } from '../lib/mockData';

export default function FleetOverview() {
  const { data: turbines, isLoading } = useGetAllTurbines();
  const displayTurbines = turbines && turbines.length > 0 ? turbines : MOCK_TURBINES;

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Page header */}
      <div>
        <h1 className="font-montserrat font-800 text-xl" style={{ color: 'var(--color-text-primary)' }}>
          Fleet Command Center
        </h1>
        <p className="text-sm mt-0.5" style={{ color: 'var(--color-text-secondary)' }}>
          22 turbines monitored • Real-time predictive analytics
        </p>
      </div>

      {/* KPI Cards */}
      {isLoading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-36 rounded-xl" />)}
        </div>
      ) : (
        <KpiCardGrid turbines={displayTurbines} />
      )}

      {/* Map + Priority Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5" style={{ minHeight: '480px' }}>
        <div className="lg:col-span-2">
          <WindFarmMap turbines={displayTurbines} />
        </div>
        <div className="lg:col-span-1" style={{ minHeight: '480px' }}>
          <RiskPriorityQueue turbines={displayTurbines} />
        </div>
      </div>
    </div>
  );
}
