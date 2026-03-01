import type { TurbineMetrics } from '../backend';
import { MOCK_TURBINES, MOCK_FLEET_METRICS, SHAP_FEATURE_NAMES } from '../lib/mockData';

export function generateExecutiveSummary(): string {
  const turbines = MOCK_TURBINES;
  const critical = turbines.filter(t => t.riskLevel === 'critical').length;
  const warning = turbines.filter(t => t.riskLevel === 'warning').length;
  const healthy = turbines.filter(t => t.riskLevel === 'healthy').length;
  const avgHealth = turbines.reduce((s, t) => s + t.healthScore, 0) / turbines.length;

  const lines = [
    'EXECUTIVE SUMMARY - WIND TURBINE FLEET PREDICTIVE MAINTENANCE',
    `Generated: ${new Date().toLocaleString()}`,
    '',
    'FLEET STATUS OVERVIEW',
    `Total Turbines: ${turbines.length}`,
    `Average Fleet Health Score: ${avgHealth.toFixed(1)}/100`,
    `Critical Turbines: ${critical}`,
    `Warning Turbines: ${warning}`,
    `Healthy Turbines: ${healthy}`,
    '',
    'FINANCIAL PERFORMANCE',
    `YTD Savings: $3.7B`,
    `Cost Avoidance: $3.7B`,
    `False Alarm Costs: $226.8M`,
    `ROI: 52,757%`,
    `Payback Period: 3 days`,
    '',
    'MODEL PERFORMANCE',
    `ROC-AUC: 0.89`,
    `PR-AUC: 0.66`,
    `Precision: 41%`,
    `Recall: 100%`,
    '',
    'TOP PRIORITY TURBINES',
    ...turbines.filter(t => t.riskLevel === 'critical').map(t =>
      `${t.id}: Health ${t.healthScore}/100, Failure Prob ${(t.failureProbability * 100).toFixed(0)}%, RUL ${t.remainingUsefulLife} days`
    ),
  ];

  return lines.join('\n');
}

export function generateMaintenancePlan(): string {
  const turbines = MOCK_TURBINES.filter(t => t.riskLevel !== 'healthy');
  const headers = ['Turbine ID', 'Risk Level', 'Health Score', 'Failure Probability', 'RUL (days)', 'Priority', 'Estimated Duration', 'Required Parts'];
  const rows = turbines.map(t => [
    t.id,
    t.riskLevel.toUpperCase(),
    t.healthScore.toFixed(0),
    (t.failureProbability * 100).toFixed(0) + '%',
    t.remainingUsefulLife.toFixed(0),
    t.riskLevel === 'critical' ? 'IMMEDIATE' : 'WITHIN 7 DAYS',
    t.riskLevel === 'critical' ? '3 hours' : '2 hours',
    t.riskLevel === 'critical' ? 'Gearbox oil, Filters' : 'Inspection kit',
  ]);

  return [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
}

export function generatePerformanceReview(): string {
  const headers = ['Turbine ID', 'Health Score', 'Risk Level', 'Failure Probability', 'RUL (days)', 'Savings ($M)'];
  const rows = MOCK_TURBINES.map((t, i) => [
    t.id,
    t.healthScore.toFixed(0),
    t.riskLevel,
    (t.failureProbability * 100).toFixed(1) + '%',
    t.remainingUsefulLife.toFixed(0),
    (50 + i * 8).toFixed(1),
  ]);

  return [
    'MONTHLY PERFORMANCE REVIEW',
    `Period: ${new Date().toLocaleString('en-US', { month: 'long', year: 'numeric' })}`,
    '',
    headers.join(','),
    ...rows.map(r => r.join(',')),
  ].join('\n');
}

export function generateFleetHealthReport(): string {
  const headers = ['Turbine ID', 'Health Score', 'Risk Level', 'Failure Probability', 'RUL (days)', 'Gearbox Temp', 'RPM', 'Power Efficiency', 'Vibration'];
  const rows = MOCK_TURBINES.map(t => {
    const latest = t.sensorReadings[t.sensorReadings.length - 1];
    return [
      t.id,
      t.healthScore.toFixed(0),
      t.riskLevel,
      (t.failureProbability * 100).toFixed(1) + '%',
      t.remainingUsefulLife.toFixed(0),
      latest ? latest.gearboxTemp.toFixed(1) + '°C' : 'N/A',
      latest ? latest.rpm.toFixed(0) + ' RPM' : 'N/A',
      latest ? (latest.powerEfficiency * 100).toFixed(1) + '%' : 'N/A',
      latest ? latest.vibration.toFixed(2) + ' mm/s' : 'N/A',
    ];
  });

  return [
    'ANNUAL FLEET HEALTH REPORT',
    `Generated: ${new Date().toLocaleString()}`,
    '',
    headers.join(','),
    ...rows.map(r => r.join(',')),
  ].join('\n');
}

export function generateRawDataExport(turbines: TurbineMetrics[] = MOCK_TURBINES): string {
  const headers = ['Turbine ID', 'Timestamp', 'Gearbox Temp', 'RPM', 'Power Efficiency', 'Vibration', 'Phase Current', 'Drivetrain Ratio', 'Turbulence Intensity', 'Reactive Power Ratio'];
  const rows: string[] = [];

  turbines.forEach(t => {
    t.sensorReadings.forEach(r => {
      rows.push([
        t.id,
        new Date(Number(r.timestamp)).toISOString(),
        r.gearboxTemp.toFixed(2),
        r.rpm.toFixed(2),
        r.powerEfficiency.toFixed(4),
        r.vibration.toFixed(3),
        r.phaseCurrent.toFixed(2),
        r.drivetrainRatio.toFixed(3),
        r.turbulenceIntensity.toFixed(4),
        r.reactivePowerRatio.toFixed(4),
      ].join(','));
    });
  });

  return [headers.join(','), ...rows].join('\n');
}

export function generateShapExport(): string {
  const headers = ['Turbine ID', ...SHAP_FEATURE_NAMES];
  const rows = MOCK_TURBINES.map(t => [
    t.id,
    ...t.shapContributions.map(v => v.toFixed(6)),
  ]);

  return [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
}
