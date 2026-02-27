import { useNavigate } from 'react-router-dom';
import { EyeOff, Eye } from 'lucide-react';
import { useState } from 'react';

const Login = () => {
    const [email, setEmail] = useState('admin');
    const [password, setPassword] = useState('...');
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate login
        navigate('/dashboard');
    };

    return (
        <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[url('/login-bg.jpg')] bg-cover bg-center relative">
            <div className="absolute inset-0 bg-black/40 flex flex-col pt-10" />

            <div className="max-w-[480px] w-full bg-white p-10 rounded-2xl shadow-2xl relative z-10">
                <div className="text-center mb-8">
                    <h2 className="text-4xl font-extrabold text-[#0B1B32] tracking-tight">
                        Welcome back
                    </h2>
                    <p className="mt-3 text-[#64748b]">
                        Sign in to continue
                    </p>
                </div>

                <form className="space-y-6" onSubmit={handleLogin}>
                    <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-[#1E293B] mb-2">
                            Email
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="text"
                            required
                            className="appearance-none rounded-lg block w-full px-4 py-3 border border-transparent bg-[#EFF4FF] text-[#1E293B] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#2A8280] focus:bg-white transition"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-sm font-semibold text-[#1E293B] mb-2">
                            Password
                        </label>
                        <div className="relative">
                            <input
                                id="password"
                                name="password"
                                type={showPassword ? 'text' : 'password'}
                                required
                                className="appearance-none rounded-lg block w-full px-4 py-3 border border-transparent bg-[#EFF4FF] text-[#1E293B] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#2A8280] focus:bg-white transition"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#94A3B8] hover:text-gray-600"
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full mt-2 flex justify-center py-3.5 px-4 border border-transparent text-sm font-bold rounded-lg text-white bg-[#308A88] hover:bg-[#25706E] shadow-lg shadow-[#308A88]/30 transition-all active:scale-[0.98]"
                    >
                        Sign In
                    </button>
                </form>

                <div className="text-center mt-8">
                    <p className="text-sm text-[#64748b]">
                        Demo: Use any email & password
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
