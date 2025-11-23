## gelistirilmis app.tsx'i lutfen implemente et. farkli bir degisim yapma. kesinlikle image'lari elleme. dashboard sayfasini ayir. cunku su anda Tek bir App.tsx dosyası içinde hem Landing Page hem de Dashboard (ve alt sayfaları olan Overview, Reports, Settings) bulunuyor. Evet dostum, kesinlikle içinde. Tek bir App.tsx dosyası içinde hem Landing Page hem de Dashboard (ve alt sayfaları olan Overview, Reports, Settings) bulunuyor.

## Sistem şu mantıkla çalışıyor:

### State Yönetimi: const [currentView, setCurrentView] = useState('landing'); satırı ile sayfa varsayılan olarak "Landing" modunda açılıyor.

### Geçiş: Sen "QUICK START", "LOG IN" veya "START FREE TRIAL" butonuna bastığında bu state 'overview' olarak değişiyor.

### Dashboard Render: Kodun en altındaki return (...) bloğu devreye giriyor ve Dashboard arayüzünü (Sidebar + İçerik) ekrana basıyor.

### Kodun içindeki şu bileşenler Dashboard'u oluşturuyor:

- DashboardSidebar: Sol menü.
- OverviewView: Ana dashboard ekranı (Hızlı aksiyonlar).
- ReportsView: Rapor listesi.
- SettingsView: Profil ayarları.

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
ArrowRight, Search, Cpu, Database, Globe,
LayoutDashboard, FileText, Settings, Plus, Upload,
ChevronRight, Clock, CheckCircle2, AlertCircle, File,
LogOut, User, Bell
} from 'lucide-react';

// --- CONFIGURATION & STYLES ---

const MathGridBackground = ({ opacity = 0.05 }) => (

  <div 
    className="fixed inset-0 pointer-events-none z-[-1]"
    style={{
      backgroundColor: "#F0E8D5", // Cream
      backgroundImage: `
        linear-gradient(to right, rgba(33, 40, 68, ${opacity}) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(33, 40, 68, ${opacity}) 1px, transparent 1px)
      `,
      backgroundSize: '40px 40px'
    }}
  />
);

const ImageZone = ({ label, className, style }) => (

  <div 
    className={`border-2 border-dashed border-yellow-500/50 bg-yellow-500/10 flex items-center justify-center text-xs font-mono text-yellow-700 font-bold uppercase tracking-widest ${className}`}
    style={style}
  >
    {label} _IMG
  </div>
);

// --- MOCK DATA ---

const RECENT_REPORTS = [
{ id: 1, company: "Acme Corp", date: "Today, 10:23 AM", type: "Meeting Dossier", status: "ready" },
{ id: 2, company: "Globex Inc", date: "Yesterday, 4:50 PM", type: "Risk Analysis", status: "ready" },
{ id: 3, company: "Soylent Corp", date: "Nov 21, 2024", type: "Financial Deep Dive", status: "processing" },
{ id: 4, company: "Umbrella Corp", date: "Nov 20, 2024", type: "Meeting Dossier", status: "error" },
{ id: 5, company: "Cyberdyne Systems", date: "Nov 19, 2024", type: "Lead Qualification", status: "ready" },
];

const RECENT_DOCS = [
{ id: 1, name: "annual_report_2023.pdf", size: "4.2 MB", status: "synced" },
{ id: 2, name: "q3_earnings_transcript.docx", size: "1.8 MB", status: "processing" },
{ id: 3, name: "competitor_analysis_v2.pdf", size: "12.5 MB", status: "synced" },
];

// --- DASHBOARD COMPONENTS ---

const StatusBadge = ({ status }) => {
const styles = {
ready: "bg-green-100 text-green-700 border-green-200",
processing: "bg-yellow-100 text-yellow-700 border-yellow-200",
error: "bg-red-100 text-red-700 border-red-200",
synced: "bg-blue-100 text-blue-700 border-blue-200",
};

const labels = {
ready: "Ready",
processing: "Processing",
error: "Failed",
synced: "Synced",
};

return (
<span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase border ${styles[status]}`}>
{labels[status]}
</span>
);
};

const DashboardSidebar = ({ currentView, setView }) => {
const menu = [
{ id: 'overview', label: 'Overview', icon: LayoutDashboard },
{ id: 'reports', label: 'Reports', icon: FileText },
{ id: 'settings', label: 'Settings', icon: Settings },
];

return (

<div className="w-64 border-r border-[#212844]/10 h-full bg-[#F0E8D5] flex flex-col p-6 fixed left-0 top-0 bottom-0 z-50">
<div className="font-extrabold text-xl tracking-tighter flex items-center gap-2 mb-12">
<div className="w-4 h-4 bg-[#212844]" />
filer.
</div>

       <nav className="space-y-2">
         {menu.map((item) => (
           <button
             key={item.id}
             onClick={() => setView(item.id)}
             className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
               currentView === item.id
                 ? 'bg-[#212844] text-[#F0E8D5] shadow-lg'
                 : 'text-[#212844]/60 hover:bg-[#212844]/5 hover:text-[#212844]'
             }`}
           >
             <item.icon size={18} />
             {item.label}
           </button>
         ))}
       </nav>

       <div className="mt-auto pt-6 border-t border-[#212844]/10">
          <div className="flex items-center gap-3 px-4 py-2">
             <div className="w-8 h-8 rounded-full bg-[#212844] text-[#F0E8D5] flex items-center justify-center font-bold text-xs">MK</div>
             <div className="text-xs">
                <div className="font-bold text-[#212844]">Mert K.</div>
                <div className="text-[#212844]/50">Pro Plan</div>
             </div>
          </div>
       </div>
    </div>

);
};

const OverviewView = () => (

  <div className="space-y-8 animate-in fade-in duration-500">
    {/* Quick Actions */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
       <button className="h-32 rounded-2xl bg-white border-2 border-[#212844]/5 hover:border-[#212844] transition-all p-6 flex items-start justify-between group shadow-sm hover:shadow-md">
          <div className="text-left">
             <div className="w-10 h-10 rounded-full bg-[#212844]/5 flex items-center justify-center mb-4 text-[#212844] group-hover:bg-[#212844] group-hover:text-white transition-colors">
                <Plus size={20} />
             </div>
             <h3 className="font-bold text-[#212844]">New Analysis</h3>
             <p className="text-xs text-[#212844]/60 mt-1">Start a new agent scan</p>
          </div>
          <ArrowRight className="text-[#212844]/20 group-hover:text-[#212844] transition-colors" />
       </button>
       
       <button className="h-32 rounded-2xl bg-white border-2 border-[#212844]/5 hover:border-[#212844] transition-all p-6 flex items-start justify-between group shadow-sm hover:shadow-md">
          <div className="text-left">
             <div className="w-10 h-10 rounded-full bg-[#212844]/5 flex items-center justify-center mb-4 text-[#212844] group-hover:bg-[#212844] group-hover:text-white transition-colors">
                <Upload size={20} />
             </div>
             <h3 className="font-bold text-[#212844]">Upload Documents</h3>
             <p className="text-xs text-[#212844]/60 mt-1">PDF, Word or Excel</p>
          </div>
          <ArrowRight className="text-[#212844]/20 group-hover:text-[#212844] transition-colors" />
       </button>
    </div>

    {/* Recent Reports */}
    <div className="bg-white rounded-3xl border border-[#212844]/10 overflow-hidden shadow-sm">
       <div className="px-6 py-4 border-b border-[#212844]/5 flex justify-between items-center bg-[#212844]/[0.02]">
          <h3 className="font-bold text-[#212844]">Recent Reports</h3>
          <button className="text-xs font-mono text-[#212844]/60 hover:text-[#212844]">VIEW ALL</button>
       </div>
       <div>
          {RECENT_REPORTS.map((report) => (
             <div key={report.id} className="px-6 py-4 border-b border-[#212844]/5 hover:bg-[#F0E8D5]/20 transition-colors flex items-center justify-between last:border-0">
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-lg bg-[#212844] text-[#F0E8D5] flex items-center justify-center font-bold text-sm">
                      {report.company.substring(0, 2).toUpperCase()}
                   </div>
                   <div>
                      <h4 className="font-bold text-sm text-[#212844]">{report.company}</h4>
                      <div className="text-xs text-[#212844]/50 flex items-center gap-2">
                         <span>{report.type}</span>
                         <span className="w-1 h-1 rounded-full bg-[#212844]/20" />
                         <span>{report.date}</span>
                      </div>
                   </div>
                </div>
                <div className="flex items-center gap-4">
                   <StatusBadge status={report.status} />
                   <ChevronRight size={16} className="text-[#212844]/20" />
                </div>
             </div>
          ))}
       </div>
    </div>

    {/* Recent Docs (Mini) */}
    <div className="bg-white rounded-3xl border border-[#212844]/10 overflow-hidden shadow-sm">
       <div className="px-6 py-4 border-b border-[#212844]/5 bg-[#212844]/[0.02]">
          <h3 className="font-bold text-[#212844]">Knowledge Base Imports</h3>
       </div>
       <div className="p-2">
          {RECENT_DOCS.map((doc) => (
             <div key={doc.id} className="px-4 py-3 rounded-xl hover:bg-[#F0E8D5]/30 flex items-center justify-between group cursor-pointer transition-colors">
                <div className="flex items-center gap-3">
                   <File size={16} className="text-[#212844]/40" />
                   <span className="text-sm font-medium text-[#212844]">{doc.name}</span>
                </div>
                <div className="flex items-center gap-3">
                   <span className="text-xs font-mono text-[#212844]/40">{doc.size}</span>
                   <StatusBadge status={doc.status} />
                </div>
             </div>
          ))}
       </div>
    </div>

  </div>
);

const ReportsView = () => (

  <div className="space-y-6 animate-in fade-in duration-500">
    <div className="flex items-center justify-between">
       <div className="relative max-w-md w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#212844]/40" size={18} />
          <input className="w-full h-10 pl-10 pr-4 rounded-xl border border-[#212844]/10 bg-white text-sm focus:outline-none focus:border-[#212844]" placeholder="Search reports..." />
       </div>
       <button className="h-10 px-4 bg-[#212844] text-[#F0E8D5] rounded-xl text-sm font-medium hover:bg-[#212844]/90">
          Filter
       </button>
    </div>

    {/* Same List Logic but Expanded */}
    <div className="bg-white rounded-3xl border border-[#212844]/10 overflow-hidden shadow-sm min-h-[500px]">
       {RECENT_REPORTS.map((report) => (
         <div key={report.id} className="px-6 py-5 border-b border-[#212844]/5 hover:bg-[#F0E8D5]/20 cursor-pointer transition-colors flex items-center justify-between group">
            <div className="flex items-center gap-4">
               <div className="w-10 h-10 rounded-lg bg-[#F0E8D5] text-[#212844] flex items-center justify-center font-bold text-sm group-hover:bg-[#212844] group-hover:text-[#F0E8D5] transition-colors">
                  <FileText size={18} />
               </div>
               <div>
                  <h4 className="font-bold text-sm text-[#212844]">{report.company}</h4>
                  <div className="text-xs text-[#212844]/50">{report.type}</div>
               </div>
            </div>
            <div className="flex items-center gap-6">
               <span className="text-xs text-[#212844]/40 font-mono">{report.date}</span>
               <StatusBadge status={report.status} />
               <button className="text-xs font-bold text-[#212844] hover:underline">VIEW</button>
            </div>
         </div>
       ))}
    </div>

  </div>
);

const SettingsView = () => (

  <div className="space-y-8 max-w-2xl animate-in fade-in duration-500">
     <div className="bg-white p-8 rounded-3xl border border-[#212844]/10 shadow-sm">
        <h3 className="font-bold text-lg text-[#212844] mb-6 flex items-center gap-2">
           <User size={20} /> Profile
        </h3>
        <div className="space-y-4">
           <div>
              <label className="block text-xs font-bold text-[#212844] uppercase mb-2">Email Address</label>
              {/* Added readOnly to disable React warning for controlled input without onChange */}
              <input disabled readOnly value="mert@filer.ai" className="w-full h-10 px-3 rounded-lg border border-[#212844]/10 bg-[#F0E8D5]/10 text-sm text-[#212844]/60 cursor-not-allowed" />
           </div>
           <div>
              <label className="block text-xs font-bold text-[#212844] uppercase mb-2">Company Name</label>
              {/* Changed value to defaultValue to allow editing without state wiring */}
              <input defaultValue="Acme Inc." className="w-full h-10 px-3 rounded-lg border border-[#212844]/20 bg-white text-sm text-[#212844]" />
           </div>
        </div>
     </div>

     <div className="bg-white p-8 rounded-3xl border border-[#212844]/10 shadow-sm">
        <h3 className="font-bold text-lg text-[#212844] mb-6 flex items-center gap-2">
           <Globe size={20} /> Integrations (Coming Soon)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           <div className="p-4 rounded-xl border border-[#212844]/10 bg-gray-50 flex items-center justify-between opacity-60">
              <div className="flex items-center gap-3">
                 <div className="w-8 h-8 rounded-md bg-[#4A154B] flex items-center justify-center text-white font-bold text-[10px]">S</div>
                 <span className="font-bold text-sm text-[#212844]">Slack</span>
              </div>
              <span className="text-[10px] px-2 py-1 bg-gray-200 rounded text-gray-500">SOON</span>
           </div>
           <div className="p-4 rounded-xl border border-[#212844]/10 bg-gray-50 flex items-center justify-between opacity-60">
              <div className="flex items-center gap-3">
                 <div className="w-8 h-8 rounded-md bg-[#FF5C35] flex items-center justify-center text-white font-bold text-[10px]">H</div>
                 <span className="font-bold text-sm text-[#212844]">HubSpot</span>
              </div>
              <span className="text-[10px] px-2 py-1 bg-gray-200 rounded text-gray-500">SOON</span>
           </div>
        </div>
     </div>

  </div>
);

// --- MAIN PAGE COMPONENT ---
export default function App() {
const [currentView, setCurrentView] = useState('landing'); // 'landing' | 'overview' | 'reports' | 'settings'

// --- RENDER LANDING PAGE ---
if (currentView === 'landing') {
return (

<div className="min-h-screen font-sans text-[#212844] selection:bg-[#212844] selection:text-[#F0E8D5] overflow-x-hidden relative">
<MathGridBackground />
<style>{`          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Inter+Tight:wght@500;600&family=JetBrains+Mono:wght@400;500&display=swap');
          body { font-family: 'Inter', sans-serif; }
          .font-tight { font-family: 'Inter Tight', sans-serif; }
          .font-mono { font-family: 'JetBrains Mono', monospace; }
       `}</style>

        {/* Header */}
        <header className="fixed top-0 w-full z-50 px-6 py-6">
           <div className="container mx-auto max-w-[1230px] flex justify-between items-center">
              <div className="font-extrabold text-xl tracking-tighter flex items-center gap-2">
                 <div className="w-4 h-4 bg-[#212844]" />
                 filer.
              </div>
              <div className="flex gap-4">
                  <button onClick={() => setCurrentView('overview')} className="text-xs font-bold text-[#212844] hover:underline">LOG IN</button>
                  <button onClick={() => setCurrentView('overview')} className="text-[10px] font-mono bg-[#212844] text-[#F0E8D5] px-4 py-2 rounded-lg hover:opacity-90 transition-opacity">
                    START FREE TRIAL
                  </button>
              </div>
           </div>
        </header>

        <main className="relative w-full" style={{ height: '3200px' }}>

          {/* SECTION 1: HERO */}
          <section className="relative z-20 pt-32 w-full flex flex-col items-center">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#212844] text-[#F0E8D5] text-[10px] font-mono uppercase tracking-wider shadow-xl">
                  <Cpu size={12} /> Powered by IBM watsonx
              </motion.div>

              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-6xl md:text-8xl font-extrabold tracking-tighter text-[#212844] mb-8 leading-[0.9] text-center font-tight">
                  INSTANT<br/>INTELLIGENCE
              </motion.h1>

              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="w-full max-w-xs relative z-30">
                  <button
                    onClick={() => setCurrentView('overview')}
                    className="w-full h-14 bg-[#212844] text-white rounded-2xl font-bold text-lg shadow-xl hover:scale-105 hover:shadow-2xl transition-all flex items-center justify-center gap-2"
                  >
                     QUICK START <ArrowRight size={20} />
                  </button>
                  <p className="text-center mt-4 text-xs font-mono text-[#212844]/60">No credit card required</p>
              </motion.div>
          </section>

          {/* MIDDLE LAYER */}
          <div className="absolute z-40 w-full max-w-[1230px] left-1/2 -translate-x-1/2 flex flex-col md:flex-row items-center md:items-start justify-between px-4 md:px-10 pointer-events-none" style={{ top: '650px' }}>
              <div className="relative w-48 h-64 md:w-64 md:h-80 pointer-events-auto hover:-translate-y-2 transition-transform duration-500">
                  <ImageZone label="ANGEL_FLYING" className="w-full h-full rounded-2xl" />
              </div>
              <div className="flex flex-col gap-6 mt-8 md:mt-12 pointer-events-auto">
                  <div className="h-24 w-[300px] md:w-[400px] rounded-full bg-[#212844] border-2 border-[#212844] shadow-xl flex items-center justify-between px-8 text-[#F0E8D5]">
                      <div className="w-1/2 h-4 bg-[#F0E8D5]/20 rounded-full" />
                      <div className="w-8 h-8 rounded-full bg-[#F0E8D5]/20" />
                  </div>
                  <div className="h-24 w-[300px] md:w-[400px] rounded-full bg-[#212844] border-2 border-[#212844] shadow-xl flex items-center justify-between px-8 text-[#F0E8D5] ml-auto md:ml-12">
                      <div className="w-2/3 h-4 bg-[#F0E8D5]/20 rounded-full" />
                      <div className="w-8 h-8 rounded-full bg-[#F0E8D5]/20" />
                  </div>
              </div>
          </div>

          {/* BIG CONTAINER */}
          <div className="absolute bg-[#212844] overflow-hidden z-20" style={{ width: 'min(1230px, calc(100% - 48px))', height: '1608px', top: '1050px', left: '50%', transform: 'translateX(-50%)', borderRadius: '100px', boxShadow: '0 60px 120px -30px rgba(33, 40, 68, 0.4)' }}>
              <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
                  {[...Array(20)].map((_, i) => <div key={i} className="absolute w-full h-px bg-[#F0E8D5]" style={{ top: `${(i + 1) * 5}%` }} />)}
                  <div className="absolute left-1/2 -translate-x-1/2 h-full w-px bg-[#F0E8D5]" />
              </div>
              <div className="relative w-full h-full flex flex-col items-center pt-40 px-4 md:px-20">
                  <div className="relative w-56 h-56 mb-32 border border-[#F0E8D5]/20 rounded-full p-3">
                       <ImageZone label="CENTER_PROCESS" className="w-full h-full rounded-full opacity-60 text-[#F0E8D5] border-yellow-200/50" />
                  </div>
                  <div className="relative w-48 h-48 mt-auto mb-64 border border-[#F0E8D5]/20 rounded-2xl p-2 rotate-3">
                       <ImageZone label="RESULT_YODA" className="w-full h-full rounded-xl opacity-60 text-[#F0E8D5] border-yellow-200/50" />
                  </div>
                  <div className="absolute bottom-12 text-[#F0E8D5]/20 font-mono text-xs">SYSTEM_ID: 884-291 // END OF STREAM</div>
              </div>
          </div>

          {/* DECORATIVE */}
          <div className="absolute top-[150px] left-[5%] md:left-[10%] w-32 md:w-48 h-24 md:h-32 z-10 animate-pulse"><ImageZone label="CLOUD_L" className="w-full h-full rounded-full" /></div>
          <div className="absolute top-[220px] right-[5%] md:right-[10%] w-48 md:w-64 h-32 md:h-40 z-10 animate-pulse" style={{ animationDelay: '1.5s' }}><ImageZone label="CLOUD_R" className="w-full h-full rounded-full" /></div>
          <div className="absolute top-[700px] left-[2%] md:left-[10%] w-20 md:w-28 h-28 md:h-36 z-30 -rotate-12 opacity-90 shadow-xl"><ImageZone label="PDF_ICON" className="w-full h-full rounded-lg bg-white" /></div>
          <div className="absolute top-[750px] right-[2%] md:right-[15%] w-24 md:w-32 h-24 md:h-32 z-30 rotate-12 opacity-90 shadow-xl"><ImageZone label="WORD_ICON" className="w-full h-full rounded-lg bg-white" /></div>
          <div className="absolute z-10 pointer-events-none" style={{ top: '500px', left: '50%', transform: 'translateX(-50%)', width: '1400px', maxWidth: '100vw', height: '2400px', opacity: 0.9 }}><ImageZone label="ROAD_PATH_SVG" className="w-full h-full rounded-[200px]" /></div>
          <div className="absolute bottom-0 w-full h-[500px] z-50 flex justify-center items-end">
               <div className="w-full max-w-[1440px] h-[550px] relative">
                  <ImageZone label="FOOTER_CITY_IMAGE" className="w-full h-full rounded-t-[80px]" />
                  <div className="absolute top-20 right-[10%] md:right-[20%] bg-[#F0E8D5] px-8 py-6 rounded-3xl rounded-bl-none shadow-[8px_8px_0px_#212844] border-2 border-[#212844] max-w-[280px] md:max-w-xs">
                      <p className="font-bold text-[#212844] text-lg leading-tight">Still not ready in your thinks?</p>
                      <button onClick={() => setCurrentView('overview')} className="mt-2 text-xs font-mono text-[#212844]/60 hover:text-[#212844] hover:underline">Start free trial &rarr;</button>
                  </div>
               </div>
          </div>
        </main>
      </div>
    );

}

// --- RENDER DASHBOARD ---
return (

<div className="min-h-screen font-sans text-[#212844] selection:bg-[#212844] selection:text-[#F0E8D5] bg-[#F0E8D5] flex">
<MathGridBackground opacity={0.1} />
<style>{`        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Inter+Tight:wght@500;600&family=JetBrains+Mono:wght@400;500&display=swap');
        body { font-family: 'Inter', sans-serif; }
        .font-tight { font-family: 'Inter Tight', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
     `}</style>

      {/* SIDEBAR */}
      <DashboardSidebar currentView={currentView} setView={setCurrentView} />

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 ml-64 p-8 md:p-12 overflow-y-auto h-screen">

         {/* Top Bar */}
         <div className="flex justify-between items-center mb-10">
            <div>
               <h1 className="text-3xl font-extrabold tracking-tight text-[#212844]">
                  {currentView === 'overview' && 'Dashboard'}
                  {currentView === 'reports' && 'Analysis Reports'}
                  {currentView === 'settings' && 'System Settings'}
               </h1>
               <p className="text-[#212844]/50 font-mono text-xs mt-1">
                  WORKSPACE_ID: 9482-A
               </p>
            </div>
            <div className="flex items-center gap-4">
               <button className="w-10 h-10 rounded-full bg-white border border-[#212844]/10 flex items-center justify-center text-[#212844] hover:bg-[#212844] hover:text-white transition-colors relative">
                  <Bell size={18} />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
               </button>
               <button onClick={() => setCurrentView('landing')} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#212844]/5 text-[#212844] text-xs font-bold hover:bg-[#212844] hover:text-white transition-colors">
                  <LogOut size={14} /> EXIT DEMO
               </button>
            </div>
         </div>

         {/* View Content */}
         {currentView === 'overview' && <OverviewView />}
         {currentView === 'reports' && <ReportsView />}
         {currentView === 'settings' && <SettingsView />}

      </div>
    </div>

);
}
