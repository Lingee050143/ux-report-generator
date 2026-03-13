import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProject } from './dataUtils';
import { exportPDF } from './exportPDF';
import { Layout } from './UI';
import Charts from './Charts';

const allSections = [
  { id: 'problemDefinition', label: '1 Problem Definition' },
  { id: 'persona', label: '2 Personas' },
  { id: 'userInsights', label: '3 Key Insights' },
  { id: 'insightMapSummary', label: '4 Insight Map Summary' },
  { id: 'researchCanvas', label: '5 Research Canvas' },
  { id: 'opportunities', label: '6 Opportunities' },
  { id: 'featureIdeas', label: '7 Feature Proposals' },
  { id: 'chartsAndMetrics', label: '8 Charts and Metrics' },
];

export default function Report() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [selectedSections, setSelectedSections] = useState(allSections.map(s => s.id));

  useEffect(() => {
    const p = getProject(id);
    if (!p) return navigate('/');
    setProject(p);
  }, [id, navigate]);

  if (!project) return null;

  const handleExport = async () => { await exportPDF('report-content'); };

  const toggleSection = (sectionId) => {
    setSelectedSections(prev => prev.includes(sectionId) ? prev.filter(s => s !== sectionId) : [...prev, sectionId]);
  };

  return (
    <Layout step={5}>
      <div className="max-w-7xl mx-auto typography">
        <div className="flex items-center justify-between no-print mb-8">
          <div><h2>Report Builder</h2><p className="text-[#7A7A7A]">Customize and export your research report.</p></div>
          <button onClick={handleExport} className="px-6 py-3 bg-primary-500 text-white rounded-lg font-bold flex items-center gap-2"><span>📄</span> Export to PDF</button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_3fr] gap-10">
          <div className="no-print space-y-6">
            <div className="card p-6 sticky top-24">
              <h3 className="text-sm font-bold text-[#1C1C1C] mb-4 p-0">Visible Sections</h3>
              <div className="space-y-3">
                {allSections.map(s => (
                  <label key={s.id} className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" checked={selectedSections.includes(s.id)} onChange={() => toggleSection(s.id)} className="w-4 h-4 rounded text-primary-500" />
                    <span className="text-sm text-[#7A7A7A] group-hover:text-[#1C1C1C]">{s.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-12 shadow-sm min-h-screen">
            <ReportPreview data={project.step2} sections={selectedSections} />
          </div>
        </div>
      </div>
    </Layout>
  );
}

function ReportPreview({ data, sections }) {
  if (!data) return null;
  const sectionRenderers = {
    problemDefinition: () => <div className="mb-12"><h2 className="text-2xl font-bold border-b border-[#E5E7EB] pb-4 mb-6">Problem Definition</h2><p className="text-base leading-relaxed m-0 p-0 text-[#1C1C1C]">{data.problemDefinition}</p></div>,
    persona: () => <div className="mb-12"><h2 className="text-2xl font-bold border-b border-[#E5E7EB] pb-4 mb-6">User Personas</h2>{(data.personas || [data.persona]).map((p, i) => <div key={i} className="mb-10 p-8 border border-[#E5E7EB] rounded-xl bg-[#F9FAFB]"><h3 className="text-xl font-bold m-0 p-0">{p.name} ({p.isPrimary ? 'Primary' : 'Secondary'})</h3><p className="italic text-[#1C1C1C] mb-6 p-0 border-l-4 border-primary-300 pl-4">{p.bio}</p></div>)}</div>,
    userInsights: () => <div className="mb-12"><h2 className="text-2xl font-bold border-b border-[#E5E7EB] pb-4 mb-6">Key Insights</h2><div className="space-y-4">{(data.userInsights || []).map((ins, i) => <div key={i} className="p-6 bg-primary-50 border border-primary-100 rounded-xl"><p className="text-base font-medium m-0 p-0">{ins}</p></div>)}</div></div>,
    insightMapSummary: () => <div className="mb-12"><h2 className="text-2xl font-bold border-b border-[#E5E7EB] pb-4 mb-6">Insight Map Summary</h2><div className="grid grid-cols-2 gap-6">{(data.themes || []).map((th, i) => <div key={i} className="p-6 border border-[#E5E7EB] rounded-xl"><h4 className="font-bold text-[#1C1C1C] mb-3 m-0 p-0">{th.theme}</h4><p className="text-sm bg-gray-50 p-3 rounded-lg mb-4 p-0">{th.insight}</p></div>)}</div></div>,
    researchCanvas: () => <div className="mb-12"><h2 className="text-2xl font-bold border-b border-[#E5E7EB] pb-4 mb-6">Research Canvas</h2><div className="space-y-8"><div><h4 className="text-lg font-bold mb-4 m-0 p-0">Pain Points</h4><div className="grid grid-cols-3 gap-4">{(data.painPoints || []).map((pp, i) => <div key={i} className="p-4 bg-red-50 border border-red-100 rounded-lg text-xs font-medium">{pp.point}</div>)}</div></div></div></div>,
    chartsAndMetrics: () => <div className="mb-12"><h2 className="text-2xl font-bold border-b border-[#E5E7EB] pb-4 mb-6">Charts and Metrics</h2><Charts data={data} /></div>,
  };
  return (<div id="report-content" className="typography"><div className="text-center mb-16 border-b border-[#E5E7EB] pb-8"><h1>UX Research Report</h1><p className="text-[#7A7A7A]">{new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p></div><div className="space-y-4">{sections.map(s => <section key={s}>{sectionRenderers[s]?.()}</section>)}</div></div>);
}
