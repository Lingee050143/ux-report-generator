import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { buildChartData } from './dataUtils';

const COLORS = ['#A7D7C5', '#F4B9B2', '#FFE5A3', '#9DC8C8', '#D4E2D4', '#E1C6D9'];
const SEVERITY_COLORS = { high: '#F4B9B2', medium: '#FFE5A3', low: '#A7D7C5' };
const IMPACT_COLORS = { high: '#A7D7C5', medium: '#FFE5A3', low: '#E5E7EB' };

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-[#E5E7EB] rounded-lg px-3 py-2 shadow-lg">
        <p className="text-xs text-[#7A7A7A] mb-1">{label || payload[0].name}</p>
        <p className="text-sm font-semibold text-[#1C1C1C]">{payload[0].value}</p>
      </div>
    );
  }
  return null;
};

export default function Charts({ data }) {
  const chartData = buildChartData(data);
  if (!chartData) return null;

  const { categoryData, severityData, impactData, priorityData } = chartData;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {categoryData.length > 0 && (
        <div className="card p-8 bg-white border border-[#E5E7EB] h-[400px] flex flex-col">
          <h4 className="text-lg font-bold text-[#1C1C1C] mb-6 flex items-center gap-2 m-0 p-0"><span className="text-primary-500">⭕</span> Pain Points by Category</h4>
          <div className="flex-1"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={categoryData} cx="50%" cy="50%" outerRadius={100} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={true} stroke="#fff" strokeWidth={2}>{categoryData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}</Pie><Tooltip content={<CustomTooltip />} /></PieChart></ResponsiveContainer></div>
        </div>
      )}
      {severityData.length > 0 && (
        <div className="card p-8 bg-white border border-[#E5E7EB] h-[400px] flex flex-col">
          <h4 className="text-lg font-bold text-[#1C1C1C] mb-6 flex items-center gap-2 m-0 p-0"><span className="text-amber-500">📊</span> Severity Distribution</h4>
          <div className="flex-1"><ResponsiveContainer width="100%" height="100%"><BarChart data={severityData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}><XAxis dataKey="name" tick={{ fill: '#7A7A7A', fontSize: 12, fontWeight: 600 }} axisLine={false} tickLine={false} dy={10} /><YAxis tick={{ fill: '#7A7A7A', fontSize: 12 }} axisLine={false} tickLine={false} allowDecimals={false} /><Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.02)' }} /><Bar dataKey="value" radius={[8, 8, 0, 0]} maxBarSize={60}>{severityData.map((entry, i) => <Cell key={i} fill={SEVERITY_COLORS[entry.key] || COLORS[0]} />)}</Bar></BarChart></ResponsiveContainer></div>
        </div>
      )}
      {impactData.length > 0 && (
        <div className="card p-8 bg-white border border-[#E5E7EB] h-[400px] flex flex-col">
          <h4 className="text-lg font-bold text-[#1C1C1C] mb-6 flex items-center gap-2 m-0 p-0"><span className="text-blue-500">🍩</span> Opportunity Impact</h4>
          <div className="flex-1"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={impactData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value" stroke="none">{impactData.map((entry, i) => <Cell key={i} fill={IMPACT_COLORS[entry.key] || COLORS[0]} />)}</Pie><Tooltip content={<CustomTooltip />} /><Legend verticalAlign="bottom" height={36} iconType="circle" formatter={(value) => <span className="text-xs font-medium text-[#7A7A7A] uppercase tracking-wider ml-1">{value}</span>} /></PieChart></ResponsiveContainer></div>
        </div>
      )}
      {priorityData.length > 0 && (
        <div className="card p-8 bg-white border border-[#E5E7EB] h-[400px] flex flex-col">
          <h4 className="text-lg font-bold text-[#1C1C1C] mb-6 flex items-center gap-2 m-0 p-0"><span className="text-purple-500">⚡</span> Features by Priority</h4>
          <div className="flex-1"><ResponsiveContainer width="100%" height="100%"><BarChart data={priorityData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}><XAxis type="number" hide /><YAxis type="category" dataKey="name" tick={{ fill: '#1C1C1C', fontSize: 12, fontWeight: 'bold' }} axisLine={false} tickLine={false} width={100} /><Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.02)' }} /><Bar dataKey="value" radius={[0, 8, 8, 0]} maxBarSize={30}>{priorityData.map((_, i) => <Cell key={i} fill={COLORS[(i + 2) % COLORS.length]} />)}</Bar></BarChart></ResponsiveContainer></div>
        </div>
      )}
    </div>
  );
}
