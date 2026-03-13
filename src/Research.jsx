import { useState } from 'react';
import Charts from './Charts';

// --- Insight Map (Affinity Mapping) ---
export function InsightMap({ themes, onUpdateTheme, onMerge, onDelete }) {
  const handleDropBoard = (e) => {
    e.preventDefault();
    const sourceIndexStr = e.dataTransfer.getData('text/plain');
    if (!sourceIndexStr) return;
    const offsetStr = e.dataTransfer.getData('application/json');
    let offset = { x: 0, y: 0 };
    if (offsetStr) try { offset = JSON.parse(offsetStr); } catch(err) {}

    const sourceIndex = parseInt(sourceIndexStr, 10);
    const boardRect = e.currentTarget.getBoundingClientRect();
    let x = Math.max(0, e.clientX - boardRect.left + e.currentTarget.scrollLeft - offset.x);
    let y = Math.max(0, e.clientY - boardRect.top + e.currentTarget.scrollTop - offset.y);

    const newThemes = [...themes];
    newThemes[sourceIndex] = { ...newThemes[sourceIndex], x, y };
    onUpdateTheme(sourceIndex, newThemes[sourceIndex]);
  };

  return (
    <div className="flex-1 min-h-0 flex gap-6">
      <div className="w-[320px] flex flex-col min-h-0 card p-0 border border-[#E5E7EB] overflow-hidden bg-white shrink-0">
        <div className="p-6 border-b border-[#E5E7EB] bg-[#F9FAFB] rounded-t-xl"><h3 className="font-bold m-0 p-0">Clusters ({themes.length})</h3></div>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {themes.map((theme, index) => (
            <div key={index} className="p-4 rounded-lg border border-[#E5E7EB] bg-white hover:border-primary-300 hover:shadow-sm transition-all cursor-pointer group" onClick={() => document.getElementById('affinity-board')?.scrollTo({ left: Math.max(0, theme.x - 100), top: Math.max(0, theme.y - 100), behavior: 'smooth' })}>
              <div className="flex items-start gap-2"><span className="w-5 h-5 rounded-md bg-primary-50 text-primary-600 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">{index + 1}</span><div><h4 className="font-semibold text-sm leading-snug m-0 p-0">{theme.theme}</h4><p className="text-xs text-[#7A7A7A] mt-1 line-clamp-2 m-0 p-0">{theme.insight}</p></div></div>
            </div>
          ))}
        </div>
      </div>
      <div id="affinity-board" className="flex-1 card p-0 border border-[#E5E7EB] overflow-auto shadow-inner bg-[#F9FAFB] relative" onDragOver={e => e.preventDefault()} onDrop={handleDropBoard}>
        <div className="bg-grid-pattern min-w-[3000px] min-h-[3000px] relative p-8">
          {themes.map((theme, i) => (
            <DraggableThemeCard key={i} index={i} theme={theme} onMerge={onMerge} onDelete={() => onDelete(i)} onUpdate={t => onUpdateTheme(i, t)} />
          ))}
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `.custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; } .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.1); border-radius: 3px; } .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(0,0,0,0.2); } .bg-grid-pattern { background-image: radial-gradient(#E5E7EB 1.5px, transparent 0); background-size: 32px 32px; }`}} />
    </div>
  );
}

function DraggableThemeCard({ theme, index, onMerge, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState(theme);
  const [dragOver, setDragOver] = useState(false);

  const handleDragStart = (e) => {
    if (editing) { e.preventDefault(); return; }
    const rect = e.currentTarget.getBoundingClientRect();
    e.dataTransfer.setData('text/plain', index.toString());
    e.dataTransfer.setData('application/json', JSON.stringify({ x: e.clientX - rect.left, y: e.clientY - rect.top }));
    e.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div draggable={!editing} onDragStart={handleDragStart} onDragOver={e => { e.preventDefault(); setDragOver(true); }} onDragLeave={() => setDragOver(false)} onDrop={e => { e.preventDefault(); setDragOver(false); onMerge(parseInt(e.dataTransfer.getData('text/plain'), 10), index); }} style={{ left: theme.x, top: theme.y, position: 'absolute' }} className={`w-[360px] bg-white border rounded-xl shadow-md overflow-hidden flex flex-col transition-all duration-200 z-10 ${editing ? 'ring-2 ring-primary-500' : 'cursor-grab hover:shadow-lg'} ${dragOver ? 'border-primary-500 bg-primary-50 scale-105 z-50' : 'border-[#E5E7EB]'}`}>
      <div className="p-4 border-b bg-[#F9FAFB] flex justify-between items-start">
        <div className="flex gap-2 items-center flex-1"><span className="w-6 h-6 rounded bg-primary-50 text-primary-600 flex items-center justify-center text-xs font-bold shrink-0">{index + 1}</span>{editing ? <input className="w-full text-sm border p-1 rounded" value={editForm.theme} onChange={e=>setEditForm({...editForm, theme:e.target.value})} /> : <h3 className="font-bold text-sm m-0 p-0">{theme.theme}</h3>}</div>
        <div className="flex gap-1"><button onClick={() => setEditing(!editing)} className="p-1 px-2 text-xs bg-gray-100 rounded">✏️</button><button onClick={onDelete} className="p-1 px-2 text-xs bg-red-100 rounded">🗑️</button></div>
      </div>
      <div className="p-4 space-y-4">
        <div><h4 className="text-[10px] font-bold text-[#7A7A7A] uppercase mb-1 m-0 p-0">Insight</h4>{editing ? <textarea className="w-full text-sm p-2 border rounded" value={editForm.insight} onChange={e=>setEditForm({...editForm, insight:e.target.value})} /> : <p className="text-sm m-0 p-0 leading-relaxed bg-[#F9FAFB] p-3 rounded">{theme.insight}</p>}</div>
        {!editing && theme.quotes?.length > 0 && <div><h4 className="text-[10px] font-bold text-[#7A7A7A] uppercase mb-1 m-0 p-0">Evidence</h4><div className="space-y-1">{theme.quotes.slice(0,2).map((q,i) => <p key={i} className="text-xs italic border-l-2 pl-2 m-0 p-0">"{q}"</p>)}</div></div>}
      </div>
      {editing && <div className="p-2 border-t flex justify-end gap-2"><button onClick={()=>setEditing(false)} className="text-xs">Cancel</button><button onClick={()=>{onUpdate(editForm); setEditing(false);}} className="text-xs bg-primary-500 text-white px-2 py-1 rounded">Save</button></div>}
    </div>
  );
}

// --- Research Canvas ---
export function ResearchCanvas({ step2 }) {
  return (
    <div className="space-y-12 pb-20 typography">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div><h4 className="flex items-center gap-2 text-lg font-bold mb-6 m-0 p-0"><span className="text-amber-500">🔥</span> Critical Pain Points</h4><div className="space-y-4">{(step2.painPoints || []).map((pp, i) => <div key={i} className="card p-6 border-red-50"><p className="text-sm font-bold mb-2 m-0 p-0">{pp.point}</p><span className="text-[10px] font-bold uppercase p-1 bg-red-50 text-red-600 rounded">{pp.severity}</span></div>)}</div></div>
        <div><h4 className="flex items-center gap-2 text-lg font-bold mb-6 m-0 p-0"><span className="text-primary-500">💡</span> Strategic Opportunities</h4><div className="space-y-4">{(step2.opportunities || []).map((opp, i) => <div key={i} className="card p-6 border-primary-50"><h5 className="text-sm font-bold mb-2 m-0 p-0">{opp.title}</h5><p className="text-xs text-[#7A7A7A] m-0 p-0">{opp.description}</p></div>)}</div></div>
        <div><h4 className="flex items-center gap-2 text-lg font-bold mb-6 m-0 p-0"><span className="text-purple-500">🚀</span> Feature Roadmap</h4><div className="space-y-4">{(step2.featureIdeas || []).map((feat, i) => <div key={i} className="card p-6 border-purple-50"><h5 className="text-sm font-bold mb-2 m-0 p-0">{feat.title}</h5><span className="text-[10px] font-bold uppercase p-1 bg-purple-50 text-purple-600 rounded">{feat.priority}</span></div>)}</div></div>
      </div>
      <section><h3 className="border-l-4 border-primary-500 pl-4">Data Visualizations</h3><div className="card p-10 min-h-[500px] flex flex-col"><Charts data={step2} /></div></section>
    </div>
  );
}
