import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
    Activity,
    LogOut,
    LayoutDashboard,
    Settings,
    FileText,
    Image as ImageIcon,
    Plus,
    PlusCircle,
    Trash2,
    Check,
    X,
    Upload,
    Phone,
    MapPin,
    Mail,
    Users,
} from 'lucide-react';

export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState('overview');
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    // Data states
    const [overview, setOverview] = useState(null);
    const [siteSettings, setSiteSettings] = useState({});
    const [services, setServices] = useState([]);
    const [gallery, setGallery] = useState([]);
    const [directors, setDirectors] = useState([]);
    const [users, setUsers] = useState([]);

    // Action Form states
    const [serviceForm, setServiceForm] = useState({ id: '', title: '', description: '', icon: 'activity', category: 'Haematology', price: '', is_active: true });
    const [isEditingService, setIsEditingService] = useState(false);
    
    const [galleryFile, setGalleryFile] = useState(null);
    const [galleryTitle, setGalleryTitle] = useState('');
    const [galleryCategory, setGalleryCategory] = useState('Labs');

    const [directorForm, setDirectorForm] = useState({ id: '', name: '', designation: '', sort_order: 0, is_active: true });
    const [directorFile, setDirectorFile] = useState(null);
    const [isEditingDirector, setIsEditingDirector] = useState(false);

    const [logoFile, setLogoFile] = useState(null);
    const [notif, setNotif] = useState({ message: '', type: '' });

    const [userForm, setUserForm] = useState({ id: '', name: '', email: '', password: '', password_confirmation: '' });
    const [isEditingUser, setIsEditingUser] = useState(false);
    const [userFormErrors, setUserFormErrors] = useState({});

    // Validate authentication
    useEffect(() => {
        document.title = "Admin Dashboard — Best Health Diagnostic";
        const checkAuth = async () => {
            try {
                const res = await axios.get('/api/admin/me');
                if (!res.data.authenticated) {
                    navigate('/admin/login');
                    return;
                }
                setUser(res.data.user);
                loadDashboardData();
            } catch (err) {
                navigate('/admin/login');
            }
        };
        checkAuth();
    }, [navigate]);

    const loadDashboardData = async () => {
        setLoading(true);
        try {
            const [ovRes, setRes, serRes, galRes, dirRes, usrRes] = await Promise.all([
                axios.get('/api/admin/overview'),
                axios.get('/api/settings'),
                axios.get('/api/admin/services'),
                axios.get('/api/admin/gallery'),
                axios.get('/api/admin/directors'),
                axios.get('/api/admin/users'),
            ]);
            setOverview(ovRes.data);
            setSiteSettings(setRes.data);
            setServices(serRes.data);
            setGallery(galRes.data);
            setDirectors(dirRes.data);
            setUsers(usrRes.data);
        } catch (err) {
            triggerNotification('Failed to load dashboard data. Check connection.', 'error');
        } finally {
            setLoading(false);
        }
    };

    const triggerNotification = (message, type = 'success') => {
        setNotif({ message, type });
        setTimeout(() => setNotif({ message: '', type: '' }), 4000);
    };

    const handleLogout = async () => {
        try {
            await axios.post('/api/admin/logout');
            navigate('/admin/login');
        } catch (err) {
            triggerNotification('Logout failed.', 'error');
        }
    };

    // SETTINGS SAVING
    const handleSettingsChange = (key, value) => {
        setSiteSettings(prev => ({ ...prev, [key]: value }));
    };

    const saveSettings = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('/api/admin/settings', siteSettings);
            if (res.data.success) {
                triggerNotification('Site settings updated successfully!');
                // Reload settings
                setSiteSettings(res.data.settings);
            }
        } catch (err) {
            triggerNotification('Failed to save settings.', 'error');
        }
    };

    // SERVICES CRUD
    const handleServiceSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditingService) {
                const res = await axios.put(`/api/admin/services/${serviceForm.id}`, serviceForm);
                setServices(prev => prev.map(s => s.id === serviceForm.id ? res.data : s));
                triggerNotification('Service updated successfully.');
            } else {
                const res = await axios.post('/api/admin/services', serviceForm);
                setServices(prev => [res.data, ...prev]);
                triggerNotification('Service added successfully.');
            }
            resetServiceForm();
        } catch (err) {
            triggerNotification('Failed to save service.', 'error');
        }
    };

    const startEditService = (service) => {
        setServiceForm({
            id: service.id,
            title: service.title,
            description: service.description,
            icon: service.icon || 'activity',
            category: service.category || 'Haematology',
            price: service.price || '',
            is_active: service.is_active
        });
        setIsEditingService(true);
    };

    const deleteService = async (id) => {
        if (!confirm('Are you sure you want to delete this service?')) return;
        try {
            await axios.delete(`/api/admin/services/${id}`);
            setServices(prev => prev.filter(s => s.id !== id));
            triggerNotification('Service deleted.');
        } catch (err) {
            triggerNotification('Failed to delete service.', 'error');
        }
    };

    const resetServiceForm = () => {
        setServiceForm({ id: '', title: '', description: '', icon: 'activity', category: 'Haematology', price: '', is_active: true });
        setIsEditingService(false);
    };

    // DIRECTORS CRUD
    const handleDirectorSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('name', directorForm.name);
        formData.append('designation', directorForm.designation);
        formData.append('sort_order', directorForm.sort_order);
        formData.append('is_active', directorForm.is_active ? 1 : 0);
        if (directorFile) {
            formData.append('photo', directorFile);
        }

        try {
            if (isEditingDirector) {
                // Submit update to director via POST route that mimics PUT due to files
                const res = await axios.post(`/api/admin/directors/${directorForm.id}`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                setDirectors(prev => prev.map(d => d.id === directorForm.id ? res.data : d));
                triggerNotification('Director updated successfully.');
            } else {
                const res = await axios.post('/api/admin/directors', formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                setDirectors(prev => [...prev, res.data]);
                triggerNotification('Director added successfully.');
            }
            resetDirectorForm();
        } catch (err) {
            triggerNotification('Failed to save director details.', 'error');
        }
    };

    const startEditDirector = (director) => {
        setDirectorForm({
            id: director.id,
            name: director.name,
            designation: director.designation,
            sort_order: director.sort_order || 0,
            is_active: director.is_active
        });
        setIsEditingDirector(true);
        setDirectorFile(null);
    };

    const deleteDirector = async (id) => {
        if (!confirm('Are you sure you want to delete this director?')) return;
        try {
            await axios.delete(`/api/admin/directors/${id}`);
            setDirectors(prev => prev.filter(d => d.id !== id));
            triggerNotification('Director deleted.');
        } catch (err) {
            triggerNotification('Failed to delete director.', 'error');
        }
    };

    const resetDirectorForm = () => {
        setDirectorForm({ id: '', name: '', designation: '', sort_order: 0, is_active: true });
        setDirectorFile(null);
        setIsEditingDirector(false);
    };

    // LOGO UPLOAD
    const handleLogoUpload = async (e) => {
        e.preventDefault();
        if (!logoFile) {
            triggerNotification('Please select a logo image first.', 'error');
            return;
        }

        const formData = new FormData();
        formData.append('logo', logoFile);

        try {
            const res = await axios.post('/api/admin/settings/logo', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            if (res.data.success) {
                triggerNotification('Site logo uploaded successfully!');
                setSiteSettings(prev => ({ ...prev, site_logo: res.data.logo_url }));
                setLogoFile(null);
            }
        } catch (err) {
            triggerNotification('Failed to upload logo image.', 'error');
        }
    };

    // GALLERY CRUD
    const handleGalleryUpload = async (e) => {
        e.preventDefault();
        if (!galleryFile) {
            triggerNotification('Please select an image file first.', 'error');
            return;
        }

        const formData = new FormData();
        formData.append('image', galleryFile);
        formData.append('title', galleryTitle);
        formData.append('category', galleryCategory);

        try {
            const res = await axios.post('/api/admin/gallery', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setGallery(prev => [res.data, ...prev]);
            setGalleryFile(null);
            setGalleryTitle('');
            triggerNotification('Facility photo uploaded successfully.');
        } catch (err) {
            triggerNotification('Upload failed. Image size must be under 5MB.', 'error');
        }
    };

    const deleteGalleryItem = async (id) => {
        if (!confirm('Delete this gallery photo?')) return;
        try {
            await axios.delete(`/api/admin/gallery/${id}`);
            setGallery(prev => prev.filter(g => g.id !== id));
            triggerNotification('Gallery photo deleted.');
        } catch (err) {
            triggerNotification('Delete failed.', 'error');
        }
    };

    // USERS CRUD
    const handleUserSubmit = async (e) => {
        e.preventDefault();
        setUserFormErrors({});
        try {
            if (isEditingUser) {
                const res = await axios.put(`/api/admin/users/${userForm.id}`, userForm);
                setUsers(prev => prev.map(u => u.id === userForm.id ? res.data : u));
                triggerNotification('User updated successfully.');
            } else {
                const res = await axios.post('/api/admin/users', userForm);
                setUsers(prev => [...prev, res.data].sort((a,b) => a.name.localeCompare(b.name)));
                triggerNotification('User created successfully.');
            }
            resetUserForm();
        } catch (err) {
            if (err.response && err.response.status === 422) {
                setUserFormErrors(err.response.data.errors || {});
            } else {
                triggerNotification(err.response?.data?.message || 'Failed to save user.', 'error');
            }
        }
    };

    const startEditUser = (u) => {
        setUserForm({
            id: u.id,
            name: u.name,
            email: u.email,
            password: '',
            password_confirmation: ''
        });
        setIsEditingUser(true);
        setUserFormErrors({});
    };

    const deleteUser = async (u) => {
        if (!confirm(`Are you sure you want to delete user "${u.name}"?`)) return;
        try {
            const res = await axios.delete(`/api/admin/users/${u.id}`);
            if (res.data.success) {
                setUsers(prev => prev.filter(x => x.id !== u.id));
                triggerNotification('User deleted successfully.');
            }
        } catch (err) {
            triggerNotification(err.response?.data?.message || 'Failed to delete user.', 'error');
        }
    };

    const resetUserForm = () => {
        setUserForm({ id: '', name: '', email: '', password: '', password_confirmation: '' });
        setIsEditingUser(false);
        setUserFormErrors({});
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-100 flex items-center justify-center">
                <div className="text-center space-y-4">
                    <div className="w-12 h-12 border-4 border-slate-350 border-t-slate-900 rounded-full animate-spin mx-auto"></div>
                    <span className="text-sm font-bold text-slate-700 block">Loading Admin System...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row text-slate-800 font-sans">
            
            {/* Notification Toast */}
            {notif.message && (
                <div className={`fixed top-4 right-4 z-50 px-6 py-4 rounded-2xl shadow-xl text-white font-semibold text-sm transition-all duration-300 flex items-center gap-3 ${
                    notif.type === 'error' ? 'bg-rose-600' : 'bg-slate-900'
                }`}>
                    <Check className="w-4 h-4" />
                    <span>{notif.message}</span>
                </div>
            )}

            {/* SIDEBAR BANNER */}
            <aside className="w-full md:w-64 bg-slate-900 text-slate-300 flex flex-col justify-between shrink-0">
                <div>
                    <div className="px-6 py-5 border-b border-slate-800 flex items-center justify-center">
                        <img src={siteSettings.site_logo || "/assets/best-logo.png"} alt="Health Diagnostic BEST Logo" className="h-14 w-auto object-contain" />
                    </div>

                    {/* Navigation Menu */}
                    <nav className="p-4 space-y-1">
                        <button
                            onClick={() => setActiveTab('overview')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-colors cursor-pointer ${
                                activeTab === 'overview' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/10' : 'hover:bg-slate-850 hover:text-white'
                            }`}
                        >
                            <LayoutDashboard className="w-4.5 h-4.5" />
                            <span>Overview</span>
                        </button>

                        <button
                            onClick={() => setActiveTab('settings')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-colors cursor-pointer ${
                                activeTab === 'settings' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/10' : 'hover:bg-slate-850 hover:text-white'
                            }`}
                        >
                            <Settings className="w-4.5 h-4.5" />
                            <span>Site CMS</span>
                        </button>

                        <button
                            onClick={() => setActiveTab('services')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-colors cursor-pointer ${
                                activeTab === 'services' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/10' : 'hover:bg-slate-850 hover:text-white'
                            }`}
                        >
                            <FileText className="w-4.5 h-4.5" />
                            <span>Services</span>
                        </button>

                        <button
                            onClick={() => setActiveTab('gallery')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-colors cursor-pointer ${
                                activeTab === 'gallery' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/10' : 'hover:bg-slate-850 hover:text-white'
                            }`}
                        >
                            <ImageIcon className="w-4.5 h-4.5" />
                            <span>Gallery</span>
                        </button>

                        <button
                            onClick={() => setActiveTab('directors')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-colors cursor-pointer ${
                                activeTab === 'directors' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/10' : 'hover:bg-slate-850 hover:text-white'
                            }`}
                        >
                            <Users className="w-4.5 h-4.5" />
                            <span>Directors</span>
                        </button>

                        <button
                            onClick={() => setActiveTab('users')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-colors cursor-pointer ${
                                activeTab === 'users' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/10' : 'hover:bg-slate-850 hover:text-white'
                            }`}
                        >
                            <Users className="w-4.5 h-4.5" />
                            <span>Admin Users</span>
                        </button>

                    </nav>
                </div>

                {/* Footer Admin info */}
                <div className="p-4 border-t border-slate-850 flex items-center justify-between">
                    <div>
                        <p className="font-semibold text-xs text-white leading-none">{user?.name}</p>
                        <p className="text-[10px] text-slate-500 leading-none mt-1">Administrator</p>
                    </div>
                    <button 
                        onClick={handleLogout} 
                        className="bg-slate-850 hover:bg-rose-950 text-slate-400 hover:text-rose-400 p-2.5 rounded-xl transition-all cursor-pointer"
                        title="Sign Out"
                    >
                        <LogOut className="w-4 h-4" />
                    </button>
                </div>
            </aside>

            {/* MAIN CONTAINER */}
            <main className="flex-1 overflow-y-auto px-6 py-8 md:px-10">
                
                {/* 1. OVERVIEW TAB */}
                {activeTab === 'overview' && overview && (
                    <div className="space-y-8 animate-fade-in">
                        <div className="flex justify-between items-center pb-4 border-b border-slate-200">
                            <div>
                                <h1 className="font-outfit font-extrabold text-2xl text-slate-900">Dashboard Overview</h1>
                                <p className="text-slate-500 text-xs">Real-time statistics of patient activities and clinic metrics.</p>
                            </div>
                        </div>

                        {/* Summary Metrics */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex flex-col justify-between">
                                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Active Services</span>
                                <span className="font-outfit font-extrabold text-3xl text-slate-950 mt-3">{overview.metrics.active_services}</span>
                            </div>
                            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex flex-col justify-between">
                                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Gallery Photos</span>
                                <span className="font-outfit font-extrabold text-3xl text-slate-950 mt-3">{overview.metrics.total_gallery ?? gallery.length}</span>
                            </div>
                            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex flex-col justify-between">
                                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Active Directors</span>
                                <span className="font-outfit font-extrabold text-3xl text-slate-950 mt-3">{overview.metrics.total_directors ?? directors.length}</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* 2. SITE CMS TAB */}
                {activeTab === 'settings' && (
                    <div className="space-y-8 animate-fade-in">
                        <div className="pb-4 border-b border-slate-200">
                            <h1 className="font-outfit font-extrabold text-2xl text-slate-900">Website CMS Settings</h1>
                            <p className="text-slate-500 text-xs">Edit homepage text sections, statistics, and clinic contacts dynamically.</p>
                        </div>

                        <form onSubmit={saveSettings} className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm space-y-6">
                            
                            {/* HERO SECTION DETAILS */}
                            <div className="space-y-4">
                                <h3 className="font-outfit font-bold text-base text-slate-900 border-b border-slate-100 pb-2">Hero Section Content</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Hero Badge Text</label>
                                        <input
                                            type="text"
                                            value={siteSettings.hero_badge || ''}
                                            onChange={(e) => handleSettingsChange('hero_badge', e.target.value)}
                                            placeholder="e.g. Trusted diagnostic care since 2010"
                                            className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 rounded-xl p-3.5 text-sm focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Hero Bold Heading</label>
                                        <input
                                            type="text"
                                            value={siteSettings.hero_title || ''}
                                            onChange={(e) => handleSettingsChange('hero_title', e.target.value)}
                                            placeholder="e.g. Committed to improve healthcare."
                                            className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 rounded-xl p-3.5 text-sm focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all font-semibold"
                                        />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Hero Subtitle / Description</label>
                                        <textarea
                                            value={siteSettings.hero_subtitle || ''}
                                            onChange={(e) => handleSettingsChange('hero_subtitle', e.target.value)}
                                            rows="2"
                                            placeholder="Write a welcoming description of your medical facility..."
                                            className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 rounded-xl p-3.5 text-sm focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all"
                                        ></textarea>
                                    </div>
                                </div>
                            </div>

                            {/* LOGO UPLOAD SECTION */}
                            <div className="space-y-4 pt-4 border-t border-slate-100">
                                <h3 className="font-outfit font-bold text-base text-slate-900 border-b border-slate-100 pb-2">Clinic Site Logo</h3>
                                <div className="flex flex-col sm:flex-row gap-6 items-center bg-slate-50 p-6 rounded-2xl border border-slate-200">
                                    {siteSettings.site_logo && (
                                        <div className="border border-slate-200 rounded-2xl p-4 bg-white flex items-center justify-center shrink-0 shadow-sm">
                                            <img src={siteSettings.site_logo} alt="Current Logo" className="h-16 w-auto object-contain" />
                                        </div>
                                    )}
                                    <div className="flex-1 w-full space-y-3">
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Upload New Logo Image</label>
                                        <div className="flex flex-wrap gap-3 items-center">
                                            <input 
                                                type="file" 
                                                accept="image/*"
                                                onChange={(e) => setLogoFile(e.target.files[0])}
                                                className="text-xs text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
                                            />
                                            {logoFile && (
                                                <button 
                                                    type="button"
                                                    onClick={handleLogoUpload}
                                                    className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-lg cursor-pointer transition-colors shadow-md"
                                                >
                                                    Upload Logo Image
                                                </button>
                                            )}
                                        </div>
                                        <p className="text-[10px] text-slate-400">Horizontal layout logo with transparent background is recommended. Max 2MB.</p>
                                    </div>
                                </div>
                            </div>

                            {/* STATISTICS */}
                            <div className="space-y-4 pt-4 border-t border-slate-100">
                                <h3 className="font-outfit font-bold text-base text-slate-900 border-b border-slate-100 pb-2">Hero & About Statistics Counters</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Patients count</label>
                                        <input
                                            type="text"
                                            value={siteSettings.stat_patients || ''}
                                            onChange={(e) => handleSettingsChange('stat_patients', e.target.value)}
                                            placeholder="e.g. 300K+"
                                            className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 rounded-xl p-3.5 text-sm focus:outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Countries count</label>
                                        <input
                                            type="text"
                                            value={siteSettings.stat_countries || ''}
                                            onChange={(e) => handleSettingsChange('stat_countries', e.target.value)}
                                            placeholder="e.g. 25+"
                                            className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 rounded-xl p-3.5 text-sm focus:outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Accuracy Rate</label>
                                        <input
                                            type="text"
                                            value={siteSettings.stat_accuracy || ''}
                                            onChange={(e) => handleSettingsChange('stat_accuracy', e.target.value)}
                                            placeholder="e.g. 98%"
                                            className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 rounded-xl p-3.5 text-sm focus:outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Years Exp</label>
                                        <input
                                            type="text"
                                            value={siteSettings.stat_years || ''}
                                            onChange={(e) => handleSettingsChange('stat_years', e.target.value)}
                                            placeholder="e.g. 25"
                                            className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 rounded-xl p-3.5 text-sm focus:outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Lab Depts</label>
                                        <input
                                            type="text"
                                            value={siteSettings.stat_departments || ''}
                                            onChange={(e) => handleSettingsChange('stat_departments', e.target.value)}
                                            placeholder="e.g. 6"
                                            className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 rounded-xl p-3.5 text-sm focus:outline-none"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* CLINIC CONTACTS */}
                            <div className="space-y-4 pt-4 border-t border-slate-100">
                                <h3 className="font-outfit font-bold text-base text-slate-900 border-b border-slate-100 pb-2">Clinic Contacts & Details</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Contact Phone Number</label>
                                        <input
                                            type="text"
                                            value={siteSettings.contact_phone || ''}
                                            onChange={(e) => handleSettingsChange('contact_phone', e.target.value)}
                                            placeholder="e.g. +880 1756-441699"
                                            className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 rounded-xl p-3.5 text-sm focus:outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Contact Email</label>
                                        <input
                                            type="email"
                                            value={siteSettings.contact_email || ''}
                                            onChange={(e) => handleSettingsChange('contact_email', e.target.value)}
                                            placeholder="e.g. info@healthdiagnosticbest.com"
                                            className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 rounded-xl p-3.5 text-sm focus:outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Clinic Operations Hours</label>
                                        <input
                                            type="text"
                                            value={siteSettings.opening_hours || ''}
                                            onChange={(e) => handleSettingsChange('opening_hours', e.target.value)}
                                            placeholder="e.g. Sat - Thu: 8:00 AM - 8:00 PM, Fri: Closed"
                                            className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 rounded-xl p-3.5 text-sm focus:outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Clinic Physical Address</label>
                                        <input
                                            type="text"
                                            value={siteSettings.contact_address || ''}
                                            onChange={(e) => handleSettingsChange('contact_address', e.target.value)}
                                            placeholder="e.g. Gulshan-2, Dhaka"
                                            className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 rounded-xl p-3.5 text-sm focus:outline-none"
                                        />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Google Maps Embed URL</label>
                                        <input
                                            type="text"
                                            value={siteSettings.map_url || ''}
                                            onChange={(e) => handleSettingsChange('map_url', e.target.value)}
                                            placeholder="Paste Google Maps iframe src link..."
                                            className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 rounded-xl p-3.5 text-sm focus:outline-none font-mono"
                                        />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Footer Tagline / Description</label>
                                        <input
                                            type="text"
                                            value={siteSettings.footer_tagline || ''}
                                            onChange={(e) => handleSettingsChange('footer_tagline', e.target.value)}
                                            placeholder="Descriptive tagline shown in the footer..."
                                            className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 rounded-xl p-3.5 text-sm focus:outline-none"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* ABOUT TEXT */}
                            <div className="space-y-4 pt-4 border-t border-slate-100">
                                <h3 className="font-outfit font-bold text-base text-slate-900 border-b border-slate-100 pb-2">About Section & Story Content</h3>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">About Us Headline Description</label>
                                    <textarea
                                        value={siteSettings.about_text || ''}
                                        onChange={(e) => handleSettingsChange('about_text', e.target.value)}
                                        rows="2"
                                        placeholder="Explain compliance, certifications, laboratory standards..."
                                        className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 rounded-xl p-3.5 text-sm focus:outline-none"
                                    ></textarea>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Our Story Paragraph 1</label>
                                        <textarea
                                            value={siteSettings.about_story_p1 || ''}
                                            onChange={(e) => handleSettingsChange('about_story_p1', e.target.value)}
                                            rows="4"
                                            placeholder="Paragraph 1 of the story section..."
                                            className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 rounded-xl p-3.5 text-sm focus:outline-none text-xs"
                                        ></textarea>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Our Story Paragraph 2</label>
                                        <textarea
                                            value={siteSettings.about_story_p2 || ''}
                                            onChange={(e) => handleSettingsChange('about_story_p2', e.target.value)}
                                            rows="4"
                                            placeholder="Paragraph 2 of the story section..."
                                            className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 rounded-xl p-3.5 text-sm focus:outline-none text-xs"
                                        ></textarea>
                                    </div>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-md transition-colors cursor-pointer"
                            >
                                Save Settings Changes
                            </button>
                        </form>
                    </div>
                )}

                {/* 3. SERVICES CRUD TAB */}
                {activeTab === 'services' && (
                    <div className="space-y-8 animate-fade-in">
                        <div className="pb-4 border-b border-slate-200 flex justify-between items-center">
                            <div>
                                <h1 className="font-outfit font-extrabold text-2xl text-slate-900">Manage Diagnostics Services</h1>
                                <p className="text-slate-500 text-xs">Define medical tests, pricing lists, and descriptions shown to clients.</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                            
                            {/* Service Form */}
                            <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
                                <h3 className="font-outfit font-bold text-base text-slate-900 border-b pb-2 flex items-center gap-1.5">
                                    <PlusCircle className="w-5 h-5 text-blue-600" />
                                    <span>{isEditingService ? 'Edit Service' : 'Add New Service'}</span>
                                </h3>

                                <form onSubmit={handleServiceSubmit} className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Test Title</label>
                                        <input
                                            type="text"
                                            required
                                            value={serviceForm.title}
                                            onChange={(e) => setServiceForm(prev => ({ ...prev, title: e.target.value }))}
                                            placeholder="e.g. Blood Pathology Checkup"
                                            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:border-blue-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Test Description</label>
                                        <textarea
                                            required
                                            value={serviceForm.description}
                                            onChange={(e) => setServiceForm(prev => ({ ...prev, description: e.target.value }))}
                                            rows="3"
                                            placeholder="What does this test look for?"
                                            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:border-blue-500"
                                        ></textarea>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Test Category</label>
                                        <select
                                            value={serviceForm.category}
                                            onChange={(e) => setServiceForm(prev => ({ ...prev, category: e.target.value }))}
                                            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:border-blue-500"
                                        >
                                            <option value="Haematology">Haematology</option>
                                            <option value="Biochemistry">Biochemistry</option>
                                            <option value="Serology">Serology</option>
                                            <option value="Immunochemistry">Immunochemistry</option>
                                            <option value="Microbiology">Microbiology</option>
                                            <option value="Hormone & Other">Hormone & Other</option>
                                        </select>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Price (BDT ৳)</label>
                                            <input
                                                type="number"
                                                value={serviceForm.price}
                                                onChange={(e) => setServiceForm(prev => ({ ...prev, price: e.target.value }))}
                                                placeholder="e.g. 1500"
                                                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Preset Icon</label>
                                            <select
                                                value={serviceForm.icon}
                                                onChange={(e) => setServiceForm(prev => ({ ...prev, icon: e.target.value }))}
                                                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none"
                                            >
                                                <option value="activity">Pulse Activity</option>
                                                <option value="heart">Heart Cardiogram</option>
                                                <option value="droplet">Blood Droplet</option>
                                                <option value="clipboard">Report List</option>
                                                <option value="stethoscope">Stethoscope</option>
                                                <option value="fileheart">Heart Check</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            id="is_active"
                                            checked={serviceForm.is_active}
                                            onChange={(e) => setServiceForm(prev => ({ ...prev, is_active: e.target.checked }))}
                                            className="rounded text-blue-600 focus:ring-blue-100"
                                        />
                                        <label htmlFor="is_active" className="text-xs font-semibold text-slate-600 cursor-pointer">Active (Visible on homepage)</label>
                                    </div>

                                    <div className="flex gap-2 pt-2">
                                        {isEditingService && (
                                            <button
                                                type="button"
                                                onClick={resetServiceForm}
                                                className="w-1/3 border border-slate-250 hover:bg-slate-50 rounded-lg text-slate-700 text-xs font-bold py-2.5 transition-colors cursor-pointer"
                                            >
                                                Cancel
                                            </button>
                                        )}
                                        <button
                                            type="submit"
                                            className={`font-bold text-xs py-2.5 rounded-lg text-white transition-colors cursor-pointer ${
                                                isEditingService ? 'w-2/3 bg-blue-600 hover:bg-blue-700' : 'w-full bg-slate-900 hover:bg-slate-800'
                                            }`}
                                        >
                                            {isEditingService ? 'Update Service' : 'Add Service'}
                                        </button>
                                    </div>
                                </form>
                            </div>

                            {/* Service List Grid */}
                            <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                                <div className="px-6 py-5 border-b border-slate-100">
                                    <h3 className="font-outfit font-bold text-base text-slate-900">Current Clinic Services</h3>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-sm">
                                        <thead>
                                            <tr className="bg-slate-50 text-slate-400 uppercase text-2xs font-bold tracking-wider border-b">
                                                <th className="px-6 py-4">Title / Price</th>
                                                <th className="px-6 py-4">Description</th>
                                                <th className="px-6 py-4">Status</th>
                                                <th className="px-6 py-4 text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {services.length === 0 ? (
                                                <tr>
                                                    <td colSpan="4" className="px-6 py-8 text-center text-slate-400">No services created yet. Use form to create.</td>
                                                </tr>
                                            ) : (
                                                services.map(s => (
                                                    <tr key={s.id} className="hover:bg-slate-50/50">
                                                        <td className="px-6 py-4">
                                                            <p className="font-bold text-slate-900">{s.title}</p>
                                                            <div className="flex gap-2 items-center mt-1">
                                                                <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                                                                    {s.category || 'General'}
                                                                </span>
                                                                <span className="text-xs text-blue-650 font-semibold">
                                                                    {s.price ? `৳${parseFloat(s.price).toLocaleString()}` : 'Free/Custom'}
                                                                </span>
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4 text-xs text-slate-500 max-w-xs truncate">{s.description}</td>
                                                        <td className="px-6 py-4">
                                                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                                                                s.is_active ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-150 text-slate-500'
                                                            }`}>
                                                                {s.is_active ? 'Active' : 'Inactive'}
                                                            </span>
                                                        </td>
                                                        <td className="px-6 py-4 text-right space-x-2.5">
                                                            <button 
                                                                onClick={() => startEditService(s)}
                                                                className="text-blue-600 hover:text-blue-800 text-xs font-semibold cursor-pointer"
                                                            >
                                                                Edit
                                                            </button>
                                                            <button 
                                                                onClick={() => deleteService(s.id)}
                                                                className="text-rose-600 hover:text-rose-800 text-xs font-semibold cursor-pointer"
                                                            >
                                                                Delete
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                        </div>
                    </div>
                )}

                {/* 4. GALLERY CRUD TAB */}
                {activeTab === 'gallery' && (
                    <div className="space-y-8 animate-fade-in">
                        <div className="pb-4 border-b border-slate-200">
                            <h1 className="font-outfit font-extrabold text-2xl text-slate-900">Facility Gallery Manager</h1>
                            <p className="text-slate-500 text-xs">Upload images of reception desks, diagnostic machinery, or laboratories.</p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                            {/* Upload form */}
                            <form onSubmit={handleGalleryUpload} className="lg:col-span-4 bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
                                <h3 className="font-outfit font-bold text-base text-slate-900 border-b pb-2">Upload Photo</h3>
                                
                                <div>
                                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Select Image File</label>
                                    <div className="border-2 border-dashed border-slate-200 hover:border-blue-400 rounded-xl p-6 text-center cursor-pointer transition-colors relative bg-slate-50">
                                        <input 
                                            type="file" 
                                            required
                                            accept="image/*"
                                            onChange={(e) => setGalleryFile(e.target.files[0])}
                                            className="absolute inset-0 opacity-0 cursor-pointer"
                                        />
                                        <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                                        <p className="text-xs text-slate-650 font-medium">
                                            {galleryFile ? galleryFile.name : 'Click to select or drag & drop'}
                                        </p>
                                        <p className="text-[10px] text-slate-400 mt-1">JPEG, PNG, WebP up to 5MB</p>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Photo Title (Optional)</label>
                                    <input
                                        type="text"
                                        value={galleryTitle}
                                        onChange={(e) => setGalleryTitle(e.target.value)}
                                        placeholder="e.g. Hematology Automated Analyzer"
                                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Category</label>
                                    <select
                                        value={galleryCategory}
                                        onChange={(e) => setGalleryCategory(e.target.value)}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none"
                                    >
                                        <option value="Labs">Laboratories</option>
                                        <option value="Equipments">Equipment & Devices</option>
                                        <option value="Reception">Lobby & Reception</option>
                                        <option value="General">General Clinic</option>
                                    </select>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-3 rounded-lg shadow-md cursor-pointer transition-colors"
                                >
                                    Publish to Gallery
                                </button>
                            </form>

                            {/* Images Grid */}
                            <div className="lg:col-span-8 bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
                                <h3 className="font-outfit font-bold text-base text-slate-900 border-b pb-2">Active Gallery Photos ({gallery.length})</h3>
                                {gallery.length === 0 ? (
                                    <div className="text-center py-12 text-slate-400 text-sm">No photos uploaded yet.</div>
                                ) : (
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                        {gallery.map(item => (
                                            <div key={item.id} className="relative group aspect-square rounded-2xl overflow-hidden shadow-sm border bg-slate-100">
                                                <img src={item.image_path} alt={item.title} className="w-full h-full object-cover" />
                                                <div className="absolute inset-0 bg-slate-950/70 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-between p-3.5 text-white">
                                                    <span className="bg-blue-600 text-white text-[9px] uppercase tracking-wide px-2 py-0.5 rounded-full font-bold self-start">{item.category}</span>
                                                    <div className="space-y-2">
                                                        <p className="text-xs font-semibold leading-tight line-clamp-2">{item.title || 'Untitled photo'}</p>
                                                        <button 
                                                            onClick={() => deleteGalleryItem(item.id)}
                                                            className="text-rose-400 hover:text-rose-200 flex items-center gap-1 text-[10px] font-bold cursor-pointer"
                                                        >
                                                            <Trash2 className="w-3.5 h-3.5" />
                                                            <span>Delete</span>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {/* 5. DIRECTORS CRUD TAB */}
                {activeTab === 'directors' && (
                    <div className="space-y-8 animate-fade-in">
                        <div className="pb-4 border-b border-slate-200">
                            <h1 className="font-outfit font-extrabold text-2xl text-slate-900">Manage Board of Directors</h1>
                            <p className="text-slate-500 text-xs">Create, update and organize the board of directors displayed on the homepage and about page.</p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                            {/* Director form */}
                            <form onSubmit={handleDirectorSubmit} className="lg:col-span-4 bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
                                <h3 className="font-outfit font-bold text-base text-slate-900 border-b pb-2 flex items-center gap-1.5">
                                    <PlusCircle className="w-5 h-5 text-blue-600" />
                                    <span>{isEditingDirector ? 'Edit Director' : 'Add New Director'}</span>
                                </h3>
                                
                                <div>
                                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Director Full Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={directorForm.name}
                                        onChange={(e) => setDirectorForm(prev => ({ ...prev, name: e.target.value }))}
                                        placeholder="e.g. H M MASUD RIZVI"
                                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:border-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Designation</label>
                                    <input
                                        type="text"
                                        required
                                        value={directorForm.designation}
                                        onChange={(e) => setDirectorForm(prev => ({ ...prev, designation: e.target.value }))}
                                        placeholder="e.g. DMD"
                                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:border-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-650 uppercase mb-1.5">Sort Order</label>
                                    <input
                                        type="number"
                                        value={directorForm.sort_order}
                                        onChange={(e) => setDirectorForm(prev => ({ ...prev, sort_order: parseInt(e.target.value) || 0 }))}
                                        placeholder="e.g. 1"
                                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:border-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-650 uppercase mb-1.5">Director Photo File</label>
                                    <div className="border border-dashed border-slate-200 hover:border-blue-400 rounded-xl p-4 text-center cursor-pointer transition-colors relative bg-slate-50">
                                        <input 
                                            type="file" 
                                            accept="image/*"
                                            onChange={(e) => setDirectorFile(e.target.files[0])}
                                            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                                        />
                                        <Upload className="w-6 h-6 text-slate-400 mx-auto mb-1" />
                                        <p className="text-[11px] text-slate-650 font-medium">
                                            {directorFile ? directorFile.name : 'Choose file...'}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id="dir_is_active"
                                        checked={directorForm.is_active}
                                        onChange={(e) => setDirectorForm(prev => ({ ...prev, is_active: e.target.checked }))}
                                        className="rounded text-blue-600 focus:ring-blue-100"
                                    />
                                    <label htmlFor="dir_is_active" className="text-xs font-semibold text-slate-600 cursor-pointer">Active (Show in leadership)</label>
                                </div>

                                <div className="flex gap-2 pt-2">
                                    {isEditingDirector && (
                                        <button
                                            type="button"
                                            onClick={resetDirectorForm}
                                            className="w-1/3 border border-slate-250 hover:bg-slate-50 rounded-lg text-slate-700 text-xs font-bold py-2.5 transition-colors cursor-pointer"
                                        >
                                            Cancel
                                        </button>
                                    )}
                                    <button
                                        type="submit"
                                        className={`font-bold text-xs py-2.5 rounded-lg text-white transition-colors cursor-pointer ${
                                            isEditingDirector ? 'w-2/3 bg-blue-600 hover:bg-blue-700' : 'w-full bg-slate-900 hover:bg-slate-800'
                                        }`}
                                    >
                                        {isEditingDirector ? 'Update Director' : 'Add Director'}
                                    </button>
                                </div>
                            </form>

                            {/* Directors List Grid */}
                            <div className="lg:col-span-8 bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
                                <h3 className="font-outfit font-bold text-base text-slate-900 border-b pb-2">Active Directors ({directors.length})</h3>
                                {directors.length === 0 ? (
                                    <div className="text-center py-12 text-slate-400 text-sm">No directors created yet.</div>
                                ) : (
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                        {directors.map(d => (
                                            <div key={d.id} className="border border-slate-150 bg-slate-50/50 rounded-2xl p-4 flex flex-col justify-between shadow-sm relative group hover:border-slate-200 transition">
                                                <div className="flex flex-col items-center text-center">
                                                    <div className="w-16 h-16 rounded-full overflow-hidden bg-[image:var(--gradient-primary)] shadow-sm shrink-0 border border-slate-200">
                                                        <img src={d.photo_path || '/assets/directors/default.jpg'} alt={d.name} className="w-full h-full object-cover" />
                                                    </div>
                                                    <div className="mt-3">
                                                        <p className="text-sm font-bold text-slate-900">{d.name}</p>
                                                        <p className="text-xs text-slate-500 mt-0.5">{d.designation}</p>
                                                        <span className="inline-block mt-2 text-[9px] font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">
                                                            Order: {d.sort_order}
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-center gap-4">
                                                    <button 
                                                        onClick={() => startEditDirector(d)}
                                                        className="text-blue-600 hover:text-blue-800 text-xs font-bold cursor-pointer"
                                                    >
                                                        Edit
                                                    </button>
                                                    <button 
                                                        onClick={() => deleteDirector(d.id)}
                                                        className="text-rose-600 hover:text-rose-800 text-xs font-bold cursor-pointer"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'users' && (
                    <div className="space-y-8 animate-fade-in p-6">
                        <div>
                            <h2 className="font-outfit font-extrabold text-2xl text-slate-900 tracking-tight">Administrative Users</h2>
                            <p className="text-slate-500 text-xs mt-1">Manage admin credentials and portal access.</p>
                        </div>

                        <div className="grid lg:grid-cols-12 gap-8 items-start">
                            {/* User form card */}
                            <form onSubmit={handleUserSubmit} className="lg:col-span-4 bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-5">
                                <h3 className="font-outfit font-bold text-base text-slate-900 border-b pb-2">
                                    {isEditingUser ? 'Edit Admin User' : 'Create Admin User'}
                                </h3>

                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Full Name</label>
                                        <input
                                            type="text"
                                            value={userForm.name}
                                            onChange={(e) => setUserForm(prev => ({ ...prev, name: e.target.value }))}
                                            required
                                            placeholder="e.g. John Doe"
                                            className={`w-full bg-slate-50 border rounded-lg p-2.5 text-sm focus:outline-none ${
                                                userFormErrors.name ? 'border-rose-300 focus:ring-rose-100' : 'border-slate-200 focus:ring-blue-100'
                                            }`}
                                        />
                                        {userFormErrors.name && <p className="text-rose-500 text-xs mt-1">{userFormErrors.name[0]}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Email Address</label>
                                        <input
                                            type="email"
                                            value={userForm.email}
                                            onChange={(e) => setUserForm(prev => ({ ...prev, email: e.target.value }))}
                                            required
                                            placeholder="e.g. email@example.com"
                                            className={`w-full bg-slate-50 border rounded-lg p-2.5 text-sm focus:outline-none ${
                                                userFormErrors.email ? 'border-rose-300 focus:ring-rose-100' : 'border-slate-200 focus:ring-blue-100'
                                            }`}
                                        />
                                        {userFormErrors.email && <p className="text-rose-500 text-xs mt-1">{userFormErrors.email[0]}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
                                            Password {isEditingUser && <span className="text-[10px] text-slate-400 lowercase">(Leave blank to keep current)</span>}
                                        </label>
                                        <input
                                            type="password"
                                            value={userForm.password}
                                            onChange={(e) => setUserForm(prev => ({ ...prev, password: e.target.value }))}
                                            required={!isEditingUser}
                                            placeholder="••••••••"
                                            className={`w-full bg-slate-50 border rounded-lg p-2.5 text-sm focus:outline-none ${
                                                userFormErrors.password ? 'border-rose-300 focus:ring-rose-100' : 'border-slate-200 focus:ring-blue-100'
                                            }`}
                                        />
                                        {userFormErrors.password && <p className="text-rose-500 text-xs mt-1">{userFormErrors.password[0]}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Confirm Password</label>
                                        <input
                                            type="password"
                                            value={userForm.password_confirmation}
                                            onChange={(e) => setUserForm(prev => ({ ...prev, password_confirmation: e.target.value }))}
                                            required={!isEditingUser && userForm.password !== ''}
                                            placeholder="••••••••"
                                            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-blue-100"
                                        />
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 pt-2">
                                    {isEditingUser && (
                                        <button
                                            type="button"
                                            onClick={resetUserForm}
                                            className="w-1/3 border border-slate-250 hover:bg-slate-50 rounded-lg text-slate-700 text-xs font-bold py-2.5 transition-colors cursor-pointer"
                                        >
                                            Cancel
                                        </button>
                                    )}
                                    <button
                                        type="submit"
                                        className={`font-bold text-xs py-2.5 rounded-lg text-white transition-colors cursor-pointer ${
                                            isEditingUser ? 'w-2/3 bg-blue-600 hover:bg-blue-700' : 'w-full bg-slate-900 hover:bg-slate-800'
                                        }`}
                                    >
                                        {isEditingUser ? 'Update User' : 'Create User'}
                                    </button>
                                </div>
                            </form>

                            {/* Users Table / List */}
                            <div className="lg:col-span-8 bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
                                <h3 className="font-outfit font-bold text-base text-slate-900 border-b pb-2">Active Administrative Accounts ({users.length})</h3>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="border-b border-slate-100 text-xs font-bold text-slate-400 uppercase">
                                                <th className="py-3 px-2">Name</th>
                                                <th className="py-3 px-2">Email</th>
                                                <th className="py-3 px-2 text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-50 text-sm">
                                            {users.map(u => (
                                                <tr key={u.id} className="hover:bg-slate-50/40 transition-colors">
                                                    <td className="py-3.5 px-2 font-semibold text-slate-900">
                                                        {u.name}
                                                        {u.id === user?.id && (
                                                            <span className="ml-2 text-[9px] bg-blue-100 text-blue-700 font-bold px-2 py-0.5 rounded-full uppercase">You</span>
                                                        )}
                                                    </td>
                                                    <td className="py-3.5 px-2 text-slate-600 font-medium">{u.email}</td>
                                                    <td className="py-3.5 px-2 text-right">
                                                        <div className="flex items-center justify-end gap-3.5">
                                                            <button
                                                                onClick={() => startEditUser(u)}
                                                                className="text-blue-650 hover:text-blue-800 font-bold text-xs cursor-pointer"
                                                            >
                                                                Edit
                                                            </button>
                                                            {u.id !== user?.id && users.length > 1 ? (
                                                                <button
                                                                    onClick={() => deleteUser(u)}
                                                                    className="text-rose-600 hover:text-rose-800 font-bold text-xs cursor-pointer"
                                                                >
                                                                    Delete
                                                                </button>
                                                            ) : (
                                                                <span className="text-slate-350 cursor-not-allowed font-medium text-xs select-none" title="You cannot delete this account">
                                                                    Delete
                                                                </span>
                                                            )}
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

            </main>

        </div>
    );
}

