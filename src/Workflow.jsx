import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProject, saveProject } from './dataUtils';
import { analyzeWithClaude, getMockAnalysis } from './claudeAPI';
import { Layout, InsightCard, ThemeCard } from './UI';
import Charts from './Charts';
import { PrimaryPersonaCard, SecondaryPersonaCard } from './Persona';
import { InsightMap, ResearchCanvas } from './Research';

export default function Workflow() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('claude-api-key') || '');
  const [activeTab, setActiveTab] = useState('insights');
  const [dragOver, setDragOver] = useState(false);

  useEffect(() => {
    const p = getProject(id);
    if (!p) return navigate('/');
    setProject(p);
  }, [id, navigate]);

  const updateProject = useCallback((updater) => {
    setProject((prev) => {
      const updated = typeof updater === 'function' ? updater(prev) : updater;
      saveProject(updated);
      return updated;
    });
  }, []);

  const handleContinue = () => {
    const currentStep = project.status === 'input' ? 1 : project.status === 'analysis' ? 2 : project.status === 'insightMap' ? 3 : project.status === 'canvas' ? 4 : 5;
    const nextStatuses = ['input', 'analysis', 'insightMap', 'canvas', 'report'];
    const nextStatus = nextStatuses[currentStep] || 'report';
    
    if (nextStatus === 'report') {
      navigate(`/project/${id}/report`);
    } else {
      updateProject(prev => ({ ...prev, status: nextStatus }));
    }
  };

  if (!project) return null;

  const currentStepNum = project.status === 'input' ? 1 : project.status === 'analysis' ? 2 : project.status === 'insightMap' ? 3 : project.status === 'canvas' ? 4 : 5;

  // --- STEP 1: INPUT ---
  const renderInput = () => {
    const { step1 } = project;
    const fields = [
      { key: 'serviceIdea', label: 'Service / Product Idea', placeholder: 'Describe the service or product concept...', type: 'textarea', icon: '💡' },
      { key: 'problem', label: 'Problem', placeholder: 'What problem does this solve? What pain points exist?', type: 'text', icon: '🎯' },
      { key: 'targetUser', label: 'Target User', placeholder: 'Who is the primary user? Demographics, behaviors...', type: 'text', icon: '👤' },
      { key: 'researchNotes', label: 'Research Notes', placeholder: 'Paste interview transcripts, survey results, observations...', type: 'textarea', icon: '📋' },
    ];

    const handleCSV = (file) => {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        updateProject(prev => ({ ...prev, step1: { ...prev.step1, csvData: e.target.result, csvFileName: file.name } }));
      };
      reader.readAsText(file);
    };

    return (
      <div className="typography">
        <div className="mb-0 flex justify-between items-end">
          <div>
            <h2>Research Data Input</h2>
            <p className="text-[#7A7A7A]">Provide your research data for AI analysis.</p>
          </div>
          <button
            onClick={handleContinue}
            disabled={!step1.serviceIdea && !step1.problem && !step1.researchNotes}
            className="px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white rounded-lg font-bold disabled:bg-gray-200 disabled:text-gray-400 cursor-pointer transition-all"
          >
            Continue to Analysis →
          </button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6 mt-8">
          <div className="space-y-6">
            {fields.map((f) => (
              <div key={f.key} className="card p-6">
                <label className="flex items-center gap-3 text-base font-bold text-[#1C1C1C] mb-4 p-0">
                  <span>{f.icon}</span> {f.label}
                </label>
                {f.type === 'textarea' ? (
                  <textarea
                    value={step1[f.key]}
                    onChange={(e) => updateProject(prev => ({ ...prev, step1: { ...prev.step1, [f.key]: e.target.value } }))}
                    placeholder={f.placeholder}
                    className="w-full bg-white border border-[#E5E7EB] rounded-xl p-6 text-base leading-[1.6] min-h-[240px] focus:ring-2 focus:ring-primary-500/20"
                  />
                ) : (
                  <input
                    type="text"
                    value={step1[f.key]}
                    onChange={(e) => updateProject(prev => ({ ...prev, step1: { ...prev.step1, [f.key]: e.target.value } }))}
                    placeholder={f.placeholder}
                    className="w-full bg-white border border-[#E5E7EB] rounded-xl px-6 py-4 focus:ring-2 focus:ring-primary-500/20"
                  />
                )}
              </div>
            ))}
          </div>
          <div className="space-y-6">
            <div className="card p-6 sticky top-6">
              <label className="flex items-center gap-2 text-base font-bold text-[#1C1C1C] mb-4 p-0"><span>📎</span> File Upload</label>
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => { e.preventDefault(); setDragOver(false); handleCSV(e.dataTransfer.files[0]); }}
                className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer ${dragOver ? 'border-primary-500 bg-primary-50' : 'border-[#E5E7EB]'}`}
                onClick={() => document.getElementById('csv-upload').click()}
              >
                <input id="csv-upload" type="file" accept=".csv,.txt" className="hidden" onChange={(e) => handleCSV(e.target.files[0])} />
                <p className="text-sm text-[#7A7A7A]">Drag & drop a <span className="text-primary-500 font-bold">CSV</span> or <span className="text-primary-500 font-bold">TXT</span> file</p>
              </div>
              {step1.csvFileName && <div className="mt-4 p-3 bg-primary-50 rounded-lg text-xs truncate font-bold text-primary-700">{step1.csvFileName}</div>}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // --- STEP 2: ANALYSIS ---
  const renderAnalysis = () => {
    const analysis = project.step2;
    if (!analysis) {
      return (
        <div className="typography flex flex-col items-center justify-center min-h-[400px]">
          <div className="card p-10 text-center max-w-lg w-full">
            {loading ? (
              <div className="space-y-6">
                <div className="w-16 h-16 rounded-2xl bg-primary-50 flex items-center justify-center mx-auto"><div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" /></div>
                <h3>Analyzing Research Data...</h3>
              </div>
            ) : (
              <>
                <div className="text-4xl mb-6">🤖</div>
                <h3>Ready to Analyze</h3>
                <div className="text-left mb-6">
                  <label className="text-xs font-bold text-[#7A7A7A] block mb-2 p-0">Claude API Key</label>
                  <input type="password" value={apiKey} onChange={(e) => setApiKey(e.target.value)} placeholder="sk-ant-..." className="w-full border border-[#E5E7EB] rounded-lg p-4" />
                </div>
                {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
                <div className="flex gap-4">
                  <button onClick={async () => {
                    setLoading(true); setError('');
                    try {
                      localStorage.setItem('claude-api-key', apiKey);
                      const res = await analyzeWithClaude(apiKey, project.step1);
                      updateProject(prev => ({ ...prev, step2: res }));
                    } catch(e) { setError(e.message); }
                    setLoading(false);
                  }} className="flex-1 bg-primary-500 text-white py-4 rounded-lg font-bold">Analyze with Claude</button>
                  <button onClick={() => { setLoading(true); setTimeout(() => { updateProject(prev => ({ ...prev, step2: getMockAnalysis() })); setLoading(false); }, 1000); }} className="flex-1 border border-[#E5E7EB] py-4 rounded-lg font-bold">Demo Data</button>
                </div>
              </>
            )}
          </div>
        </div>
      );
    }

    const tabs = [
      { key: 'insights', label: 'Insights', icon: '💡' },
      { key: 'painpoints', label: 'Pain Points', icon: '🔴' },
      { key: 'opportunities', label: 'Opportunities', icon: '🚀' },
      { key: 'features', label: 'Features', icon: '⚡' },
      { key: 'themes', label: 'Themes', icon: '🎯' },
      { key: 'charts', label: 'Charts', icon: '📊' },
    ];

    return (
      <div className="typography">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2>AI Insight Analysis</h2>
            <p className="text-[#7A7A7A]">Claude has generated these findings based on your research.</p>
          </div>
          <button onClick={handleContinue} className="px-8 py-4 bg-primary-500 text-white rounded-lg font-bold">Continue to Insight Map →</button>
        </div>
        
        <div className="card p-6 mb-8">
          <h3 className="text-xs font-bold text-[#7A7A7A] uppercase mb-2 p-0">Problem Definition</h3>
          <p className="text-base m-0 p-0 leading-relaxed">{analysis.problemDefinition}</p>
        </div>

        <div className="flex gap-1 border-b border-[#E5E7EB] mb-6 overflow-x-auto">
          {tabs.map(t => (
            <button key={t.key} onClick={() => setActiveTab(t.key)} className={`px-4 py-3 text-sm font-bold border-b-2 transition-all ${activeTab === t.key ? 'border-primary-500 text-primary-600' : 'border-transparent text-[#7A7A7A]'}`}>{t.icon} {t.label}</button>
          ))}
        </div>

        {activeTab === 'insights' && <div className="grid grid-cols-2 gap-4">{(analysis.userInsights || []).map((ins, i) => <InsightCard key={i} item={ins} />)}</div>}
        {activeTab === 'painpoints' && <div className="grid grid-cols-2 gap-4">{(analysis.painPoints || []).map((pp, i) => <InsightCard key={i} item={pp} type="painPoint" />)}</div>}
        {activeTab === 'opportunities' && <div className="grid grid-cols-2 gap-4">{(analysis.opportunities || []).map((opp, i) => <InsightCard key={i} item={opp} type="opportunity" />)}</div>}
        {activeTab === 'features' && <div className="grid grid-cols-2 gap-4">{(analysis.featureIdeas || []).map((feat, i) => <InsightCard key={i} item={feat} type="feature" />)}</div>}
        {activeTab === 'themes' && <div className="space-y-4">{(analysis.themes || []).map((th, i) => <ThemeCard key={i} theme={th} index={i} />)}</div>}
        {activeTab === 'charts' && <Charts data={analysis} />}
      </div>
    );
  };

  // --- STEP 3: INSIGHT MAP ---
  const renderInsightMap = () => (
    <div className="h-[calc(100vh-200px)] flex flex-col typography p-0">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2>Insight Map</h2>
          <p className="text-[#7A7A7A]">Group and merge themes into an affinity board.</p>
        </div>
        <button onClick={handleContinue} className="px-8 py-4 bg-primary-500 text-white rounded-lg font-bold">Continue to Research Canvas →</button>
      </div>
      <InsightMap 
        themes={project.step2.themes} 
        onUpdateTheme={(idx, val) => {
          const arr = [...project.step2.themes];
          arr[idx] = val;
          updateProject(prev => ({ ...prev, step2: { ...prev.step2, themes: arr } }));
        }}
        onMerge={(src, dst) => {
          const arr = [...project.step2.themes];
          const s = arr[src];
          const d = arr[dst];
          arr[dst] = { ...d, theme: `${d.theme} & ${s.theme}`, insight: `${d.insight}\n\n${s.insight}`, quotes: [...d.quotes, ...s.quotes] };
          arr.splice(src, 1);
          updateProject(prev => ({ ...prev, step2: { ...prev.step2, themes: arr } }));
        }}
        onDelete={(idx) => {
          const arr = project.step2.themes.filter((_, i) => i !== idx);
          updateProject(prev => ({ ...prev, step2: { ...prev.step2, themes: arr } }));
        }}
      />
    </div>
  );

  // --- STEP 4: CANVAS ---
  const renderCanvas = () => {
    const personas = project.step2.personas || [];
    const primary = personas.find(p => p.isPrimary) || personas[0];
    const secondary = personas.filter(p => !p.isPrimary).slice(0, 3);

    return (
      <div className="typography">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2>Research Canvas</h2>
            <p className="text-[#7A7A7A]">Persona analysis and strategic roadmap.</p>
          </div>
          <button onClick={handleContinue} className="px-8 py-4 bg-primary-500 text-white rounded-lg font-bold">Finalize Report →</button>
        </div>
        <section>
          <h3 className="border-l-4 border-primary-500 pl-4">Persona Analysis</h3>
          <PrimaryPersonaCard persona={primary} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {secondary.map((p, i) => <SecondaryPersonaCard key={i} persona={p} />)}
          </div>
        </section>
        <div className="mt-12">
          <ResearchCanvas step2={project.step2} />
        </div>
      </div>
    );
  };

  return (
    <Layout step={currentStepNum}>
      {project.status === 'input' && renderInput()}
      {project.status === 'analysis' && renderAnalysis()}
      {project.status === 'insightMap' && renderInsightMap()}
      {project.status === 'canvas' && renderCanvas()}
    </Layout>
  );
}
