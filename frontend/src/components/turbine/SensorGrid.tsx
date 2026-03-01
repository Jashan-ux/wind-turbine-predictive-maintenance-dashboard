import React from 'react';
import SensorCard, { type SensorStatus } from './SensorCard';
import type { TurbineMetrics } from '../../backend';

interface SensorGridProps {
  turbine: TurbineMetrics;
}

function getStatus(value: number, threshold: number, higherIsBad: boolean): SensorStatus {
  const ratio = higherIsBad ? value / threshold : threshold / value;
  if (ratio > 1.2) return 'CRITICAL';
  if (ratio > 1.05) return 'WARNING';
  if (ratio > 0.9) return 'MONITOR';
  return 'NORMAL';
}

function buildSparkData(readings: TurbineMetrics['sensorReadings'], key: keyof typeof readings[0]): number[] {
  return readings.slice(-12).map(r => r[key] as number);
}

export default function SensorGrid({ turbine }: SensorGridProps) {
  const latest = turbine.sensorReadings[turbine.sensorReadings.length - 1];
  const readings = turbine.sensorReadings;

  if (!latest) return null;

  const sensors = [
    {
      label: 'Gearbox Temperature',
      current: latest.gearboxTemp,
      baseline: 65,
      unit: '°C',
      status: getStatus(latest.gearboxTemp, 75, true),
      trend: (latest.gearboxTemp > 70 ? 'up' : 'stable') as 'up' | 'down' | 'stable',
      sparkData: buildSparkData(readings, 'gearboxTemp'),
      componentType: 'gearbox',
    },
    {
      label: 'Generator RPM',
      current: latest.rpm,
      baseline: 1500,
      unit: ' RPM',
      status: getStatus(Math.abs(latest.rpm - 1500), 50, true),
      trend: (latest.rpm < 1480 ? 'down' : 'stable') as 'up' | 'down' | 'stable',
      sparkData: buildSparkData(readings, 'rpm'),
      componentType: 'generator',
      formatValue: (v: number) => v.toFixed(0),
    },
    {
      label: 'Power Efficiency',
      current: latest.powerEfficiency * 100,
      baseline: 95,
      unit: '%',
      status: getStatus(latest.powerEfficiency * 100, 85, false),
      trend: (latest.powerEfficiency < 0.85 ? 'down' : 'stable') as 'up' | 'down' | 'stable',
      sparkData: buildSparkData(readings, 'powerEfficiency').map(v => v * 100),
      componentType: 'generator',
    },
    {
      label: 'Vibration Level',
      current: latest.vibration,
      baseline: 1.5,
      unit: ' mm/s',
      status: getStatus(latest.vibration, 3.0, true),
      trend: (latest.vibration > 2.0 ? 'up' : 'stable') as 'up' | 'down' | 'stable',
      sparkData: buildSparkData(readings, 'vibration'),
      componentType: 'blade',
    },
    {
      label: 'Phase Current',
      current: latest.phaseCurrent,
      baseline: 500,
      unit: ' A',
      status: getStatus(Math.abs(latest.phaseCurrent - 500), 25, true),
      trend: 'stable' as 'up' | 'down' | 'stable',
      sparkData: buildSparkData(readings, 'phaseCurrent'),
      componentType: 'generator',
      formatValue: (v: number) => v.toFixed(0),
    },
    {
      label: 'Drivetrain Ratio',
      current: latest.drivetrainRatio,
      baseline: 100,
      unit: '',
      status: getStatus(Math.abs(latest.drivetrainRatio - 100), 2, true),
      trend: (latest.drivetrainRatio < 98 ? 'down' : 'stable') as 'up' | 'down' | 'stable',
      sparkData: buildSparkData(readings, 'drivetrainRatio'),
      componentType: 'gearbox',
    },
    {
      label: 'Turbulence Intensity',
      current: latest.turbulenceIntensity,
      baseline: 0.15,
      unit: '',
      status: getStatus(latest.turbulenceIntensity, 0.15, true),
      trend: (latest.turbulenceIntensity > 0.15 ? 'up' : 'stable') as 'up' | 'down' | 'stable',
      sparkData: buildSparkData(readings, 'turbulenceIntensity'),
      componentType: 'blade',
      formatValue: (v: number) => v.toFixed(3),
    },
    {
      label: 'Reactive Power Ratio',
      current: latest.reactivePowerRatio,
      baseline: 0.15,
      unit: '',
      status: getStatus(latest.reactivePowerRatio, 0.20, true),
      trend: (latest.reactivePowerRatio > 0.20 ? 'up' : 'stable') as 'up' | 'down' | 'stable',
      sparkData: buildSparkData(readings, 'reactivePowerRatio'),
      componentType: 'generator',
      formatValue: (v: number) => v.toFixed(3),
    },
    {
      label: 'Overall Health',
      current: turbine.healthScore,
      baseline: 80,
      unit: '/100',
      status: (turbine.healthScore < 50 ? 'CRITICAL' : turbine.healthScore < 75 ? 'WARNING' : 'NORMAL') as SensorStatus,
      trend: (turbine.healthScore < 60 ? 'down' : 'stable') as 'up' | 'down' | 'stable',
      sparkData: readings.slice(-12).map((_, i) => Math.max(0, turbine.healthScore - (12 - i) * 0.3)),
      componentType: 'gearbox',
      formatValue: (v: number) => v.toFixed(0),
    },
  ];

  return (
    <div>
      <h3 className="font-montserrat font-700 text-sm mb-3" style={{ color: 'var(--color-text-primary)' }}>
        Real-Time Sensor Dashboard
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {sensors.map((s, i) => (
          <SensorCard key={i} {...s} />
        ))}
      </div>
    </div>
  );
}
