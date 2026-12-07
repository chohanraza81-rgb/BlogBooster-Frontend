import { useState, useEffect } from 'react';
import axios from 'axios';
import { Toaster, toast } from 'react-hot-toast';
import { Play, RefreshCw, FileText, Pin, Target, Wifi, WifiOff, Activity, CheckCircle, Sparkles } from 'lucide-react';

const API_BASE = 'https://blogbooster-backend-production.up.railway.app';

export default function App() {
  const [data, setData] = useState({ opportunities: [], articles: [], pinterest: [] });
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('opportunities');
  const [isRunning, setIsRunning] = useState(false);
  const [isOnline, setIsOnline] = useState(false);

  // 🚀 Naye Inputs (Aapki Marzi Ka Control)
  const [customNiche, setCustomNiche] = useState('');
  const [customTopic, setCustomTopic] = useState('');

  const checkConnection = async (showToast = false) => {
    try {
      await axios.get(`${API_BASE}/api/health`, { timeout: 5000 });
      setIsOnline(true);
      if (showToast) toast.success('Backend is live!', { icon: '🟢' });
    } catch (err) {
      setIsOnline(false);
      if (showToast) toast.error('Backend is offline.', { icon: '🔴' });
    }
  };

  const fetchData = async (showToast = false) => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE}/api/admin/results`);
      setData(res.data);
      if (showToast) toast.success('Data refreshed successfully');
    } catch (err) {
      if (showToast) toast.error('Failed to fetch data.');
    } finally {
      setLoading(false);
    }
  };

  const runAutoPilot = async () => {
    setIsRunning(true);
    const toastId = toast.loading('Starting AI Agency...');
    
    try {
      // 🚀 Data bhejte waqt niche aur topic pass karein
      await axios.post(`${API_BASE}/api/run-now`, { 
        niche: customNiche || 'tech', 
        topic: customTopic 
      });
      
      toast.success(customTopic ? `Writing article on "${customTopic}"...` : 'Auto Pilot Started!', { id: toastId });
      
      setTimeout(() => {
        fetchData();
        toast.success('Data refreshed!', { icon: '✨' });
      }, 120000); 
    } catch (err) {
      toast.error('Failed to start', { id: toastId });
    } finally {
      setIsRunning(false);
    }
  };

  useEffect(() => {
    checkConnection();
    fetchData();
    const interval = setInterval(() => checkConnection(), 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-200 font-sans">
      <Toaster position="top-right" toastOptions={{ style: { background: '#1E293B', color: '#fff', border: '1px solid #334155' } }} />

      <header className="bg-[#0F172A]/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-emerald-500/20">B</div>
          <div>
            <h1 className="text-lg font-bold text-white leading-tight">BlogBooster Pro</h1>
            <p className="text-xs text-slate-400">Command Center</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div onClick={() => checkConnection(true)} className="cursor-pointer flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/50 border border-slate-700 hover:bg-slate-800 transition">
            <span className="relative flex h-2.5 w-2.5">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isOnline ? 'bg-emerald-400' : 'bg-red-400'}`}></span>
              <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${isOnline ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
            </span>
            <span className="text-xs font-medium text-slate-300">{isOnline ? 'Backend Connected' : 'Offline'}</span>
            {isOnline ? <Wifi className="w-3.5 h-3.5 text-emerald-400 ml-1" /> : <WifiOff className="w-3.5 h-3.5 text-red-400 ml-1" />}
          </div>
          <button onClick={() => fetchData(true)} className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all">
            <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin text-emerald-400' : ''}`} />
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 lg:p-8">
        
        {/* 🚀 MANUAL CONTROL PANEL */}
        <div className="bg-slate-900 border border-emerald-500/20 p-6 rounded-2xl mb-8 shadow-2xl shadow-emerald-500/5">
          <h2 className="text-white font-bold mb-4 flex items-center gap-2"><Sparkles className="w-5 h-5 text-emerald-400" /> Give Instructions to AI</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input 
              type="text" 
              placeholder="Niche (e.g., Home Decor, Tech, Finance)" 
              value={customNiche}
              onChange={(e) => setCustomNiche(e.target.value)}
              className="bg-slate-950 border border-slate-700 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-emerald-500"
            />
            <input 
              type="text" 
              placeholder="Exact Topic (e.g., Best budget laptops 2026)" 
              value={customTopic}
              onChange={(e) => setCustomTopic(e.target.value)}
              className="bg-slate-950 border border-slate-700 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-emerald-500"
            />
            <button 
              onClick={runAutoPilot} 
              disabled={isRunning || !isOnline}
              className="bg-emerald-500 hover:bg-emerald-400 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/20 disabled:opacity-50"
            >
              <Play className={`w-5 h-5 ${isRunning ? 'animate-pulse' : ''}`} />
              {isRunning ? 'Generating...' : 'Generate Custom Content'}
            </button>
          </div>
          <p className="text-xs text-slate-500 mt-3">Agar aap "Exact Topic" likhte hain, toh AI seedha usi par article aur Pinterest kit banayega. Agar khali chhorte hain, toh AI khud niche se keywords dhoondega.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* ... (Aapke StatCards waise hi rahenge) ... */}
        </div>

        {/* Tabs aur Content Area */}
        {/* ... (Aapka baaki ka code waise hi rahega, bas usme koi change nahi hai) ... */}
