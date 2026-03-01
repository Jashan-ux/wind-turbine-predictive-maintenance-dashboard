import type { TurbineMetrics, SensorReading, FleetMetrics } from '../backend';

export interface HistoricalEvent {
  type: 'failure' | 'predicted' | 'maintenance' | 'retraining';
  timestamp: number;
  turbineId: string;
  description: string;
}

// Generate deterministic mock sensor readings for a turbine
export function generateSensorReadings(turbineIndex: number, count: number = 30): SensorReading[] {
  const readings: SensorReading[] = [];
  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;

  const baseGearboxTemp = 60 + (turbineIndex % 5) * 4;
  const baseRpm = 1480 + (turbineIndex % 3) * 10;
  const basePowerEff = 0.88 + (turbineIndex % 4) * 0.02;
  const baseVibration = 1.2 + (turbineIndex % 5) * 0.2;

  for (let i = count - 1; i >= 0; i--) {
    const t = i / count;
    const degradation = turbineIndex < 5 ? t * 0.3 : 0;
    const noise = Math.sin(i * 2.3) * 0.05;

    readings.push({
      timestamp: BigInt(now - i * dayMs),
      gearboxTemp: baseGearboxTemp + degradation * 20 + noise * 10,
      rpm: baseRpm - degradation * 50 + noise * 20,
      powerEfficiency: basePowerEff - degradation * 0.15 + noise * 0.02,
      vibration: baseVibration + degradation * 1.5 + noise * 0.3,
      phaseCurrent: 490 + (turbineIndex % 3) * 5 + noise * 10,
      drivetrainRatio: 99.5 - degradation * 2 + noise * 0.5,
      turbulenceIntensity: 0.12 + degradation * 0.08 + noise * 0.02,
      reactivePowerRatio: 0.15 + degradation * 0.1 + noise * 0.02,
    });
  }
  return readings;
}

export function generateShapContributions(turbineIndex: number): number[] {
  const base = turbineIndex < 3 ? 0.6 : turbineIndex < 8 ? 0.3 : 0.1;
  return [
    base * 0.35,
    base * 0.20,
    -base * 0.15,
    base * 0.12,
    base * 0.08,
    base * 0.06,
    -base * 0.04,
    base * 0.03,
    base * 0.02,
    -base * 0.01,
  ];
}

export function generateMockTurbines(): TurbineMetrics[] {
  const turbines: TurbineMetrics[] = [];

  const configs = [
    { id: 'T-00', health: 42, risk: 'critical', failProb: 0.82, rul: 12 },
    { id: 'T-01', health: 38, risk: 'critical', failProb: 0.78, rul: 8 },
    { id: 'T-02', health: 45, risk: 'critical', failProb: 0.71, rul: 15 },
    { id: 'T-03', health: 58, risk: 'warning', failProb: 0.52, rul: 28 },
    { id: 'T-04', health: 62, risk: 'warning', failProb: 0.48, rul: 35 },
    { id: 'T-05', health: 55, risk: 'warning', failProb: 0.55, rul: 22 },
    { id: 'T-06', health: 67, risk: 'warning', failProb: 0.41, rul: 42 },
    { id: 'T-07', health: 71, risk: 'warning', failProb: 0.38, rul: 48 },
    { id: 'T-08', health: 64, risk: 'warning', failProb: 0.44, rul: 38 },
    { id: 'T-09', health: 69, risk: 'warning', failProb: 0.39, rul: 45 },
    { id: 'T-10', health: 82, risk: 'healthy', failProb: 0.12, rul: 120 },
    { id: 'T-11', health: 88, risk: 'healthy', failProb: 0.08, rul: 145 },
    { id: 'T-12', health: 91, risk: 'healthy', failProb: 0.06, rul: 180 },
    { id: 'T-13', health: 85, risk: 'healthy', failProb: 0.10, rul: 130 },
    { id: 'T-14', health: 93, risk: 'healthy', failProb: 0.04, rul: 200 },
    { id: 'T-15', health: 87, risk: 'healthy', failProb: 0.09, rul: 155 },
    { id: 'T-16', health: 90, risk: 'healthy', failProb: 0.07, rul: 170 },
    { id: 'T-17', health: 84, risk: 'healthy', failProb: 0.11, rul: 125 },
    { id: 'T-18', health: 92, risk: 'healthy', failProb: 0.05, rul: 190 },
    { id: 'T-19', health: 86, risk: 'healthy', failProb: 0.09, rul: 148 },
    { id: 'T-20', health: 89, risk: 'healthy', failProb: 0.07, rul: 162 },
    { id: 'T-21', health: 94, risk: 'healthy', failProb: 0.03, rul: 210 },
  ];

  configs.forEach((config, index) => {
    turbines.push({
      id: config.id,
      healthScore: config.health,
      riskLevel: config.risk,
      failureProbability: config.failProb,
      remainingUsefulLife: config.rul,
      sensorReadings: generateSensorReadings(index),
      shapContributions: generateShapContributions(index),
      maintenanceEvents: [],
    });
  });

  return turbines;
}

export const MOCK_TURBINES = generateMockTurbines();

export const MOCK_FLEET_METRICS: FleetMetrics = {
  totalSavings: 3700000000,
  costAvoidance: 3700000000,
  falseAlarmCosts: 226800000,
  roi: 52757,
  confusionMatrix: {
    truePositive: BigInt(2847),
    falsePositive: BigInt(4102),
    trueNegative: BigInt(38291),
    falseNegative: BigInt(0),
  },
  rocAuc: 0.89,
  prAuc: 0.66,
};

export const SHAP_FEATURE_NAMES = [
  'gearbox_delta_mean_24h',
  'drivetrain_ratio_std_24h',
  'power_efficiency',
  'turbulence_mean_3h',
  'current_std_lag_1',
  'vibration_trend',
  'rpm_stability',
  'reactive_power_spike',
  'ambient_temp_effect',
  'maintenance_recency',
];

export const SHAP_TRANSLATIONS: Record<string, string> = {
  'gearbox_delta_mean_24h': 'Gearbox is running hotter than normal',
  'drivetrain_ratio_std_24h': 'Drivetrain ratio fluctuating unusually',
  'power_efficiency': 'Power efficiency has dropped significantly',
  'turbulence_mean_3h': 'Turbulence increased, causing mechanical stress',
  'current_std_lag_1': 'Phase current imbalance detected',
  'vibration_trend': 'Vibration levels trending upward',
  'rpm_stability': 'RPM stability within normal range',
  'reactive_power_spike': 'Reactive power spike detected',
  'ambient_temp_effect': 'Ambient temperature impact minimal',
  'maintenance_recency': 'Recent maintenance reduces risk',
};

export function getTurbineRiskColor(riskLevel: string): string {
  switch (riskLevel.toLowerCase()) {
    case 'critical': return '#D50000';
    case 'warning': return '#FF9100';
    default: return '#00C853';
  }
}

export function getHealthColor(score: number): string {
  if (score < 50) return '#D50000';
  if (score < 75) return '#FF9100';
  return '#00C853';
}

export function formatCurrency(value: number): string {
  if (value >= 1_000_000_000) return `$${(value / 1_000_000_000).toFixed(1)}B`;
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(1)}K`;
  return `$${value.toFixed(0)}`;
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(Math.round(value));
}

// Generate 12 months of historical events
export function generateHistoricalEvents(): HistoricalEvent[] {
  const events: HistoricalEvent[] = [];
  const now = Date.now();
  const monthMs = 30 * 24 * 60 * 60 * 1000;

  for (let m = 11; m >= 0; m--) {
    const monthStart = now - m * monthMs;
    if (m % 3 === 0) {
      events.push({ type: 'failure', timestamp: monthStart + Math.random() * monthMs, turbineId: `T-0${m % 3}`, description: 'Gearbox failure detected' });
    }
    events.push({ type: 'predicted', timestamp: monthStart + Math.random() * monthMs, turbineId: `T-0${(m + 1) % 5}`, description: 'Failure predicted within 14 days' });
    events.push({ type: 'predicted', timestamp: monthStart + Math.random() * monthMs * 0.5, turbineId: `T-0${(m + 2) % 5}`, description: 'Failure predicted within 30 days' });
    events.push({ type: 'maintenance', timestamp: monthStart + Math.random() * monthMs, turbineId: `T-${String(m % 22).padStart(2, '0')}`, description: 'Scheduled maintenance completed' });
    if (m % 2 === 0) {
      events.push({ type: 'retraining', timestamp: monthStart + Math.random() * monthMs, turbineId: 'FLEET', description: 'Model retrained with new data' });
    }
  }

  return events.sort((a, b) => a.timestamp - b.timestamp);
}

export const HISTORICAL_EVENTS = generateHistoricalEvents();

export const TURBINE_POSITIONS: Record<string, { x: number; y: number }> = {
  'T-00': { x: 80, y: 80 },
  'T-01': { x: 200, y: 80 },
  'T-02': { x: 320, y: 80 },
  'T-03': { x: 440, y: 80 },
  'T-04': { x: 560, y: 80 },
  'T-05': { x: 80, y: 180 },
  'T-06': { x: 200, y: 180 },
  'T-07': { x: 320, y: 180 },
  'T-08': { x: 440, y: 180 },
  'T-09': { x: 560, y: 180 },
  'T-10': { x: 80, y: 280 },
  'T-11': { x: 200, y: 280 },
  'T-12': { x: 320, y: 280 },
  'T-13': { x: 440, y: 280 },
  'T-14': { x: 560, y: 280 },
  'T-15': { x: 80, y: 380 },
  'T-16': { x: 200, y: 380 },
  'T-17': { x: 320, y: 380 },
  'T-18': { x: 440, y: 380 },
  'T-19': { x: 560, y: 380 },
  'T-20': { x: 200, y: 460 },
  'T-21': { x: 380, y: 460 },
};
