import { useState, useEffect } from 'react';
import axios from 'axios';
import { Toaster, toast } from 'react-hot-toast';
import { 
  Play, RefreshCw, FileText, Pin, Target, 
  Wifi, WifiOff, Activity, CheckCircle, Sparkles, ExternalLink
} from 'lucide-react';

// Apna Railway URL yahan dalein
const API_BASE = 'https://blogbooster-backend-production.up.railway.app';

export default function App() {
  const [data, setData] = useState({ opportunities: [], articles: [], pinterest: [] });
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('opportunities');
  const [isRunning, setIsRunning] = useState(false);
  const [isOnline, setIsOnline] = useState(false);

  // 🚀 Manual Control Inputs
  const [customNiche, setCustomNiche] = useState('');
  const [customTopic, setCustomTopic] = useState('');

  // ─── Live Connection Check ─────────────────────────────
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

  // ─── Fetch Dashboard Data ──────────────────────────────
  const fetchData = async (showToast = false) => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE}/api/admin/results`);
      setData(res.data);
      if (showToast) toast.success('Data refreshed');
    } catch (err) {
      console.error(err);
      if (showToast) toast.error('Failed to fetch data.');
    } finally {
      setLoading(false);
    }
  };

  // ─── Trigger Auto Pilot (with Custom Data) ─────────────
  const runAutoPilot = async () => {
    setIsRunning(true);
    const toastId = toast.loading('Starting AI Agency...');
    
    try {
      await axios.post(`${API_BASE}/api/run-now`, { 
        niche: customNiche || 'tech', 
        topic: customTopic 
      });
      
      toast.success(customTopic ? `Generating content for: "${customTopic}"` : 'Auto Pilot Started!', { id: toastId });
      
      // 2 minute baad data auto-refresh hoga
      setTimeout(() => {
        fetchData();
        toast.success('Data refreshed with new AI results!', { icon: '✨' });
      }, 120000); 
    } catch (err) {
      toast.error('Failed to start Auto Pilot', { id: toastId });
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
    <div className="min-h-screen bg-[#0B1120] text-slate-200 font-sans selection:bg-emerald-500/30">
      <Toaster position="top-right" toastOptions={{
        style: { background: '#1E293B', color: '#fff', border: '1px solid #334155' },
        success: { iconTheme: { primary: '#10B981', secondary: '#fff' } },
        error: { iconTheme: { primary: '#EF4444', secondary: '#fff' } },
      }} />

      {/* Header */}
      <header className="bg-[#0F172A]/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-emerald-500/20">
            B
          </div>
          <div>
            <h1 className="text-lg font-bold text-white leading-tight">BlogBooster Pro</h1>
            <p className="text-xs text-slate-400">Command Center</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Live Indicator */}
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

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-6 lg:p-8">
        
        {/* 🚀 CONTROL PANEL: Niche & Topic */}
        <div className="bg-slate-900 border border-emerald-500/20 p-6 rounded-2xl mb-8 shadow-2xl shadow-emerald-500/5">
          <h2 className="text-white font-bold mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-400" /> AI Command Center
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input 
              type="text" 
              placeholder="Niche (e.g., Home Decor, Tech, Finance)" 
              value={customNiche}
              onChange={(e) => setCustomNiche(e.target.value)}
              className="bg-slate-950 border border-slate-700 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-emerald-500 transition-colors"
            />
            <input 
              type="text" 
              placeholder="Exact Topic (e.g., Best budget laptops 2026)" 
              value={customTopic}
              onChange={(e) => setCustomTopic(e.target.value)}
              className="bg-slate-950 border border-slate-700 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-emerald-500 transition-colors"
            />
            <button 
              onClick={runAutoPilot} 
              disabled={isRunning || !isOnline}
              className="bg-emerald-500 hover:bg-emerald-400 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Play className={`w-5 h-5 ${isRunning ? 'animate-pulse' : ''}`} />
              {isRunning ? 'Generating...' : 'Generate Content'}
            </button>
          </div>
          <p className="text-xs text-slate-500 mt-3">
            Agar aap "Exact Topic" likhte hain, toh AI seedha usi par kaam karega. Agar khali chhorte hain, toh AI aapke "Niche" se khud keywords dhoondega.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard title="Opportunities" count={data.opportunities.length} icon={<Target className="w-6 h-6 text-blue-400" />} color="blue" />
          <StatCard title="Articles Generated" count={data.articles.length} icon={<FileText className="w-6 h-6 text-emerald-400" />} color="emerald" />
          <StatCard title="Pinterest Kits" count={data.pinterest.length} icon={<Pin className="w-6 h-6 text-red-400" />} color="red" />
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 bg-slate-900 border border-slate-800 rounded-xl mb-8 w-fit">
          {[
            { id: 'opportunities', label: 'Strategy', icon: Target },
            { id: 'articles', label: 'Articles', icon: FileText },
            { id: 'pinterest', label: 'Pinterest', icon: Pin }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-2.5 rounded-lg font-medium flex items-center gap-2 text-sm transition-all duration-200 ${
                activeTab === tab.id 
                  ? 'bg-slate-800 text-white shadow-sm' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="space-y-6 animate-in fade-in duration-500">
          
          {/* 1. Opportunities Tab */}
          {activeTab === 'opportunities' && data.opportunities.map((opp, i) => (
            <div key={i} className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-800 hover:border-slate-700 transition-colors group">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-500/10 rounded-lg"><Activity className="w-5 h-5 text-blue-400" /></div>
                  <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">{opp.keyword}</h3>
                </div>
                <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                  {opp.ranking_probability || 'High'} Chance
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800/50">
                  <p className="text-xs text-slate-500 font-bold mb-1 uppercase tracking-wide">Why Winnable</p>
                  <p className="text-sm text-slate-300 leading-relaxed">{opp.why_winnable}</p>
                </div>
                <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800/50">
                  <p className="text-xs text-slate-500 font-bold mb-1 uppercase tracking-wide">Suggested Angle</p>
                  <p className="text-sm text-slate-300 leading-relaxed">{opp.suggested_angle}</p>
                </div>
              </div>
            </div>
          ))}

          {/* 2. Articles Tab */}
          {activeTab === 'articles' && data.articles.map((art, i) => (
            <div key={i} className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-800">
              <div className="flex justify-between items-center mb-4 pb-4 border-b border-slate-800">
                <h3 className="text-xl font-bold text-white flex items-center gap-3">
                  <FileText className="w-5 h-5 text-emerald-400" /> {art.title}
                </h3>
                <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs px-3 py-1 rounded-full font-bold">
                  GEO Score: {art.geo_score || 95}/100
                </span>
              </div>
              
              {/* Images */}
              {art.images && art.images.length > 0 && (
                <div className="flex gap-3 mb-6 overflow-x-auto pb-2 custom-scrollbar">
                  {art.images.map((img, idx) => (
                    <img key={idx} src={img} alt="Article" className="h-40 w-28 object-cover rounded-lg border border-slate-700 shadow-lg" />
                  ))}
                </div>
              )}

              {/* Content */}
              <div className="bg-[#0B1120] p-5 rounded-xl border border-slate-800 text-sm text-slate-300 max-h-80 overflow-y-auto whitespace-pre-wrap font-mono custom-scrollbar">
                {art.content}
              </div>
              
              <div className="mt-4 flex gap-4 text-xs text-slate-500 font-medium">
                <span className="flex items-center gap-1"><CheckCircle className="w-3.5 h-3.5" /> Words: {art.content?.split(' ').length || 0}</span>
                <span className="flex items-center gap-1"><CheckCircle className="w-3.5 h-3.5" /> Status: {art.workflow_status}</span>
              </div>
            </div>
          ))}

          {/* 3. Pinterest Tab */}
          {activeTab === 'pinterest' && data.pinterest.map((pin, i) => (
            <div key={i} className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-800">
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <Pin className="w-5 h-5 text-red-400" /> {pin.article_title}
              </h3>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {(pin.image_urls || []).map((img, idx) => (
                  <div key={idx} className="relative group rounded-xl overflow-hidden border border-slate-700 aspect-[2/3]">
                    <img src={img} alt="Pin" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center transition-opacity duration-300 backdrop-blur-sm">
                      <a href={img} target="_blank" rel="noreferrer" className="bg-emerald-500 hover:bg-emerald-400 text-white p-3 rounded-full mb-2 transform translate-y-4 group-hover:translate-y-0 transition-all">
                        <ExternalLink className="w-5 h-5" />
                      </a>
                      <span className="text-white text-xs font-medium">Download</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800/50">
                  <p className="text-xs text-red-400 font-bold mb-1 uppercase tracking-wide">Pin Title</p>
                  <p className="text-sm text-white">{pin.pin_titles?.[0]}</p>
                  <p className="text-xs text-slate-500 font-bold mt-3 mb-1 uppercase tracking-wide">Boards</p>
                  <div className="flex flex-wrap gap-2">
                    {pin.boards?.map((b, idx) => <span key={idx} className="bg-slate-800 text-slate-300 text-xs px-2 py-1 rounded-md">{b}</span>)}
                  </div>
                </div>
                <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800/50">
                  <p className="text-xs text-red-400 font-bold mb-1 uppercase tracking-wide">Description</p>
                  <p className="text-sm text-slate-300 leading-relaxed line-clamp-4">{pin.description}</p>
                </div>
              </div>
            </div>
          ))}

          {/* Empty State */}
          {data[activeTab]?.length === 0 && !loading && (
            <div className="text-center py-24 bg-slate-900/30 rounded-2xl border border-slate-800 border-dashed">
              <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <Activity className="w-10 h-10 text-slate-600" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">No Data Yet</h3>
              <p className="text-slate-400 mb-6">Use the Command Center above to generate your first content.</p>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}

// ─── Reusable Stat Card Component ───────────────────────────
function StatCard({ title, count, icon, color }) {
  const colors = {
    blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    red: 'bg-red-500/10 text-red-400 border-red-500/20',
  };

  return (
    <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-800 flex items-center gap-5 hover:bg-slate-900 transition-colors">
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${colors[color]}`}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-slate-400 font-medium mb-1">{title}</p>
        <p className="text-3xl font-bold text-white">{count}</p>
      </div>
    </div>
  );
}
