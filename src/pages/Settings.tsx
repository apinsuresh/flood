import { useState } from 'react';
import { Save, BellRing, Shield, Sliders, Cpu, Users, Activity } from 'lucide-react';

const Settings = () => {
    const [activeTab, setActiveTab] = useState('risk');
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

    const handleSave = () => {
        setSaveStatus('saving');
        setTimeout(() => {
            setSaveStatus('saved');
            setTimeout(() => setSaveStatus('idle'), 2000);
        }, 1000);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-primary tracking-tight">System Settings</h1>
                    <p className="text-secondary">Manage configurations, API keys, and notification channels</p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={saveStatus !== 'idle'}
                    className="bg-primary hover:bg-blue-800 text-white font-bold py-2 px-6 rounded-lg shadow-md transition flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {saveStatus === 'idle' && <><Save size={18} /> Save Changes</>}
                    {saveStatus === 'saving' && <><div className="animate-spin w-4 h-4 border-2 border-white rounded-full border-t-transparent" /> Saving...</>}
                    {saveStatus === 'saved' && <>✓ Saved Successfully</>}
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="md:col-span-1 border border-gray-100 bg-white rounded-xl shadow-sm p-2 flex flex-col gap-1 sticky top-24">
                    {[
                        { id: 'risk', label: 'Risk Threshold Settings', icon: <Sliders size={18} /> },
                        { id: 'alert', label: 'Alert Settings', icon: <BellRing size={18} /> },
                        { id: 'model', label: 'Model Settings', icon: <Cpu size={18} /> },
                        { id: 'users', label: 'User Management', icon: <Users size={18} /> },
                        { id: 'health', label: 'System Health Configuration', icon: <Activity size={18} /> },
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-3 px-4 py-3 font-semibold text-sm rounded-lg transition-colors text-left ${activeTab === tab.id ? 'bg-primary text-white shadow-sm' : 'text-gray-600 hover:bg-gray-50'}`}
                        >
                            {tab.icon} {tab.label}
                        </button>
                    ))}
                </div>

                <div className="md:col-span-3">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center flex flex-col items-center">
                        <Shield size={48} className="text-gray-200 mb-4" />
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Configuration Hub</h2>
                        <p className="text-gray-500 max-w-sm">This module section is locked to Super Admin clearance.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Settings;
