import { useState } from 'react';
import { BrainCircuit, TrendingUp, Settings2, DownloadCloud, Sparkles, Loader2 } from 'lucide-react';
// @ts-ignore
import Bytez from "bytez.js";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

const generatePredictionData = () => {
    const data = [];
    let currentLevel = 12.0;
    for (let i = 0; i < 14; i++) {
        const historical = i < 7 ? currentLevel + (Math.random() - 0.5) * 2 : null;
        let predicted = null;
        let lowerBound = null;
        let upperBound = null;

        if (i >= 6) {
            if (i === 6) {
                predicted = currentLevel; // Match last historical point roughly
            } else {
                currentLevel += (Math.random() * 1.5) - 0.2; // Trending up
                predicted = currentLevel;
            }
            lowerBound = predicted - (i - 6) * 0.5;
            upperBound = predicted + (i - 6) * 0.8;
        }

        data.push({
            day: `Day ${i - 7}`,
            historical: historical ? Number(historical.toFixed(1)) : null,
            predicted: predicted ? Number(predicted.toFixed(1)) : null,
            range: lowerBound && upperBound ? [Number(lowerBound.toFixed(1)), Number(upperBound.toFixed(1))] : null
        });
    }
    return data;
};

const Predictions = () => {
    const [data] = useState(generatePredictionData());
    const [model, setModel] = useState('Ensemble v4.2');
    const [isGenerating, setIsGenerating] = useState(false);
    const [aiInsight, setAiInsight] = useState("The model indicates a high probability of exceeding flood stage within 72 hours. Recommended action: Prepare Evacuation Routes.");

    const handleGenerateInsight = async () => {
        setIsGenerating(true);
        try {
            const key = "your-free-key";
            const sdk = new Bytez(key);
            const bytezModel = sdk.model("ski20/climate-ft");

            const prompt = "Analyze this flood risk data: The river level is currently 12.0 ft, predicting 18.5 ft in 7 days. Heavy Precipitation Expected. Suggest preparations briefly.";
            const { error, output } = await bytezModel.run(prompt);

            if (error) {
                setAiInsight("Error generating analysis: " + String(error));
            } else {
                console.log("Model Output:", output);
                let text = typeof output === 'string' ? output : JSON.stringify(output);
                if (Array.isArray(output) && output.length > 0 && output[0]?.generated_text) {
                    text = output[0].generated_text;
                } else if (output?.generated_text) {
                    text = output.generated_text;
                } else if (Array.isArray(output) && typeof output[0] === 'string') {
                    text = output[0];
                }

                // Remove prompt echo if model duplicates it
                if (text.startsWith(prompt)) {
                    text = text.substring(prompt.length).trim();
                }

                setAiInsight(text);
            }
        } catch (err) {
            console.error(err);
            setAiInsight("Failed to connect to Bytez AI service.");
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-primary tracking-tight">AI Predictions</h1>
                    <p className="text-secondary">Machine learning forecasts for the next 7 days</p>
                </div>
                <div className="flex gap-2">
                    <select
                        value={model}
                        onChange={(e) => setModel(e.target.value)}
                        className="bg-white border border-gray-200 text-sm font-semibold text-gray-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary outline-none"
                    >
                        <option value="Ensemble v4.2">Model: Ensemble v4.2 (Default)</option>
                        <option value="LSTM Deep Net">Model: LSTM Deep Net</option>
                        <option value="Historical Pattern Matching">Model: Historical Pattern Matching</option>
                    </select>
                    <button className="bg-white border border-gray-200 p-2 rounded-lg hover:bg-gray-50 flex items-center justify-center text-gray-600">
                        <Settings2 size={20} />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-3 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4">
                        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                            <TrendingUp className="text-primary" size={20} /> Projected River Levels (Location: Sensor Network Alpha)
                        </h3>
                        <div className="flex gap-4 text-sm font-medium">
                            <span className="flex items-center gap-1"><div className="w-3 h-3 bg-gray-400 rounded-full" /> Historical</span>
                            <span className="flex items-center gap-1"><div className="w-3 h-3 bg-blue-600 rounded-full" /> AI Prediction</span>
                            <span className="flex items-center gap-1"><div className="w-3 h-3 bg-blue-100 border border-blue-400 rounded max-w-full" /> Confidence Interval (95%)</span>
                        </div>
                    </div>

                    <div className="h-[400px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} domain={['auto', 'auto']} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                    labelStyle={{ fontWeight: 'bold', color: '#111827' }}
                                />

                                {/* Reference Line for Flood Stage */}
                                <ReferenceLine y={18.5} stroke="#DC2626" strokeDasharray="3 3" label={{ position: 'top', value: 'Flood Stage (18.5 ft)', fill: '#DC2626', fontSize: 12, fontWeight: 'bold' }} />

                                {/* Confidence Interval Area */}
                                <Area type="monotone" dataKey="range" stroke="none" fill="#DBEAFE" fillOpacity={0.6} />

                                {/* Historical Line */}
                                <Area type="monotone" dataKey="historical" stroke="#9CA3AF" strokeWidth={3} fillOpacity={0} />

                                {/* Predicted Line */}
                                <Area type="monotone" dataKey="predicted" stroke="#2563EB" strokeWidth={3} fillOpacity={0} activeDot={{ r: 6 }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-gradient-to-br from-primary to-blue-900 rounded-xl shadow-md p-6 text-white overflow-hidden relative">
                        <BrainCircuit className="absolute top-0 right-0 -mr-4 -mt-4 text-white/10" size={120} />
                        <div className="flex justify-between items-start mb-4 relative z-10">
                            <div>
                                <h3 className="text-xl font-black mb-1">AI Climate Insight</h3>
                                <span className="text-xs font-bold bg-white/20 px-2 py-0.5 rounded text-blue-100">ski20/climate-ft</span>
                            </div>
                            <button
                                onClick={handleGenerateInsight}
                                disabled={isGenerating}
                                className="bg-white/20 hover:bg-white/30 p-2.5 rounded-lg backdrop-blur-sm transition z-10 disabled:opacity-50 flex items-center gap-2"
                                title="Run Climate Model Analysis"
                            >
                                {isGenerating ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
                            </button>
                        </div>

                        <div className="text-blue-100 text-sm relative z-10 min-h-[100px] bg-black/20 rounded-lg p-4 font-medium leading-relaxed border border-white/10">
                            {isGenerating ? (
                                <span className="flex items-center gap-2 animate-pulse text-white"><Loader2 size={16} className="animate-spin" /> Querying Bytez API...</span>
                            ) : (
                                <p>{aiInsight}</p>
                            )}
                        </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Contributing Factors</h3>
                        <ul className="space-y-3">
                            {[
                                { factor: 'Heavy Precipitation Expected', weight: 'High' },
                                { factor: 'Saturated Soil Conditions', weight: 'High' },
                                { factor: 'Upstream Dam Release', weight: 'Medium' },
                                { factor: 'Tidal Swell (Coastal)', weight: 'Low' },
                            ].map((item, i) => (
                                <li key={i} className="flex justify-between items-start gap-3">
                                    <div className="flex items-start gap-2">
                                        <span className="text-sm font-black text-gray-300 w-4">{i + 1}.</span>
                                        <span className="text-sm font-medium text-gray-700 leading-tight pt-0.5">{item.factor}</span>
                                    </div>
                                    <span className={`shrink-0 whitespace-nowrap text-xs font-bold px-2.5 py-1 rounded-full ${item.weight === 'High' ? 'bg-red-100 text-red-700' :
                                        item.weight === 'Medium' ? 'bg-orange-100 text-orange-700' :
                                            'bg-gray-100 text-gray-700'
                                        }`}>{item.weight} Impact</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <button className="w-full bg-white border border-gray-200 hover:bg-gray-50 hover:border-primary text-gray-700 hover:text-primary font-bold py-3 px-4 rounded-xl transition flex justify-center items-center gap-2 shadow-sm">
                        <DownloadCloud size={20} /> Export Model Report
                    </button>
                </div>
            </div>
        </div>
    );
};
export default Predictions;
