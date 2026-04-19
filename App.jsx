import React, { useState, useEffect, useMemo } from 'react';
import { 
  Trash2, Map, BarChart3, Settings, Bell, Search, Menu, 
  Moon, Sun, LogOut, Navigation, Zap, Award, Mic, AlertTriangle, CheckCircle2
} from 'lucide-react';
import { 
  LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar 
} from 'recharts';

// --- SIMULATED DATA & CONSTANTS ---
const INITIAL_BINS = [
  { id: 'B001', location: 'Tech Park Block A', fillLevel: 85, type: 'Dry', lat: 20, lng: 30, lastCollected: '2023-10-25' },
  { id: 'B002', location: 'Tech Park Block B', fillLevel: 42, type: 'Wet', lat: 40, lng: 60, lastCollected: '2023-10-26' },
  { id: 'B003', location: 'Cafeteria Main', fillLevel: 95, type: 'Food', lat: 60, lng: 40, lastCollected: '2023-10-24' },
  { id: 'B004', location: 'Library Entrance', fillLevel: 15, type: 'Dry', lat: 30, lng: 70, lastCollected: '2023-10-27' },
  { id: 'B005', location: 'Hostel Zone 1', fillLevel: 68, type: 'Mixed', lat: 75, lng: 80, lastCollected: '2023-10-26' },
  { id: 'B006', location: 'Sports Complex', fillLevel: 22, type: 'Plastic', lat: 80, lng: 20, lastCollected: '2023-10-27' },
];

const ANALYTICS_DATA = [
  { name: 'Mon', waste: 400, recycled: 240 },
  { name: 'Tue', waste: 300, recycled: 139 },
  { name: 'Wed', waste: 550, recycled: 380 },
  { name: 'Thu', waste: 450, recycled: 290 },
  { name: 'Fri', waste: 600, recycled: 480 },
  { name: 'Sat', waste: 700, recycled: 380 },
  { name: 'Sun', waste: 350, recycled: 190 },
];

export default function App() {
  // --- STATE MANAGEMENT ---
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [bins, setBins] = useState(INITIAL_BINS);
  const [alerts, setAlerts] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isListening, setIsListening] = useState(false);

  // --- IoT SENSOR SIMULATION (Real-time updates) ---
  useEffect(() => {
    if (!isLoggedIn) return;

    const interval = setInterval(() => {
      setBins(currentBins => {
        const newBins = currentBins.map(bin => {
          // Randomly increase fill level by 0-3% to simulate garbage being thrown
          const increase = Math.floor(Math.random() * 4);
          const newLevel = Math.min(100, bin.fillLevel + increase);
          
          // Generate Alert if bin crosses 90%
          if (newLevel >= 90 && bin.fillLevel < 90) {
            addAlert(`Critical: ${bin.location} bin (${bin.id}) is almost full!`);
          }
          return { ...bin, fillLevel: newLevel };
        });
        return newBins;
      });
    }, 5000); // Update every 5 seconds for demo purposes

    return () => clearInterval(interval);
  }, [isLoggedIn]);

  // --- HELPER FUNCTIONS ---
  const addAlert = (msg) => {
    setAlerts(prev => [{ id: Date.now(), msg, time: new Date().toLocaleTimeString() }, ...prev].slice(0, 5));
  };

  const getStatusColor = (level) => {
    if (level < 50) return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
    if (level < 85) return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
    return 'text-rose-500 bg-rose-500/10 border-rose-500/20';
  };

  const getProgressColor = (level) => {
    if (level < 50) return 'bg-emerald-500';
    if (level < 85) return 'bg-amber-500';
    return 'bg-rose-500';
  };

  // --- INNOVATIVE FEATURE: AI Prediction Simulation ---
  const predictFullTime = (fillLevel) => {
    if (fillLevel >= 100) return "Full Now";
    if (fillLevel >= 90) return "< 1 Hour";
    if (fillLevel >= 70) return "~ 3 Hours";
    if (fillLevel >= 40) return "By Evening";
    return "Tomorrow";
  };

  // --- INNOVATIVE FEATURE: Voice Assistant Simulation ---
  const handleVoiceCommand = () => {
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      const criticalBins = bins.filter(b => b.fillLevel >= 90);
      let speechText = `System update. You have ${criticalBins.length} critical bins. `;
      if (criticalBins.length > 0) {
        speechText += `Please dispatch a truck to ${criticalBins[0].location}.`;
      } else {
        speechText += "All areas are currently clean.";
      }
      
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(speechText);
        window.speechSynthesis.speak(utterance);
        addAlert("Voice command executed: Status Report");
      } else {
        alert("Text-to-speech not supported in this browser.");
      }
    }, 1500);
  };

  // --- DERIVED STATE ---
  const stats = useMemo(() => {
    const critical = bins.filter(b => b.fillLevel >= 85).length;
    const avgFill = Math.round(bins.reduce((acc, b) => acc + b.fillLevel, 0) / bins.length);
    return { total: bins.length, critical, avgFill };
  }, [bins]);

  // --- COMPONENTS ---
  if (!isLoggedIn) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${darkMode ? 'bg-slate-900' : 'bg-gray-50'}`}>
        <div className={`p-8 rounded-2xl shadow-2xl w-full max-w-md ${darkMode ? 'bg-slate-800 text-white' : 'bg-white text-slate-900'}`}>
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-emerald-500/20 rounded-full">
              <Zap className="w-12 h-12 text-emerald-500" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-center mb-2">EcoSync AI</h1>
          <p className="text-center text-sm opacity-70 mb-8">Smart City Waste Management Portal</p>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Admin ID</label>
              <input type="text" defaultValue="admin@ecosync.city" className={`w-full px-4 py-2 rounded-lg border ${darkMode ? 'bg-slate-700 border-slate-600 focus:border-emerald-500' : 'bg-gray-50 border-gray-300 focus:border-emerald-500'} outline-none transition-colors`} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <input type="password" defaultValue="password123" className={`w-full px-4 py-2 rounded-lg border ${darkMode ? 'bg-slate-700 border-slate-600 focus:border-emerald-500' : 'bg-gray-50 border-gray-300 focus:border-emerald-500'} outline-none transition-colors`} />
            </div>
            <button 
              onClick={() => setIsLoggedIn(true)}
              className="w-full py-3 mt-6 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-medium transition-colors shadow-lg shadow-emerald-500/30"
            >
              Access Command Center
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex transition-colors duration-300 ${darkMode ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* SIDEBAR */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} border-r transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-6 flex items-center gap-3">
          <Zap className="w-8 h-8 text-emerald-500" />
          <span className="text-xl font-bold tracking-tight">EcoSync AI</span>
        </div>
        
        <nav className="px-4 py-6 space-y-2">
          {[
            { id: 'dashboard', icon: BarChart3, label: 'Command Center' },
            { id: 'map', icon: Map, label: 'Live City Map' },
            { id: 'routes', icon: Navigation, label: 'AI Route Optimizer' },
            { id: 'analytics', icon: Award, label: 'Sustainability Score' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === item.id ? 'bg-emerald-500/10 text-emerald-500 font-semibold' : 'hover:bg-slate-500/10 opacity-70 hover:opacity-100'}`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-700/50">
          <button onClick={() => setIsLoggedIn(false)} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-rose-500/10 text-rose-500 transition-colors">
            <LogOut className="w-5 h-5" />
            System Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* HEADER */}
        <header className={`h-20 px-6 flex items-center justify-between border-b ${darkMode ? 'bg-slate-800/50 border-slate-700 backdrop-blur-md' : 'bg-white/80 border-slate-200 backdrop-blur-md'} sticky top-0 z-40`}>
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2 rounded-lg bg-slate-500/10">
              <Menu className="w-5 h-5" />
            </button>
            <h2 className="text-2xl font-semibold capitalize hidden sm:block">
              {activeTab.replace('-', ' ')}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={handleVoiceCommand}
              className={`p-2.5 rounded-full transition-all ${isListening ? 'bg-emerald-500 animate-pulse text-white shadow-[0_0_15px_rgba(16,185,129,0.5)]' : 'bg-slate-500/10 hover:bg-slate-500/20'}`}
              title="AI Voice Assistant"
            >
              <Mic className="w-5 h-5" />
            </button>
            
            <div className="relative">
              <button className="p-2.5 rounded-full bg-slate-500/10 hover:bg-slate-500/20 relative">
                <Bell className="w-5 h-5" />
                {alerts.length > 0 && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full animate-ping"></span>
                )}
                {alerts.length > 0 && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full"></span>
                )}
              </button>
            </div>

            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-full bg-slate-500/10 hover:bg-slate-500/20"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-emerald-400 to-cyan-500 border-2 border-slate-800 ml-2"></div>
          </div>
        </header>

        {/* SCROLLABLE CONTENT AREA */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          
          {/* TAB: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              
              {/* TOP STATS */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { title: 'Total Smart Bins', value: stats.total, icon: Trash2, color: 'text-blue-500', bg: 'bg-blue-500/10' },
                  { title: 'Critical Status', value: stats.critical, icon: AlertTriangle, color: 'text-rose-500', bg: 'bg-rose-500/10' },
                  { title: 'Average Fill Level', value: `${stats.avgFill}%`, icon: BarChart3, color: 'text-amber-500', bg: 'bg-amber-500/10' },
                  { title: 'System Health', value: '98.9%', icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
                ].map((stat, i) => (
                  <div key={i} className={`p-6 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} shadow-sm flex items-center gap-4 hover:-translate-y-1 transition-transform`}>
                    <div className={`p-4 rounded-xl ${stat.bg}`}>
                      <stat.icon className={`w-8 h-8 ${stat.color}`} />
                    </div>
                    <div>
                      <p className="text-sm opacity-70 font-medium">{stat.title}</p>
                      <h3 className="text-3xl font-bold">{stat.value}</h3>
                    </div>
                  </div>
                ))}
              </div>

              {/* MAIN CONTENT GRID */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* BINS GRID */}
                <div className="lg:col-span-2 space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                      <Trash2 className="w-5 h-5 text-emerald-500" /> Live Bin Monitor
                    </h3>
                    <span className="text-sm px-3 py-1 bg-emerald-500/10 text-emerald-500 rounded-full border border-emerald-500/20 font-medium">Live IoT Sync Active</span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {bins.map(bin => (
                      <div key={bin.id} className={`p-6 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} shadow-sm relative overflow-hidden group`}>
                        {/* Status Badge */}
                        <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(bin.fillLevel)}`}>
                          {bin.fillLevel >= 85 ? 'ACTION REQUIRED' : bin.fillLevel >= 50 ? 'MONITORING' : 'OPTIMAL'}
                        </div>
                        
                        <h4 className="text-lg font-bold mb-1">{bin.location}</h4>
                        <p className="text-sm opacity-60 mb-6 flex items-center gap-2">
                          ID: {bin.id} <span className="w-1 h-1 rounded-full bg-slate-500"></span> Type: {bin.type}
                        </p>

                        {/* Progress Bar */}
                        <div className="mb-2 flex justify-between items-end">
                          <span className="text-4xl font-black">{bin.fillLevel}<span className="text-xl opacity-50">%</span></span>
                          <span className="text-sm font-medium opacity-70">Capacity</span>
                        </div>
                        <div className={`h-3 w-full rounded-full overflow-hidden ${darkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>
                          <div 
                            className={`h-full ${getProgressColor(bin.fillLevel)} transition-all duration-1000 ease-out`}
                            style={{ width: `${bin.fillLevel}%` }}
                          />
                        </div>

                        {/* AI Prediction */}
                        <div className={`mt-6 p-3 rounded-xl flex items-center gap-3 ${darkMode ? 'bg-slate-900/50' : 'bg-slate-50'}`}>
                          <Zap className="w-4 h-4 text-purple-500" />
                          <div>
                            <p className="text-xs opacity-70">AI Prediction</p>
                            <p className="text-sm font-semibold">Est. Full: {predictFullTime(bin.fillLevel)}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* NOTIFICATIONS & ACTIVITY */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <Bell className="w-5 h-5 text-amber-500" /> System Alerts
                  </h3>
                  <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} h-[calc(100%-3rem)] flex flex-col`}>
                    {alerts.length === 0 ? (
                      <div className="flex-1 flex flex-col items-center justify-center opacity-50 text-center">
                        <CheckCircle2 className="w-12 h-12 mb-2 text-emerald-500" />
                        <p>No critical alerts right now.<br/>City is clean!</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {alerts.map(alert => (
                          <div key={alert.id} className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 flex gap-3 items-start animate-in slide-in-from-right-4">
                            <AlertTriangle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                            <div>
                              <p className="text-sm font-medium text-rose-500 leading-tight">{alert.msg}</p>
                              <p className="text-xs mt-1 opacity-70">{alert.time}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB: MAP & ROUTE OPTIMIZATION */}
          {(activeTab === 'map' || activeTab === 'routes') && (
            <div className="h-full flex flex-col space-y-6 animate-in fade-in duration-500">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-1">{activeTab === 'routes' ? 'AI Route Optimizer' : 'Live Spatial View'}</h2>
                  <p className="opacity-70">Simulated geospatial tracking of smart assets.</p>
                </div>
                {activeTab === 'routes' && (
                  <button className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-medium transition-colors shadow-lg shadow-emerald-500/30 flex items-center gap-2">
                    <Navigation className="w-4 h-4" /> Dispatch Truck
                  </button>
                )}
              </div>

              {/* SIMULATED MAP INTERFACE */}
              <div className={`flex-1 rounded-2xl border relative overflow-hidden ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-200 border-slate-300'}`}>
                {/* Map Grid Background Pattern */}
                <div className="absolute inset-0" style={{ backgroundImage: `radial-gradient(${darkMode ? '#334155' : '#cbd5e1'} 1px, transparent 1px)`, backgroundSize: '20px 20px', opacity: 0.4 }}></div>
                
                {/* Path drawing for route optimization */}
                {activeTab === 'routes' && (
                  <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 10 }}>
                    <path 
                      d="M 20% 30% L 60% 40% L 75% 80%" 
                      fill="none" 
                      stroke="#10b981" 
                      strokeWidth="3" 
                      strokeDasharray="8 8"
                      className="animate-[dash_2s_linear_infinite]"
                    />
                  </svg>
                )}

                {/* Map Markers */}
                {bins.map(bin => (
                  <div 
                    key={bin.id}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 group z-20 cursor-pointer"
                    style={{ left: `${bin.lat}%`, top: `${bin.lng}%` }}
                  >
                    {/* Pulsing effect for critical bins */}
                    {bin.fillLevel >= 85 && (
                       <div className="absolute inset-0 bg-rose-500 rounded-full animate-ping opacity-75"></div>
                    )}
                    
                    <div className={`relative w-8 h-8 rounded-full border-2 flex items-center justify-center shadow-lg ${
                      bin.fillLevel >= 85 ? 'bg-rose-500 border-white text-white' : 
                      bin.fillLevel >= 50 ? 'bg-amber-500 border-white text-white' : 
                      'bg-emerald-500 border-white text-white'
                    }`}>
                      <Trash2 className="w-4 h-4" />
                    </div>

                    {/* Map Tooltip */}
                    <div className={`absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-48 p-3 rounded-xl shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none ${darkMode ? 'bg-slate-900 border border-slate-700' : 'bg-white border border-slate-200'}`}>
                      <p className="font-bold text-sm">{bin.location}</p>
                      <p className="text-xs opacity-70 mb-2">ID: {bin.id}</p>
                      <div className="flex justify-between items-center text-xs font-semibold">
                        <span>Fill Level:</span>
                        <span className={bin.fillLevel >= 85 ? 'text-rose-500' : 'text-emerald-500'}>{bin.fillLevel}%</span>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Legend */}
                <div className={`absolute bottom-6 right-6 p-4 rounded-xl border backdrop-blur-md ${darkMode ? 'bg-slate-900/80 border-slate-700' : 'bg-white/80 border-slate-200'}`}>
                  <h4 className="text-xs font-bold uppercase mb-3 opacity-70">Map Legend</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-emerald-500"></div> Optimal (0-49%)</div>
                    <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-amber-500"></div> Nearing Capacity (50-84%)</div>
                    <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-rose-500"></div> Action Required (85-100%)</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB: ANALYTICS (GAMIFICATION & STATS) */}
          {activeTab === 'analytics' && (
            <div className="space-y-8 animate-in fade-in duration-500">
              
              {/* Gamification Banner */}
              <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="relative z-10 text-center md:text-left mb-6 md:mb-0">
                  <h2 className="text-3xl font-bold mb-2">City Cleanliness Score: A+</h2>
                  <p className="opacity-90 max-w-xl">Your smart routing algorithms have reduced fuel consumption by 24% and zero bins have overflowed this week. Great job, Admin!</p>
                </div>
                <div className="relative z-10 w-32 h-32 bg-white/20 rounded-full flex items-center justify-center border-4 border-white/30 backdrop-blur-sm">
                  <Award className="w-16 h-16 text-white" />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Chart 1 */}
                <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
                  <h3 className="text-lg font-bold mb-6">Waste Collection vs Recycling (Weekly)</h3>
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={ANALYTICS_DATA}>
                        <defs>
                          <linearGradient id="colorWaste" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="colorRecycle" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#334155' : '#e2e8f0'} vertical={false} />
                        <XAxis dataKey="name" stroke={darkMode ? '#94a3b8' : '#64748b'} />
                        <YAxis stroke={darkMode ? '#94a3b8' : '#64748b'} />
                        <RechartsTooltip contentStyle={{ backgroundColor: darkMode ? '#1e293b' : '#fff', borderColor: darkMode ? '#334155' : '#e2e8f0', color: darkMode ? '#fff' : '#000', borderRadius: '0.5rem' }} />
                        <Area type="monotone" dataKey="waste" name="General Waste (kg)" stroke="#f43f5e" fillOpacity={1} fill="url(#colorWaste)" />
                        <Area type="monotone" dataKey="recycled" name="Recycled (kg)" stroke="#10b981" fillOpacity={1} fill="url(#colorRecycle)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Chart 2 */}
                <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
                  <h3 className="text-lg font-bold mb-6">Efficiency Matrix (Truck Dispatch)</h3>
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={ANALYTICS_DATA}>
                        <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#334155' : '#e2e8f0'} vertical={false} />
                        <XAxis dataKey="name" stroke={darkMode ? '#94a3b8' : '#64748b'} />
                        <YAxis stroke={darkMode ? '#94a3b8' : '#64748b'} />
                        <RechartsTooltip cursor={{fill: darkMode ? '#334155' : '#f1f5f9'}} contentStyle={{ backgroundColor: darkMode ? '#1e293b' : '#fff', borderColor: darkMode ? '#334155' : '#e2e8f0', color: darkMode ? '#fff' : '#000', borderRadius: '0.5rem' }} />
                        <Bar dataKey="recycled" name="Routes Optimized" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>
      
      {/* Global Styles for Animations */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes dash {
          to { stroke-dashoffset: -16; }
        }
      `}} />
    </div>
  );
}