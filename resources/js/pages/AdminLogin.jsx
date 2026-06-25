import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { KeyRound, Mail, Lock, Activity, AlertCircle } from 'lucide-react';

export default function AdminLogin() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [settings, setSettings] = useState({});
    const navigate = useNavigate();

    // Check if already authenticated and load settings
    useEffect(() => {
        document.title = "Admin Login — Best Health Diagnostic";
        const initLogin = async () => {
            try {
                const settingsRes = await axios.get('/api/settings');
                setSettings(settingsRes.data);
            } catch (err) {
                // Ignore
            }
            try {
                const res = await axios.get('/api/admin/me');
                if (res.data.authenticated) {
                    navigate('/admin/dashboard');
                }
            } catch (err) {
                // Ignore auth error, just stay on login
            }
        };
        initLogin();
    }, [navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrors({});

        try {
            const res = await axios.post('/api/admin/login', { email, password });
            if (res.data.success) {
                navigate('/admin/dashboard');
            }
        } catch (err) {
            if (err.response && err.response.status === 422) {
                setErrors(err.response.data.errors || {});
            } else {
                setErrors({ general: 'Connection failed. Please check your network and try again.' });
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="grad-bg min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-md space-y-6">
                
                {/* Logo and Titles */}
                <div className="text-center space-y-2.5">
                    <div className="flex items-center justify-center">
                        <img src={settings.site_logo || "/assets/best-logo.png"} alt="Health Diagnostic BEST Logo" className="h-12 w-auto object-contain" />
                    </div>
                    <h2 className="font-outfit font-extrabold text-2xl text-slate-950">Administrative Portal</h2>
                    <p className="text-slate-500 text-sm">Sign in to manage services, gallery, directors, and website content.</p>
                </div>

                {/* Login Card */}
                <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl space-y-6">
                    {errors.general && (
                        <div className="bg-rose-50 text-rose-600 text-xs p-4 rounded-xl border border-rose-100 flex items-start gap-2.5">
                            <AlertCircle className="w-5 h-5 shrink-0" />
                            <span>{errors.general}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Email */}
                        <div>
                            <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="admin@best.com"
                                    className={`w-full bg-slate-50 border ${
                                        errors.email ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-blue-100'
                                    } focus:border-blue-500 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-4 transition-all`}
                                />
                            </div>
                            {errors.email && <p className="text-rose-500 text-xs mt-1">{errors.email[0]}</p>}
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">Secret Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold tracking-wide text-sm py-3.5 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:pointer-events-none pt-4"
                        >
                            <KeyRound className="w-4 h-4 text-blue-400" />
                            <span>{loading ? 'Signing you in...' : 'Access Admin Dashboard'}</span>
                        </button>
                    </form>
                </div>
                
                {/* Back Link */}
                <div className="text-center">
                    <Link to="/" className="text-xs text-slate-500 hover:text-slate-950 font-semibold transition-colors">
                        ← Back to Patient Homepage
                    </Link>
                </div>
            </div>
        </div>
    );
}
