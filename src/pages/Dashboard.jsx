import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import StatCard from "../components/StatCard.jsx";
import { useCartStore } from "../store/cartStore.js";
import { useWorkspaceData } from "../store/workspaceStore.js";

const activityItems = [
  { id: 1, type: "design", icon: "◈", title: "Component library refreshed", detail: "12 components are available in the design system", time: "Today · 10:42 AM", status: "Completed" },
  { id: 2, type: "release", icon: "↗", title: "Starter package published", detail: "Version 2.4.0 · Package registry", time: "Today · 09:18 AM", status: "Published" },
  { id: 3, type: "quality", icon: "✓", title: "Accessibility audit passed", detail: "Contrast and keyboard checks completed", time: "Yesterday · 04:36 PM", status: "Passed" },
  { id: 4, type: "team", icon: "＋", title: "New team workspace created", detail: "Frontend experience squad", time: "Yesterday · 01:12 PM", status: "Created" },
  { id: 5, type: "release", icon: "⬆", title: "Deployment completed", detail: "Production preview is up to date", time: "12 Dec · 11:05 AM", status: "Live" },
];

const chartSets = {
  week: { label: "Last 7 days", values: [22, 35, 29, 48, 42, 66, 58], labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], total: "1,284", change: "+12.8%" },
  month: { label: "Last 30 days", values: [30, 25, 42, 38, 57, 49, 72], labels: ["1–4", "5–8", "9–12", "13–16", "17–20", "21–24", "25–30"], total: "5,692", change: "+18.4%" },
  year: { label: "Last 12 months", values: [18, 30, 26, 44, 38, 52, 47], labels: ["Jan", "Mar", "May", "Jul", "Sep", "Nov", "Dec"], total: "48,920", change: "+9.6%" },
};

const initialTasks = [
  { id: 1, label: "Review component documentation", done: true },
  { id: 2, label: "Publish the latest package", done: false },
  { id: 3, label: "Run accessibility checks", done: false },
  { id: 4, label: "Check micro-frontend deployments", done: false },
];

function MiniChart({ values, labels }) {
  const points = values.map((value, index) => `${18 + index * 55},${112 - value * 1.25}`).join(" ");
  const area = `18,112 ${points} 348,112`;
  return (
    <div className="dashboard-chart" role="img" aria-label="Activity trend chart">
      <svg viewBox="0 0 366 132" preserveAspectRatio="none">
        <defs><linearGradient id="nexora-chart-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="var(--accent)" stopOpacity=".28"/><stop offset="100%" stopColor="var(--accent)" stopOpacity="0"/></linearGradient></defs>
        {[22, 52, 82, 112].map(y => <line key={y} x1="18" y1={y} x2="348" y2={y} className="chart-gridline" />)}
        <polygon points={area} fill="url(#nexora-chart-fill)" />
        <polyline points={points} className="chart-line" />
        {values.map((value, index) => <circle key={index} cx={18 + index * 55} cy={112 - value * 1.25} r="3.5" className="chart-point"><title>{labels[index]}: {value * 20} interactions</title></circle>)}
      </svg>
      <div className="chart-labels">{labels.map(label => <span key={label}>{label}</span>)}</div>
    </div>
  );
}

export default function Dashboard() {
  const [range, setRange] = useState("week");
  const [activityFilter, setActivityFilter] = useState("all");
  const [activitySearch, setActivitySearch] = useState("");
  const [tasks, setTasks] = useState(() => {
    try { return JSON.parse(localStorage.getItem("nexora-dashboard-tasks")) || initialTasks; }
    catch { return initialTasks; }
  });
  const [notice, setNotice] = useState("");
  const [refreshedAt, setRefreshedAt] = useState(new Date());
  const { components, applications, tokens } = useWorkspaceData();
  const cartItems = useCartStore(state => state.totalItems());
  const cartValue = useCartStore(state => state.subtotal());
  const chart = chartSets[range];
  const completedTasks = tasks.filter(task => task.done).length;

  useEffect(() => { localStorage.setItem("nexora-dashboard-tasks", JSON.stringify(tasks)); }, [tasks]);

  const filteredActivity = useMemo(() => activityItems.filter(item => {
    const matchesType = activityFilter === "all" || item.type === activityFilter;
    const query = activitySearch.trim().toLowerCase();
    const matchesSearch = !query || `${item.title} ${item.detail} ${item.status}`.toLowerCase().includes(query);
    return matchesType && matchesSearch;
  }), [activityFilter, activitySearch]);

  function refreshDashboard() {
    setRefreshedAt(new Date());
    setNotice("Dashboard refreshed with the latest demo workspace data.");
    window.setTimeout(() => setNotice(""), 2800);
  }

  function toggleTask(id) {
    setTasks(current => current.map(task => task.id === id ? { ...task, done: !task.done } : task));
  }

  return (
    <div className="dashboard-page">
      <div className="page-heading dashboard-heading">
        <div>
          <p className="eyebrow">WORKSPACE OVERVIEW</p>
          <h1>Good to see you back <span className="wave">✦</span></h1>
          <p className="muted">Here’s what’s happening across your NEXORA workspace.</p>
        </div>
        <div className="dashboard-heading-actions">
          <span className="dashboard-updated">Updated {refreshedAt.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}</span>
          <button className="button secondary" onClick={refreshDashboard}>↻ Refresh</button>
        </div>
      </div>

      {notice && <div className="notice success dashboard-toast" role="status">✓ {notice}</div>}

      <section className="dashboard-welcome panel">
        <div className="welcome-copy">
          <span className="welcome-kicker">NEXORA CONTROL CENTER</span>
          <h2>Build better experiences, faster.</h2>
          <p>Manage your design system, micro-frontends, packages and digital resources from one place.</p>
          <div className="welcome-actions"><Link className="button" to="/components">Explore components ↗</Link><Link className="welcome-link" to="/architecture">View architecture</Link></div>
        </div>
        <div className="welcome-art" aria-hidden="true"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit-core">N</div><span className="orbit-chip chip-one">UI</span><span className="orbit-chip chip-two">API</span><span className="orbit-chip chip-three">DX</span></div>
      </section>

      <div className="dashboard-section-heading"><div><p className="eyebrow">AT A GLANCE</p><h2>Workspace metrics</h2></div><span className="dashboard-muted-label">Live local workspace data</span></div>
      <section className="stats-grid dashboard-stats">
        <StatCard label="Components" value={components.length.toString().padStart(2, "0")} note="Live component library count" />
        <StatCard label="Applications" value={applications.length.toString().padStart(2, "0")} note="Registered workspace apps" />
        <StatCard label="Design tokens" value={tokens.length.toString().padStart(2, "0")} note="Shared design values" />
        <StatCard label="Published packages" value="08" note="Sample package registry data" />
      </section>

      <section className="dashboard-main-grid">
        <article className="panel analytics-panel">
          <div className="panel-heading dashboard-panel-heading"><div><p className="eyebrow">WORKSPACE ACTIVITY</p><h2>Usage overview</h2></div><select className="control compact range-select" aria-label="Activity time range" value={range} onChange={event => setRange(event.target.value)}><option value="week">Last 7 days</option><option value="month">Last 30 days</option><option value="year">Last 12 months</option></select></div>
          <div className="analytics-summary"><div><span className="muted">Total interactions</span><div className="analytics-total">{chart.total}</div></div><span className="trend-pill">↗ {chart.change}</span></div>
          <MiniChart values={chart.values} labels={chart.labels} />
          <div className="chart-footnote"><span><i className="legend-dot"/> Workspace interactions</span><span>{chart.label}</span></div>
        </article>

        <article className="panel checklist-panel">
          <div className="panel-heading"><div><p className="eyebrow">STAY ON TRACK</p><h2>Quick tasks</h2></div><span className="pill">{completedTasks}/{tasks.length}</span></div>
          <div className="task-progress"><span style={{ width: `${tasks.length ? completedTasks / tasks.length * 100 : 0}%` }}/></div>
          <p className="muted task-caption">{completedTasks === tasks.length ? "Everything is complete. Great work!" : `${tasks.length - completedTasks} tasks left to complete`}</p>
          <div className="dashboard-tasks">{tasks.map(task => <label className={`dashboard-task ${task.done ? "is-done" : ""}`} key={task.id}><input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)}/><span>{task.label}</span></label>)}</div>
          <button className="text-button reset-tasks" onClick={() => setTasks(initialTasks)}>Reset checklist</button>
        </article>
      </section>

      <section className="dashboard-lower-grid">
        <article className="panel activity-panel">
          <div className="panel-heading activity-heading"><div><p className="eyebrow">LATEST UPDATES</p><h2>Recent activity</h2></div><Link className="text-button" to="/activity">View activity →</Link></div>
          <div className="activity-tools"><input className="control activity-search" value={activitySearch} onChange={event => setActivitySearch(event.target.value)} placeholder="Search activity…" aria-label="Search activity"/><div className="activity-filters">{[["all", "All"], ["design", "Design"], ["release", "Releases"], ["quality", "Quality"], ["team", "Team"]].map(([value, label]) => <button key={value} className={`filter-chip ${activityFilter === value ? "selected" : ""}`} onClick={() => setActivityFilter(value)}>{label}</button>)}</div></div>
          <div className="activity-list dashboard-activity-list">{filteredActivity.length ? filteredActivity.map(item => <div className="activity-row dashboard-activity-row" key={item.id}><span className={`activity-symbol activity-${item.type}`}>{item.icon}</span><div className="activity-content"><strong>{item.title}</strong><p className="muted">{item.detail}</p><small>{item.time}</small></div><span className="activity-status">{item.status}</span></div>) : <div className="activity-empty">No matching activity found.</div>}</div>
        </article>

        <div className="dashboard-side-stack">
          <article className="panel quick-links-panel"><div className="panel-heading"><div><p className="eyebrow">SHORTCUTS</p><h2>Quick access</h2></div></div><div className="quick-links-grid">
            <Link to="/playground" className="quick-link"><span>⌘</span><strong>Playground</strong><small>Try UI patterns</small></Link>
            <Link to="/applications" className="quick-link"><span>▦</span><strong>Applications</strong><small>Manage remotes</small></Link>
            <Link to="/packages" className="quick-link"><span>◇</span><strong>Packages</strong><small>Browse releases</small></Link>
            <Link to="/accessibility" className="quick-link"><span>✓</span><strong>Accessibility</strong><small>Check quality</small></Link>
          </div></article>
          <article className="panel cart-overview-panel"><div className="panel-heading"><div><p className="eyebrow">DIGITAL STORE</p><h2>Your cart</h2></div><span className="cart-overview-icon">🛍</span></div><div className="cart-overview-content"><div><strong>{cartItems}</strong><span className="muted"> items saved</span></div><strong>₹{cartValue.toLocaleString("en-IN")}</strong></div><p className="muted cart-overview-note">Your selected software and components.</p><Link className="button secondary full-width" to="/shop">Open shopping cart →</Link></article>
        </div>
      </section>
    </div>
  );
}
