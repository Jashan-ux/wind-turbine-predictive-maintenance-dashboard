# Specification

## Summary
**Goal:** Build TurbineCommand, an industrial predictive maintenance dashboard for a fleet of 22 wind turbines, with a Motoko backend serving all mock data and a rich React frontend with five dashboard views, dark industrial theme, and interactive charts.

**Planned changes:**

### Backend (Motoko)
- Single actor storing all data for 22 turbines (T-00 to T-21): health scores, risk levels, failure probabilities, RUL, sensor readings (gearbox temp, RPM, power efficiency, vibration, phase current, drivetrain ratio, turbulence intensity, reactive power ratio), SHAP feature contributions, maintenance events, financial metrics, and model performance metrics
- Query functions: fleet aggregates (average health, critical/warning/healthy counts), full turbine detail by ID, financial metrics (monthly/quarterly/YTD), model performance metrics (TP, TN, FP, FN, AUC)
- Update functions: log maintenance actions with timestamp and type, retrieve maintenance event history per turbine

### Frontend Layout & Navigation
- Persistent dark-theme sidebar with five views: Fleet Overview, Turbine Deep Dive, Business Impact, Component Analysis, Historical Analytics
- Top bar with live pulsing green status dot, live clock (updated every second), last model update timestamp, notification bell with unread badge, and global turbine ID search with autocomplete
- Dark/light mode toggle in top bar
- Responsive tablet layout (768px–1024px): icon-only sidebar, 2-column KPI row, 2-column sensor grid, stacked chart panels, risk queue as bottom drawer via FAB

### Fleet Overview View
- Four KPI cards: Fleet Health Overall (gauge + trend), Turbines at Risk (animated color-coded counters), Predicted Failures Next 30 Days (count + mini calendar heatmap), Maintenance Economics (YTD savings, ROI gauge, sparkline)
- SVG wind farm map with 22 turbine markers color-coded by health status; hover popup (turbine ID, health, risk, failure probability, days to failure, top issue, action); click navigates to Deep Dive
- Risk Priority Queue right panel: CRITICAL and WARNING sections, cards with turbine ID, status badge, health score + 6h change, failure probability, RUL, primary issue, confidence, SHAP bullets, Schedule Now / Investigate / Dismiss actions

### Turbine Deep Dive View
- Turbine selector dropdown (T-00 to T-21)
- Quick stats bar: status badge, health mini-gauge, power output, wind speed, ambient temp, days since last maintenance, next scheduled date
- Three Recharts time-series panels (synced brush zoom): Health Score Timeline (colored zones, fleet average overlay, maintenance event annotations), Failure Probability Timeline (filled area, threshold line, confidence band, dual Y-axis), RUL Prediction Timeline (step-down line, confidence bands, 7d/14d/30d markers)
- 3×3 sensor grid (9 cards): current value, baseline, delta, 24h sparkline, status badge; click navigates to Component Analysis
- SHAP Explanation Panel: horizontal waterfall bar chart (base value → feature contributions → final prediction), red/blue coloring, human-readable bullet translations, feature importance bar chart
- Maintenance Recommendations panel: three priority groups with action items and time estimates, Required Parts section with availability status, Schedule Now button with confirmation toast

### Business Impact View
- Four metric cards: Savings Realized (monthly/quarterly/YTD + sparkline), Cost Avoidance Breakdown (donut chart by component), False Alarm Cost (total alarms, cost, trend), ROI Metrics (development cost, net savings, ROI %, payback period)
- Savings Contribution by Turbine: interactive stacked bar chart with color gradient, hover tooltips, click navigates to Deep Dive
- Cost-Benefit Analysis Matrix: 2×2 bubble chart (failure probability vs failure cost, bubble size = urgency/RUL), four color-coded quadrants (ACT NOW, SCHEDULE, MONITOR, ROUTINE), turbine ID labels, hover details, click navigates
- Model Validation: confusion matrix 2×2 grid (TP/TN/FP/FN with derived Precision/Recall), ROC curve (AUC 0.89 + random classifier line), PR curve (PR-AUC 0.66), threshold slider updating operating point on both curves

### Component Analysis View
- Component selector: Gearbox, Generator, Blade/Rotor
- Gearbox: 30-day temperature trend (actual vs expected, alert thresholds), bearing health panel (high/intermediate/low-speed temps), RUL card (45 days, 75% confidence, $450K replacement), degradation rate indicator
- Generator: stator/rotor temperature trends, phase current balance chart (L1/L2/L3), reactive power trend, cooling efficiency metric, RUL card
- Blade/Rotor: pitch angle deviation gauge, rotor speed consistency chart, aerodynamic efficiency metric, imbalance detection indicator, RUL card

### Historical Analytics View
- Full-width 12-month Recharts timeline with colored event markers (actual failures, predicted failures, maintenance events, model retraining), brush zoom, preset range buttons (7D, 30D, 90D, 1Y), custom date range picker
- Summary stats panel showing event counts per category for selected range
- Compare Periods toggle adding dashed overlay for a second period
- Export & Reporting Center: five report types (Executive Summary, Weekly Maintenance Plan, Monthly Performance Review, Annual Fleet Health Report, Raw Data CSV/JSON) each with Generate button; client-side CSV/JSON download, loading spinner, success toast

### Notification Center
- Dropdown panel from bell icon with CRITICAL/WARNING/INFO categories
- At least 8 pre-populated mock notifications with turbine ID, issue, timestamp, read/unread state
- Mark All Read, individual dismiss, unread badge counter updates, click navigates to turbine view

### Visual Theme & Micro-interactions
- Dark theme: #1E1E1E app shell, #2A2A2A cards; status colors #00C853 / #FF9100 / #D50000; accent #2979FF
- Typography: Montserrat/Roboto Bold headers, monospace (JetBrains Mono) for numeric values, sans-serif body
- Micro-interactions: animated KPI counters on load, pulsing critical badges, card hover scale + shadow transitions, panel slide-in animations
- Wind farm map panel uses wind-farm-hero.png as background image

**User-visible outcome:** Users can monitor a fleet of 22 wind turbines through an interactive command-center dashboard, drill into individual turbine health and sensor data, understand financial impact of predictive maintenance, analyze component-level degradation, review historical trends, export reports, and manage maintenance action queues — all within a visually rich dark industrial interface.
