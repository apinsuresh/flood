import { useState } from 'react';
import { Camera, MapPin, Send, MessageSquare, Flame, CheckCircle2, ShieldQuestion, Phone } from 'lucide-react';

const Community = () => {
    const [reportText, setReportText] = useState('');

    const [posts, setPosts] = useState([
        { id: 1, user: 'Sarah J.', time: '10 mins ago', content: 'Water is starting to pool heavily at the intersection of Cross Cut Road and 100 Ft Road. Cars are having trouble passing.', img: 'https://images.unsplash.com/photo-1547683905-f30e6114eb79?auto=format&fit=crop&q=80&w=400', verified: true },
        { id: 2, user: 'Mark T.', time: '1 hour ago', content: 'The sandbag station at the community center is almost out! We need a refill truck ASAP.', verified: false },
        { id: 3, user: 'City Official', time: '2 hours ago', content: 'Reminder: The RS Puram High School shelter is now full. Please route all remaining evacuations to Town Hall Community Center.', admin: true, verified: true },
    ]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!reportText.trim()) return;

        setPosts([
            { id: Date.now(), user: 'You', time: 'Just now', content: reportText, verified: false, img: '' },
            ...posts
        ]);
        setReportText('');
    };

    return (
        <div className="space-y-6">
            <div className="bg-gradient-to-r from-primary to-blue-900 rounded-2xl shadow-lg p-8 text-white mb-8">
                <h1 className="text-3xl font-black mb-2 tracking-tight">Community Hub</h1>
                <p className="text-blue-100 max-w-2xl text-lg">Share real-time updates, report localized flooding, and stay connected with your neighbors during extreme weather events.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Feed */}
                <div className="lg:col-span-2 space-y-6">

                    {/* Create Post */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
                        <form onSubmit={handleSubmit}>
                            <textarea
                                value={reportText}
                                onChange={(e) => setReportText(e.target.value)}
                                placeholder="Share a real-time update or report localized flooding..."
                                className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-primary/50 focus:ring-2 focus:ring-primary/20 rounded-xl p-4 text-sm resize-none outline-none transition-all placeholder-gray-400 font-medium"
                                rows={3}
                            />
                            <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-100">
                                <div className="flex gap-2">
                                    <button type="button" className="p-2 text-gray-500 hover:text-primary hover:bg-blue-50 rounded-lg transition" title="Add Photo">
                                        <Camera size={20} />
                                    </button>
                                    <button type="button" className="p-2 text-gray-500 hover:text-primary hover:bg-blue-50 rounded-lg transition" title="Add Location">
                                        <MapPin size={20} />
                                    </button>
                                </div>
                                <button type="submit" disabled={!reportText.trim()} className={`font-bold py-2 px-6 rounded-lg transition flex items-center gap-2 ${reportText.trim() ? 'bg-primary text-white hover:bg-blue-800' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}>
                                    Post Update <Send size={16} />
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Feed */}
                    <div className="space-y-4">
                        <div className="flex justify-between items-center px-2">
                            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2"><Flame className="text-orange-500" size={20} /> Trending in Your Area</h2>
                            <span className="text-sm font-semibold text-primary cursor-pointer hover:underline">Sort by: Recent</span>
                        </div>

                        {posts.map((post) => (
                            <div key={post.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:border-blue-100 transition">
                                <div className="flex justify-between items-start mb-3">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white shadow-inner ${post.admin ? 'bg-alert' : 'bg-primary'}`}>
                                            {post.user.charAt(0)}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900 flex items-center gap-1">
                                                {post.user}
                                                {post.admin && <span className="text-[10px] bg-alert/10 text-alert px-2 py-0.5 rounded-full uppercase tracking-wider ml-1">Official</span>}
                                            </h4>
                                            <p className="text-xs text-gray-500 font-medium">{post.time} • Near Gandhipuram</p>
                                        </div>
                                    </div>
                                    {post.verified ? (
                                        <span className="flex items-center gap-1 text-xs font-bold text-success bg-success/10 px-2 py-1 rounded border border-success/20">
                                            <CheckCircle2 size={12} /> Verified
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-1 text-xs font-bold text-orange-600 bg-orange-100 px-2 py-1 rounded border border-orange-200">
                                            <ShieldQuestion size={12} /> Unverified
                                        </span>
                                    )}
                                </div>
                                <p className={`text-gray-800 font-medium ${post.admin ? 'text-lg' : 'text-base'}`}>{post.content}</p>

                                {post.img && (
                                    <div className="mt-4 rounded-xl overflow-hidden border border-gray-100 shadow-sm max-h-64 relative">
                                        <img src={post.img} alt="Reported flooded area" className="w-full object-cover" />
                                    </div>
                                )}

                                <div className="flex gap-4 mt-4 pt-4 border-t border-gray-50 text-sm font-semibold text-gray-500">
                                    <button className="flex items-center gap-1.5 hover:text-primary transition"><MessageSquare size={16} /> Reply</button>
                                    <button className="flex items-center gap-1.5 hover:text-success transition"><CheckCircle2 size={16} /> Confirm (42)</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-24 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1.5 bg-success" />
                        <h2 className="text-xl font-bold mb-4 text-gray-900">Preparedness Guides</h2>
                        <div className="space-y-3">
                            {[
                                { title: 'Create an Evacuation Plan', time: '5 min read' },
                                { title: 'Build an Emergency Kit', time: '3 min read' },
                                { title: 'How to safely place sandbags', time: '4 min video' },
                                { title: 'Flood insurance FAQ', time: '10 min read' }
                            ].map((guide, i) => (
                                <button key={i} className="w-full text-left p-4 rounded-xl hover:bg-blue-50 border border-gray-100 hover:border-blue-200 transition bg-white shadow-sm flex flex-col gap-1 group">
                                    <span className="text-sm font-bold text-primary group-hover:text-blue-800 transition">{guide.title}</span>
                                    <span className="text-xs text-gray-500 font-medium">{guide.time}</span>
                                </button>
                            ))}
                        </div>
                        <button className="w-full mt-4 py-3 bg-gray-50 hover:bg-gray-100 text-gray-700 font-bold text-sm rounded-xl transition border border-gray-200">
                            Browse all resources
                        </button>
                    </div>

                    <div className="bg-alert/5 rounded-xl border border-alert/20 p-6 flex flex-col items-center text-center">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-alert shadow-sm border border-alert/10 mb-3">
                            <Phone size={24} />
                        </div>
                        <h3 className="font-bold text-lg text-gray-900 mb-1">Emergency Contacts</h3>
                        <p className="text-sm text-gray-600 font-medium mb-4">Immediate life-threatening emergencies map directly to rapid response.</p>
                        <button className="w-full bg-alert hover:bg-red-700 text-white font-bold py-3 px-4 rounded-xl transition shadow-md">
                            Call 911 Direct
                        </button>
                        <button className="w-full bg-white hover:bg-gray-50 text-alert border border-alert/30 font-bold py-3 px-4 rounded-xl transition mt-2">
                            Local Non-Emergency
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Community;
