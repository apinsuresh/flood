import { useState, useEffect } from 'react';
import { LineChart as ChartLogo, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Bell, CloudLightning, Activity, MapPin, Gauge } from 'lucide-react';

// Generates time string for current time
const getCurrentTimeStr = (date: Date) => {
    return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}:${date.getSeconds().toString().padStart(2, '0')}`;
};

const Dashboard = () => {
    const [riverData, setRiverData] = useState([
        { time: '08:00', level: 12.4 },
        { time: '09:00', level: 13.1 },
        { time: '10:00', level: 14.2 },
        { time: '11:00', level: 15.6 },
        { time: '12:00', level: 16.8 },
        { time: '13:00', level: 16.5 },
        { time: '14:00', level: 15.9 },
    ]);

    const [activeSensors, setActiveSensors] = useState(4281);
    const [avgWaterLevel, setAvgWaterLevel] = useState(12.4);
    const [warningsIssued, setWarningsIssued] = useState(14);
    const [isPinging, setIsPinging] = useState(false);
    const [floodPoints, setFloodPoints] = useState<any[]>([]);

    const [activities, setActivities] = useState([
        { time: '10 min ago', title: 'Sensor Offline: Vadavalli', type: 'warning' },
        { time: '1 hour ago', title: 'AI Risk Elevated: Noyyal Riverbank', type: 'alert' },
        { time: '3 hours ago', title: 'Daily Report Generated', type: 'info' },
    ]);

    // Simulate Real-time Data Connection
    useEffect(() => {
        // Fetch real flood data from python script output
        fetch('/flood_data.json')
            .then(res => res.json())
            .then(data => setFloodPoints(data))
            .catch(err => console.error("Could not load flood data", err));

        const interval = setInterval(() => {
            setIsPinging(true);
            setTimeout(() => setIsPinging(false), 300); // Pulse effect for real-time

            // Simulate slight variations in sensors
            const sensorChange = Math.floor(Math.random() * 5) - 2;
            setActiveSensors(prev => Math.min(4300, Math.max(0, prev + sensorChange)));

            // Simulate slight changes in water level
            const levelChange = (Math.random() * 0.4 - 0.2); // Random between -0.2 to +0.2
            setAvgWaterLevel(prev => {
                const newLevel = prev + levelChange;
                return Number(newLevel.toFixed(1));
            });

            // Random chance to create a new warning/activity
            if (Math.random() > 0.95) {
                setWarningsIssued(prev => prev + 1);
                const newActivity = {
                    time: 'Just now',
                    title: `Auto-System: Water Level Surge Detected`,
                    type: 'alert'
                };
                setActivities(prev => [newActivity, ...prev].slice(0, 5));
            }

            // Update Chart Data with new real-time point
            setRiverData(prev => {
                const lastLevel = prev[prev.length - 1].level;
                const newChartLevel = lastLevel + (Math.random() * 1.5 - 0.75); // Random change
                const newPoint = {
                    time: getCurrentTimeStr(new Date()),
                    level: Number(newChartLevel.toFixed(1))
                };

                // Keep the last 15 data points
                return [...prev, newPoint].slice(-15);
            });

        }, 2000); // 2 seconds pulse

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-primary tracking-tight">System Overview</h1>
                    <p className="text-secondary">Real-time flood risk and operational status</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="bg-success/20 text-success px-4 py-2 rounded-full font-bold text-sm tracking-wide border border-success/30 flex items-center shadow-inner">
                        <span className={`w-2 h-2 rounded-full mr-2 ${isPinging ? 'bg-white' : 'bg-success'} transition-colors duration-150 shadow-[0_0_8px_rgba(5,150,105,0.8)]`} />
                        LIVE STATUS
                    </div>
                </div>
            </div>

            {/* Main KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className={`bg-white p-5 rounded-xl border ${isPinging ? 'border-blue-200 bg-blue-50/10' : 'border-gray-100'} shadow-sm flex flex-col transition-all duration-300`}>
                    <div className="flex justify-between items-start mb-4">
                        <div className="bg-blue-50 p-2 rounded-lg text-primary">
                            <Activity size={24} />
                        </div>
                        <span className="text-xs font-bold px-2 py-1 rounded bg-green-100 text-green-800 flex items-center gap-1 animate-pulse">
                            Live
                        </span>
                    </div>
                    <h4 className="text-gray-500 font-medium text-sm">Active Sensors</h4>
                    <span className="text-3xl font-black text-gray-900 tabular-nums">
                        {activeSensors}<span className="text-sm font-normal text-gray-500 ml-1">/ 4,300</span>
                    </span>
                </div>

                <div className="bg-white p-5 rounded-xl border border-warning/30 shadow-sm flex flex-col transition-all duration-300 border-l-4 border-l-warning">
                    <div className="flex justify-between items-start mb-4">
                        <div className="bg-orange-50 p-2 rounded-lg text-warning">
                            <CloudLightning size={24} />
                        </div>
                    </div>
                    <h4 className="text-gray-500 font-medium text-sm">Warnings Issued</h4>
                    <span className="text-3xl font-black text-gray-900 tabular-nums">
                        {warningsIssued} <span className="text-sm font-normal text-gray-500 ml-1">last 24h</span>
                    </span>
                </div>

                <div className={`bg-white p-5 rounded-xl border ${isPinging ? 'border-primary/20 bg-primary/5' : 'border-gray-100'} shadow-sm flex flex-col transition-all duration-300`}>
                    <div className="flex justify-between items-start mb-4">
                        <div className="bg-blue-50 p-2 rounded-lg text-primary">
                            <Gauge size={24} />
                        </div>
                        <span className="text-xs font-bold px-2 py-1 rounded bg-blue-100 text-blue-800 flex items-center gap-1">
                            Updating...
                        </span>
                    </div>
                    <h4 className="text-gray-500 font-medium text-sm">Avg Water Level</h4>
                    <span className="text-3xl font-black text-gray-900 tabular-nums">
                        {avgWaterLevel.toFixed(1)} <span className="text-sm font-normal text-gray-500 ml-1">ft</span>
                    </span>
                </div>

                <div className="bg-gradient-to-br from-primary to-blue-900 p-5 rounded-xl text-white shadow-lg flex flex-col hover:shadow-xl transition relative overflow-hidden group">
                    <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-all duration-500" />
                    <div className="flex justify-between items-start mb-4 relative z-10">
                        <div className="bg-white/20 backdrop-blur-md p-2 rounded-lg text-white">
                            <Bell size={24} className="animate-bounce" />
                        </div>
                    </div>
                    <h4 className="text-blue-100 font-medium text-sm relative z-10">AI Risk Prediction</h4>
                    <span className="text-3xl font-black relative z-10">1 Active <span className="text-sm font-normal text-blue-200 ml-1">High Risk</span></span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Map Placeholder */}
                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col relative group">
                    <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50 absolute top-0 left-0 right-0 z-20 backdrop-blur-md">
                        <h3 className="font-bold text-gray-900 flex items-center gap-2">
                            <MapPin size={18} className="text-primary" /> Live Risk Map
                        </h3>
                        <div className="flex gap-2">
                            <span className="flex items-center gap-2 text-xs font-bold px-3 py-1 bg-green-100 text-green-700 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className={`w-1.5 h-1.5 rounded-full ${isPinging ? 'bg-green-700' : 'bg-transparent'} transition-colors`} /> WebSocket Connected
                            </span>
                            <select className="bg-white border border-gray-200 text-sm rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary/50 shadow-sm">
                                <option>Water Levels</option>
                                <option>Precipitation</option>
                                <option>AI Risk Overlay</option>
                            </select>
                        </div>
                    </div>
                    <div className="relative flex-1 bg-gray-100 min-h-[400px] mt-10 overflow-hidden pointer-events-none">
                        {/* Real Map of Coimbatore using OpenStreetMap */}
                        <iframe
                            width="100%"
                            height="100%"
                            frameBorder="0"
                            scrolling="no"
                            marginHeight={0}
                            marginWidth={0}
                            className="absolute inset-0 opacity-[0.70] grayscale filter contrast-125"
                            src="https://www.openstreetmap.org/export/embed.html?bbox=76.05%2C8.07%2C80.34%2C13.52&amp;layer=mapnik"
                        />
                        <div className="absolute inset-0 bg-blue-900/20 mix-blend-multiply" />

                        {/* Map markers from dataset */}
                        {floodPoints.map((point, index) => {
                            // Calculate position based on Tamil Nadu map bounding box 
                            const top = ((13.52 - point.TN_Y) / (13.52 - 8.07)) * 100;
                            const left = ((point.TN_X - 76.05) / (80.34 - 76.05)) * 100;

                            let colorClass = 'bg-primary';
                            let warningLevel = 'Moderate Risk';
                            if (point.SUSCEP === 'Very_High') { colorClass = 'bg-alert'; warningLevel = 'Very High Risk'; }
                            else if (point.SUSCEP === 'High') { colorClass = 'bg-orange-500 text-orange-600'; warningLevel = 'High Risk'; }
                            else if (point.SUSCEP === 'Moderate') { colorClass = 'bg-warning'; warningLevel = 'Moderate Risk'; }
                            else if (point.SUSCEP === 'Low') { colorClass = 'bg-green-500 text-green-600'; warningLevel = 'Low Risk'; }
                            else if (point.SUSCEP === 'Very_Low') { colorClass = 'bg-success'; warningLevel = 'Very Low Risk'; }

                            // Make sure points don't go outside the map
                            if (top < 0 || top > 100 || left < 0 || left > 100) return null;

                            return (
                                <div key={index} className={`absolute flex flex-col items-center justify-center transition-all duration-1000 ${isPinging && point.SUSCEP === 'Very_High' ? 'scale-110' : 'scale-100'} cursor-pointer hover:z-30`} style={{ top: `${top}%`, left: `${left}%` }}>
                                    {point.SUSCEP === 'Very_High' && <div className={`w-3 h-3 rounded-full ${colorClass} animate-ping absolute`} />}
                                    <div className={`w-3 h-3 rounded-full ${colorClass} border border-white relative z-10 shadow-lg`} />
                                    <div className="opacity-0 group-hover:opacity-100 absolute bottom-full mb-2 bg-white/95 backdrop-blur-sm px-3 py-2 rounded-lg shadow-xl border border-gray-100 whitespace-nowrap z-20 transition-opacity duration-200 pointer-events-none">
                                        <div className="font-extrabold mb-1 border-b border-gray-100 pb-1 text-xs" style={{ color: colorClass === 'bg-alert' ? '#dc2626' : colorClass.includes('orange') ? '#ea580c' : colorClass === 'bg-warning' ? '#ca8a04' : colorClass.includes('green') ? '#16a34a' : '#059669' }}>
                                            {warningLevel}
                                        </div>
                                        <div className="font-medium text-[10px] text-gray-500">Drainage: {point.Drainage.toFixed(1)}</div>
                                        <div className="font-medium text-[10px] text-gray-500">Slope: {point.Slope.toFixed(1)}°</div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Level Chart & Events */}
                <div className="space-y-6">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-gray-900 flex items-center gap-2">
                                <Activity size={18} className="text-primary" /> River Level (Noyyal)
                            </h3>
                            <span className={`text-[10px] font-bold px-2 py-1 rounded bg-blue-50 text-primary uppercase tracking-wider ${isPinging ? 'opacity-100' : 'opacity-50'} transition-opacity`}>
                                Live Data Feed
                            </span>
                        </div>
                        <div className="h-48 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <ChartLogo data={riverData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                    <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#6b7280' }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#6b7280' }} domain={['dataMin - 1', 'dataMax + 1']} />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="level"
                                        stroke="#1E3A8A"
                                        strokeWidth={3}
                                        dot={{ r: 3, fill: '#1E3A8A', strokeWidth: 2, stroke: '#fff' }}
                                        activeDot={{ r: 6, strokeWidth: 0, fill: '#1E3A8A' }}
                                        isAnimationActive={false} // Disable default animation for instant real-time updates
                                    />
                                </ChartLogo>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                            <h3 className="font-bold text-gray-900">Recent Activity Stream</h3>
                            {isPinging && <span className="w-2 h-2 rounded-full bg-primary animate-ping" />}
                        </div>
                        <div className="divide-y divide-gray-100 relative">
                            {/* Visual effect for fresh items */}
                            <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-transparent transition-opacity duration-1000 ${isPinging ? 'opacity-100' : 'opacity-0'}`} />

                            {activities.map((activity, i) => (
                                <div key={i} className="p-4 flex gap-3 hover:bg-gray-50 transition cursor-pointer group">
                                    <div className={`mt-0.5 w-2 h-2 rounded-full shrink-0 group-hover:scale-150 transition-transform ${activity.type === 'alert' ? 'bg-alert shadow-[0_0_5px_rgba(220,38,38,0.5)]' :
                                        activity.type === 'warning' ? 'bg-warning' : 'bg-primary'
                                        }`} />
                                    <div className="w-full">
                                        <div className="flex justify-between items-start">
                                            <h4 className="text-sm font-semibold text-gray-900 leading-tight">{activity.title}</h4>
                                            <span className="text-xs text-gray-400 whitespace-nowrap ml-2">{activity.time}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="p-3 bg-gray-50 border-t border-gray-100 text-center">
                            <button className="text-sm text-primary font-semibold hover:underline">View All Broadcasts Logs</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
