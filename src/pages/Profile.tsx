import { useState } from 'react';
import { Camera, ShieldCheck, Bell, User, Lock, Smartphone, Key, History, Save } from 'lucide-react';

const Profile = () => {
    const [activeTab, setActiveTab] = useState('general');
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

    const handleSave = () => {
        setSaveStatus('saving');
        setTimeout(() => {
            setSaveStatus('saved');
            setTimeout(() => setSaveStatus('idle'), 2000);
        }, 1000);
    };

    return (
        <div className="space-y-6 max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-primary tracking-tight">User Profile</h1>
                    <p className="text-secondary">Manage your personal information, security, and preferences</p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={saveStatus !== 'idle'}
                    className="bg-primary hover:bg-blue-800 text-white font-bold py-2 px-6 rounded-lg shadow-md transition flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {saveStatus === 'idle' && <><Save size={18} /> Save Settings</>}
                    {saveStatus === 'saving' && <><div className="animate-spin w-4 h-4 border-2 border-white rounded-full border-t-transparent" /> Updating...</>}
                    {saveStatus === 'saved' && <>✓ Up to Date</>}
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                {/* Sidebar Navigation */}
                <div className="md:col-span-3 space-y-2 sticky top-24">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col items-center text-center mb-6">
                        <div className="relative mb-4 group cursor-pointer">
                            <div className="w-24 h-24 bg-gradient-to-br from-primary to-blue-800 rounded-full flex items-center justify-center text-white text-3xl font-black shadow-lg">
                                JD
                            </div>
                            <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <Camera className="text-white" size={24} />
                            </div>
                            <div className="absolute -bottom-1 -right-1 bg-success text-white p-1.5 rounded-full border-2 border-white">
                                <ShieldCheck size={16} />
                            </div>
                        </div>
                        <h2 className="text-xl font-bold text-gray-900">John Doe</h2>
                        <span className="text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full mt-2 uppercase tracking-wide">System Admin</span>
                        <p className="text-sm text-gray-500 font-medium mt-3">john.doe@floodmatrix.gov</p>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-2 flex flex-col gap-1">
                        {[
                            { id: 'general', label: 'General Info', icon: <User size={18} /> },
                            { id: 'notifications', label: 'Alert Preferences', icon: <Bell size={18} /> },
                            { id: 'security', label: 'Security & Login', icon: <Lock size={18} /> },
                            { id: 'sessions', label: 'Active Sessions', icon: <Smartphone size={18} /> },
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
                </div>

                {/* Main Content Area */}
                <div className="md:col-span-9">
                    {activeTab === 'general' && (
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 space-y-8">
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-4 mb-6">Personal details</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">First Name</label>
                                        <input type="text" defaultValue="John" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition font-medium" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">Last Name</label>
                                        <input type="text" defaultValue="Doe" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition font-medium" />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-bold text-gray-700 mb-2">Official Email Address</label>
                                        <input type="email" defaultValue="john.doe@floodmatrix.gov" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition font-medium" />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-4 mb-6">Regional Assignment</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">Department / Agency</label>
                                        <input type="text" defaultValue="Emergency Management Agency" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition font-medium" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">Primary Operations Zone</label>
                                        <select className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition font-medium text-gray-700">
                                            <option>Sector 1 - Noyyal Basin</option>
                                            <option>Sector 2 - Mettupalayam Valley</option>
                                            <option>Sector 3 - Valparai Hills</option>
                                            <option>All Sectors (Global View)</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'notifications' && (
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 space-y-6">
                            <h3 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-4 mb-2">Delivery Channels</h3>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 border border-gray-100 rounded-xl bg-gray-50">
                                    <div>
                                        <h4 className="font-bold text-gray-900">Push Notifications</h4>
                                        <p className="text-sm font-medium text-gray-500">Receive alerts directly to your browser or mobile device.</p>
                                    </div>
                                    <div className="relative inline-block w-12 align-middle select-none">
                                        <input type="checkbox" id="push" className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer border-green-500 right-0" defaultChecked />
                                        <label htmlFor="push" className="toggle-label block overflow-hidden h-6 rounded-full bg-green-500 cursor-pointer"></label>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between p-4 border border-gray-100 rounded-xl bg-gray-50">
                                    <div>
                                        <h4 className="font-bold text-gray-900">SMS / Text Messages</h4>
                                        <p className="text-sm font-medium text-gray-500">Critical alerts forwarded to your registered phone number (+1 *** *** 4821).</p>
                                    </div>
                                    <div className="relative inline-block w-12 align-middle select-none">
                                        <input type="checkbox" id="sms" className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer border-green-500 right-0" defaultChecked />
                                        <label htmlFor="sms" className="toggle-label block overflow-hidden h-6 rounded-full bg-green-500 cursor-pointer"></label>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between p-4 border border-gray-100 rounded-xl bg-gray-50">
                                    <div>
                                        <h4 className="font-bold text-gray-900">Email Digest</h4>
                                        <p className="text-sm font-medium text-gray-500">Daily summary reports of system activities and resolved alerts.</p>
                                    </div>
                                    <div className="relative inline-block w-12 align-middle select-none">
                                        <input type="checkbox" id="email" className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer border-gray-300 left-0" />
                                        <label htmlFor="email" className="toggle-label block overflow-hidden h-6 rounded-full bg-gray-300 cursor-pointer"></label>
                                    </div>
                                </div>
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-4 mb-2 mt-8">Severity Thresholds</h3>
                            <p className="text-sm font-medium text-gray-500 mb-4">Select the minimum severity level required to trigger an immediate interruption notification.</p>
                            <div className="flex gap-4">
                                <label className="flex-1 border-2 border-primary bg-primary/5 rounded-xl p-4 cursor-pointer relative shadow-sm">
                                    <input type="radio" name="severity" className="absolute top-4 right-4 text-primary focus:ring-primary" defaultChecked />
                                    <span className="block font-bold text-gray-900 mb-1">High & Critical Only</span>
                                    <span className="block text-xs font-medium text-gray-500">Filters out minor warnings. Recommended for off-duty hours.</span>
                                </label>
                                <label className="flex-1 border-2 border-gray-100 hover:border-gray-200 bg-white rounded-xl p-4 cursor-pointer transition">
                                    <input type="radio" name="severity" className="absolute top-4 right-4 text-primary focus:ring-primary" />
                                    <span className="block font-bold text-gray-900 mb-1">All Alerts</span>
                                    <span className="block text-xs font-medium text-gray-500">Receive instant pings for every system event and community report.</span>
                                </label>
                            </div>
                        </div>
                    )}

                    {activeTab === 'security' && (
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 space-y-8">
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-4 mb-6 flex items-center gap-2">
                                    <Key className="text-primary" size={20} /> Change Password
                                </h3>
                                <div className="space-y-4 max-w-md">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">Current Password</label>
                                        <input type="password" placeholder="••••••••" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition font-medium" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">New Password</label>
                                        <input type="password" placeholder="Enter new password" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition font-medium" />
                                        <div className="mt-2 flex gap-1 h-1.5 w-full">
                                            <div className="h-full w-1/4 bg-gray-200 rounded-full"></div>
                                            <div className="h-full w-1/4 bg-gray-200 rounded-full"></div>
                                            <div className="h-full w-1/4 bg-gray-200 rounded-full"></div>
                                            <div className="h-full w-1/4 bg-gray-200 rounded-full"></div>
                                        </div>
                                        <p className="text-xs text-gray-500 font-medium mt-2">Use at least 8 characters, including a number and a symbol.</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">Confirm New Password</label>
                                        <input type="password" placeholder="Confirm new password" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition font-medium" />
                                    </div>
                                    <button className="bg-primary hover:bg-blue-800 text-white font-bold py-2.5 px-6 rounded-lg transition mt-2 w-full">Update Password</button>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-4 mb-6 flex items-center gap-2">
                                    <ShieldCheck className="text-success" size={20} /> Two-Factor Authentication (2FA)
                                </h3>
                                <div className="bg-green-50 border border-green-200 rounded-xl p-5 flex items-start gap-4">
                                    <div className="bg-white p-2 rounded-full text-success shadow-sm">
                                        <ShieldCheck size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">Authenticator App Validated</h4>
                                        <p className="text-sm font-medium text-gray-600 mt-1">Your account has an extra layer of security. Every time you sign in, you'll need your password and a code from Microsoft / Google Authenticator.</p>
                                        <button className="mt-4 border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 font-bold py-2 px-4 rounded-lg text-sm transition">Manage 2FA Settings</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'sessions' && (
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 space-y-6">
                            <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                                    <History className="text-primary" size={20} /> Active Sessions
                                </h3>
                                <button className="text-alert font-bold text-sm hover:underline">Revoke All Sessions</button>
                            </div>
                            <p className="text-sm font-medium text-gray-500 mb-4">If you notice any unfamiliar activity, please revoke the session immediately and change your password.</p>

                            <ul className="divide-y divide-gray-100">
                                <li className="py-4 flex justify-between items-center">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-blue-50 text-primary rounded-xl">
                                            <Smartphone size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900">Chrome on Windows <span className="text-[10px] bg-green-100 text-success px-2 py-0.5 rounded ml-2 uppercase tracking-tight">Active Now</span></h4>
                                            <p className="text-sm font-medium text-gray-500">IP: 192.168.1.42 • Coimbatore, India</p>
                                        </div>
                                    </div>
                                </li>
                                <li className="py-4 flex justify-between items-center">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-gray-50 text-gray-500 rounded-xl">
                                            <Smartphone size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900">Safari on iPhone</h4>
                                            <p className="text-sm font-medium text-gray-500">IP: 104.28.14.88 • Last active: 2 hours ago</p>
                                        </div>
                                    </div>
                                    <button className="text-gray-400 hover:text-alert font-bold text-sm bg-gray-50 hover:bg-red-50 border border-transparent hover:border-red-100 px-4 py-2 rounded-lg transition">Revoke</button>
                                </li>
                            </ul>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
};

export default Profile;
