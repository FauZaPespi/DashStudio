import { useState } from 'react';
import { ThemeProvider } from '../src/theme/ThemeProvider';

// Existing components
import { Sidebar } from '../src/components/sidebar/Sidebar';
import { StatusCard } from '../src/components/widgets/StatusCard';
import { TagBar } from '../src/components/widgets/TagBar';
import { CalendarWidget } from '../src/components/widgets/CalendarWidget';
import { SkeletonBlock } from '../src/components/widgets/SkeletonBlock';
import { TrendChart } from '../src/components/charts/TrendChart';
import { HistogramChart } from '../src/components/charts/HistogramChart';
import { WaffleChart } from '../src/components/charts/WaffleChart';
import { DashboardGrid, DashboardGridFull } from '../src/components/layout/DashboardGrid';

// Form components
import { Label } from '../src/components/forms/Label';
import { Input } from '../src/components/forms/Input';
import { Select } from '../src/components/forms/Select';
import { SearchBox } from '../src/components/forms/SearchBox';
import { Checkbox } from '../src/components/forms/Checkbox';
import { Radio } from '../src/components/forms/Radio';
import { FileInput } from '../src/components/forms/FileInput';
import { Button } from '../src/components/forms/Button';

// Interaction components
import { ProgressBar } from '../src/components/interaction/ProgressBar';
import { Toggle } from '../src/components/interaction/Toggle';
import { Tabs, TabPanel } from '../src/components/interaction/Tabs';
import { Badge } from '../src/components/interaction/Badge';
import { Alert } from '../src/components/interaction/Alert';

// ── Sample Data ──────────────────────────────────────────────────────────────

const trendData = [
  { date: 'Jan', revenue: 4200, users: 1800 },
  { date: 'Feb', revenue: 3800, users: 2100 },
  { date: 'Mar', revenue: 5100, users: 2400 },
  { date: 'Apr', revenue: 4700, users: 2200 },
  { date: 'May', revenue: 6200, users: 2900 },
  { date: 'Jun', revenue: 5800, users: 3100 },
];

const histData = [
  { label: 'Mon', value: 32 },
  { label: 'Tue', value: 48 },
  { label: 'Wed', value: 61 },
  { label: 'Thu', value: 45 },
  { label: 'Fri', value: 73 },
  { label: 'Sat', value: 28 },
  { label: 'Sun', value: 19 },
];

const waffleData = [
  { label: 'Active', value: 63, color: '#69F0AE' },
  { label: 'Idle', value: 22, color: '#FFD740' },
  { label: 'Error', value: 15, color: '#FF5252' },
];

const sidebarSections = [
  {
    title: 'Navigation',
    items: [
      { id: 'widgets', label: 'Widgets', icon: 'chart' },
      { id: 'charts', label: 'Charts', icon: 'chart' },
      { id: 'sidebar', label: 'Sidebar', icon: 'settings' },
      { id: 'formulaires', label: 'Formulaires', icon: 'clipboard' },
      { id: 'interaction', label: 'Interaction', icon: 'eye' },
    ],
  },
];

const navTags = [
  { label: 'v0.1.0', color: 'violet' },
  { label: 'stable', color: 'green' },
];

// ── Section: Widgets ─────────────────────────────────────────────────────────

function WidgetsSection() {
  return (
    <>
      <div className="main-header">
        <div className="main-header__title">Widgets</div>
        <div className="main-header__subtitle">StatusCard, TagBar, CalendarWidget, SkeletonBlock</div>
      </div>

      <div className="status-cards-row" style={{ marginBottom: 'calc(var(--grid) * 3)' }}>
        <StatusCard title="TOTAL REVENUE" accent="#FF5722">
          <div style={{ fontSize: 28, fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text)' }}>$42,190</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginTop: 4 }}>+12.4% this month</div>
        </StatusCard>
        <StatusCard title="ACTIVE USERS" accent="#69F0AE">
          <div style={{ fontSize: 28, fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text)' }}>3,104</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginTop: 4 }}>+5.2% from last week</div>
        </StatusCard>
        <StatusCard title="ERROR RATE" accent="#FF5252">
          <div style={{ fontSize: 28, fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text)' }}>0.42%</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginTop: 4 }}>-0.1% improvement</div>
        </StatusCard>
      </div>

      <DashboardGrid columns={2}>
        <div className="card">
          <div className="card__title">Tag Bar</div>
          <TagBar
            tags={[
              { id: '1', label: 'react', color: 'cyan' },
              { id: '2', label: 'typescript', color: 'violet' },
              { id: '3', label: 'vite', color: 'orange' },
              { id: '4', label: 'dashboard', color: 'green' },
            ]}
          />
        </div>
        <div className="card">
          <div className="card__title">Skeleton Loader</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <SkeletonBlock width="90%" height={12} />
            <SkeletonBlock width="75%" height={12} />
            <SkeletonBlock width="60%" height={12} />
            <SkeletonBlock width="85%" height={12} />
          </div>
        </div>
        <DashboardGridFull>
          <CalendarWidget highlightedDays={[3, 7, 14, 21, 28]} today={9} />
        </DashboardGridFull>
      </DashboardGrid>
    </>
  );
}

// ── Section: Charts ──────────────────────────────────────────────────────────

function ChartsSection() {
  return (
    <>
      <div className="main-header">
        <div className="main-header__title">Charts</div>
        <div className="main-header__subtitle">TrendChart, HistogramChart, WaffleChart</div>
      </div>
      <DashboardGrid columns={2}>
        <DashboardGridFull>
          <TrendChart
            title="Revenue & Users"
            data={trendData}
            xKey="date"
            lines={[
              { dataKey: 'revenue', stroke: '#FF5722' },
              { dataKey: 'users', stroke: '#69F0AE', strokeDasharray: '4 2' },
            ]}
          />
        </DashboardGridFull>
        <HistogramChart title="Weekly Activity" data={histData} dataKey="value" xKey="label" />
        <WaffleChart title="Server Status" data={waffleData} total={100} />
      </DashboardGrid>
    </>
  );
}

// ── Section: Sidebar ─────────────────────────────────────────────────────────

function SidebarSection() {
  return (
    <>
      <div className="main-header">
        <div className="main-header__title">Sidebar</div>
        <div className="main-header__subtitle">Logo, NavSection, NavItem — live sidebar on the left</div>
      </div>
      <div className="card">
        <div className="card__title">About the sidebar</div>
        <p style={{ color: 'var(--text-muted)', fontSize: 13, lineHeight: 1.6 }}>
          The sidebar on the left of this demo is itself built with the{' '}
          <code style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>Sidebar</code>,{' '}
          <code style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>NavSection</code>, and{' '}
          <code style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>NavItem</code> components.
          Click any nav item to switch sections.
        </p>
      </div>
    </>
  );
}

// ── Section: Formulaires ─────────────────────────────────────────────────────

function FormsSection() {
  const [inputVal, setInputVal] = useState('');
  const [selectVal, setSelectVal] = useState('react');
  const [searchVal, setSearchVal] = useState('');
  const [checked, setChecked] = useState(false);
  const [radio, setRadio] = useState('option-a');

  return (
    <>
      <div className="main-header">
        <div className="main-header__title">Formulaires</div>
        <div className="main-header__subtitle">Label, Input, Select, SearchBox, Checkbox, Radio, FileInput, Button</div>
      </div>
      <DashboardGrid columns={2}>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 'calc(var(--grid) * 2.5)' }}>
          <div className="card__title">Text inputs</div>
          <Label label="Standalone label" htmlFor="demo-standalone" required />
          <Input
            label="Username"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Enter username"
            required
          />
          <Input
            label="Password"
            type="password"
            value=""
            onChange={() => {}}
            placeholder="••••••••"
          />
          <Input
            label="Disabled field"
            value="read-only value"
            onChange={() => {}}
            disabled
          />
          <Input
            label="Error state"
            value="bad@val"
            onChange={() => {}}
            error="Invalid format"
          />
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 'calc(var(--grid) * 2.5)' }}>
          <div className="card__title">Select & Search</div>
          <Select
            label="Framework"
            value={selectVal}
            onChange={(e) => setSelectVal(e.target.value)}
            options={[
              { value: 'react', label: 'React' },
              { value: 'vue', label: 'Vue' },
              { value: 'svelte', label: 'Svelte' },
              { value: 'solid', label: 'SolidJS' },
            ]}
          />
          <Select
            label="Disabled select"
            value="react"
            onChange={() => {}}
            disabled
            options={[{ value: 'react', label: 'React' }]}
          />
          <div className="form-field">
            <Label label="Search" htmlFor="search-demo" />
            <SearchBox
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              onClear={() => setSearchVal('')}
              placeholder="Search components…"
            />
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 'calc(var(--grid) * 2.5)' }}>
          <div className="card__title">Checkbox & Radio</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'calc(var(--grid) * 1.5)' }}>
            <Checkbox
              label="Enable notifications"
              checked={checked}
              onChange={(e) => setChecked(e.target.checked)}
            />
            <Checkbox label="Auto-save" checked={true} onChange={() => {}} />
            <Checkbox label="Disabled option" checked={false} onChange={() => {}} disabled />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'calc(var(--grid) * 1.5)' }}>
            <Radio
              label="Option A"
              name="demo-radio"
              value="option-a"
              checked={radio === 'option-a'}
              onChange={() => setRadio('option-a')}
            />
            <Radio
              label="Option B"
              name="demo-radio"
              value="option-b"
              checked={radio === 'option-b'}
              onChange={() => setRadio('option-b')}
            />
            <Radio
              label="Disabled"
              name="demo-radio"
              value="option-c"
              checked={false}
              onChange={() => {}}
              disabled
            />
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 'calc(var(--grid) * 2.5)' }}>
          <div className="card__title">FileInput & Buttons</div>
          <FileInput label="Upload config" accept=".json,.yaml" />
          <FileInput label="Multiple files" accept="image/*" multiple />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'calc(var(--grid) * 1.5)' }}>
            <div style={{ display: 'flex', gap: 'calc(var(--grid) * 1)', flexWrap: 'wrap' }}>
              <Button variant="primary" size="sm">Small</Button>
              <Button variant="primary" size="md">Medium</Button>
              <Button variant="primary" size="lg">Large</Button>
            </div>
            <div style={{ display: 'flex', gap: 'calc(var(--grid) * 1)', flexWrap: 'wrap' }}>
              <Button variant="secondary">Secondary</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="primary" disabled>Disabled</Button>
            </div>
          </div>
        </div>
      </DashboardGrid>
    </>
  );
}

// ── Section: Interaction ─────────────────────────────────────────────────────

function InteractionSection() {
  const [progress, setProgress] = useState(65);
  const [toggleA, setToggleA] = useState(true);
  const [toggleB, setToggleB] = useState(false);
  const [activeTab, setActiveTab] = useState('tab-1');
  const [alertVisible, setAlertVisible] = useState(true);
  const [alertVisible2, setAlertVisible2] = useState(true);

  return (
    <>
      <div className="main-header">
        <div className="main-header__title">Interaction</div>
        <div className="main-header__subtitle">ProgressBar, Toggle, Tabs, Badge, Alert</div>
      </div>
      <DashboardGrid columns={2}>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 'calc(var(--grid) * 2.5)' }}>
          <div className="card__title">ProgressBar</div>
          <ProgressBar label="CPU Usage" value={progress} showValue />
          <ProgressBar label="Memory" value={42} showValue accent="#69F0AE" />
          <ProgressBar label="Disk" value={88} showValue accent="#FF5252" />
          <ProgressBar label="Network" value={23} showValue accent="#18FFFF" />
          <div style={{ display: 'flex', gap: 'calc(var(--grid) * 1)', alignItems: 'center' }}>
            <Button variant="secondary" size="sm" onClick={() => setProgress((p) => Math.max(0, p - 10))}>-10</Button>
            <Button variant="secondary" size="sm" onClick={() => setProgress((p) => Math.min(100, p + 10))}>+10</Button>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>CPU: {progress}%</span>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 'calc(var(--grid) * 2.5)' }}>
          <div className="card__title">Toggle</div>
          <Toggle label="Dark mode" checked={toggleA} onChange={(e) => setToggleA(e.target.checked)} />
          <Toggle label="Notifications" checked={toggleB} onChange={(e) => setToggleB(e.target.checked)} />
          <Toggle label="Disabled on" checked={true} onChange={() => {}} disabled />
          <Toggle label="Disabled off" checked={false} onChange={() => {}} disabled />
        </div>

        <DashboardGridFull>
          <div className="card">
            <div className="card__title">Tabs</div>
            <Tabs
              tabs={[
                { id: 'tab-1', label: 'Overview' },
                { id: 'tab-2', label: 'Details' },
                { id: 'tab-3', label: 'Settings' },
              ]}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            >
              <TabPanel id="tab-1" activeTab={activeTab}>
                <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>Overview tab content. Switch between tabs to see the panel swap.</p>
              </TabPanel>
              <TabPanel id="tab-2" activeTab={activeTab}>
                <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>Details tab with more specific information about the selected item.</p>
              </TabPanel>
              <TabPanel id="tab-3" activeTab={activeTab}>
                <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>Settings tab for configuring behavior and preferences.</p>
              </TabPanel>
            </Tabs>
          </div>
        </DashboardGridFull>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 'calc(var(--grid) * 2)' }}>
          <div className="card__title">Badge</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'calc(var(--grid) * 1)' }}>
            <Badge label="info" variant="info" />
            <Badge label="success" variant="success" />
            <Badge label="warning" variant="warning" />
            <Badge label="danger" variant="danger" />
            <Badge label="neutral" variant="neutral" />
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'calc(var(--grid) * 1)' }}>
            <Badge label="with dot" variant="info" dot />
            <Badge label="live" variant="success" dot />
            <Badge label="alert" variant="danger" dot />
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 'calc(var(--grid) * 2)' }}>
          <div className="card__title">Alert</div>
          {alertVisible && (
            <Alert
              variant="info"
              title="Information"
              dismissible
              onDismiss={() => setAlertVisible(false)}
            >
              This is an informational alert with a dismiss button.
            </Alert>
          )}
          {alertVisible2 && (
            <Alert
              variant="warning"
              title="Warning"
              dismissible
              onDismiss={() => setAlertVisible2(false)}
            >
              Something needs your attention before proceeding.
            </Alert>
          )}
          <Alert variant="error" title="Error">
            An error occurred while processing your request.
          </Alert>
          <Alert variant="success" title="Success">
            Your changes have been saved successfully.
          </Alert>
          {(!alertVisible || !alertVisible2) && (
            <Button variant="secondary" size="sm" onClick={() => { setAlertVisible(true); setAlertVisible2(true); }}>
              Reset alerts
            </Button>
          )}
        </div>
      </DashboardGrid>
    </>
  );
}

// ── App Root ─────────────────────────────────────────────────────────────────

export default function App() {
  const [activeSection, setActiveSection] = useState('widgets');

  const sections = {
    widgets: <WidgetsSection />,
    charts: <ChartsSection />,
    sidebar: <SidebarSection />,
    formulaires: <FormsSection />,
    interaction: <InteractionSection />,
  };

  const navSections = [
    {
      title: 'Components',
      items: [
        { id: 'widgets', label: 'Widgets', icon: 'clipboard', active: activeSection === 'widgets' },
        { id: 'charts', label: 'Charts', icon: 'chart', active: activeSection === 'charts' },
        { id: 'sidebar', label: 'Sidebar', icon: 'settings', active: activeSection === 'sidebar' },
        { id: 'formulaires', label: 'Formulaires', icon: 'file', active: activeSection === 'formulaires' },
        { id: 'interaction', label: 'Interaction', icon: 'eye', active: activeSection === 'interaction' },
      ],
    },
  ];

  return (
    <ThemeProvider>
      <div className="app-layout">
        <Sidebar
          logo={{ letter: 'D', text: 'DashStudio' }}
          sections={navSections}
          onNavClick={(item) => setActiveSection(item.id)}
        />
        <main className="main-content">
          {sections[activeSection]}
        </main>
      </div>
    </ThemeProvider>
  );
}
