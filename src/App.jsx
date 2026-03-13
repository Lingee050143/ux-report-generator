import { Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './Dashboard';
import Workflow from './Workflow';
import Report from './Report';

export default function App() {
  return (
    <div className="app-container bg-[#F5F6F4]">
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/project/:id/step1" element={<Workflow />} />
        <Route path="/project/:id/step2" element={<Workflow />} />
        <Route path="/project/:id/step3" element={<Workflow />} />
        <Route path="/project/:id/step4" element={<Workflow />} />
        <Route path="/project/:id/report" element={<Report />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
