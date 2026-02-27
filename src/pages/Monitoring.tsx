import { useState, useEffect } from 'react';
import { Filter, Search, Download, MapPin, Activity, Droplets, Battery, Wifi, Thermometer, Wind } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

type SensorType = 'Water Level' | 'Precipitation' | 'Flow Rate';

interface SensorInfo {
    id: string;
    name: string;
    type: SensorType;
    location: string;
    status: 'Online' | 'Offline' | 'Warning';
    currentValue: number;
    unit: string;
    trend: 'up' | 'down' | 'stable';
    batteryLevel: number;
    signalStrength: number;
}

const generateInitialHistory = (baseValue: number, volatility: number) => {
    const data = [];
    const now = new Date();
    for (let i = 20; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 60000); // last 20 minutes
        data.push({
            time: `${time.getHours().toString().padStart(2, '0')}:${time.getMinutes().toString().padStart(2, '0')}`,
            value: Number((baseValue + (Math.random() * volatility - volatility / 2)).toFixed(2))
        });
    }
    return data;
};

const INITIAL_SENSORS: SensorInfo[] = [
    { id: 'WL-001', name: 'Noyyal River Bridge', type: 'Water Level', location: 'Singanallur', status: 'Online', currentValue: 12.4, unit: 'ft', trend: 'stable', batteryLevel: 92, signalStrength: 98 },
    { id: 'WL-002', name: 'Bhavani Sagar Dam', type: 'Water Level', location: 'Erode District', status: 'Warning', currentValue: 18.1, unit: 'ft', trend: 'up', batteryLevel: 85, signalStrength: 65 },
    { id: 'WL-003', name: 'Cauvery Delta', type: 'Water Level', location: 'Thanjavur', status: 'Online', currentValue: 4.2, unit: 'ft', trend: 'down', batteryLevel: 45, signalStrength: 80 },
    { id: 'PR-001', name: 'Coimbatore Rain Gauge', type: 'Precipitation', location: 'Tidel Park', status: 'Online', currentValue: 1.2, unit: 'in/hr', trend: 'up', batteryLevel: 99, signalStrength: 100 },
    { id: 'FR-001', name: 'Mettur Canal Phase 1', type: 'Flow Rate', location: 'Salem', status: 'Offline', currentValue: 0, unit: 'cfs', trend: 'stable', batteryLevel: 0, signalStrength: 0 },
];

const Monitoring = () => {
    const [sensors, setSensors] = useState<SensorInfo[]>(INITIAL_SENSORS);
    const [selectedSensor, setSelectedSensor] = useState<SensorInfo>(INITIAL_SENSORS[0]);
    const [searchQuery, setSearchQuery] = useState('');
    const [historyData, setHistoryData] = useState<{ time: string, value: number }[]>([]);
    const [isPinging, setIsPinging] = useState(false);

    // Initialize history when sensor changes
    useEffect(() => {
        let volatility = 0.5;
        if (selectedSensor.type === 'Precipitation') volatility = 0.2;
        if (selectedSensor.type === 'Flow Rate') volatility = 50;

        setHistoryData(generateInitialHistory(selectedSensor.currentValue, volatility));
    }, [selectedSensor.id, selectedSensor.type]); // Intentionally omitting currentValue to avoid resets

    // Real-time update simulation
    useEffect(() => {
        const interval = setInterval(() => {
            setIsPinging(true);
            setTimeout(() => setIsPinging(false), 300);

            setSensors(prevSensors => prevSensors.map(sensor => {
                if (sensor.status === 'Offline') return sensor;

                const volatility = sensor.type === 'Precipitation' ? 0.05 : (sensor.type === 'Flow Rate' ? 10 : 0.2);
                const change = (Math.random() * volatility) - (volatility / 2);
                const newValue = Math.max(0, sensor.currentValue + change);

                // Force warning limits based on fake specific conditions for visual engagement
                let status = sensor.status;
                let trend = sensor.trend;
                if (change > (volatility / 4)) trend = 'up';
                else if (change < -(volatility / 4)) trend = 'down';
                else trend = 'stable';

                if (sensor.type === 'Water Level' && newValue > 17) status = 'Warning';
                else if (sensor.type === 'Water Level' && newValue <= 17) status = 'Online';

                return {
                    ...sensor,
                    currentValue: Number(newValue.toFixed(2)),
                    trend: trend as SensorInfo['trend'],
                    status: status as SensorInfo['status']
                };
            }));

            // Update selected sensor history graph
            setHistoryData(prev => {
                // Find the newly calculated value for the selected sensor to keep them perfectly synced
                // Find the newly calculated value for the selected sensor to keep them perfectly synced
                // if the effect closure uses an old `sensors` reference, we fallback to a random change matching logic

                let nextValue = selectedSensor.currentValue;
                if (selectedSensor.status !== 'Offline') {
                    const v = selectedSensor.type === 'Precipitation' ? 0.05 : (selectedSensor.type === 'Flow Rate' ? 10 : 0.2);
                    nextValue = Math.max(0, prev[prev.length - 1].value + ((Math.random() * v) - (v / 2)));
                }

                const now = new Date();
                const newPoint = {
                    time: `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`,
                    value: Number(nextValue.toFixed(2))
                };
                return [...prev, newPoint].slice(-20);
            });

        }, 2000);

        return () => clearInterval(interval);
    }, [selectedSensor]);

    // Sync selected sensor with the live array
    useEffect(() => {
        const updated = sensors.find(s => s.id === selectedSensor.id);
        if (updated && updated.currentValue !== selectedSensor.currentValue) {
            setSelectedSensor(updated);
        }
    }, [sensors, selectedSensor.id, selectedSensor.currentValue]);


    const getStatusColor = (status: string) => {
        if (status === 'Online') return 'bg-success text-white';
        if (status === 'Warning') return 'bg-alert text-white animate-pulse';
        return 'bg-gray-400 text-white';
    };

    const getStatusBadge = (status: string) => {
        if (status === 'Online') return <span className="bg-green-100 text-success text-xs px-2 py-0.5 rounded border border-green-200 font-bold">Online</span>;
        if (status === 'Warning') return <span className="bg-red-100 text-alert text-xs px-2 py-0.5 rounded border border-red-200 font-bold">Warning</span>;
        return <span className="bg-gray-100 text-gray-500 text-xs px-2 py-0.5 rounded border border-gray-200 font-bold">Offline</span>;
    };

    const filteredSensors = sensors.filter(s =>
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.id.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-primary tracking-tight">Real-Time Monitoring</h1>
                    <p className="text-secondary flex items-center gap-2">
                        Track live sensor telemetry
                        {isPinging && <span className="flex h-2 w-2 relative">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
                        </span>}
                    </p>
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                    <div className="relative flex-1 sm:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search sensors..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary font-medium"
                        />
                    </div>
                    <button className="bg-white border text-gray-600 font-bold border-gray-200 p-2 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2 px-4 shadow-sm transition">
                        <Filter size={18} className="text-primary" /> Filter
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* Sidebar List */}
                <div className="lg:col-span-4 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-[700px]">
                    <div className="bg-gray-50 p-4 border-b border-gray-100 flex justify-between items-center">
                        <h3 className="font-bold text-gray-900 flex items-center gap-2"><MapPin size={18} className="text-primary" /> Sensor Network</h3>
                        <span className="text-xs bg-gray-200 text-gray-700 font-bold px-2 py-1 rounded-full">{filteredSensors.length} Nodes</span>
                    </div>
                    <div className="overflow-y-auto flex-1 p-2 space-y-2">
                        {filteredSensors.map(sensor => (
                            <div
                                key={sensor.id}
                                onClick={() => setSelectedSensor(sensor)}
                                className={`p-3 rounded-xl border-2 transition cursor-pointer flex items-center gap-3 ${selectedSensor.id === sensor.id ? 'border-primary bg-primary/5' : 'border-transparent hover:bg-gray-50 hover:border-gray-200'
                                    }`}
                            >
                                <div className={`w-3 h-3 rounded-full shrink-0 shadow-sm ${getStatusColor(sensor.status)}`} />
                                <div className="flex-1 min-w-0">
                                    <h4 className="font-bold text-gray-900 text-sm truncate">{sensor.name}</h4>
                                    <p className="text-xs text-gray-500 truncate">{sensor.id} • {sensor.type}</p>
                                </div>
                                <div className="text-right shrink-0">
                                    <div className={`font-black tracking-tight ${sensor.status === 'Warning' ? 'text-alert' : 'text-gray-900'}`}>
                                        {sensor.currentValue.toFixed(1)} <span className="text-xs font-medium text-gray-500">{sensor.unit}</span>
                                    </div>
                                    {getStatusBadge(sensor.status)}
                                </div>
                            </div>
                        ))}
                        {filteredSensors.length === 0 && (
                            <div className="text-center p-8 text-gray-500 font-medium">No sensors matching search criteria.</div>
                        )}
                    </div>
                </div>

                {/* Detailed View */}
                <div className="lg:col-span-8 flex flex-col gap-6">

                    {/* Top Metric Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col">
                            <div className="text-sm font-semibold text-gray-500 mb-1 flex items-center gap-2"><Activity size={16} className="text-primary" /> Live Reading</div>
                            <div className="flex items-baseline gap-2 mt-auto">
                                <span className={`text-4xl font-black tabular-nums transition-colors duration-300 ${isPinging && selectedSensor.status !== 'Offline' ? 'text-primary' : 'text-gray-900'}`}>{selectedSensor.currentValue.toFixed(2)}</span>
                                <span className="text-gray-500 font-bold">{selectedSensor.unit}</span>
                            </div>
                        </div>
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col justify-between">
                            <div className="text-sm font-semibold text-gray-500 mb-1 flex items-center gap-2"><Battery size={16} className="text-success" /> Power System</div>
                            <div>
                                <div className="flex justify-between items-center mb-1">
                                    <span className="text-2xl font-black text-gray-900">{selectedSensor.batteryLevel}%</span>
                                    <span className="text-xs font-bold text-success bg-green-100 px-2 py-0.5 rounded">Charging (Solar)</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-1.5">
                                    <div className={`h-1.5 rounded-full ${selectedSensor.batteryLevel > 20 ? 'bg-success' : 'bg-alert'}`} style={{ width: `${selectedSensor.batteryLevel}%` }}></div>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col justify-between">
                            <div className="text-sm font-semibold text-gray-500 mb-1 flex items-center gap-2"><Wifi size={16} className="text-blue-500" /> Telemetry Signal</div>
                            <div className="flex items-center gap-3">
                                <span className="text-2xl font-black text-gray-900">{selectedSensor.signalStrength} <span className="text-sm font-medium text-gray-500">dBm</span></span>
                                <div className="flex gap-1 items-end h-6">
                                    <div className={`w-1.5 ${selectedSensor.signalStrength > 0 ? 'bg-primary' : 'bg-gray-200'} rounded-t-sm h-2`}></div>
                                    <div className={`w-1.5 ${selectedSensor.signalStrength > 25 ? 'bg-primary' : 'bg-gray-200'} rounded-t-sm h-3`}></div>
                                    <div className={`w-1.5 ${selectedSensor.signalStrength > 50 ? 'bg-primary' : 'bg-gray-200'} rounded-t-sm h-4`}></div>
                                    <div className={`w-1.5 ${selectedSensor.signalStrength > 75 ? 'bg-primary' : 'bg-gray-200'} rounded-t-sm h-6`}></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Main Chart Card */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex-1 flex flex-col">
                        <div className="flex justify-between items-start mb-6 border-b border-gray-100 pb-4">
                            <div>
                                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                                    {selectedSensor.type === 'Water Level' ? <Droplets className="text-primary" /> : selectedSensor.type === 'Precipitation' ? <Wind className="text-blue-400" /> : <Activity className="text-purple-500" />}
                                    {selectedSensor.name}
                                </h2>
                                <p className="text-sm font-medium text-gray-500 mt-1">ID: {selectedSensor.id} • Lat/Lon: 11.0168° N, 76.9558° E</p>
                            </div>
                            <div className="flex gap-2">
                                <button className="bg-gray-50 border border-gray-200 hover:bg-gray-100 px-3 py-1.5 rounded-lg text-sm font-bold text-gray-700 transition">1H</button>
                                <button className="bg-primary text-white border border-primary px-3 py-1.5 rounded-lg text-sm font-bold shadow-sm">24H</button>
                                <button className="bg-gray-50 border border-gray-200 hover:bg-gray-100 px-3 py-1.5 rounded-lg text-sm font-bold text-gray-700 transition">7D</button>
                                <button className="bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 p-1.5 rounded-lg ml-2"><Download size={18} /></button>
                            </div>
                        </div>

                        <div className="flex-1 w-full min-h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={historyData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor={selectedSensor.status === 'Warning' ? '#DC2626' : '#1E3A8A'} stopOpacity={0.3} />
                                            <stop offset="95%" stopColor={selectedSensor.status === 'Warning' ? '#DC2626' : '#1E3A8A'} stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                    <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#6b7280' }} dy={10} minTickGap={30} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#6b7280' }} domain={['auto', 'auto']} />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                        labelStyle={{ fontWeight: 'bold' }}
                                        itemStyle={{ fontWeight: 'bold', color: selectedSensor.status === 'Warning' ? '#DC2626' : '#1E3A8A' }}
                                        formatter={(value: any) => [`${Number(value).toFixed(2)} ${selectedSensor.unit}`, selectedSensor.type]}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="value"
                                        stroke={selectedSensor.status === 'Warning' ? '#DC2626' : '#1E3A8A'}
                                        strokeWidth={3}
                                        fillOpacity={1}
                                        fill="url(#colorValue)"
                                        isAnimationActive={false}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="mt-6 flex gap-4 text-xs font-bold text-gray-500 border-t border-gray-100 pt-4">
                            <span><Thermometer size={14} className="inline mr-1" /> Ambient Temp: 72°F</span>
                            <span>Last Calibration: 2 Days Ago</span>
                            <span>Firmware: v2.4.1</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Monitoring;
