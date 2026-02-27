import { useState } from 'react';
import { Tent, Truck, HeartHandshake, Phone, Users, MapPin } from 'lucide-react';

const EmergencyResources = () => {
    const [activeTab, setActiveTab] = useState<'shelters' | 'teams' | 'equipment'>('shelters');

    const shelters = [
        { name: 'Town Hall Community Center', capacity: '750 / 1000', status: 'Open', location: '142 Cross Cut Rd.', distance: '1.2 km', isFull: false },
        { name: 'RS Puram Higher Secondary', capacity: '2000 / 2000', status: 'At Capacity', location: '88 DB Road', distance: '4.5 km', isFull: true },
        { name: 'Perur Temple Hall', capacity: '120 / 300', status: 'Open', location: '10 Siruvani Rd.', distance: '0.8 km', isFull: false },
    ];

    const teams = [
        { name: 'Swift Water Rescue Alpha', status: 'Deployed', location: 'Zone B - Valparai', personnel: 12 },
        { name: 'Medical Response Unit 4', status: 'Standby', location: 'District Collectorate', personnel: 8 },
        { name: 'Volunteer Sandbag Crew', status: 'Active', location: 'Ukkadam Lakefront', personnel: 45 },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'shelters':
                return (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {shelters.map((shelter, i) => (
                            <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col hover:shadow-md transition">
                                <div className="flex justify-between items-start mb-4">
                                    <div className={`p-3 rounded-lg ${shelter.isFull ? 'bg-red-50 text-alert' : 'bg-green-50 text-success'}`}>
                                        <Tent size={24} />
                                    </div>
                                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${shelter.isFull ? 'bg-red-100 text-red-800 border bg-red-200' : 'bg-green-100 text-green-800 border bg-green-200'}`}>
                                        {shelter.status}
                                    </span>
                                </div>
                                <h3 className="font-bold text-lg text-gray-900 mb-1">{shelter.name}</h3>
                                <div className="flex items-center gap-1 text-sm text-gray-500 mb-4">
                                    <MapPin size={16} /> {shelter.location} ({shelter.distance})
                                </div>
                                <div className="mt-auto">
                                    <div className="flex justify-between text-sm font-medium mb-1">
                                        <span className="text-gray-600">Capacity Occupied</span>
                                        <span className={shelter.isFull ? 'text-alert' : 'text-success'}>{shelter.capacity}</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div
                                            className={`h-2 rounded-full ${shelter.isFull ? 'bg-alert' : 'bg-success'}`}
                                            style={{ width: `${(parseInt(shelter.capacity.split('/')[0]) / parseInt(shelter.capacity.split('/')[1])) * 100}%` }}
                                        />
                                    </div>
                                </div>
                                <button className={`mt-6 w-full py-2 rounded-lg font-bold text-sm transition border ${shelter.isFull ? 'bg-gray-50 text-gray-400 cursor-not-allowed border-gray-200' : 'bg-white text-primary border-primary hover:bg-primary hover:text-white'}`} disabled={shelter.isFull}>
                                    {shelter.isFull ? 'Find Alternative' : 'Reserve Space / Dispatch'}
                                </button>
                            </div>
                        ))}
                    </div>
                );
            case 'teams':
                return (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {teams.map((team, i) => (
                            <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center justify-between hover:border-primary/50 transition cursor-pointer">
                                <div className="flex items-center gap-4">
                                    <div className="p-4 bg-primary/10 text-primary rounded-xl">
                                        <Users size={28} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg text-gray-900">{team.name}</h3>
                                        <p className="text-sm text-gray-500 flex items-center gap-1 mt-1"><MapPin size={14} /> {team.location}</p>
                                        <p className="text-sm text-gray-500 font-medium mt-1">{team.personnel} Personnel Assigned</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-3 ${team.status === 'Deployed' ? 'bg-orange-100 text-orange-800' :
                                        team.status === 'Standby' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-success'
                                        }`}>{team.status}</span>
                                    <button className="block w-full text-sm font-bold text-primary hover:underline">Manage Team</button>
                                </div>
                            </div>
                        ))}
                    </div>
                );
            default:
                return (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center flex flex-col items-center justify-center">
                        <Truck size={48} className="text-gray-300 mb-4" />
                        <h3 className="text-xl font-bold text-gray-900">Equipment Tracking Comming Soon</h3>
                        <p className="text-gray-500">Fleet management module is currently under API integration.</p>
                    </div>
                );
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-primary tracking-tight mb-2">Emergency Logistics</h1>
                    <p className="text-secondary max-w-2xl">Coordinate shelters, dispatch response teams, and track emergency equipment availability across the impacted region.</p>
                </div>
                <div className="flex gap-3">
                    <button className="bg-primary hover:bg-blue-800 text-white font-bold py-2 px-6 rounded-lg shadow-md transition flex items-center gap-2">
                        <Phone size={18} /> Dispatch Unit
                    </button>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex overflow-x-auto border-b border-gray-200">
                <button
                    onClick={() => setActiveTab('shelters')}
                    className={`flex items-center gap-2 px-6 py-4 font-bold text-sm border-b-2 transition-colors whitespace-nowrap ${activeTab === 'shelters' ? 'border-primary text-primary bg-primary/5' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
                >
                    <Tent size={18} /> Shelter Capacity
                </button>
                <button
                    onClick={() => setActiveTab('teams')}
                    className={`flex items-center gap-2 px-6 py-4 font-bold text-sm border-b-2 transition-colors whitespace-nowrap ${activeTab === 'teams' ? 'border-primary text-primary bg-primary/5' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
                >
                    <HeartHandshake size={18} /> Response Teams
                </button>
                <button
                    onClick={() => setActiveTab('equipment')}
                    className={`flex items-center gap-2 px-6 py-4 font-bold text-sm border-b-2 transition-colors whitespace-nowrap ${activeTab === 'equipment' ? 'border-primary text-primary bg-primary/5' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
                >
                    <Truck size={18} /> Fleet & Equipment
                </button>
            </div>

            <div className="min-h-[400px]">
                {renderContent()}
            </div>
        </div>
    );
};

export default EmergencyResources;
