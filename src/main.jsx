import { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Activity,
  AlertTriangle,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  Bot,
  Building2,
  CalendarDays,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Clock3,
  Cloud,
  Cpu,
  Database,
  Download,
  FileBarChart,
  FileClock,
  FileSearch,
  Fingerprint,
  Gauge,
  Grid2X2,
  HardDrive,
  KeyRound,
  LayoutDashboard,
  LifeBuoy,
  ListFilter,
  LockKeyhole,
  LogOut,
  Menu,
  MessageSquareText,
  MoreHorizontal,
  PanelLeftClose,
  PanelLeftOpen,
  Radio,
  RefreshCw,
  Search,
  Server,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Tag,
  UserRound,
  UsersRound,
  Video,
  Wifi,
  X,
  Zap,
} from 'lucide-react'
import './styles.css'

const navGroups = [
  {
    label: 'Operations',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'monitor', label: 'Live Monitor', icon: Radio, live: true },
      { id: 'events', label: 'Event Log', icon: FileSearch },
      { id: 'incident', label: 'Incident Review', icon: AlertTriangle, hidden: true },
    ],
  },
  {
    label: 'Configuration',
    items: [
      { id: 'cameras', label: 'Cameras & Zones', icon: Camera },
      { id: 'ai-settings', label: 'AI Settings', icon: Bot },
      { id: 'audit', label: 'Audit Log', icon: FileClock },
    ],
  },
  {
    label: 'Administration',
    items: [
      { id: 'users', label: 'Users & Roles', icon: UsersRound },
      { id: 'health', label: 'System Health', icon: Gauge },
      { id: 'notifications', label: 'Notification Settings', icon: Bell },
      { id: 'face-registry', label: 'Face Registry', icon: Fingerprint },
      { id: 'reports', label: 'Reports & Analytics', icon: FileBarChart },
      { id: 'settings', label: 'Settings', icon: Settings },
    ],
  },
]

const cameras = [
  { id: 'cam-01', name: 'North Entrance', place: 'Building A · Ground floor', status: 'Online', color: 'blue', scene: 'entrance' },
  { id: 'cam-02', name: 'Loading Bay', place: 'Building A · Exterior', status: 'Online', color: 'blue', scene: 'loading' },
  { id: 'cam-03', name: 'Lobby East', place: 'Building A · First floor', status: 'Impaired', color: 'amber', scene: 'lobby' },
  { id: 'cam-04', name: 'Parking Lot B', place: 'Perimeter · Southeast', status: 'Online', color: 'blue', scene: 'parking' },
  { id: 'cam-05', name: 'Server Room', place: 'Building B · Restricted', status: 'Online', color: 'blue', scene: 'server' },
  { id: 'cam-06', name: 'West Corridor', place: 'Building B · First floor', status: 'Frozen', color: 'purple', scene: 'corridor' },
]

const events = [
  { time: '10:42:18', type: 'Person detected', camera: 'North Entrance', severity: 'Low', message: 'Single person entered monitored area', state: 'New' },
  { time: '10:37:52', type: 'Loitering detected', camera: 'Loading Bay', severity: 'High', message: 'Person present for 08:42 minutes', state: 'Review' },
  { time: '10:31:09', type: 'Restricted zone', camera: 'Server Room', severity: 'Critical', message: 'Unauthorized access pattern detected', state: 'Escalated' },
  { time: '10:22:46', type: 'Vehicle detected', camera: 'Parking Lot B', severity: 'Medium', message: 'Vehicle entered after hours', state: 'New' },
  { time: '10:14:03', type: 'Person detected', camera: 'Lobby East', severity: 'Low', message: 'Motion verified by secondary model', state: 'Acknowledged' },
]

const metricData = [
  { label: 'Total events', value: '1,284', change: '+12.8%', detail: 'vs. previous 24h', icon: Activity, tone: 'blue', points: '0,42 12,37 24,40 36,29 48,34 60,20 72,25 84,13 96,18 108,6' },
  { label: 'Active incidents', value: '24', change: '-4.2%', detail: 'vs. previous 24h', icon: AlertTriangle, tone: 'orange', points: '0,25 12,18 24,23 36,14 48,18 60,10 72,15 84,8 96,12 108,4' },
  { label: 'Unacknowledged', value: '08', change: '+2.4%', detail: 'needs your attention', icon: Bell, tone: 'purple', points: '0,34 12,36 24,29 36,33 48,26 60,27 72,18 84,22 96,11 108,15' },
  { label: 'Cameras online', value: '42 / 48', change: '87.5%', detail: '6 need attention', icon: Camera, tone: 'green', points: '0,17 12,22 24,18 36,19 48,16 60,15 72,12 84,14 96,8 108,9' },
]

const pageMeta = {
  dashboard: ['Overview', 'Dashboard'], monitor: ['Operations', 'Live Monitor'], events: ['Operations', 'Event Log'], incident: ['Operations', 'Incident Review'],
  cameras: ['Configuration', 'Cameras & Zones'], 'ai-settings': ['Configuration', 'AI Settings'], audit: ['Configuration', 'Audit Log'], users: ['Administration', 'Users & Roles'],
  health: ['Administration', 'System Health'], notifications: ['Administration', 'Notification Settings'], 'face-registry': ['Administration', 'Face Registry'], reports: ['Administration', 'Reports & Analytics'], settings: ['Administration', 'Settings'],
}

function App() {
  const [activePage, setActivePage] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [darkMode, setDarkMode] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    document.body.dataset.theme = darkMode ? 'dark' : 'light'
  }, [darkMode])

  const notify = (message, tone = 'info') => {
    setToast({ message, tone })
    window.setTimeout(() => setToast(null), 3600)
  }

  const navigate = (id) => {
    setActivePage(id)
    setNotificationsOpen(false)
    setProfileOpen(false)
  }

  const title = pageMeta[activePage]?.[1] || 'Dashboard'

  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} open={sidebarOpen} onNavigate={navigate} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      <div className="main-stage">
        <Topbar title={title} onMenu={() => setSidebarOpen(!sidebarOpen)} notificationsOpen={notificationsOpen} setNotificationsOpen={setNotificationsOpen} profileOpen={profileOpen} setProfileOpen={setProfileOpen} onNavigate={navigate} onNotify={notify} />
        <main className="page-container">
          <div className="connection-banner"><span className="status-dot" /> Edge connected <span className="banner-separator" /> Last sync 12 seconds ago <button onClick={() => notify('All operational regions refreshed', 'success')}><RefreshCw size={13} /> Refresh</button></div>
          {activePage === 'dashboard' && <Dashboard onNavigate={navigate} onNotify={notify} />}
          {activePage === 'monitor' && <LiveMonitor onNotify={notify} />}
          {activePage === 'events' && <EventLog onNavigate={navigate} />}
          {activePage === 'incident' && <IncidentReview onNotify={notify} />}
          {activePage === 'cameras' && <CamerasPage onNotify={notify} />}
          {activePage === 'ai-settings' && <AISettings onNotify={notify} />}
          {activePage === 'audit' && <AuditLog />}
          {activePage === 'users' && <UsersRoles onNotify={notify} />}
          {activePage === 'health' && <SystemHealth onNotify={notify} />}
          {activePage === 'notifications' && <PlaceholderPage icon={Bell} eyebrow="Administration" title="Notification settings" copy="Governance controls for delivery channels are being prepared for the next milestone." label="Scheduled for M4" />}
          {activePage === 'face-registry' && <PlaceholderPage icon={Fingerprint} eyebrow="Administration" title="Face registry" copy="Biometric profile management is disabled until the required capability is advertised by Edge." label="Capability unavailable" />}
          {activePage === 'reports' && <ReportsPage />}
          {activePage === 'settings' && <SettingsPage darkMode={darkMode} setDarkMode={setDarkMode} onNotify={notify} />}
        </main>
      </div>
      {toast && <Toast toast={toast} onClose={() => setToast(null)} />}
    </div>
  )
}

function Sidebar({ activePage, open, onNavigate, onToggle }) {
  return <aside className={`sidebar ${open ? 'is-open' : 'is-collapsed'}`}>
    <div className="brand"><div className="brand-mark"><div className="brand-eye" /></div>{open && <div><div className="brand-name">AISurv</div><div className="brand-sub">COMMAND CENTER</div></div>}<button className="sidebar-toggle" onClick={onToggle} aria-label="Toggle sidebar">{open ? <PanelLeftClose size={17} /> : <PanelLeftOpen size={17} />}</button></div>
    {open && <div className="workspace-switcher"><div className="workspace-icon"><Building2 size={15} /></div><div><span>Workspace</span><strong>Northstar HQ</strong></div><ChevronDown size={15} /></div>}
    <nav className="nav-groups">
      {navGroups.map((group) => <div className="nav-group" key={group.label}>{open && <div className="nav-label">{group.label}</div>}{group.items.filter(item => !item.hidden).map(item => <button className={`nav-item ${activePage === item.id ? 'active' : ''}`} key={item.id} onClick={() => onNavigate(item.id)} title={!open ? item.label : undefined}><item.icon size={18} strokeWidth={activePage === item.id ? 2.5 : 1.8} /><span>{open && item.label}</span>{open && item.live && <i className="live-indicator" />}</button>)}</div>)}
    </nav>
    <div className="sidebar-bottom"><button className="nav-item" title={!open ? 'Help center' : undefined}><CircleHelp size={18} /><span>{open && 'Help center'}</span></button><div className="edge-version">{open && <><span className="status-dot small" /> <span>Edge v2.4.1</span><span className="version-live">LIVE</span></>}</div></div>
  </aside>
}

function Topbar({ title, onMenu, notificationsOpen, setNotificationsOpen, profileOpen, setProfileOpen, onNavigate, onNotify }) {
  return <header className="topbar"><button className="mobile-menu" onClick={onMenu}><Menu size={20} /></button><div className="breadcrumbs"><span>{pageMeta[Object.keys(pageMeta).find(key => pageMeta[key][1] === title)]?.[0] || 'Overview'}</span><ChevronRight size={14} /><strong>{title}</strong></div><div className="topbar-actions"><label className="global-search"><Search size={16} /><input placeholder="Search anything..." /><kbd>⌘ K</kbd></label><button className="icon-button" onClick={() => setNotificationsOpen(!notificationsOpen)} aria-label="Notifications"><Bell size={19} /><span className="notification-badge">3</span></button><div className="topbar-divider" /><div className="profile-wrap"><button className="profile-button" onClick={() => setProfileOpen(!profileOpen)}><div className="avatar">JD</div><div className="profile-text"><strong>Jordan Davis</strong><span>Administrator</span></div><ChevronDown size={15} /></button>{profileOpen && <div className="popover profile-popover"><div className="popover-head"><div className="avatar large">JD</div><div><strong>Jordan Davis</strong><span>jordan.davis@northstar.io</span></div></div><button onClick={() => onNavigate('settings')}><Settings size={15} /> Account settings</button><button onClick={() => onNotify('Lock screen is ready for the next auth pass.', 'info')}><LockKeyhole size={15} /> Lock workspace</button><button className="danger-text" onClick={() => onNotify('Logout is routed through the secure session bridge.', 'info')}><LogOut size={15} /> Sign out</button></div>}</div>{notificationsOpen && <div className="popover notification-popover"><div className="popover-title"><strong>Notifications</strong><button onClick={() => setNotificationsOpen(false)}><Check size={14} /> Mark all read</button></div><NotificationItem color="red" title="Restricted zone event" detail="Server Room · 8 minutes ago" /><NotificationItem color="orange" title="Camera health degraded" detail="Lobby East · 22 minutes ago" /><NotificationItem color="blue" title="Evidence export ready" detail="Incident #INC-24018 · 1 hour ago" /><button className="view-all" onClick={() => onNavigate('events')}>View event log <ArrowRight size={14} /></button></div>}</div></header>
}

function NotificationItem({ color, title, detail }) { return <div className="notification-item"><span className={`notification-icon ${color}`}><AlertTriangle size={14} /></span><div><strong>{title}</strong><span>{detail}</span></div><MoreHorizontal size={16} /></div> }

function Dashboard({ onNavigate, onNotify }) {
  return <div className="content-stack page-enter"><div className="page-heading"><div><p className="eyebrow">Thursday, August 20, 2026</p><h1>Good morning, Jordan <span className="heading-spark">✦</span></h1><p className="heading-copy">Here’s what’s happening across your monitored spaces today.</p></div><div className="heading-actions"><button className="button secondary"><CalendarDays size={16} /> Last 24 hours <ChevronDown size={14} /></button><button className="button primary" onClick={() => onNotify('Dashboard data is up to date', 'success')}><RefreshCw size={16} /> Refresh data</button></div></div><div className="metrics-grid">{metricData.map((item, index) => <MetricCard key={item.label} {...item} index={index} />)}</div><div className="dashboard-grid"><GlassCard className="chart-card severity-card"><CardHeader title="Event severity" subtitle="Distribution across the last 24 hours" action={<button className="inline-action">View event log <ArrowRight size={14} /></button>} /><div className="severity-content"><SeverityChart /><div className="severity-legend"><LegendRow color="critical" label="Critical" value="12" percent="0.9%" /><LegendRow color="high" label="High" value="86" percent="6.7%" /><LegendRow color="medium" label="Medium" value="318" percent="24.8%" /><LegendRow color="low" label="Low" value="868" percent="67.6%" /></div></div></GlassCard><GlassCard className="chart-card load-card"><CardHeader title="Processing load" subtitle="Real-time system performance" action={<span className="live-tag"><span className="status-dot" /> Live</span>} /><div className="load-number"><strong>68.4<span>%</span></strong><span className="trend positive"><ArrowUpRight size={14} /> 8.2%</span></div><div className="load-chart"><ActivityChart /></div><div className="load-footer"><span><i className="load-dot blue" /> Inference</span><span><i className="load-dot grey" /> Queue</span><strong>64 ms avg. latency</strong></div></GlassCard></div><div className="bottom-grid"><GlassCard className="events-card"><CardHeader title="Recent events" subtitle="Latest activity from your edge environment" action={<button className="inline-action" onClick={() => onNavigate('events')}>View all events <ArrowRight size={14} /></button>} /><EventTable compact onReview={() => onNavigate('incident')} /></GlassCard><GlassCard className="attention-card"><CardHeader title="Needs attention" subtitle="Items that need your review" action={<button className="icon-button small"><MoreHorizontal size={17} /></button>} /><div className="attention-list"><AttentionItem icon={AlertTriangle} title="2 high severity incidents" detail="Awaiting acknowledgement" tone="orange" action="Review" onClick={() => onNavigate('incident')} /><AttentionItem icon={Camera} title="1 camera is impaired" detail="Lobby East · packet loss 18%" tone="purple" action="Inspect" onClick={() => onNavigate('monitor')} /><AttentionItem icon={ShieldCheck} title="Evidence verification complete" detail="3 files verified today" tone="green" action="View" onClick={() => onNotify('Evidence vault opened', 'success')} /></div><button className="attention-footer" onClick={() => onNavigate('health')}>Open system health <ArrowRight size={14} /></button></GlassCard></div></div>
}

function MetricCard({ label, value, change, detail, icon: Icon, tone, points, index }) { const negative = label === 'Active incidents'; return <GlassCard className={`metric-card tone-${tone}`} style={{ '--delay': `${index * 55}ms` }}><div className="metric-top"><span className="metric-label">{label}</span><span className="metric-icon"><Icon size={17} /></span></div><div className="metric-value-row"><strong>{value}</strong><span className={`trend ${negative ? 'positive' : 'negative'} ${tone === 'green' ? 'positive' : ''}`}>{negative ? <ArrowDownRight size={14} /> : <ArrowUpRight size={14} />}{change}</span></div><div className="metric-bottom"><span>{detail}</span><svg viewBox="0 0 108 48" preserveAspectRatio="none" className="sparkline"><polyline points={points} /></svg></div></GlassCard> }

function GlassCard({ children, className = '', ...props }) { return <section className={`glass-card ${className}`} {...props}>{children}</section> }
function CardHeader({ title, subtitle, action }) { return <div className="card-header"><div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>{action}</div> }
function LegendRow({ color, label, value, percent }) { return <div className="legend-row"><span className={`legend-dot ${color}`} /><span>{label}</span><strong>{value}</strong><small>{percent}</small></div> }

function SeverityChart() { return <div className="donut-wrap"><div className="donut"><div className="donut-center"><strong>1,284</strong><span>Total events</span></div></div><div className="donut-caption"><span className="status-dot" /> <strong>8.4%</strong> increase from yesterday</div></div> }
function ActivityChart() { return <svg viewBox="0 0 520 150" preserveAspectRatio="none" className="activity-svg"><defs><linearGradient id="loadGradient" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#66a9ff" stopOpacity=".34" /><stop offset="1" stopColor="#66a9ff" stopOpacity="0" /></linearGradient></defs><path d="M0 120 C30 108 44 111 62 82 S88 103 112 76 S140 95 165 62 S198 92 216 70 S240 79 262 46 S285 80 311 66 S338 84 359 52 S388 73 410 37 S440 65 460 26 S492 61 520 18 L520 150 L0 150Z" fill="url(#loadGradient)" /><path d="M0 120 C30 108 44 111 62 82 S88 103 112 76 S140 95 165 62 S198 92 216 70 S240 79 262 46 S285 80 311 66 S338 84 359 52 S388 73 410 37 S440 65 460 26 S492 61 520 18" fill="none" stroke="#5599ef" strokeWidth="3" strokeLinecap="round" /></svg> }

function EventTable({ compact = false, onReview }) { return <div className="table-wrap"><table className="data-table"><thead><tr><th>Time</th><th>Event</th><th>Camera</th><th>Severity</th><th>Status</th><th></th></tr></thead><tbody>{events.map((event) => <tr key={event.time} onDoubleClick={onReview}><td className="muted-cell">{event.time}</td><td><div className="event-name"><span className="event-type-icon"><Activity size={13} /></span><span><strong>{event.type}</strong>{!compact && <small>{event.message}</small>}</span></div></td><td>{event.camera}</td><td><SeverityPill level={event.severity} /></td><td><span className={`state-pill ${event.state.toLowerCase()}`}>{event.state}</span></td><td><button className="row-action" onClick={onReview}><ArrowRight size={15} /></button></td></tr>)}</tbody></table></div> }
function SeverityPill({ level }) { return <span className={`severity-pill ${level.toLowerCase()}`}><i />{level}</span> }
function AttentionItem({ icon: Icon, title, detail, tone, action, onClick }) { return <div className="attention-item"><span className={`attention-icon ${tone}`}><Icon size={16} /></span><div className="attention-copy"><strong>{title}</strong><span>{detail}</span></div><button onClick={onClick}>{action}</button></div> }

function LiveMonitor({ onNotify }) { const [selected, setSelected] = useState('cam-01'); const [group, setGroup] = useState('All cameras'); const active = cameras.find(camera => camera.id === selected) || cameras[0]; return <div className="content-stack page-enter"><PageHeading eyebrow="Operations / Live monitor" title="Live monitor" copy="Observe all connected cameras in real time." actions={<><button className="button secondary"><Grid2X2 size={16} /> Layout <ChevronDown size={14} /></button><button className="button primary" onClick={() => onNotify('Camera inventory refreshed', 'success')}><RefreshCw size={16} /> Refresh feeds</button></>} /><div className="monitor-toolbar"><div className="segmented">{['All cameras', 'Building A', 'Building B'].map(item => <button className={group === item ? 'selected' : ''} onClick={() => setGroup(item)} key={item}>{item}</button>)}</div><span className="monitor-count"><span className="status-dot" /> 5 online <span className="dot-divider" /> 1 needs attention</span></div><div className="monitor-layout"><GlassCard className="featured-feed"><div className={`camera-scene ${active.scene}`}><div className="scene-grid" /><div className="feed-top"><span className="feed-live"><span className="status-dot" /> LIVE</span><span>1080p · 24 FPS</span></div><div className="feed-overlay"><span className="tracking-box" /><span className="tracking-label">Person · 96%</span></div><div className="feed-bottom"><div><strong>{active.name}</strong><span>{active.place}</span></div><button className="icon-button dark"><Video size={17} /></button></div></div><div className="feed-controls"><span><Clock3 size={14} /> Updated just now</span><div><button className="icon-button small"><Download size={15} /></button><button className="button secondary small-button"><Video size={14} /> Open feed</button></div></div></GlassCard><div className="camera-grid">{cameras.filter(camera => group === 'All cameras' || (group === 'Building A' ? ['cam-01','cam-02','cam-03'].includes(camera.id) : ['cam-04','cam-05','cam-06'].includes(camera.id))).map(camera => <button className={`camera-thumb ${selected === camera.id ? 'selected' : ''}`} onClick={() => setSelected(camera.id)} key={camera.id}><div className={`camera-scene ${camera.scene}`}><div className="scene-grid" /><span className={`camera-status ${camera.color}`}><span className="status-dot" />{camera.status}</span><span className="thumb-time">10:42:18</span></div><div className="thumb-info"><strong>{camera.name}</strong><span>{camera.place}</span><Wifi size={14} className={camera.status === 'Online' ? 'wifi-online' : 'wifi-muted'} /></div></button>)}</div></div></div> }

function PageHeading({ eyebrow, title, copy, actions }) { return <div className="page-heading"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="heading-copy">{copy}</p></div><div className="heading-actions">{actions}</div></div> }

function EventLog({ onNavigate }) { const [page, setPage] = useState(1); const [filterOpen, setFilterOpen] = useState(false); return <div className="content-stack page-enter"><PageHeading eyebrow="Operations / Event log" title="Event log" copy="Search, filter and review activity from your edge environment." actions={<><button className={`button ${filterOpen ? 'primary' : 'secondary'}`} onClick={() => setFilterOpen(!filterOpen)}><ListFilter size={16} /> Filters <span className="filter-count">3</span></button><button className="button secondary"><Download size={16} /> Export</button></>} />{filterOpen && <GlassCard className="filter-panel"><div className="filter-field"><label>Date range</label><button className="input-button">Aug 19, 2026 <ArrowRight size={14} /> Aug 20, 2026 <CalendarDays size={14} /></button></div><div className="filter-field"><label>Severity</label><button className="input-button">All severities <ChevronDown size={14} /></button></div><div className="filter-field"><label>Camera</label><button className="input-button">All cameras <ChevronDown size={14} /></button></div><button className="text-button">Clear all</button></GlassCard>}<GlassCard className="full-table-card"><div className="table-card-toolbar"><div className="table-summary"><strong>1,284 events</strong><span>Updated 12 seconds ago</span></div><label className="table-search"><Search size={15} /><input placeholder="Search events..." /></label></div><EventTable onReview={() => onNavigate('incident')} /><div className="pagination"><span>Showing <strong>1-5</strong> of <strong>1,284</strong></span><div><button className="pagination-button" disabled={page === 1} onClick={() => setPage(Math.max(1, page - 1))}><ChevronLeft size={15} /></button><button className="pagination-button active">{page}</button><button className="pagination-button" onClick={() => setPage(page + 1)}>{page + 1}</button><button className="pagination-button" onClick={() => setPage(page + 1)}><ChevronRight size={15} /></button></div></div></GlassCard></div> }

function IncidentReview({ onNotify }) { return <div className="content-stack page-enter"><PageHeading eyebrow="Operations / Incident review" title="Incident #INC-24018" copy="Restricted zone access detected at Server Room." actions={<><button className="button secondary"><Download size={16} /> Export evidence</button><button className="button primary" onClick={() => onNotify('Incident marked as acknowledged', 'success')}><CheckCircle2 size={16} /> Acknowledge</button></>} /><div className="incident-meta-grid"><InfoTile label="Highest severity"><SeverityPill level="Critical" /></InfoTile><InfoTile label="Incident state"><span className="state-pill escalated">Escalated</span></InfoTile><InfoTile label="Event count"><strong>8 events</strong><small>3 suppressed</small></InfoTile><InfoTile label="First occurred"><strong>Aug 20, 10:31:09</strong><small>Last seen 10:34:22</small></InfoTile></div><div className="incident-grid"><GlassCard className="incident-events"><CardHeader title="Incident timeline" subtitle="Grouped events in chronological order" action={<button className="inline-action">View raw events <ArrowRight size={14} /></button>} /><div className="timeline">{events.slice(1, 5).map((event, index) => <div className="timeline-row" key={event.time}><div className="timeline-marker"><span className={`timeline-dot ${event.severity.toLowerCase()}`} /><span className="timeline-line" /></div><div className="timeline-content"><div><strong>{event.type}</strong><span>{event.time}</span></div><p>{event.message}</p><span className="timeline-camera"><Camera size={13} /> {event.camera}</span></div><button className="row-action"><MoreHorizontal size={16} /></button></div>)}</div></GlassCard><GlassCard className="evidence-card"><CardHeader title="Evidence" subtitle="4 files · Retention 90 days" action={<button className="icon-button small"><MoreHorizontal size={17} /></button>} /><div className="evidence-list">{['Snapshot · 10:31:09', 'Snapshot · 10:32:46', 'Video clip · 10:34:22', 'Snapshot · 10:34:22'].map((item, index) => <div className="evidence-row" key={item}><span className="evidence-icon">{item.includes('Video') ? <Video size={15} /> : <Camera size={15} />}</span><div><strong>{item}</strong><span>{index === 2 ? '00:18 · 4.8 MB' : '1920 × 1080 · 842 KB'}</span></div><CheckCircle2 size={15} className="verified-icon" /></div>)}</div><button className="button secondary evidence-button" onClick={() => onNotify('Evidence integrity verified', 'success')}><ShieldCheck size={15} /> Verify integrity</button></GlassCard></div></div> }
function InfoTile({ label, children }) { return <GlassCard className="info-tile"><span>{label}</span>{children}</GlassCard> }

function CamerasPage({ onNotify }) { const [selected, setSelected] = useState(cameras[0].id); const active = cameras.find(camera => camera.id === selected); return <div className="content-stack page-enter"><PageHeading eyebrow="Configuration / Cameras & zones" title="Cameras & zones" copy="Manage your connected camera inventory and coverage areas." actions={<><button className="button secondary" onClick={() => onNotify('ONVIF discovery started · 5 second timeout', 'info')}><Search size={16} /> Discover cameras</button><button className="button primary" onClick={() => onNotify('Register camera form opened', 'info')}><Camera size={16} /> Register camera</button></>} /><div className="subnav-tabs"><button className="selected">Cameras <span>48</span></button><button>Zones <span>12</span></button><button>Groups <span>4</span></button></div><div className="configuration-layout"><GlassCard className="camera-list-card"><div className="list-toolbar"><div><strong>Registered cameras</strong><span>48 total · 42 online</span></div><button className="icon-button small"><ListFilter size={16} /></button></div>{cameras.map(camera => <button className={`camera-list-row ${selected === camera.id ? 'selected' : ''}`} key={camera.id} onClick={() => setSelected(camera.id)}><span className={`list-camera-icon ${camera.color}`}><Camera size={16} /></span><span className="camera-list-copy"><strong>{camera.name}</strong><span>{camera.place}</span></span><SeverityPill level={camera.status === 'Online' ? 'Low' : 'Medium'} /><ChevronRight size={15} /></button>)}</GlassCard><GlassCard className="camera-detail-card"><div className="detail-header"><div><p className="eyebrow">Camera detail</p><h2>{active.name}</h2><span className="detail-id">{active.id} · RTSP connected</span></div><div><button className="button secondary small-button"><Settings size={15} /> Edit</button><button className="icon-button small"><MoreHorizontal size={17} /></button></div></div><div className={`detail-preview camera-scene ${active.scene}`}><div className="scene-grid" /><span className={`camera-status ${active.color}`}><span className="status-dot" />{active.status}</span><span className="preview-location"><Building2 size={14} /> {active.place}</span></div><div className="detail-properties"><Property label="Priority" value="High" /><Property label="Assigned zone" value="North entrance" /><Property label="Resolution" value="1920 × 1080" /><Property label="Last heartbeat" value="Just now" /></div><div className="detail-actions"><button className="button secondary" onClick={() => onNotify(`${active.name} has been disabled`, 'warning')}><Wifi size={15} /> Disable camera</button><button className="text-button danger-text">Delete camera</button></div></GlassCard></div></div> }
function Property({ label, value }) { return <div><span>{label}</span><strong>{value}</strong></div> }

function AISettings({ onNotify }) { const [tab, setTab] = useState('Event rules'); return <div className="content-stack page-enter"><PageHeading eyebrow="Configuration / AI settings" title="AI settings" copy="Tune detection logic and organize your edge environment." actions={<><button className="button secondary" onClick={() => onNotify('All configuration lists refreshed', 'success')}><RefreshCw size={16} /> Refresh all</button><button className="button primary" onClick={() => onNotify(`${tab} creation form opened`, 'info')}><Sparkles size={16} /> New {tab === 'Event rules' ? 'rule' : tab.slice(0, -1)}</button></>} /><div className="subnav-tabs wide">{['Zones', 'Event rules', 'Camera groups', 'Schedules', 'Restricted policies'].map(item => <button className={tab === item ? 'selected' : ''} onClick={() => setTab(item)} key={item}>{item}</button>)}</div><GlassCard className="settings-list-card"><div className="list-toolbar"><div><strong>{tab}</strong><span>{tab === 'Event rules' ? '8 active rules · 2 paused' : '12 configured items'}</span></div><label className="table-search"><Search size={15} /><input placeholder={`Search ${tab.toLowerCase()}...`} /></label></div>{[`${tab === 'Event rules' ? 'After-hours person detection' : 'North campus perimeter'}`, `${tab === 'Event rules' ? 'Restricted zone entry' : 'Building A coverage zone'}`, `${tab === 'Event rules' ? 'Vehicle in loading bay' : 'Server room restricted area'}`].map((item, index) => <div className="rule-row" key={item}><span className={`rule-icon rule-${index}`}><SlidersHorizontal size={16} /></span><div><strong>{item}</strong><span>{tab === 'Event rules' ? `${index === 0 ? 'Person detected · High severity · 0.82 confidence' : 'Motion required · Cooldown 30s'}` : 'Updated 2 days ago · Jordan Davis'}</span></div><span className="state-pill active-state">Active</span><button className="icon-button small"><MoreHorizontal size={17} /></button></div>)}</GlassCard></div> }

function AuditLog() { return <div className="content-stack page-enter"><PageHeading eyebrow="Configuration / Audit log" title="Audit log" copy="A tamper-evident record of actions taken in AISurv." actions={<button className="button secondary"><Download size={16} /> Export audit log</button>} /><GlassCard className="full-table-card"><div className="table-card-toolbar"><div className="table-summary"><strong>All activity</strong><span>Showing the latest 50 records</span></div><div className="filter-chips"><button className="chip selected">All outcomes <ChevronDown size={13} /></button><button className="chip">All actions <ChevronDown size={13} /></button></div></div><table className="data-table audit-table"><thead><tr><th>Occurred</th><th>Actor</th><th>Action</th><th>Outcome</th><th>Target</th><th>Detail</th></tr></thead><tbody>{[['10:42:19','Jordan Davis','ACKNOWLEDGE_INCIDENT','Success','INC-24018','Incident acknowledged'],['10:34:23','System','EVIDENCE_CAPTURED','Success','INC-24018','Snapshot captured'],['09:58:06','Morgan Lee','UPDATE_CAMERA','Success','cam-03','Changed camera priority'],['09:41:17','Jordan Davis','LOGIN','Success','Session','Successful sign in']].map(row => <tr key={row.join('-')}>{row.map((cell, index) => <td className={index === 0 ? 'muted-cell' : index === 3 ? 'success-cell' : ''} key={cell}>{cell}</td>)}</tr>)}</tbody></table><div className="pagination"><span>Showing <strong>1-4</strong> of <strong>50</strong></span><div><button className="pagination-button active">1</button><button className="pagination-button">2</button><button className="pagination-button"><ChevronRight size={15} /></button></div></div></GlassCard></div> }

function UsersRoles({ onNotify }) { return <div className="content-stack page-enter"><PageHeading eyebrow="Administration / Users & roles" title="Users & roles" copy="Control access to your AISurv workspace." actions={<button className="button primary" onClick={() => onNotify('Create user dialog opened', 'info')}><UsersRound size={16} /> Create user</button>} /><div className="users-grid"><GlassCard className="users-card"><CardHeader title="Users" subtitle="8 active users" action={<button className="icon-button small"><MoreHorizontal size={17} /></button>} />{[['Jordan Davis','jordan.davis','Administrator','Active','JD'],['Morgan Lee','morgan.lee','Operator','Active','ML'],['Taylor Wong','taylor.wong','Viewer','Active','TW'],['Alex Rivera','alex.rivera','Operator','Disabled','AR']].map(user => <div className="user-row" key={user[1]}><div className="avatar">{user[4]}</div><div><strong>{user[0]}</strong><span>{user[1]}</span></div><span className="role-pill">{user[2]}</span><span className={`state-pill ${user[3].toLowerCase()}`}>{user[3]}</span><button className="icon-button small"><MoreHorizontal size={17} /></button></div>)}</GlassCard><GlassCard className="roles-card"><CardHeader title="Roles" subtitle="4 configured roles" action={<button className="inline-action">Manage roles <ArrowRight size={14} /></button>} />{[['Administrator','Full system access','8 permissions', 'blue'],['Operator','Monitor and manage incidents','5 permissions', 'purple'],['Viewer','Read-only access','3 permissions', 'green'],['Auditor','Audit log access','2 permissions', 'orange']].map(role => <div className="role-row" key={role[0]}><span className={`role-symbol ${role[3]}`}><KeyRound size={16} /></span><div><strong>{role[0]}</strong><span>{role[1]}</span></div><small>{role[2]}</small><ChevronRight size={15} /></div>)}</GlassCard></div></div> }

function SystemHealth({ onNotify }) { return <div className="content-stack page-enter"><PageHeading eyebrow="Administration / System health" title="System health" copy="A live view of your Edge connection and monitored infrastructure." actions={<button className="button secondary" onClick={() => onNotify('Health checks completed', 'success')}><RefreshCw size={16} /> Run health check</button>} /><div className="health-banner"><div className="health-check"><span className="health-orb"><CheckCircle2 size={20} /></span><div><strong>All systems operational</strong><span>Last checked just now · Edge API v2.4.1</span></div></div><span className="uptime">99.98% <small>30 day uptime</small></span></div><div className="health-grid"><HealthTile icon={Server} label="Edge API" value="Operational" detail="Response time 42 ms" tone="green" /><HealthTile icon={Camera} label="Camera fleet" value="42 / 48 online" detail="6 cameras need attention" tone="blue" /><HealthTile icon={Database} label="Database" value="Operational" detail="PostgreSQL · 18.2 GB" tone="green" /><HealthTile icon={Cpu} label="Processing metrics" value="68.4% load" detail="64 ms average latency" tone="purple" /><HealthTile icon={HardDrive} label="Evidence storage" value="Not integrated" detail="Storage provider unavailable" tone="muted" /><HealthTile icon={Cloud} label="Redis cache" value="Not integrated" detail="Optional service" tone="muted" /></div></div> }
function HealthTile({ icon: Icon, label, value, detail, tone }) { return <GlassCard className="health-tile"><div className={`health-icon ${tone}`}><Icon size={18} /></div><span>{label}</span><strong>{value}</strong><small>{detail}</small></GlassCard> }

function PlaceholderPage({ icon: Icon, eyebrow, title, copy, label }) { return <div className="content-stack page-enter"><PageHeading eyebrow={eyebrow} title={title} copy={copy} /><GlassCard className="placeholder-card"><div className="placeholder-icon"><Icon size={28} /></div><span className="placeholder-label">{label}</span><h2>We’re building this for you</h2><p>This area will connect to the Edge capability model when the corresponding backend surface is available.</p><button className="button secondary"><CircleHelp size={16} /> Learn more</button></GlassCard></div> }
function ReportsPage() { return <div className="content-stack page-enter"><PageHeading eyebrow="Administration / Reports" title="Reports & analytics" copy="Understand trends across your monitored environment." actions={<button className="button secondary"><CalendarDays size={16} /> Select date range</button>} /><div className="reports-grid"><GlassCard className="report-stat"><span>Configured cameras</span><strong>48</strong><small>Across 2 buildings</small></GlassCard><GlassCard className="report-stat muted-report"><span>Persisted reports</span><strong>Unavailable</strong><small>Scheduled for M5</small></GlassCard><GlassCard className="report-chart"><CardHeader title="Event volume over time" subtitle="Chart scaffold ready for persisted reporting" /><div className="empty-chart"><FileBarChart size={24} /><span>Analytics will appear here when reports are available</span></div></GlassCard></div></div> }
function SettingsPage({ darkMode, setDarkMode, onNotify }) { return <div className="content-stack page-enter"><PageHeading eyebrow="Administration / Settings" title="Settings" copy="Personalize your AISurv workspace and connection preferences." /><div className="settings-layout"><GlassCard className="settings-nav"><button className="selected"><Settings size={16} /> General</button><button><ShieldCheck size={16} /> Security</button><button><Server size={16} /> Backend connection</button><button><LifeBuoy size={16} /> About AISurv</button></GlassCard><GlassCard className="settings-content"><CardHeader title="Appearance" subtitle="Choose how AISurv looks on this device" /><div className="setting-row"><div><strong>Dark mode</strong><span>Use a darker surface treatment for low-light environments.</span></div><button className={`toggle ${darkMode ? 'on' : ''}`} onClick={() => { setDarkMode(!darkMode); onNotify(`${!darkMode ? 'Dark' : 'Light'} theme enabled`, 'success') }}><span /></button></div><div className="theme-options"><button className={!darkMode ? 'chosen' : ''} onClick={() => setDarkMode(false)}><span className="theme-preview light-preview" /><strong>Light</strong><small>Default</small></button><button className={darkMode ? 'chosen' : ''} onClick={() => setDarkMode(true)}><span className="theme-preview dark-preview" /><strong>Dark</strong><small>Low light</small></button></div><div className="settings-divider" /><CardHeader title="Connection" subtitle="Runtime information from the local Edge service" /><div className="connection-details"><div><span>Edge endpoint</span><strong>http://127.0.0.1:8080</strong></div><div><span>API version</span><strong>v2.4.1</strong></div><div><span>Capabilities</span><strong>12 enabled</strong></div></div></GlassCard></div></div> }
function Toast({ toast, onClose }) { return <div className={`toast ${toast.tone}`}><span className="toast-icon">{toast.tone === 'success' ? <CheckCircle2 size={17} /> : toast.tone === 'warning' ? <AlertTriangle size={17} /> : <Sparkles size={17} />}</span><span>{toast.message}</span><button onClick={onClose}><X size={15} /></button></div> }

export default App

createRoot(document.getElementById('root')).render(<App />)
