import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LabelList, LineChart, Line } from 'recharts';
import { Calendar, DownloadCloud, Activity, Users, FileWarning } from 'lucide-react';

const data = [
    { name: 'Jan', incidents: 4, severity: 2 },
    { name: 'Feb', incidents: 3, severity: 1 },
    { name: 'Mar', incidents: 7, severity: 4 },
    { name: 'Apr', incidents: 12, severity: 6 },
    { name: 'May', incidents: 28, severity: 8 },
    { name: 'Jun', incidents: 45, severity: 12 },
    { name: 'Jul', incidents: 40, severity: 11 },
];

const accuracyData = [
    { name: 'Wk 1', predicted: 12.1, actual: 12.2 },
    { name: 'Wk 2', predicted: 13.5, actual: 13.1 },
    { name: 'Wk 3', predicted: 14.8, actual: 15.0 },
    { name: 'Wk 4', predicted: 16.2, actual: 16.5 },
];

const Analytics = () => {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-primary tracking-tight">Data Analytics</h1>
                    <p className="text-secondary">System performance and historical flood trends</p>
                </div>
                <div className="flex gap-2">
                    <button className="bg-white border text-gray-700 font-bold border-gray-200 p-2 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2 px-4 shadow-sm">
                        <Calendar size={18} className="text-primary" /> Last 6 Months
                    </button>
                    <button className="bg-primary hover:bg-blue-800 text-white font-bold py-2 px-4 rounded-lg shadow-md transition flex items-center gap-2">
                        <DownloadCloud size={18} /> Export CSV
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 justify-between items-center rounded-xl shadow-sm border border-gray-100 flex hover:shadow-md transition">
                    <div>
                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1">Total Verified Reports</span>
                        <span className="text-3xl font-black text-gray-900">1,248</span>
                    </div>
                    <div className="w-14 h-14 bg-blue-50 text-primary rounded-full flex items-center justify-center"><FileWarning size={28} /></div>
                </div>
                <div className="bg-white p-6 justify-between items-center rounded-xl shadow-sm border border-gray-100 flex hover:shadow-md transition">
                    <div>
                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1">Community Growth</span>
                        <span className="text-3xl font-black text-gray-900">+14%</span>
                    </div>
                    <div className="w-14 h-14 bg-green-50 text-success rounded-full flex items-center justify-center"><Users size={28} /></div>
                </div>
                <div className="bg-white p-6 justify-between items-center rounded-xl shadow-sm border border-gray-100 flex hover:shadow-md transition">
                    <div>
                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1">AI Prediction Accuracy</span>
                        <span className="text-3xl font-black text-gray-900">94.2%</span>
                    </div>
                    <div className="w-14 h-14 bg-orange-50 text-warning rounded-full flex items-center justify-center"><Activity size={28} /></div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-6 border-b border-gray-100 pb-2">Verified Incidents (Year to Date)</h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
                                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} cursor={{ fill: '#f3f4f6' }} />
                                <Bar dataKey="incidents" fill="#1E3A8A" radius={[4, 4, 0, 0]} barSize={40}>
                                    <LabelList dataKey="incidents" position="top" fill="#6b7280" fontSize={12} fontWeight="bold" />
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-6 border-b border-gray-100 pb-2 flex justify-between items-center">
                        <span>Model Accuracy Drift</span>
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded font-bold">Excellent</span>
                    </h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={accuracyData} margin={{ top: 20, right: 30, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} domain={['dataMin - 1', 'dataMax + 1']} />
                                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                                <Line type="monotone" dataKey="actual" stroke="#1E3A8A" strokeWidth={3} dot={{ r: 4 }} name="Actual Level" />
                                <Line type="monotone" dataKey="predicted" stroke="#D97706" strokeWidth={3} strokeDasharray="5 5" dot={{ r: 4 }} name="Predicted Level" />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex justify-center gap-6 mt-4 text-sm font-bold text-gray-500">
                        <span className="flex items-center gap-2"><div className="w-3 h-3 bg-primary rounded-full"></div> Actual Read</span>
                        <span className="flex items-center gap-2"><div className="w-3 h-3 bg-warning rounded-full border border-dashed border-warning"></div> AI Forecast</span>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Analytics;
