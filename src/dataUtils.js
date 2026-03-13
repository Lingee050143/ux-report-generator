/**
 * Unified persistence and data transformation service.
 */

const STORAGE_KEY = 'ux-report-projects';

const generateId = () => Date.now().toString(36) + Math.random().toString(36).substr(2, 9);

export function getProjects() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch { return []; }
}

export function getProject(id) {
  return getProjects().find(p => p.id === id) || null;
}

export function saveProject(project) {
  const projects = getProjects();
  const index = projects.findIndex(p => p.id === project.id);
  const updated = { ...project, updatedAt: new Date().toISOString() };
  if (index >= 0) projects[index] = updated;
  else { updated.id = updated.id || generateId(); updated.createdAt = updated.updatedAt; projects.unshift(updated); }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  return updated;
}

export function deleteProject(id) {
  const projects = getProjects().filter(p => p.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  return projects;
}

export function createNewProject(title) {
  return saveProject({
    title: title || 'Untitled Project',
    status: 'input',
    step1: { serviceIdea: '', problem: '', targetUser: '', researchNotes: '', csvData: null, csvFileName: '' },
    step2: null
  });
}

export function buildChartData(data) {
  if (!data) return null;
  const count = (arr, key) => (arr || []).reduce((acc, obj) => { acc[obj[key]] = (acc[obj[key]] || 0) + 1; return acc; }, {});
  
  const categories = count(data.painPoints, 'category');
  const severities = count(data.painPoints, 'severity');
  const impacts = count(data.opportunities, 'impact');
  const priorities = count(data.featureIdeas, 'priority');

  return {
    categoryData: Object.entries(categories).map(([name, value]) => ({ name, value })),
    severityData: ['high', 'medium', 'low'].map(s => ({ name: s.toUpperCase(), value: severities[s] || 0, key: s })).filter(d => d.value > 0),
    impactData: ['high', 'medium', 'low'].map(i => ({ name: i.toUpperCase(), value: impacts[i] || 0, key: i })).filter(d => d.value > 0),
    priorityData: Object.entries(priorities).map(([name, value]) => ({ name, value }))
  };
}
