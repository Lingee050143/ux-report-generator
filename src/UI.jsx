import { NavLink, useParams, useLocation } from 'react-router-dom';
import { useState } from 'react';

// --- Shared Constants & Layout ---
const steps = [
  { num: 1, label: 'Data Input', desc: 'Collect research data', step: 'step1', icon: '📝' },
  { num: 2, label: 'AI Analysis', desc: 'Generate insights', step: 'step2', icon: '🔬' },
  { num: 3, label: 'Insight Map', desc: 'Cluster & theme', step: 'step3', icon: '🗺️' },
  { num: 4, label: 'Research Canvas', desc: 'Strategic mapping', step: 'step4', icon: '🎨' },
  { num: 5, label: 'Report', desc: 'Build & export', step: 'step5', icon: '📄' },
];

const navItems = [
  {
    label: 'Dashboard',
    path: '/',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
      </svg>
    ),
  },
];

export function Sidebar() {
  const location = useLocation();
  const projectMatch = location.pathname.match(/\/project\/([^/]+)/);
  const projectId = projectMatch?.[1];

  return (
    <>
      <input type="checkbox" id="sidebar-toggle" className="peer hidden" />
      <label htmlFor="sidebar-toggle" className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-white shadow-sm border border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors">
        <svg className="w-6 h-6 text-[#1C1C1C]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>
      </label>
      <label htmlFor="sidebar-toggle" className="md:hidden fixed inset-0 bg-black/50 z-30 opacity-0 pointer-events-none peer-checked:opacity-100 peer-checked:pointer-events-auto transition-opacity" />
      <aside className="fixed md:static z-40 h-full w-[260px] flex flex-col bg-[#F5F6F4] border-r border-[#E5E7EB] -translate-x-full md:translate-x-0 peer-checked:translate-x-0 transition-transform duration-300">
        <div className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary-500 flex items-center justify-center text-white font-bold text-sm shadow-sm">UX</div>
            <div><h1 className="text-sm font-bold text-[#1C1C1C] tracking-tight">UX Report</h1><p className="text-[10px] text-[#7A7A7A] font-medium tracking-wider uppercase">Generator</p></div>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <p className="text-[10px] font-semibold text-[#7A7A7A] uppercase tracking-wider px-3 mb-2">Navigation</p>
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path} end className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${isActive ? 'bg-white text-primary-500 shadow-sm border border-[#E5E7EB]' : 'text-[#7A7A7A] hover:bg-gray-200/50 hover:text-[#1C1C1C]'}`}>{item.icon}{item.label}</NavLink>
          ))}
          {projectId && (
            <>
              <div className="pt-6 pb-2"><p className="text-[10px] font-semibold text-[#7A7A7A] uppercase tracking-wider px-3">Project Steps</p></div>
              {steps.map((item) => {
                const to = `/project/${projectId}/${item.step}`;
                const isActive = location.pathname === to;
                return (
                  <NavLink key={item.step} to={to} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${isActive ? 'bg-white text-primary-500 shadow-sm border border-[#E5E7EB]' : 'text-[#7A7A7A] hover:bg-gray-200/50 hover:text-[#1C1C1C]'}`}><span className="text-base">{item.icon}</span>{item.label}</NavLink>
                );
              })}
            </>
          )}
        </nav>
        <div className="p-4"><div className="p-3 text-center rounded-xl bg-gray-200/50 border border-[#E5E7EB]/50"><p className="text-[11px] text-[#7A7A7A]">Powered by</p><p className="text-xs font-semibold text-[#1C1C1C]">Claude AI</p></div></div>
      </aside>
    </>
  );
}

export function StepProgress({ currentStep }) {
  return (
    <div className="no-print border-b border-[#E5E7EB] bg-white px-4 md:px-8 py-4 sticky top-0 z-30">
      <div className="flex items-center justify-between max-w-4xl mx-auto">
        {steps.map((step, i) => {
          const isCompleted = currentStep > step.num;
          const isActive = currentStep === step.num;
          return (
            <div key={step.num} className="flex items-center flex-1 last:flex-none">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${isCompleted ? 'bg-primary-500 text-white' : isActive ? 'bg-primary-50 text-primary-600 ring-2 ring-primary-500' : 'bg-[#F5F6F4] text-[#7A7A7A] border border-[#E5E7EB]'}`}>{isCompleted ? (<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>) : step.num}</div>
                <div className="hidden sm:block"><p className={`text-sm font-semibold ${isActive ? 'text-[#1C1C1C]' : isCompleted ? 'text-primary-600' : 'text-[#7A7A7A]'}`}>{step.label}</p><p className="text-[11px] text-[#7A7A7A]">{step.desc}</p></div>
              </div>
              {i < steps.length - 1 && <div className="flex-1 mx-3 md:mx-6"><div className="h-[2px] rounded-full bg-[#E5E7EB] overflow-hidden"><div className={`h-full rounded-full transition-all duration-500 ${isCompleted ? 'w-full bg-primary-500' : 'w-0'}`} /></div></div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Layout({ step, children }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <StepProgress currentStep={step} />
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}

// --- Cards & Core UI Elements ---
const categoryColors = {
  usability: { bg: 'bg-primary-50', text: 'text-primary-700', border: 'border-primary-200' },
  functionality: { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
  emotional: { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200' },
  financial: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
};

const severityIcons = { high: '🔴', medium: '🟡', low: '🟢' };

export function InsightCard({ item, type, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState('');
  const colors = categoryColors[item.category] || categoryColors.usability;

  const handleEdit = () => {
    setValue(type === 'painPoint' ? item.point : item.description || item);
    setEditing(true);
  };

  const handleSave = () => {
    setEditing(false);
    if (onUpdate) {
      if (type === 'painPoint') onUpdate({ ...item, point: value });
      else if (type === 'opportunity' || type === 'feature') onUpdate({ ...item, description: value });
      else onUpdate(value);
    }
  };

  const CardWrapper = ({ children, className = "" }) => <div className={`card p-6 hover:border-gray-300 transition-all duration-200 hover:-translate-y-0.5 group ${className}`}>{children}</div>;

  if (type === 'painPoint') {
    return (
      <CardWrapper>
        <div className="flex items-start justify-between mb-4">
          <span className="text-base">{severityIcons[item.severity] || '🟡'}</span>
          <div className="flex items-center gap-2"><span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${colors.bg} ${colors.text} ${colors.border} border`}>{item.category}</span><button onClick={handleEdit} className="p-1 text-[#7A7A7A] hover:text-primary-500 opacity-0 group-hover:opacity-100 transition-all cursor-pointer bg-gray-50 rounded hover:bg-gray-100"><svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z" /></svg></button></div>
        </div>
        {editing ? (<div className="space-y-2"><textarea value={value} onChange={(e) => setValue(e.target.value)} className="w-full bg-white border border-[#E5E7EB] rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500/20 resize-none font-sans" rows={2} autoFocus /><div className="flex gap-2 justify-end"><button onClick={() => setEditing(false)} className="px-3 py-1 text-xs font-bold text-[#7A7A7A] cursor-pointer">Cancel</button><button onClick={handleSave} className="px-3 py-1 text-xs bg-primary-500 text-white rounded font-bold cursor-pointer">Save</button></div></div>) : (<p className="text-base text-[#1C1C1C] leading-relaxed p-0 m-0">{item.point}</p>)}
      </CardWrapper>
    );
  }

  if (type === 'opportunity') {
    const impactColors = { high: 'bg-green-50 text-green-700 border-green-200', medium: 'bg-amber-50 text-amber-700 border-amber-200', low: 'bg-gray-50 text-gray-700 border-gray-200' };
    return (
      <CardWrapper>
        <div className="flex items-start justify-between mb-2"><h4 className="text-sm font-semibold m-0 !p-0">{item.title}</h4><div className="flex items-center gap-2"><span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${impactColors[item.impact]}`}>{item.impact} impact</span><button onClick={handleEdit} className="p-1 text-[#7A7A7A] hover:text-primary-500 opacity-0 group-hover:opacity-100 bg-gray-50 rounded cursor-pointer"><svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z" /></svg></button></div></div>
        {editing ? (<div className="space-y-2"><textarea value={value} onChange={(e) => setValue(e.target.value)} className="w-full text-sm p-2 border rounded" rows={2} autoFocus /><div className="flex gap-2 justify-end"><button onClick={() => setEditing(false)} className="text-xs">Cancel</button><button onClick={handleSave} className="text-xs bg-primary-500 text-white px-2 py-1 rounded">Save</button></div></div>) : (<p className="text-base text-[#7A7A7A] leading-relaxed p-0 m-0">{item.description}</p>)}
      </CardWrapper>
    );
  }

  if (type === 'feature') {
    const priorityColors = { 'must-have': 'bg-red-50 text-red-700 border-red-200', 'nice-to-have': 'bg-primary-50 text-primary-700 border-primary-200', future: 'bg-gray-50 text-gray-700 border-gray-200' };
    return (
      <CardWrapper>
        <div className="flex items-start justify-between mb-2"><h4 className="text-sm font-semibold m-0 !p-0">{item.title}</h4><button onClick={handleEdit} className="p-1 text-[#7A7A7A] hover:text-primary-500 opacity-0 group-hover:opacity-100 bg-gray-50 rounded cursor-pointer"><svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z" /></svg></button></div>
        {editing ? (<div className="space-y-2"><textarea value={value} onChange={(e) => setValue(e.target.value)} className="w-full text-sm p-2 border rounded" rows={3} autoFocus /><button onClick={handleSave} className="bg-primary-500 text-white px-3 py-1 rounded text-xs">Save</button></div>) : (<p className="text-base text-[#7A7A7A] leading-relaxed mb-4 p-0">{item.description}</p>)}
        <div className="flex items-center gap-4"><span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${priorityColors[item.priority]}`}>{item.priority}</span><div className="flex gap-1"><span className="text-[10px] text-[#7A7A7A]">Effort:</span>{[1,2,3].map(d => <div key={d} className={`w-1.5 h-1.5 rounded-full ${d <= ({low:1,medium:2,high:3}[item.effort]||1) ? 'bg-amber-400' : 'bg-gray-200'}`} />)}</div></div>
      </CardWrapper>
    );
  }

  return (
    <CardWrapper>
      <div className="flex justify-between">{editing ? <textarea value={value} onChange={e=>setValue(e.target.value)} className="w-full p-2" onBlur={handleSave} autoFocus /> : <p className="text-base m-0 p-0">{item}</p>}<button onClick={handleEdit}>✏️</button></div>
    </CardWrapper>
  );
}

export function ThemeCard({ theme, index, onUpdate }) {
  const [expanded, setExpanded] = useState(false);
  const [editing, setEditing] = useState(null);
  const [editValue, setEditValue] = useState('');

  const handleSave = () => {
    if (onUpdate) {
      const updated = { ...theme };
      if (editing === 'quotes') updated.quotes = editValue.split('\n').filter(q => q.trim());
      else updated[editing] = editValue;
      onUpdate(updated);
    }
    setEditing(null);
  };

  return (
    <div className="card p-0 overflow-hidden hover:border-gray-300">
      <div className="bg-[#F9FAFB] px-6 py-4 cursor-pointer flex items-center justify-between" onClick={() => setExpanded(!expanded)}>
        <div className="flex gap-4 items-center">
          <div className="w-8 h-8 rounded bg-primary-50 flex items-center justify-center text-sm font-bold text-primary-600 border border-primary-100">{index + 1}</div>
          <h3 className="text-base font-bold m-0 p-0">{theme.theme}</h3>
        </div>
        <span>{expanded ? '▲' : '▼'}</span>
      </div>
      {expanded && (
        <div className="p-6 space-y-6">
          <div><p className="text-[10px] font-semibold text-[#7A7A7A] uppercase tracking-wider mb-2 m-0 p-0">Insight</p><p className="text-base m-0 p-0">{theme.insight}</p></div>
          <div className="bg-primary-50 p-4 rounded-lg"><p className="text-[10px] font-semibold text-primary-600 uppercase tracking-wider mb-2 m-0 p-0">Recommendation</p><p className="text-base m-0 p-0 text-primary-800">{theme.recommendation}</p></div>
        </div>
      )}
    </div>
  );
}
