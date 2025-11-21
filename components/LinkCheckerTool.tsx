
import React, { useState, useEffect } from 'react';
import { checkLinkStatus } from '../services/linkCheckerService';
import { LinkStatusResult } from '../types';

const statusStyles: { [key in LinkStatusResult['status']]: { bg: string; text: string; border: string; icon: string } } = {
  success: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/30', icon: '✓' },
  redirect: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/30', icon: '→' },
  error: { bg: 'bg-rose-500/10', text: 'text-rose-400', border: 'border-rose-500/30', icon: '!' },
  info: { bg: 'bg-sky-500/10', text: 'text-sky-400', border: 'border-sky-500/30', icon: 'i' },
};

const Loader: React.FC = () => (
    <div className="flex flex-col items-center justify-center py-8 space-y-4">
        <div className="relative w-16 h-16">
            <div className="absolute inset-0 border-t-2 border-cyan-400 rounded-full animate-spin"></div>
            <div className="absolute inset-2 border-r-2 border-purple-400 rounded-full animate-spin-reverse"></div>
        </div>
        <span className="text-slate-300 font-fira-code text-sm tracking-widest animate-pulse">DIAGNOSING ENDPOINT...</span>
        <style>{`
            @keyframes spin-reverse { to { transform: rotate(-360deg); } }
            .animate-spin-reverse { animation: spin-reverse 1s linear infinite; }
        `}</style>
    </div>
);

const LinkCheckerTool: React.FC = () => {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState<LinkStatusResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<LinkStatusResult[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  // Load history on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('linkCheckerHistory');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  // Save history
  const saveToHistory = (newResult: LinkStatusResult) => {
    const updatedHistory = [newResult, ...history].slice(0, 5); // Keep last 5
    setHistory(updatedHistory);
    localStorage.setItem('linkCheckerHistory', JSON.stringify(updatedHistory));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) {
      setError('Please enter a valid URL (e.g., https://google.com).');
      return;
    }
    setError(null);
    setIsLoading(true);
    setResult(null);
    
    try {
      const statusResult = await checkLinkStatus(url);
      const resultWithTimestamp = { ...statusResult, timestamp: Date.now() };
      setResult(resultWithTimestamp);
      saveToHistory(resultWithTimestamp);
    } catch (err) {
      setError('Connection timed out. Please check your internet connection.');
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setToast('Copied to clipboard!');
    setTimeout(() => setToast(null), 2000);
  };

  const downloadReport = () => {
    if (!result) return;
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(result, null, 2));
    const node = document.createElement('a');
    node.setAttribute("href", dataStr);
    node.setAttribute("download", `report-${new Date().toISOString().slice(0,10)}.json`);
    document.body.appendChild(node);
    node.click();
    node.remove();
    setToast('Report downloaded!');
    setTimeout(() => setToast(null), 2000);
  };

  const clearHistory = () => {
      setHistory([]);
      localStorage.removeItem('linkCheckerHistory');
  };

  const currentStatus = result?.status || 'info';
  const styles = statusStyles[currentStatus];

  // Calculate Speed Performance
  const getSpeedColor = (ms: number) => {
      if (ms < 300) return 'bg-emerald-500';
      if (ms < 800) return 'bg-yellow-500';
      return 'bg-red-500';
  };
  const getSpeedLabel = (ms: number) => {
      if (ms < 300) return 'Excellent';
      if (ms < 800) return 'Good';
      return 'Slow';
  };

  return (
    <section id="checker-tool" className="max-w-4xl mx-auto w-full">
      
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-24 right-5 bg-emerald-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 animate-fade-in-down font-bold text-sm flex items-center gap-2">
            <span>✓</span> {toast}
        </div>
      )}

      <div className="bg-[#0f172a]/60 backdrop-blur-xl border border-slate-700 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.3)] p-6 md:p-10 transition-all duration-500">
        <form onSubmit={handleSubmit} className="relative z-10">
          <label className="block text-cyan-400 font-fira-code text-xs font-bold uppercase tracking-widest mb-2">Target URL</label>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg opacity-30 group-hover:opacity-70 transition duration-500 blur"></div>
                <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com"
                className="relative w-full bg-[#0B1120] border border-slate-600 rounded-lg px-5 py-4 text-white placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-cyan-400 focus:border-cyan-400 transition-all duration-300 font-fira-code text-lg shadow-inner"
                required
                />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="relative overflow-hidden bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-cyan-500/25 shadow-cyan-900/20 transform active:scale-95 whitespace-nowrap"
            >
              <span className="relative z-10">{isLoading ? 'Scanning...' : 'Analyze Link'}</span>
              <div className="absolute inset-0 h-full w-full scale-0 rounded-lg transition-all duration-300 group-hover:scale-100 group-hover:bg-cyan-500/30"></div>
            </button>
          </div>
          {error && <p className="text-rose-400 mt-4 text-center font-medium bg-rose-500/10 py-2 rounded border border-rose-500/20">{error}</p>}
        </form>

        <div className="mt-8 min-h-[18rem]">
            {isLoading && <Loader />}
            
            {!isLoading && result && (
                 <div className="animate-fade-in space-y-6">
                    
                    {/* Status Banner */}
                    <div className={`relative overflow-hidden p-6 rounded-xl border ${styles.border} ${styles.bg}`}>
                         {/* Background Glow */}
                        <div className={`absolute -right-10 -top-10 w-40 h-40 rounded-full blur-3xl opacity-20 ${styles.bg.replace('/10', '')}`}></div>
                        
                        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-4">
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold border-2 ${styles.border.replace('/30', '')} ${styles.text} bg-black/20`}>
                                    {styles.icon}
                                </div>
                                <div>
                                    <h2 className="text-slate-400 text-xs font-bold uppercase tracking-wider">HTTP Status</h2>
                                    <p className={`text-3xl font-black tracking-tight ${styles.text}`}>{result.code} <span className="text-xl font-normal opacity-80">{result.message}</span></p>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <button onClick={() => copyToClipboard(JSON.stringify(result, null, 2))} className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors" title="Copy JSON">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                                </button>
                                <button onClick={downloadReport} className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-slate-300 text-sm font-medium transition-colors flex items-center gap-2">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                                    Export Report
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Metrics Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Performance Meter */}
                        <div className="bg-black/20 p-5 rounded-xl border border-slate-700/50">
                            <div className="flex justify-between items-end mb-2">
                                <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Server Response Time</span>
                                <span className={`${getSpeedColor(result.responseTime).replace('bg-', 'text-')} font-bold text-sm`}>{getSpeedLabel(result.responseTime)}</span>
                            </div>
                            <div className="text-2xl font-fira-code text-white mb-3">{result.responseTime} <span className="text-sm text-slate-500">ms</span></div>
                            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                                <div 
                                    className={`h-full ${getSpeedColor(result.responseTime)} transition-all duration-1000 ease-out rounded-full`} 
                                    style={{ width: `${Math.min((result.responseTime / 1500) * 100, 100)}%` }}
                                ></div>
                            </div>
                        </div>

                        {/* Destination Info */}
                        <div className="bg-black/20 p-5 rounded-xl border border-slate-700/50 flex flex-col justify-center">
                            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Destination URL</span>
                            <a 
                                href={result.finalUrl} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="text-cyan-400 hover:text-cyan-300 transition-colors text-sm font-fira-code break-all line-clamp-2 hover:line-clamp-none"
                            >
                                {result.finalUrl}
                                <span className="inline-block ml-1 text-xs opacity-50">↗</span>
                            </a>
                        </div>
                    </div>
                </div>
            )}

            {!isLoading && !result && (
                <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 opacity-60 py-12">
                     <svg className="w-16 h-16 mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    <p className="text-lg font-light">Ready to diagnose.</p>
                    <p className="text-sm">Enter a URL to analyze HTTP headers and latency.</p>
                </div>
            )}
        </div>
      </div>

      {/* Recent History Section */}
      {history.length > 0 && (
        <div className="mt-8 animate-fade-in">
            <div className="flex justify-between items-center mb-4 px-2">
                <h3 className="text-slate-400 text-sm font-bold uppercase tracking-widest">Recent Scans</h3>
                <button onClick={clearHistory} className="text-xs text-rose-400 hover:text-rose-300 hover:underline">Clear History</button>
            </div>
            <div className="bg-slate-900/40 border border-slate-800 rounded-xl overflow-hidden backdrop-blur-sm">
                {history.map((item, index) => (
                    <div key={index} className="p-4 border-b border-slate-800 last:border-0 flex items-center justify-between hover:bg-white/5 transition-colors group">
                        <div className="flex items-center gap-4 overflow-hidden">
                            <div className={`w-2 h-2 rounded-full shrink-0 ${item.status === 'success' ? 'bg-emerald-500' : item.status === 'redirect' ? 'bg-amber-500' : 'bg-rose-500'}`}></div>
                            <div className="flex flex-col min-w-0">
                                <span className="text-slate-300 text-sm font-fira-code truncate">{item.finalUrl}</span>
                                <span className="text-slate-500 text-xs">{item.code} {item.message} • {item.responseTime}ms</span>
                            </div>
                        </div>
                        <button 
                            onClick={() => setUrl(item.finalUrl)}
                            className="opacity-0 group-hover:opacity-100 text-xs bg-slate-800 hover:bg-cyan-600 text-slate-300 hover:text-white px-3 py-1.5 rounded transition-all"
                        >
                            Re-Check
                        </button>
                    </div>
                ))}
            </div>
        </div>
      )}

      <style>{`
        @keyframes fade-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fade-in-down { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
        .animate-fade-in-down { animation: fade-in-down 0.3s ease-out forwards; }
      `}</style>
    </section>
  );
};

export default LinkCheckerTool;
