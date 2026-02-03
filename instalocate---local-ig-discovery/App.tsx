
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Instagram, MapPin, Search, Terminal, Users, ExternalLink, RefreshCw, AlertCircle, ShieldCheck, Zap, Globe, Radio } from 'lucide-react';
import { BHUBANESWAR_NEIGHBORHOODS, SCAN_MESSAGES } from './constants';
import { InstagramUser, ScanLog, Neighborhood, SearchResult } from './types';
import { GeminiService } from './services/geminiService';

const App: React.FC = () => {
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<Neighborhood>(BHUBANESWAR_NEIGHBORHOODS[0]);
  const [isScanning, setIsScanning] = useState(false);
  const [logs, setLogs] = useState<ScanLog[]>([]);
  const [discoveredUsers, setDiscoveredUsers] = useState<InstagramUser[]>([]);
  const [sources, setSources] = useState<{ title: string; uri: string }[]>([]);
  const [customLocality, setCustomLocality] = useState('');
  
  const logEndRef = useRef<HTMLDivElement>(null);
  const gemini = useRef(new GeminiService());

  const addLog = useCallback((message: string, type: ScanLog['type'] = 'info') => {
    setLogs(prev => [...prev, {
      timestamp: new Date().toLocaleTimeString(),
      message,
      type
    }]);
  }, []);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const handleScan = async () => {
    setIsScanning(true);
    setDiscoveredUsers([]);
    setSources([]);
    setLogs([]);
    
    const locality = customLocality || selectedNeighborhood.name;
    addLog(`RADAR INITIALIZED: SECTOR ${locality.toUpperCase()}`, 'info');
    addLog(`CRAWLING ALL LOCAL FREQUENCIES...`, 'warning');

    const simulationSteps = 5;
    for (let i = 0; i < simulationSteps; i++) {
      const msg = SCAN_MESSAGES[Math.floor(Math.random() * SCAN_MESSAGES.length)].replace('{locality}', locality);
      addLog(msg, 'info');
      await new Promise(r => setTimeout(r, 600 + Math.random() * 400));
    }

    try {
      const result = await gemini.current.discoverLocalUsers(`${locality}, Bhubaneswar, Odisha`);
      
      if (result.users.length > 0) {
        addLog(`SCAN COMPLETE. ${result.users.length} SIGNALS DETECTED.`, 'success');
        setDiscoveredUsers(result.users);
        setSources(result.sources);
      } else {
        addLog("ZERO SIGNALS DETECTED IN THIS RADIUS.", "warning");
      }
    } catch (error) {
      addLog("SUBSYSTEM FAILURE: SEARCH ENGINE SYNC LOST.", "error");
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col max-w-7xl mx-auto p-4 md:p-8 space-y-6">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-green-900/50 pb-6">
        <div className="flex items-center gap-4">
          <div className="bg-green-950 border border-green-500/50 p-4 rounded-full shadow-lg shadow-green-500/10">
            <Radio className="text-green-500 w-8 h-8 animate-pulse" />
          </div>
          <div>
            <h1 className="text-3xl font-black tracking-tighter text-green-500 flex items-center gap-2">
              INSTA-RADAR <span className="text-[10px] uppercase font-bold text-black bg-green-500 border border-green-400 px-3 py-1 rounded-full ml-2">V2.0</span>
            </h1>
            <p className="text-green-800 mono text-sm font-bold uppercase tracking-widest">Neighborhood Signal Discovery // Bhubaneswar</p>
          </div>
        </div>
        
        <div className="flex flex-col items-end gap-1">
          <div className="flex items-center gap-2 text-xs bg-black px-4 py-2 rounded-lg border border-green-900/50">
            <ShieldCheck className="w-4 h-4 text-green-500" />
            <span className="text-green-600 font-bold uppercase tracking-tighter">Encrypted Public Search Mode</span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Control Panel */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-black border border-green-900/40 rounded-3xl p-6 shadow-[0_0_50px_rgba(0,0,0,1)] relative overflow-hidden group">
            <div className="absolute inset-0 radar-grid opacity-10"></div>
            <h2 className="text-sm font-black mb-6 flex items-center gap-2 text-green-500 uppercase tracking-widest relative z-10">
              <MapPin className="text-green-500 w-4 h-4" /> Coordinate Target
            </h2>
            
            <div className="space-y-6 relative z-10">
              <div>
                <label className="text-[10px] uppercase tracking-[0.3em] text-green-900 mb-3 block font-black">Pre-set Sectors</label>
                <div className="grid grid-cols-2 gap-2">
                  {BHUBANESWAR_NEIGHBORHOODS.map(n => (
                    <button
                      key={n.id}
                      onClick={() => { setSelectedNeighborhood(n); setCustomLocality(''); }}
                      className={`px-3 py-2 text-[10px] font-black rounded-lg border transition-all uppercase tracking-tighter ${
                        selectedNeighborhood.id === n.id && !customLocality
                          ? 'bg-green-500 border-green-400 text-black' 
                          : 'bg-black border-green-900/50 text-green-900 hover:border-green-500 hover:text-green-500'
                      }`}
                    >
                      {n.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative">
                <label className="text-[10px] uppercase tracking-[0.3em] text-green-900 mb-3 block font-black">Manual Sector Input</label>
                <input 
                  type="text"
                  placeholder="INPUT LOCALITY..."
                  value={customLocality}
                  onChange={(e) => setCustomLocality(e.target.value)}
                  className="w-full bg-black border border-green-900/50 rounded-lg px-4 py-3 text-xs focus:outline-none focus:border-green-500 text-green-500 placeholder:text-green-950 uppercase mono font-bold"
                />
              </div>

              <button
                onClick={handleScan}
                disabled={isScanning}
                className="w-full py-4 bg-green-500 text-black rounded-lg font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-green-400 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-[0_0_20px_rgba(34,197,94,0.3)]"
              >
                {isScanning ? <RefreshCw className="animate-spin w-4 h-4" /> : <Globe className="w-4 h-4" />}
                {isScanning ? 'PULSING...' : 'ENGAGE RADAR SCAN'}
              </button>
            </div>
          </div>

          <div className="bg-black border border-green-900/40 rounded-3xl p-6 shadow-xl relative overflow-hidden">
             <div className="absolute inset-0 radar-grid opacity-5"></div>
            <h2 className="text-sm font-black mb-4 flex items-center gap-2 text-green-500 uppercase tracking-widest relative z-10">
              <Terminal className="text-green-500 w-4 h-4" /> Telemetry Feed
            </h2>
            <div className="bg-black/80 rounded-lg p-4 h-80 overflow-y-auto mono text-[10px] space-y-1.5 border border-green-900/30 relative z-10">
              {logs.length === 0 && <div className="text-green-950 italic">System idle. Awaiting command...</div>}
              {logs.map((log, i) => (
                <div key={i} className="flex gap-2">
                  <span className="text-green-900 shrink-0">{log.timestamp}</span>
                  <span className={
                    log.type === 'success' ? 'text-green-400 font-bold' :
                    log.type === 'error' ? 'text-red-600 font-bold' :
                    log.type === 'warning' ? 'text-amber-500' : 'text-green-700'
                  }>
                    {log.message}
                  </span>
                </div>
              ))}
              <div ref={logEndRef} />
            </div>
          </div>
        </aside>

        {/* Right Column: Results */}
        <main className="lg:col-span-8 space-y-6">
          <div className="bg-black border border-green-900/40 rounded-3xl overflow-hidden flex flex-col min-h-[700px] shadow-2xl relative">
            <div className="absolute inset-0 radar-grid opacity-10 pointer-events-none"></div>
            
            {/* Radar Visualizer */}
            <div className="relative h-64 bg-black overflow-hidden flex items-center justify-center border-b border-green-900/40">
              {/* Radar Circles */}
              <div className="absolute w-[200px] h-[200px] border border-green-900/30 rounded-full"></div>
              <div className="absolute w-[400px] h-[400px] border border-green-900/20 rounded-full"></div>
              <div className="absolute w-[600px] h-[600px] border border-green-900/10 rounded-full"></div>
              
              {/* Radar Sweep */}
              {isScanning && (
                <>
                  <div className="radar-sweep"></div>
                  <div className="scan-line-v2"></div>
                </>
              )}

              <div className="relative z-10 text-center">
                <div className={`p-8 rounded-full bg-black border-2 ${isScanning ? 'border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.4)]' : 'border-green-950'} inline-flex items-center justify-center transition-all duration-500`}>
                   <Users className={`w-14 h-14 ${isScanning ? 'text-green-400' : 'text-green-950'}`} />
                </div>
                <h3 className={`mt-4 font-black text-2xl tracking-tighter uppercase ${isScanning ? 'text-green-400' : 'text-green-900'}`}>
                  {isScanning ? 'TRACKING SIGNALS' : 'RADAR STANDBY'}
                </h3>
                <div className="mt-2 inline-block px-4 py-1 bg-green-950/20 border border-green-900/50 rounded-full">
                   <p className="text-[10px] text-green-600 mono font-black uppercase tracking-widest flex items-center gap-2">
                     <span className={`w-2 h-2 rounded-full ${isScanning ? 'bg-green-500 animate-pulse' : 'bg-green-950'}`}></span>
                     TARGET: {customLocality || selectedNeighborhood.name}
                   </p>
                </div>
              </div>
            </div>

            {/* Results Grid */}
            <div className="p-8 flex-1 flex flex-col relative z-10">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-black text-green-500 uppercase tracking-tighter">
                    Detected Local Frequencies
                  </h2>
                  <p className="text-[10px] text-green-900 mt-1 mono font-bold uppercase tracking-widest">Profiles found within target sector radius.</p>
                </div>
                <div className="bg-green-950/30 px-6 py-3 rounded-xl border border-green-900/50 flex flex-col items-center">
                  <span className="text-2xl font-black text-green-400 leading-none">{discoveredUsers.length}</span>
                  <span className="text-[8px] text-green-700 uppercase font-black tracking-tighter mt-1">Hits</span>
                </div>
              </div>

              {!isScanning && discoveredUsers.length === 0 && (
                <div className="flex-1 flex flex-col items-center justify-center text-green-900 py-20 bg-green-950/5 rounded-3xl border border-dashed border-green-900/20">
                   <Radio className="w-16 h-16 mb-4 opacity-10" />
                   <p className="text-sm font-black uppercase tracking-widest">Sector Unexplored</p>
                   <p className="text-[10px] text-center mt-2 max-w-xs mono font-bold">Initiate high-frequency sweep to capture local Instagram handles.</p>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {discoveredUsers.map((user, idx) => (
                  <div key={idx} className="group bg-black border border-green-900/40 rounded-xl p-5 hover:border-green-400 hover:shadow-[0_0_15px_rgba(34,197,94,0.1)] transition-all relative overflow-hidden flex flex-col justify-between">
                    <div className="absolute top-0 right-0 p-3">
                       <div className="text-[8px] font-black text-green-900 group-hover:text-green-400 transition-colors uppercase tracking-widest">SIG-ID: {idx+1}</div>
                    </div>
                    
                    <div>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-4">
                           <div className="w-10 h-10 bg-green-950 border border-green-900/50 rounded-lg flex items-center justify-center text-green-500 text-lg font-black mono group-hover:border-green-400 transition-all">
                             {user.handle.charAt(0).toUpperCase()}
                           </div>
                           <div className="min-w-0">
                              <h4 className="font-black text-green-500 group-hover:text-green-300 transition-colors truncate uppercase tracking-tighter">@{user.handle}</h4>
                              <p className="text-[10px] text-green-900 font-bold truncate uppercase">{user.name}</p>
                           </div>
                        </div>
                        <a 
                          href={`https://instagram.com/${user.handle}`} 
                          target="_blank" 
                          rel="noreferrer"
                          className="shrink-0 p-2 bg-green-950/30 border border-green-900/50 rounded-lg text-green-500 hover:bg-green-500 hover:text-black transition-all"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                      
                      {user.bio && (
                        <div className="mt-4 p-2 bg-green-950/10 border-l-2 border-green-900 rounded-r-lg group-hover:border-green-500 transition-colors">
                          <p className="text-[10px] text-green-700 italic leading-relaxed mono font-bold">
                            {user.bio}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-2">
                       <span className="text-[8px] px-2 py-0.5 rounded bg-green-950 border border-green-900 text-green-500 font-black uppercase tracking-tighter">
                          {user.category || 'Resident Signal'}
                       </span>
                       <span className={`text-[8px] px-2 py-0.5 rounded border font-black uppercase tracking-tighter ${user.isPublic ? 'bg-green-500 text-black border-green-400' : 'bg-black text-green-900 border-green-900'}`}>
                         {user.isPublic ? 'Unencrypted' : 'Encrypted'}
                       </span>
                    </div>
                  </div>
                ))}
              </div>

              {sources.length > 0 && (
                <div className="mt-12 pt-8 border-t border-green-950">
                  <h5 className="text-[10px] font-black text-green-900 uppercase mb-4 flex items-center gap-2 tracking-[0.4em]">
                    <Globe className="w-3 h-3" /> External Validation Nodes
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {sources.map((s, i) => (
                      <a 
                        key={i} 
                        href={s.uri} 
                        target="_blank" 
                        rel="noreferrer"
                        className="text-[9px] font-black bg-black hover:bg-green-950 text-green-800 hover:text-green-400 px-3 py-1.5 rounded border border-green-950 transition-all flex items-center gap-2 max-w-[200px] truncate uppercase tracking-tighter"
                      >
                        {s.title} <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <div className="bg-green-500/5 border border-green-500/10 rounded-2xl p-5 flex gap-4 items-start">
            <AlertCircle className="w-6 h-6 text-green-500 shrink-0 mt-0.5" />
            <div className="text-[10px] text-green-800 leading-relaxed font-bold uppercase tracking-tight">
              <strong className="text-green-500 block mb-1 font-black tracking-[0.2em]">Scanner Protocol Disclaimer</strong>
              This unit operates on public frequency bands to identify Instagram handle signatures within specified Bhubaneswar sectors. It does not penetrate private account layers or unauthorized databases. All signal detection is based on indexed web footprints, check-ins, and institutional mentions. Sector limits and privacy encryption apply.
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
