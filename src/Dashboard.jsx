import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProjects, deleteProject, createNewProject } from './dataUtils';

export default function Dashboard() {
  const [projects, setProjects] = useState(() => getProjects());
  const [showNewModal, setShowNewModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const navigate = useNavigate();

  const handleCreate = () => {
    const title = newTitle.trim() || 'Untitled Project';
    const project = createNewProject(title);
    setProjects(getProjects());
    setShowNewModal(false);
    setNewTitle('');
    navigate(`/project/${project.id}/step1`);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this project? This cannot be undone.')) {
      deleteProject(id);
      setProjects(getProjects());
    }
  };

  const statusColors = {
    input: 'bg-amber-100 text-amber-700',
    analysis: 'bg-blue-100 text-blue-700',
    report: 'bg-primary-100 text-primary-700',
  };

  const statusLabels = {
    input: 'Data Input',
    analysis: 'Analysis',
    report: 'Report',
  };

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Header */}
      <div className="border-b border-[#E5E7EB] bg-white px-4 md:px-8 py-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#1C1C1C]">Projects</h1>
            <p className="text-sm text-[#7A7A7A] mt-2">Manage your UX research reports</p>
          </div>
          <button
            onClick={() => setShowNewModal(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-primary-500 hover:bg-primary-600 text-white rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            New Project
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto p-4 md:p-8 typography">
        {projects.length === 0 ? (
          <div className="animate-fade-in text-center py-16">
            <div className="w-20 h-20 rounded-2xl bg-[#F5F6F4] flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-[#7A7A7A]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
            </div>
            <h2>No projects yet</h2>
            <p className="max-w-sm mx-auto mb-8">Create your first project to start generating AI-powered UX research reports.</p>
            <button
              onClick={() => setShowNewModal(true)}
              className="px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-lg text-sm font-semibold transition-all cursor-pointer"
            >
              Create First Project
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in mt-8">
            {projects.map((project, i) => (
              <div
                key={project.id}
                className="card p-6 border-[#E5E7EB] hover:border-primary-500 transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
                style={{ animationDelay: `${i * 60}ms` }}
                onClick={() => {
                  let step = 'step1';
                  if (project.status === 'analysis') step = 'step2';
                  if (project.status === 'insightMap') step = 'step3';
                  if (project.status === 'canvas') step = 'step4';
                  if (project.status === 'report') step = 'report';
                  navigate(`/project/${project.id}/${step}`);
                }}
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-base font-semibold text-[#1C1C1C] group-hover:text-primary-500 transition-colors line-clamp-1 pr-2">
                    {project.title}
                  </h3>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(project.id);
                    }}
                    className="p-1.5 rounded-md text-[#7A7A7A] hover:text-red-600 hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100 cursor-pointer"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                    </svg>
                  </button>
                </div>
                <span className={`inline-block px-2.5 py-1 rounded text-[11px] font-semibold ${statusColors[project.status] || statusColors.input}`}>
                  {statusLabels[project.status] || 'Data Input'}
                </span>
                <p className="text-[11px] text-[#7A7A7A] mt-4">
                  Updated {new Date(project.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* New Project Modal */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1C1C]/20 backdrop-blur-sm animate-fade-in">
          <div className="card w-full max-w-md shadow-2xl">
            <h2 className="text-xl font-bold text-[#1C1C1C] mb-4">New Project</h2>
            <input
              type="text"
              placeholder="Project name (e.g., E-commerce Checkout Study)"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
              autoFocus
              className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-[#1C1C1C] text-sm placeholder:text-[#7A7A7A] focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
            />
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => { setShowNewModal(false); setNewTitle(''); }}
                className="px-4 py-2 rounded-lg text-sm text-[#7A7A7A] hover:text-[#1C1C1C] hover:bg-gray-100 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleCreate}
                className="px-5 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg text-sm font-semibold transition-all cursor-pointer"
              >
                Create Project
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
