import React from "react";
import {
  Cloud,
  Leaf,
  Activity,
  Zap,
  LayoutDashboard,
  Server,
  BarChart3,
  Settings,
  Bell,
  Cpu,
  Sprout,
  ArrowUpRight,
  HardDrive,
  History,
  Flame,
  PanelLeftClose,
  PanelLeftOpen,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
  Calendar,
} from "lucide-react";

import {
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import "./App.css";

function CustomChartTooltip({
  active,
  payload,
  label,
  unit = "",
  isTimestamp = false,
}) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const formattedLabel =
    isTimestamp && label
      ? new Date(label).toLocaleString([], {
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })
      : label;

  return (
    <div className="gc-tooltip">
      <div className="gc-tooltip-label">{formattedLabel}</div>
      {payload.map((entry, idx) => (
        <div className="gc-tooltip-row" key={idx}>
          <span style={{ color: entry.color || "#94A3B8" }}>{entry.name}</span>
          <span className="gc-tooltip-val">
            {entry.value}
            {unit}
          </span>
        </div>
      ))}
    </div>
  );
}

function App() {
  const [activeTab, setActiveTab] = React.useState("Dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);
  const [showNotifications, setShowNotifications] = React.useState(false);
  const [compactTable, setCompactTable] = React.useState(false);

  const handleNavigation = (tab, sectionId) => {
    setActiveTab(tab);

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const [recommendations, setRecommendations] = React.useState([]);
  const [metrics, setMetrics] = React.useState({
    cpu: 0,
    memory: 0,
    storage: 0,
  });
  const [inputs, setInputs] = React.useState({
    cpu: 20,
    memory: 25,
    storage: 90,
  });
  const [environment, setEnvironment] = React.useState({
    energy_consumption_kwh: 0,
    carbon_emissions_kg: 0,
  });
  const [history, setHistory] = React.useState([]);
  const [optimizationScore, setOptimizationScore] = React.useState(0);
  const [liveMetrics, setLiveMetrics] = React.useState({
    cpu: 0,
    memory: 0,
    storage: 0,
  });
  const [previousMetrics, setPreviousMetrics] = React.useState(null);

  React.useEffect(() => {
  fetch(`${import.meta.env.VITE_API_URL}/api/optimize?cpu=20&memory=25&storage=90`)
      .then((response) => response.json())
      .then((data) => {
        setRecommendations(data.recommendations || []);
        setMetrics(data.input_metrics || { cpu: 20, memory: 25, storage: 90 });
        setOptimizationScore(data.optimization_score ?? 0);
      })
      .catch((error) => console.error("Error:", error));
  }, []);

  // Live Resource Monitoring
  React.useEffect(() => {
    const fetchLiveMetrics = () => {
      fetch(`${import.meta.env.VITE_API_URL}/api/live-monitor`)
        .then((response) => response.json())
        .then((data) => setLiveMetrics(data))
        .catch((error) => console.error("Live Monitoring Error:", error));
    };

    fetchLiveMetrics();

    const interval = setInterval(fetchLiveMetrics, 3000);

    return () => clearInterval(interval);
  }, []);

  React.useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/environment?cpu=20&memory=25&storage=90`)
      .then((response) => response.json())
      .then((data) => {
        setEnvironment(
          data.environmental_impact || {
            energy_consumption_kwh: 0,
            carbon_emissions_kg: 0,
          }
        );
      })
      .catch((error) => console.error("Environment Error:", error));
  }, []);

  React.useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/history`)
      .then((response) => response.json())
      .then((data) => {
        setHistory(data.history || []);
      })
      .catch((error) => console.error("History Error:", error));
  }, []);

  const resourceData = [
    { day: "Mon", cpu: 45, memory: 35 },
    { day: "Tue", cpu: 60, memory: 42 },
    { day: "Wed", cpu: 52, memory: 48 },
    { day: "Thu", cpu: 75, memory: 55 },
    { day: "Fri", cpu: 65, memory: 50 },
    { day: "Sat", cpu: 80, memory: 65 },
    { day: "Sun", cpu: 68, memory: 54 },
  ];

  // Live Resource Status
  const getResourceStatus = (value) => {
    if (value >= 85) return "High Usage";
    if (value >= 60) return "Moderate";
    return "Normal";
  };

  const getResourceStatusTone = (value) => {
    if (value >= 85) return "high";
    if (value >= 60) return "moderate";
    return "normal";
  };

  const getProgressBarBackground = (value) => {
    if (value >= 85) return "linear-gradient(90deg, #f97316, #ef4444)";
    if (value >= 60) return "linear-gradient(90deg, #eab308, #f59e0b)";
    return "linear-gradient(90deg, #10b981, #38bdf8)";
  };

  // Smart Resource Alerts
  const alerts = [];

  if (liveMetrics.cpu >= 85) {
    alerts.push(`High CPU Usage Detected — Current: ${liveMetrics.cpu}%`);
  }

  if (liveMetrics.memory >= 85) {
    alerts.push(`High Memory Usage Detected — Current: ${liveMetrics.memory}%`);
  }

  if (liveMetrics.storage >= 85) {
    alerts.push(`High Storage Usage Detected — Current: ${liveMetrics.storage}%`);
  }

  const calculateImprovement = (previous, current) => {
    if (!previous || previous === 0) return 0;

    return (((previous - current) / previous) * 100).toFixed(1);
  };

  const handleOptimize = () => {
    const query = `?cpu=${inputs.cpu}&memory=${inputs.memory}&storage=${inputs.storage}`;

    Promise.all([
      fetch(`${import.meta.env.VITE_API_URL}/api/optimize${query}&save_history=true`).then((res) =>
        res.json()
      ),
fetch(`${import.meta.env.VITE_API_URL}/api/environment${query}`).then((res) => res.json()),
    ])
      .then(([optimizationData, environmentData]) => {
        setRecommendations(optimizationData.recommendations || []);
        setOptimizationScore(optimizationData.optimization_score ?? 0);
        setPreviousMetrics(metrics);
        setMetrics(optimizationData.input_metrics);
        setEnvironment(environmentData.environmental_impact);
        fetch(`${import.meta.env.VITE_API_URL}/api/history`)
          .then((res) => res.json())
          .then((data) => setHistory(data.history || []));
      })
      .catch((error) => console.error("Optimization Error:", error));
  };

  const getRecommendationMeta = (status, resource) => {
    const normalizedStatus = (status || "").toLowerCase();
    const normalizedResource = (resource || "").toLowerCase();

    let priorityClass = "normal";
    let priorityLabel = "Normal";

    if (
      normalizedStatus.includes("high") ||
      normalizedStatus.includes("critical") ||
      normalizedStatus.includes("over")
    ) {
      priorityClass = "critical";
      priorityLabel = "Critical";
    } else if (
      normalizedStatus.includes("moderate") ||
      normalizedStatus.includes("warning") ||
      normalizedStatus.includes("low") ||
      normalizedStatus.includes("under")
    ) {
      priorityClass = "warning";
      priorityLabel = "Warning";
    }

    let ResourceIcon = Sprout;
    if (normalizedResource.includes("cpu")) {
      ResourceIcon = Cpu;
    } else if (normalizedResource.includes("mem")) {
      ResourceIcon = Server;
    } else if (normalizedResource.includes("stor") || normalizedResource.includes("disk")) {
      ResourceIcon = HardDrive;
    }

    return { priorityClass, priorityLabel, ResourceIcon };
  };

  const clampedScore = Math.max(0, Math.min(100, Number(optimizationScore) || 0));
  const ringRadius = 56;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference - (clampedScore / 100) * ringCircumference;

  const getScoreMeta = (score) => {
    if (score >= 80) {
      return {
        label: "Optimal Efficiency",
        tone: "optimal",
        description:
          "Your infrastructure is well balanced with low idle waste and strong energy efficiency.",
      };
    }
    if (score >= 55) {
      return {
        label: "Balanced Load",
        tone: "moderate",
        description:
          "Resource allocation is stable, with targeted tuning opportunities to reduce carbon draw.",
      };
    }
    return {
      label: "Optimization Needed",
      tone: "critical",
      description:
        "High utilization or under-provisioned capacity detected. Review AI recommendations below.",
    };
  };

  const scoreMeta = getScoreMeta(clampedScore);
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const reversedHistory = React.useMemo(() => [...history].reverse(), [history]);

  return (
    <div className="app-container">
      {/* Collapsible Sidebar */}
      <aside className={`sidebar ${sidebarCollapsed ? "collapsed" : ""}`}>
        <div className="sidebar-header">
          <div className="logo" title="GreenCloud">
            <span className="logo-mark">
              <Leaf size={18} />
            </span>
            {!sidebarCollapsed && <span className="logo-text">GreenCloud</span>}
          </div>

          <button
            type="button"
            className="sidebar-toggle"
            onClick={() => setSidebarCollapsed((prev) => !prev)}
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {sidebarCollapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
          </button>
        </div>

        <nav aria-label="Primary Navigation">
          <div className="nav-section">
            <p className="nav-title">Main Menu</p>

            <button
              type="button"
              className={`nav-item ${activeTab === "Dashboard" ? "active" : ""}`}
              onClick={() => handleNavigation("Dashboard", "dashboard")}
              title="Dashboard"
            >
              <LayoutDashboard size={18} />
              {!sidebarCollapsed && <span>Dashboard</span>}
            </button>

            <button
              type="button"
              className={`nav-item ${activeTab === "Cloud Resources" ? "active" : ""}`}
              onClick={() => handleNavigation("Cloud Resources", "cloud-resources")}
              title="Cloud Resources"
            >
              <Cloud size={18} />
              {!sidebarCollapsed && <span>Cloud Resources</span>}
            </button>

            <button
              type="button"
              className={`nav-item ${activeTab === "Monitoring" ? "active" : ""}`}
              onClick={() => handleNavigation("Monitoring", "monitoring")}
              title="Monitoring"
            >
              <Activity size={18} />
              {!sidebarCollapsed && <span>Monitoring</span>}
            </button>

            <button
              type="button"
              className={`nav-item ${activeTab === "Analytics" ? "active" : ""}`}
              onClick={() => handleNavigation("Analytics", "analytics")}
              title="Analytics"
            >
              <BarChart3 size={18} />
              {!sidebarCollapsed && <span>Analytics</span>}
            </button>

            <button
              type="button"
              className={`nav-item ${activeTab === "Historical Usage" ? "active" : ""}`}
              onClick={() => handleNavigation("Historical Usage", "historical-usage")}
              title="Historical Usage"
            >
              <History size={18} />
              {!sidebarCollapsed && <span>Historical Usage</span>}
            </button>

            <button
              type="button"
              className={`nav-item ${activeTab === "Energy & Carbon" ? "active" : ""}`}
              onClick={() => handleNavigation("Energy & Carbon", "energy-carbon-analytics")}
              title="Energy & Carbon"
            >
              <Flame size={18} />
              {!sidebarCollapsed && <span>Energy &amp; Carbon</span>}
            </button>
          </div>

          <div className="nav-section">
            <p className="nav-title">Preferences</p>

            <button
              type="button"
              className={`nav-item ${activeTab === "Settings" ? "active" : ""}`}
              onClick={() => handleNavigation("Settings", "settings")}
              title="Settings"
            >
              <Settings size={18} />
              {!sidebarCollapsed && <span>Settings</span>}
            </button>
          </div>
        </nav>

        {!sidebarCollapsed && (
          <div className="sidebar-footer">
            <div className="sidebar-env-card">
              <div className="sidebar-env-label">Active Workspace</div>
              <div className="sidebar-env-value">
                <Leaf size={14} />
                <span>Sustainability Suite</span>
              </div>
            </div>
          </div>
        )}
      </aside>

      {/* Main Dashboard */}
      <main className="main-content">
        <header className="topbar" id="dashboard">
          <div className="topbar-left">
            <p className="topbar-welcome">Welcome back · Sustainable Cloud Operations</p>
            <h1>Dashboard Overview</h1>
            <p className="subtitle">
              Monitor your cloud. Optimize your resources. Protect the planet.
            </p>
          </div>

          <div className="topbar-right">
            <div className="header-date" aria-label="Current Date">
              <Calendar size={14} />
              <span>{currentDate}</span>
            </div>

            <div className="status">
              <span className="status-dot" aria-hidden="true" />
              <span>Demo Environment · Live</span>
            </div>

            <div className="notification-wrapper">
              <button
                type="button"
                className="icon-btn"
                onClick={() => setShowNotifications((prev) => !prev)}
                aria-label="Toggle notifications"
                aria-expanded={showNotifications}
              >
                <Bell size={17} />
                {alerts.length > 0 && (
                  <span className="notification-count">{alerts.length}</span>
                )}
              </button>

              {showNotifications && (
                <div className="notification-popover" role="region" aria-label="Alert Notifications">
                  <div className="notification-popover-header">
                    <span>System Alerts</span>
                    <button
                      type="button"
                      className="notification-popover-link"
                      onClick={() => {
                        setShowNotifications(false);
                        handleNavigation("Monitoring", "alerts");
                      }}
                    >
                      View Panel
                    </button>
                  </div>

                  {alerts.length === 0 ? (
                    <div className="notification-empty">
                      <ShieldCheck size={16} />
                      <span>All cloud resources operating normally.</span>
                    </div>
                  ) : (
                    <div className="notification-list">
                      {alerts.map((alert, idx) => (
                        <div className="notification-item" key={idx}>
                          {alert}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              className="profile-avatar"
              onClick={() => handleNavigation("Settings", "settings")}
              title="Workspace Settings"
              aria-label="User profile and settings"
            >
              GC
            </button>
          </div>
        </header>

        {/* Statistics Cards */}
        <section className="stats-grid" aria-label="Key Cloud & Sustainability Metrics">
          <div className="stat-card">
            <div className="stat-card-top">
              <h3>Cloud Resources</h3>
              <span className="stat-icon">
                <Cloud size={18} />
              </span>
            </div>
            <h2>24</h2>
            <p>Sample resource count</p>
          </div>

          <div className="stat-card">
            <div className="stat-card-top">
              <h3>CPU Utilization</h3>
              <span className="stat-icon cyan">
                <Cpu size={18} />
              </span>
            </div>
            <h2>{liveMetrics.cpu}%</h2>
            <p>Live CPU usage</p>
          </div>

          <div className="stat-card">
            <div className="stat-card-top">
              <h3>Memory Utilization</h3>
              <span className="stat-icon cyan">
                <Server size={18} />
              </span>
            </div>
            <h2>{liveMetrics.memory}%</h2>
            <p>Live RAM usage</p>
          </div>

          <div className="stat-card">
            <div className="stat-card-top">
              <h3>Storage Utilization</h3>
              <span className="stat-icon">
                <HardDrive size={18} />
              </span>
            </div>
            <h2>{liveMetrics.storage}%</h2>
            <p>Live disk usage</p>
          </div>

          <div className="stat-card">
            <div className="stat-card-top">
              <h3>Energy Consumption</h3>
              <span className="stat-icon">
                <Zap size={18} />
              </span>
            </div>
            <h2>{environment.energy_consumption_kwh} kWh</h2>
            <p>Estimated energy</p>
          </div>

          <div className="stat-card">
            <div className="stat-card-top">
              <h3>Carbon Emissions</h3>
              <span className="stat-icon">
                <Leaf size={18} />
              </span>
            </div>
            <h2>{environment.carbon_emissions_kg} kg</h2>
            <p>Estimated CO₂ emissions</p>
          </div>
        </section>

        {/* Resource Configuration & Smart Optimization Score */}
        <div className="two-col-grid">
          <section className="dashboard-panel" id="cloud-resources">
            <div className="panel-header">
              <div>
                <h2>
                  <Cloud size={19} className="panel-icon" />
                  Cloud Resource Configuration
                </h2>
                <p className="panel-description">
                  Simulate workload parameters to evaluate sustainability impact and AI tuning.
                </p>
              </div>
            </div>

            <div className="config-grid">
              <div className="input-group">
                <div className="input-label-row">
                  <label htmlFor="cpu-input">CPU Usage (%)</label>
                  <span className="input-unit">{inputs.cpu}%</span>
                </div>
                <input
                  id="cpu-input"
                  type="number"
                  min="0"
                  max="100"
                  value={inputs.cpu}
                  onChange={(e) => setInputs({ ...inputs, cpu: Number(e.target.value) })}
                />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={inputs.cpu}
                  onChange={(e) => setInputs({ ...inputs, cpu: Number(e.target.value) })}
                  className="range-slider"
                  aria-label="CPU Usage Slider"
                />
              </div>

              <div className="input-group">
                <div className="input-label-row">
                  <label htmlFor="memory-input">Memory Usage (%)</label>
                  <span className="input-unit">{inputs.memory}%</span>
                </div>
                <input
                  id="memory-input"
                  type="number"
                  min="0"
                  max="100"
                  value={inputs.memory}
                  onChange={(e) => setInputs({ ...inputs, memory: Number(e.target.value) })}
                />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={inputs.memory}
                  onChange={(e) => setInputs({ ...inputs, memory: Number(e.target.value) })}
                  className="range-slider"
                  aria-label="Memory Usage Slider"
                />
              </div>

              <div className="input-group">
                <div className="input-label-row">
                  <label htmlFor="storage-input">Storage Usage (%)</label>
                  <span className="input-unit">{inputs.storage}%</span>
                </div>
                <input
                  id="storage-input"
                  type="number"
                  min="0"
                  max="100"
                  value={inputs.storage}
                  onChange={(e) => setInputs({ ...inputs, storage: Number(e.target.value) })}
                />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={inputs.storage}
                  onChange={(e) => setInputs({ ...inputs, storage: Number(e.target.value) })}
                  className="range-slider"
                  aria-label="Storage Usage Slider"
                />
              </div>
            </div>

            <div className="config-actions">
              <span className="config-hint">
                Running optimization logs a snapshot to your sustainability history.
              </span>
              <button type="button" className="primary-btn" onClick={handleOptimize}>
                <Zap size={16} />
                <span>Optimize Resources</span>
              </button>
            </div>
          </section>

          {/* Smart Optimization Score */}
          <section className="dashboard-panel">
            <div className="panel-header">
              <div>
                <h2>
                  <Zap size={19} className="panel-icon" />
                  Smart Optimization Score
                </h2>
                <p className="panel-description">
                  Composite efficiency rating derived from current utilization.
                </p>
              </div>
            </div>

            <div className="score-layout">
              <div className="score-ring-wrap">
                <svg className="score-ring-svg" viewBox="0 0 132 132" aria-hidden="true">
                  <defs>
                    <linearGradient id="greenCloudScoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#10B981" />
                      <stop offset="55%" stopColor="#6EE7B7" />
                      <stop offset="100%" stopColor="#38BDF8" />
                    </linearGradient>
                  </defs>
                  <circle className="score-ring-track" cx="66" cy="66" r={ringRadius} />
                  <circle
                    className="score-ring-progress"
                    cx="66"
                    cy="66"
                    r={ringRadius}
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                  />
                </svg>
                <div className="score-ring-center">
                  <span className="score-value">{optimizationScore}</span>
                  <span className="score-max">/ 100</span>
                </div>
              </div>

              <div className="score-details">
                <div className={`score-status ${scoreMeta.tone}`}>
                  {scoreMeta.tone === "optimal" ? (
                    <CheckCircle2 size={17} />
                  ) : (
                    <AlertTriangle size={17} />
                  )}
                  <span>{scoreMeta.label}</span>
                </div>
                <p className="score-explanation">{scoreMeta.description}</p>
              </div>
            </div>
          </section>
        </div>

        {/* Resource Monitoring & Smart Alerts */}
        <div className="two-col-grid">
          <section className="dashboard-panel" id="monitoring">
            <div className="panel-header">
              <div>
                <h2>
                  <Activity size={19} className="panel-icon" />
                  Cloud Resource Monitoring
                </h2>
                <p className="panel-description">
                  Overview of CPU, memory, and storage utilization refreshed every 3s.
                </p>
              </div>
              <span className="panel-meta">Live Telemetry</span>
            </div>

            <div className="monitoring-list">
              <div className="monitoring-item">
                <div className="resource-row">
                  <span className="resource-label">
                    <Cpu size={16} />
                    <span>CPU Usage</span>
                  </span>
                  <div className="resource-meta">
                    <span className={`resource-status-text ${getResourceStatusTone(liveMetrics.cpu)}`}>
                      {liveMetrics.cpu >= 85 ? (
                        <AlertTriangle size={14} />
                      ) : (
                        <CheckCircle2 size={14} />
                      )}
                      <span>{getResourceStatus(liveMetrics.cpu)}</span>
                    </span>
                    <span className="resource-percent">{liveMetrics.cpu}%</span>
                  </div>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${Math.min(100, Math.max(0, liveMetrics.cpu))}%`,
                      background: getProgressBarBackground(liveMetrics.cpu),
                    }}
                  />
                </div>
              </div>

              <div className="monitoring-item">
                <div className="resource-row">
                  <span className="resource-label">
                    <Server size={16} />
                    <span>Memory Usage</span>
                  </span>
                  <div className="resource-meta">
                    <span
                      className={`resource-status-text ${getResourceStatusTone(liveMetrics.memory)}`}
                    >
                      {liveMetrics.memory >= 85 ? (
                        <AlertTriangle size={14} />
                      ) : (
                        <CheckCircle2 size={14} />
                      )}
                      <span>{getResourceStatus(liveMetrics.memory)}</span>
                    </span>
                    <span className="resource-percent">{liveMetrics.memory}%</span>
                  </div>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${Math.min(100, Math.max(0, liveMetrics.memory))}%`,
                      background: getProgressBarBackground(liveMetrics.memory),
                    }}
                  />
                </div>
              </div>

              <div className="monitoring-item">
                <div className="resource-row">
                  <span className="resource-label">
                    <HardDrive size={16} />
                    <span>Storage Usage</span>
                  </span>
                  <div className="resource-meta">
                    <span
                      className={`resource-status-text ${getResourceStatusTone(
                        liveMetrics.storage
                      )}`}
                    >
                      {liveMetrics.storage >= 85 ? (
                        <AlertTriangle size={14} />
                      ) : (
                        <CheckCircle2 size={14} />
                      )}
                      <span>{getResourceStatus(liveMetrics.storage)}</span>
                    </span>
                    <span className="resource-percent">{liveMetrics.storage}%</span>
                  </div>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${Math.min(100, Math.max(0, liveMetrics.storage))}%`,
                      background: getProgressBarBackground(liveMetrics.storage),
                    }}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Smart Alerts */}
          <section className="dashboard-panel" id="alerts">
            <div className="panel-header">
              <div>
                <h2>
                  <Bell size={19} className="panel-icon" />
                  Smart Resource Alerts
                </h2>
                <p className="panel-description">
                  Automated threshold detection for compute, memory, and disk saturation.
                </p>
              </div>
            </div>

            <div className="alerts-stack">
              {alerts.length === 0 ? (
                <div className="smart-alert alert-success">
                  <ShieldCheck size={18} />
                  <span>All resources are operating normally within sustainable thresholds.</span>
                </div>
              ) : (
                alerts.map((alert, index) => (
                  <div key={index} className="smart-alert alert-danger">
                    <AlertTriangle size={18} />
                    <span>{alert}</span>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>

        {/* Cloud Analytics & Historical Resource Usage */}
        <div className="two-col-equal">
          <section className="dashboard-panel" id="analytics">
            <div className="panel-header">
              <div>
                <h2>
                  <BarChart3 size={19} className="panel-icon" />
                  Cloud Resource Analytics
                </h2>
                <p className="panel-description">
                  Weekly CPU and memory utilization trends (demo dataset).
                </p>
              </div>
            </div>

            <div className="chart-box">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={resourceData} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
                  <defs>
                    <linearGradient id="cpuAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                    </linearGradient>
                    <linearGradient id="memAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#38BDF8" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#38BDF8" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#263449" vertical={false} />
                  <XAxis dataKey="day" stroke="#64748B" tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748B" tickLine={false} axisLine={false} unit="%" />
                  <Tooltip content={<CustomChartTooltip unit="%" />} />
                  <Legend iconType="circle" wrapperStyle={{ paddingTop: 12 }} />
                  <Area
                    type="monotone"
                    dataKey="cpu"
                    name="CPU (%)"
                    stroke="#10B981"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#cpuAreaGrad)"
                    activeDot={{ r: 5, strokeWidth: 0, fill: "#6EE7B7" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="memory"
                    name="Memory (%)"
                    stroke="#38BDF8"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#memAreaGrad)"
                    activeDot={{ r: 5, strokeWidth: 0, fill: "#38BDF8" }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="dashboard-panel" id="historical-usage">
            <div className="panel-header">
              <div>
                <h2>
                  <History size={19} className="panel-icon" />
                  Historical Resource Usage
                </h2>
                <p className="panel-description">
                  Resource utilization based on saved optimization history.
                </p>
              </div>
            </div>

            {reversedHistory.length === 0 ? (
              <div className="chart-empty">
                <History size={22} />
                <span>
                  No historical utilization snapshots recorded yet. Run Optimize Resources to log an entry.
                </span>
              </div>
            ) : (
              <div className="chart-box">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={reversedHistory}
                    margin={{ top: 10, right: 12, left: -16, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#263449" vertical={false} />
                    <XAxis
                      dataKey="timestamp"
                      tickFormatter={(value) =>
                        new Date(value).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })
                      }
                      stroke="#64748B"
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis stroke="#64748B" tickLine={false} axisLine={false} unit="%" />
                    <Tooltip content={<CustomChartTooltip unit="%" isTimestamp />} />
                    <Legend iconType="circle" wrapperStyle={{ paddingTop: 12 }} />
                    <Line
                      type="monotone"
                      dataKey="cpu"
                      stroke="#10B981"
                      strokeWidth={2.5}
                      dot={{ r: 3, fill: "#10B981" }}
                      activeDot={{ r: 5 }}
                      name="CPU"
                    />
                    <Line
                      type="monotone"
                      dataKey="memory"
                      stroke="#38BDF8"
                      strokeWidth={2.5}
                      dot={{ r: 3, fill: "#38BDF8" }}
                      activeDot={{ r: 5 }}
                      name="Memory"
                    />
                    <Line
                      type="monotone"
                      dataKey="storage"
                      stroke="#F59E0B"
                      strokeWidth={2.5}
                      dot={{ r: 3, fill: "#F59E0B" }}
                      activeDot={{ r: 5 }}
                      name="Storage"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </section>
        </div>

        {/* Energy Consumption & Carbon Emissions Analytics */}
        <section className="dashboard-panel" id="energy-carbon-analytics">
          <div className="panel-header">
            <div>
              <h2>
                <Flame size={19} className="panel-icon" />
                Energy &amp; Carbon Analytics
              </h2>
              <p className="panel-description">
                Estimated energy consumption (kWh) and carbon emissions (kg CO₂) across optimization runs.
              </p>
            </div>
          </div>

          {reversedHistory.length === 0 ? (
            <div className="chart-empty">
              <Leaf size={22} />
              <span>Energy and carbon timelines will populate once optimization history is saved.</span>
            </div>
          ) : (
            <div className="two-col-equal" style={{ marginBottom: 0 }}>
              <div>
                <h3
                  style={{
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "#CBD5E1",
                    marginBottom: "4px",
                  }}
                >
                  Energy Consumption Analytics (kWh)
                </h3>
                <div className="chart-box">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={reversedHistory}
                      margin={{ top: 10, right: 12, left: -12, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient id="energyAreaGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10B981" stopOpacity={0.38} />
                          <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#263449" vertical={false} />
                      <XAxis dataKey="id" stroke="#64748B" tickLine={false} axisLine={false} />
                      <YAxis stroke="#64748B" tickLine={false} axisLine={false} />
                      <Tooltip content={<CustomChartTooltip unit=" kWh" />} />
                      <Legend iconType="circle" wrapperStyle={{ paddingTop: 12 }} />
                      <Area
                        type="monotone"
                        dataKey="energy"
                        stroke="#10B981"
                        strokeWidth={2.5}
                        fill="url(#energyAreaGrad)"
                        fillOpacity={1}
                        name="Energy (kWh)"
                        activeDot={{ r: 5, fill: "#6EE7B7" }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div>
                <h3
                  style={{
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "#CBD5E1",
                    marginBottom: "4px",
                  }}
                >
                  Carbon Emissions Analytics (kg CO₂)
                </h3>
                <div className="chart-box">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={reversedHistory}
                      margin={{ top: 10, right: 12, left: -12, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient id="carbonAreaGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#38BDF8" stopOpacity={0.35} />
                          <stop offset="95%" stopColor="#38BDF8" stopOpacity={0.0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#263449" vertical={false} />
                      <XAxis dataKey="id" stroke="#64748B" tickLine={false} axisLine={false} />
                      <YAxis stroke="#64748B" tickLine={false} axisLine={false} />
                      <Tooltip content={<CustomChartTooltip unit=" kg" />} />
                      <Legend iconType="circle" wrapperStyle={{ paddingTop: 12 }} />
                      <Area
                        type="monotone"
                        dataKey="carbon"
                        stroke="#38BDF8"
                        strokeWidth={2.5}
                        fill="url(#carbonAreaGrad)"
                        fillOpacity={1}
                        name="Carbon (kg)"
                        activeDot={{ r: 5, fill: "#38BDF8" }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Performance Comparison */}
        <section className="dashboard-panel">
          <div className="panel-header">
            <div>
              <h2>
                <BarChart3 size={19} className="panel-icon" />
                Performance Comparison
              </h2>
              <p className="panel-description">
                Before-and-after utilization delta between consecutive optimization runs.
              </p>
            </div>
          </div>

          {previousMetrics ? (
            <div className="comparison-grid">
              {[
                { label: "CPU Utilization", prev: previousMetrics.cpu, curr: metrics.cpu },
                { label: "Memory Utilization", prev: previousMetrics.memory, curr: metrics.memory },
                {
                  label: "Storage Utilization",
                  prev: previousMetrics.storage,
                  curr: metrics.storage,
                },
              ].map((item) => {
                const improvement = Number(calculateImprovement(item.prev, item.curr));
                const isReduction = improvement >= 0;

                return (
                  <div className="comparison-item" key={item.label}>
                    <div className="comparison-title">{item.label}</div>
                    <div className="comparison-values">
                      <span className="comparison-prev">{item.prev}%</span>
                      <span className="comparison-curr">{item.curr}%</span>
                    </div>
                    <div className={`comparison-delta ${isReduction ? "" : "negative"}`}>
                      {isReduction ? <TrendingDown size={15} /> : <TrendingUp size={15} />}
                      <span>Improvement: {improvement}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="panel-description">
              Run optimization again to compare current resource metrics against your previous baseline.
            </p>
          )}
        </section>

        {/* AI Recommendations */}
        <section className="dashboard-panel">
          <div className="panel-header">
            <div>
              <h2>
                <Sprout size={19} className="panel-icon" />
                AI Optimization Recommendations
              </h2>
              <p className="panel-description">
                Actionable sustainability recommendations tailored to your active workload profile.
              </p>
            </div>
          </div>

          {recommendations.length === 0 ? (
            <p className="panel-description">Loading recommendations...</p>
          ) : (
            <div className="recommendations-list">
              {recommendations.map((item, index) => {
                const { priorityClass, priorityLabel, ResourceIcon } = getRecommendationMeta(
                  item.status,
                  item.resource
                );

                return (
                  <div className={`recommendation priority-${priorityClass}`} key={index}>
                    <div className="recommendation-main">
                      <span className="rec-icon-box">
                        <ResourceIcon size={18} />
                      </span>
                      <div>
                        <div className="rec-header-line">
                          <h3>
                            {item.resource} — {item.status}
                          </h3>
                          <span className={`priority-badge ${priorityClass}`}>
                            {priorityLabel}
                          </span>
                        </div>
                        <p>{item.recommendation}</p>
                        <p className="smart-insight">{item.insight}</p>
                      </div>
                    </div>
                    <ArrowUpRight size={19} className="rec-arrow" />
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Historical Records Table */}
        <section className="dashboard-panel">
          <div className="panel-header">
            <div>
              <h2>
                <History size={19} className="panel-icon" />
                Optimization History Records
              </h2>
              <p className="panel-description">
                Auditable log of simulated resource configurations and environmental estimates.
              </p>
            </div>
            <span className="panel-meta">{history.length} records</span>
          </div>

          {history.length === 0 ? (
            <p className="panel-description">
              No optimization records saved yet. Click Optimize Resources to create your first entry.
            </p>
          ) : (
            <div className="table-scroll">
              <table className={`history-table ${compactTable ? "compact" : ""}`}>
                <thead>
                  <tr>
                    <th className="num">ID</th>
                    <th className="num">CPU (%)</th>
                    <th className="num">Memory (%)</th>
                    <th className="num">Storage (%)</th>
                    <th className="num">Energy (kWh)</th>
                    <th className="num">Carbon (kg)</th>
                    <th>Timestamp</th>
                  </tr>
                </thead>

                <tbody>
                  {history.map((item) => (
                    <tr key={item.id}>
                      <td className="num">{item.id}</td>
                      <td className="num">{item.cpu}</td>
                      <td className="num">{item.memory}</td>
                      <td className="num">{item.storage}</td>
                      <td className="num">{item.energy}</td>
                      <td className="num">{item.carbon}</td>
                      <td className="tabular-nums">{item.timestamp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Settings */}
        <section className="dashboard-panel" id="settings">
          <div className="panel-header">
            <div>
              <h2>
                <Settings size={19} className="panel-icon" />
                Settings
              </h2>
              <p className="panel-description">
                GreenCloud Dashboard Settings and Preferences.
              </p>
            </div>
          </div>

          <div className="settings-grid">
            <div className="setting-item">
              <span className="setting-label">Application</span>
              <span className="setting-value">GreenCloud</span>
            </div>

            <div className="setting-item">
              <span className="setting-label">Environment</span>
              <span className="setting-value">Demo</span>
            </div>

            <div className="setting-item">
              <span className="setting-label">History Table Density</span>
              <span className="setting-value">{compactTable ? "Compact" : "Comfortable"}</span>
              <button
                type="button"
                className="setting-toggle-btn"
                onClick={() => setCompactTable((prev) => !prev)}
              >
                Switch to {compactTable ? "Comfortable" : "Compact"}
              </button>
            </div>
          </div>
        </section>

        <footer>GreenCloud © 2026 · Building a Sustainable Cloud Future</footer>
      </main>
    </div>
  );
}

export default App;