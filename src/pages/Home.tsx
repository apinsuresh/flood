import { Link } from 'react-router-dom';
import { ShieldAlert, CloudRain, Activity, ArrowRight, ShieldCheck } from 'lucide-react';

const Home = () => {
    return (
        <div className="min-h-screen bg-background flex flex-col font-sans">
            <header className="bg-white shadow-sm sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center gap-2">
                            <ShieldAlert className="text-primary" size={32} />
                            <span className="font-bold text-2xl text-primary tracking-tight">FloodMatrix</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <Link to="/login" className="text-gray-600 hover:text-primary font-medium transition-colors">
                                Sign In
                            </Link>
                            <Link to="/register" className="btn-primary">
                                Get Started
                            </Link>
                        </div>
                    </div>
                </div>
            </header>

            <main className="flex-1">
                {/* Active Alert Banner */}
                <div className="bg-alert/10 border-l-4 border-alert p-4 animate-pulse">
                    <div className="max-w-7xl mx-auto flex items-center justify-between">
                        <div className="flex items-center">
                            <ShieldAlert className="text-alert mr-3" size={24} />
                            <div>
                                <p className="text-alert font-bold text-sm sm:text-base">ACTIVE WATCH: Moderate Flood Risk in Downtown Area</p>
                                <p className="text-red-700 text-xs sm:text-sm">Expected rainfall: 4.5 inches over next 24 hours.</p>
                            </div>
                        </div>
                        <Link to="/alerts" className="text-alert font-semibold text-sm hover:underline">
                            View Details &rarr;
                        </Link>
                    </div>
                </div>

                {/* Hero Section */}
                <div className="relative overflow-hidden bg-primary text-white">
                    <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1547683905-f30e6114eb79?auto=format&fit=crop&q=80')] bg-cover bg-center" />
                    <div className="absolute inset-0 bg-gradient-to-r from-primary to-blue-900/90 z-0" />

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20 lg:py-32">
                        <div className="max-w-3xl">
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 leading-tight drop-shadow-md">
                                Intelligent Flood Prediction & Resilience
                            </h1>
                            <p className="text-lg sm:text-xl text-blue-100 mb-10 font-medium max-w-2xl drop-shadow">
                                Empowering communities with AI-driven early warnings, real-time monitoring, and comprehensive emergency management tools to stay one step ahead of disasters.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link to="/dashboard" className="bg-white text-primary hover:bg-gray-50 px-8 py-3 rounded-full font-bold text-lg text-center transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2">
                                    Access Dashboard <ArrowRight size={20} />
                                </Link>
                                <Link to="/community" className="bg-blue-800/50 backdrop-blur-md text-white border border-blue-400 hover:bg-blue-800/70 px-8 py-3 rounded-full font-bold text-lg text-center transition-all flex items-center justify-center">
                                    Community Hub
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Stats & Features */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20 pb-20">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 flex flex-col items-center text-center transform hover:-translate-y-1 transition-transform">
                            <div className="w-16 h-16 bg-blue-50 text-primary rounded-full flex items-center justify-center mb-4">
                                <Activity size={32} />
                            </div>
                            <h3 className="font-bold text-xl text-gray-900 mb-2">Real-Time Monitoring</h3>
                            <p className="text-gray-600">Live water levels, rainfall data, and sensor readings integrated instantly.</p>
                        </div>

                        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 flex flex-col items-center text-center transform hover:-translate-y-1 transition-transform">
                            <div className="w-16 h-16 bg-green-50 text-success rounded-full flex items-center justify-center mb-4">
                                <ShieldCheck size={32} />
                            </div>
                            <h3 className="font-bold text-xl text-gray-900 mb-2">AI-Powered Predictions</h3>
                            <p className="text-gray-600">Machine learning models that anticipate flood risks before they happen.</p>
                        </div>

                        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 flex flex-col items-center text-center transform hover:-translate-y-1 transition-transform">
                            <div className="w-16 h-16 bg-orange-50 text-warning rounded-full flex items-center justify-center mb-4">
                                <CloudRain size={32} />
                            </div>
                            <h3 className="font-bold text-xl text-gray-900 mb-2">Weather Integration</h3>
                            <p className="text-gray-600">Live feeds and meteorological forecasting for hyper-local accuracy.</p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Home;
