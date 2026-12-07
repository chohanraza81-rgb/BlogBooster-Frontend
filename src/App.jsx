import { useState, useEffect } from 'react';
import axios from 'axios';
import { Play, RefreshCw, FileText, Pin, Target, CheckCircle } from 'lucide-react';

// API URL (Railway ka URL yahan dalein)
const API_BASE = 'https://blogbooster-backend-production.up.railway.app';

export default function App() {
  const [data, setData] = useState({ opportunities: [], articles: [], pinterest: [] });
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('opportunities');
  const [isRunning, setIsRunning] = useState(false);

  // Data Fetch Function
  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE}/api/admin/results`);
      setData(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Auto Pilot Trigger
  const runAutoPilot = async () => {
    setIsRunning(true);
    try {
      await axios.get(`${API_BASE}/api/run-now`);
      alert('Auto Pilot Started! Check Railway logs. Refresh in 2-3 minutes.');
      setTimeout(fetchData, 180000); // Refresh data after 3 mins
    } catch (err) {
      alert('Failed to start Auto Pilot');
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-navy-900 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">B</div>
          <h1 className="text-xl font-bold">My AI Agency</h1>
        </div>
        <div className="flex gap-3">
          <button onClick={fetchData} className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition">
            <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <button 
            onClick={runAutoPilot} 
            disabled={isRunning}
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition disabled:opacity-50"
          >
            <Play className="w-4 h-4" />
            {isRunning ? 'Starting...' : 'Run Auto Pilot'}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto p-6">
        
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center"><Target /></div>
            <div><p className="text-sm text-gray-500">Opportunities</p><p className="text-2xl font-bold">{data.opportunities.length}</p></div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
            <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center"><FileText /></div>
            <div><p className="text-sm text-gray-500">Articles Written</p><p className="text-2xl font-bold">{data.articles.length}</p></div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
            <div className="w-10 h-10 bg-red-50 text-red-600 rounded-lg flex items-center justify-center"><Pin /></div>
            <div><p className="text-sm text-gray-500">Pinterest Kits</p><p className="text-2xl font-bold">{data.pinterest.length}</p></div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-gray-200">
          {['opportunities', 'articles', 'pinterest'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 font-medium capitalize border-b-2 transition ${activeTab === tab ? 'border-emerald-500 text-emerald-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="space-y-4">
          
          {/* Opportunities Tab */}
          {activeTab === 'opportunities' && data.opportunities.map((opp, i) => (
            <div key={i} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-navy-900">{opp.keyword}</h3>
                <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-bold uppercase">{opp.ranking_probability || 'High'} Chance</span>
              </div>
              <p className="text-sm text-gray-600 mb-2"><strong className="text-navy-900">Why:</strong> {opp.why_winnable}</p>
              <p className="text-sm text-gray-600"><strong className="text-navy-900">Angle:</strong> {opp.suggested_angle}</p>
            </div>
          ))}

          {/* Articles Tab */}
          {activeTab === 'articles' && data.articles.map((art, i) => (
            <div key={i} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-navy-900">{art.title}</h3>
                <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full font-bold">GEO Score: {art.geo_score}/100</span>
              </div>
              <div className="flex gap-4 mb-4 text-sm text-gray-500">
                <span>Words: {art.content?.split(' ').length || 0}</span>
                <span>Status: {art.workflow_status}</span>
              </div>
              
              {/* Show Images if any */}
              {art.images && art.images.length > 0 && (
                <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                  {art.images.map((img, idx) => (
                    <img key={idx} src={img} alt="Article" className="h-32 object-cover rounded-lg border border-gray-200" />
                  ))}
                </div>
              )}

              {/* Content Preview */}
              <div className="bg-gray-50 p-4 rounded-lg text-sm text-gray-700 max-h-60 overflow-y-auto whitespace-pre-wrap font-mono">
                {art.content}
              </div>
            </div>
          ))}

          {/* Pinterest Tab */}
          {activeTab === 'pinterest' && data.pinterest.map((pin, i) => (
            <div key={i} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
              <h3 className="text-lg font-bold text-navy-900 mb-4">{pin.article_title}</h3>
              
              <div className="grid grid-cols-3 gap-4 mb-4">
                {(pin.image_urls || []).map((img, idx) => (
                  <div key={idx} className="relative group">
                    <img src={img} alt="Pin" className="w-full aspect-[2/3] object-cover rounded-lg border border-gray-200" />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition rounded-lg">
                      <a href={img} target="_blank" rel="noreferrer" className="text-white text-xs bg-emerald-500 px-3 py-1 rounded-full font-medium">Download</a>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <p className="text-sm"><strong>Title:</strong> {pin.pin_titles?.[0]}</p>
                <p className="text-sm text-gray-600"><strong>Description:</strong> {pin.description}</p>
                <p className="text-sm"><strong>Boards:</strong> {pin.boards?.join(', ')}</p>
              </div>
            </div>
          ))}

          {data[activeTab]?.length === 0 && !loading && (
            <div className="text-center py-20 text-gray-500">
              <CheckCircle className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p>No data yet. Click "Run Auto Pilot" to generate.</p>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
