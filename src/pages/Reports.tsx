import { useState } from 'react';
import { FileText, CheckCircle, XCircle, Clock, Eye, SlidersHorizontal } from 'lucide-react';

const Reports = () => {
    const [activeTab, setActiveTab] = useState('Pending');

    const reports = [
        { id: 'REP-001', type: 'Infrastructure', loc: 'Singanallur Bridge', user: 'Community Member', time: '10 min ago', status: 'Pending', desc: 'Water has reached the bottom girders. Debris is piling up.' },
        { id: 'REP-002', type: 'Flooded Road', loc: 'Avinashi Road', user: 'Verified Official', time: '1 hr ago', status: 'Verified', desc: 'Highway completely impassable. 3 feet of water over the median.' },
        { id: 'REP-003', type: 'Power Outage', loc: 'Peelamedu', user: 'Community Member', time: '2 hrs ago', status: 'Dismissed', desc: 'Thought the power was out but it was just a tripped breaker.' },
    ];

    const filtered = reports.filter(r => r.status === activeTab);

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-primary tracking-tight">Incident Reports</h1>
                    <p className="text-secondary">Moderate community-submitted field reports</p>
                </div>
                <button className="bg-white border text-gray-700 font-bold border-gray-200 p-2 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2 px-4 shadow-sm">
                    <SlidersHorizontal size={20} className="text-primary" /> Advanced Filters
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="flex border-b border-gray-100 bg-gray-50/50">
                    {['Pending', 'Verified', 'Dismissed'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`flex-1 py-4 font-bold text-sm text-center border-b-2 transition ${activeTab === tab ? 'border-primary text-primary bg-white' : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
                        >
                            {tab} ({reports.filter(r => r.status === tab).length})
                        </button>
                    ))}
                </div>

                <div className="p-0">
                    <ul className="divide-y divide-gray-100">
                        {filtered.map(report => (
                            <li key={report.id} className="p-6 hover:bg-gray-50 transition grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                                <div className="md:col-span-3 flex items-start gap-4">
                                    <div className={`p-3 rounded-xl mt-1 ${report.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                                        report.status === 'Verified' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                                        }`}>
                                        <FileText size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">{report.id}</h4>
                                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{report.type}</span>
                                    </div>
                                </div>

                                <div className="md:col-span-5">
                                    <p className="text-sm font-medium text-gray-800 mb-2">{report.desc}</p>
                                    <div className="flex gap-4 text-xs font-semibold text-gray-500">
                                        <span>📍 {report.loc}</span>
                                        <span>👤 {report.user}</span>
                                        <span>🕒 {report.time}</span>
                                    </div>
                                </div>

                                <div className="md:col-span-4 flex justify-end gap-2">
                                    <button className="p-2 text-gray-600 hover:text-primary hover:bg-blue-50 rounded-lg transition border border-gray-200 bg-white shadow-sm flex items-center gap-2 text-sm font-bold">
                                        <Eye size={18} /> View Details
                                    </button>
                                    {report.status === 'Pending' && (
                                        <>
                                            <button className="p-2 text-success hover:bg-green-50 border border-green-200 rounded-lg transition bg-white shadow-sm font-bold text-sm flex items-center gap-2">
                                                <CheckCircle size={18} /> Verify
                                            </button>
                                            <button className="p-2 text-alert hover:bg-red-50 border border-red-200 rounded-lg transition bg-white shadow-sm font-bold text-sm flex items-center gap-2">
                                                <XCircle size={18} /> Dismiss
                                            </button>
                                        </>
                                    )}
                                </div>
                            </li>
                        ))}
                        {filtered.length === 0 && (
                            <li className="p-12 text-center text-gray-500 font-medium flex flex-col items-center">
                                <Clock size={48} className="text-gray-300 mb-4" />
                                No {activeTab.toLowerCase()} reports currently in the queue.
                            </li>
                        )}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Reports;
