import { useState } from 'react';
import { ShieldAlert, Plus, Filter, AlertTriangle, Info, CheckCircle2 } from 'lucide-react';

type Severity = 'Critical' | 'High' | 'Medium' | 'Low';

interface Alert {
    id: number;
    severity: Severity;
    message: string;
    location: string;
    time: string;
    status: 'Active' | 'Resolved';
}

const Alerts = () => {
    const [alerts, setAlerts] = useState<Alert[]>([
        { id: 1, severity: 'Critical', message: 'Evacuation Mandatory - Dam Overtopping Risk', location: 'Valparai', time: '10 mins ago', status: 'Active' },
        { id: 2, severity: 'High', message: 'Flood Warning Level 2', location: 'Gandhipuram', time: '1 hour ago', status: 'Active' },
        { id: 3, severity: 'Medium', message: 'Elevated River Levels', location: 'Kurichi', time: '2 hours ago', status: 'Active' },
        { id: 4, severity: 'Low', message: 'Heavy Rainfall Expected', location: 'Coimbatore District', time: '5 hours ago', status: 'Active' },
        { id: 5, severity: 'Low', message: 'System Maintenance', location: 'Tamil Nadu', time: '1 day ago', status: 'Resolved' }
    ]);

    const [showModal, setShowModal] = useState(false);
    const [filter, setFilter] = useState<'All' | 'Active' | 'Resolved'>('All');

    const getSeverityStyle = (severity: Severity) => {
        switch (severity) {
            case 'Critical': return 'bg-red-100 text-red-800 border-red-200';
            case 'High': return 'bg-orange-100 text-orange-800 border-orange-200';
            case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'Low': return 'bg-blue-100 text-blue-800 border-blue-200';
        }
    };

    const getSeverityIcon = (severity: Severity) => {
        switch (severity) {
            case 'Critical': return <ShieldAlert size={16} className="text-red-600" />;
            case 'High': return <AlertTriangle size={16} className="text-orange-600" />;
            case 'Medium': return <AlertTriangle size={16} className="text-yellow-600" />;
            case 'Low': return <Info size={16} className="text-blue-600" />;
        }
    };

    const filteredAlerts = alerts.filter(a => filter === 'All' || a.status === filter);

    const handleResolve = (id: number) => {
        setAlerts(alerts.map(a => a.id === id ? { ...a, status: 'Resolved' } : a));
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-primary tracking-tight">System Alerts & Broadcasts</h1>
                    <p className="text-secondary">Manage and distribute emergency notifications</p>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="bg-alert text-white rounded-lg px-4 py-2 text-sm font-bold hover:bg-red-700 transition flex items-center gap-2 shadow-sm"
                >
                    <Plus size={18} /> New Broadcast
                </button>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: 'Active Critical', count: alerts.filter(a => a.severity === 'Critical' && a.status === 'Active').length, color: 'text-red-700' },
                    { label: 'Active Warnings', count: alerts.filter(a => (a.severity === 'High' || a.severity === 'Medium') && a.status === 'Active').length, color: 'text-orange-600' },
                    { label: 'Total Active', count: alerts.filter(a => a.status === 'Active').length, color: 'text-primary' },
                    { label: 'Resolved (24h)', count: alerts.filter(a => a.status === 'Resolved').length, color: 'text-success' },
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col">
                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{stat.label}</span>
                        <span className={`text-2xl font-black mt-1 ${stat.color}`}>{stat.count}</span>
                    </div>
                ))}
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                    <div className="flex gap-2">
                        {(['All', 'Active', 'Resolved'] as const).map(f => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-3 py-1.5 text-sm font-medium rounded-md transition ${filter === f ? 'bg-primary text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                    <button className="text-gray-500 hover:text-primary transition flex items-center gap-1 text-sm font-medium">
                        <Filter size={16} /> Filter options
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Severity</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Message</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Location</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Sent At</th>
                                <th scope="col" className="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-100">
                            {filteredAlerts.map((alert) => (
                                <tr key={alert.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2.5 py-1 inline-flex items-center gap-1.5 text-xs leading-5 font-bold rounded-full border ${getSeverityStyle(alert.severity)}`}>
                                            {getSeverityIcon(alert.severity)}
                                            {alert.severity}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className={`text-sm font-semibold ${alert.status === 'Resolved' ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                                            {alert.message}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 font-medium">
                                        {alert.location}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {alert.time}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        {alert.status === 'Active' ? (
                                            <button
                                                onClick={() => handleResolve(alert.id)}
                                                className="text-success hover:text-green-700 bg-green-50 hover:bg-green-100 px-3 py-1 rounded-md transition flex items-center justify-end gap-1 ml-auto"
                                            >
                                                <CheckCircle2 size={16} /> Resolve
                                            </button>
                                        ) : (
                                            <span className="text-gray-400">Resolved</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                            {filteredAlerts.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-6 py-8 text-center text-gray-500 font-medium">
                                        No alerts found for the current filter.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden flex flex-col">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                                <ShieldAlert className="text-alert" /> Create New Broadcast
                            </h2>
                        </div>
                        <div className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Severity Level</label>
                                <select className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                                    <option>Critical (Emergency Broadcast)</option>
                                    <option>High (Warning)</option>
                                    <option>Medium (Watch)</option>
                                    <option>Low (Advisory)</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Target Area</label>
                                <select className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                                    <option>All Regions (Coimbatore District)</option>
                                    <option>Zone A (Gandhipuram / Kurichi)</option>
                                    <option>Zone B (Valparai)</option>
                                    <option>Zone C (Marudamalai)</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Message</label>
                                <textarea
                                    rows={4}
                                    className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                                    placeholder="Enter the alert message to be broadcasted via SMS, Email, and Push Notification..."
                                ></textarea>
                            </div>
                            <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 flex gap-3 text-sm text-blue-800">
                                <Info size={20} className="shrink-0 text-primary" />
                                <p>This message will be sent immediately to approximately <strong>12,450</strong> registered users in the selected target area.</p>
                            </div>
                        </div>
                        <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
                            <button
                                onClick={() => setShowModal(false)}
                                className="px-4 py-2 font-semibold text-gray-600 hover:bg-gray-200 rounded-lg transition"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => setShowModal(false)}
                                className="px-4 py-2 font-bold text-white bg-alert hover:bg-red-700 rounded-lg shadow-md shadow-red-200 transition"
                            >
                                Send Broadcast Now
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Alerts;
