"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { 
  ArrowRight, Search, Cpu, Globe, 
  LayoutDashboard, FileText, Settings, Plus, Upload, 
  ChevronRight, File,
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

const StatusBadge = ({ status }: { status: string }) => {
  const styles: Record<string, string> = {
    ready: "bg-green-100 text-green-700 border-green-200",
    processing: "bg-yellow-100 text-yellow-700 border-yellow-200",
    error: "bg-red-100 text-red-700 border-red-200",
    synced: "bg-blue-100 text-blue-700 border-blue-200",
  };
  const labels: Record<string, string> = {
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

const DashboardSidebar = ({ currentView, setView }: { currentView: string, setView: (view: string) => void }) => {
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
       <button className="h-10 px-4 bg-[#212844] text-[#F0E8D5] rounded-xl text-sm font-medium hover:bg-[#212844]/90">Filter</button>
    </div>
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
              <input disabled readOnly value="mert@filer.ai" className="w-full h-10 px-3 rounded-lg border border-[#212844]/10 bg-[#F0E8D5]/10 text-sm text-[#212844]/60 cursor-not-allowed" />
           </div>
           <div>
              <label className="block text-xs font-bold text-[#212844] uppercase mb-2">Company Name</label>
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
  const [currentView, setCurrentView] = useState('landing'); 

  // --- RENDER LANDING PAGE ---
  if (currentView === 'landing') {
    return (
      <div className="min-h-screen font-sans text-[#212844] selection:bg-[#212844] selection:text-[#F0E8D5] overflow-x-hidden relative bg-[#F0E8D5]">
        <MathGridBackground />
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Inter+Tight:wght@500;600&family=JetBrains+Mono:wght@400;500&display=swap');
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

        {/* Sayfa uzunluğu artırıldı (Footer boşluğu için) */}
        <main className="relative w-full" style={{ height: '3600px' }}>
          
          {/* SECTION 1: HERO */}
          {/* Hero Arka Planı için özel atmosferik container */}
          <div className="absolute top-0 left-0 w-full h-[800px] z-0 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-blue-100/50 to-[#F0E8D5] opacity-50" />
          </div>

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

          {/* MIDDLE LAYER (Angel + Pills) */}
          <div className="absolute z-40 w-full max-w-[1230px] left-1/2 -translate-x-1/2 flex flex-col md:flex-row items-center md:items-start justify-between px-4 md:px-10 pointer-events-none" style={{ top: '650px' }}>
              {/* MELEK BÜYÜTÜLDÜ (%30+) */}
              <div className="relative w-80 h-96 pointer-events-auto hover:-translate-y-2 transition-transform duration-500">
                  <Image src="/angel.png" alt="Angel" fill className="object-contain" />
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
          {/* Aşağı itildi ve içi SIKI GRID ile dolduruldu */}
          <div 
            className="absolute bg-[#212844] overflow-hidden z-20" 
            style={{ 
              width: 'min(1230px, calc(100% - 48px))', 
              height: '1608px', 
              top: '1050px', 
              left: '50%', 
              transform: 'translateX(-50%)', 
              borderRadius: '100px', 
              boxShadow: '0 60px 120px -30px rgba(33, 40, 68, 0.4)' 
            }}
          >
              {/* SIKI GRID YAPISI (Tight Grid) */}
              <div 
                className="absolute inset-0 pointer-events-none opacity-[0.08]"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(240, 232, 213, 0.3) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(240, 232, 213, 0.3) 1px, transparent 1px)
                  `,
                  backgroundSize: '20px 20px' // Çok sıkı ızgara
                }}
              />
              <div className="absolute left-1/2 -translate-x-1/2 h-full w-px bg-[#F0E8D5]/20" />

              <div className="relative w-full h-full flex flex-col items-center pt-40 px-4 md:px-20">
                  {/* ORTA GÖRSEL BÜYÜTÜLDÜ */}
                  <div className="relative w-72 h-72 mb-32 border border-[#F0E8D5]/20 rounded-full p-3 bg-[#212844]">
                       <div className="relative w-full h-full rounded-full overflow-hidden opacity-80">
                         <Image src="/center-think.png" alt="Center Process" fill className="object-cover" />
                       </div>
                  </div>
                  {/* YODA BÜYÜTÜLDÜ */}
                  <div className="relative w-64 h-64 mt-auto mb-64 border border-[#F0E8D5]/20 rounded-2xl p-2 rotate-3 bg-[#212844]">
                       <div className="relative w-full h-full rounded-xl overflow-hidden opacity-80">
                         <Image src="/yoda.png" alt="Result Yoda" fill className="object-contain" />
                       </div>
                  </div>
                  <div className="absolute bottom-12 text-[#F0E8D5]/20 font-mono text-xs">SYSTEM_ID: 884-291 // END OF STREAM</div>
              </div>
          </div>

          {/* DECORATIVE ELEMENTS */}
          <div className="absolute top-[150px] left-[5%] md:left-[10%] w-32 md:w-48 h-24 md:h-32 z-10 animate-pulse">
            <div className="w-full h-full rounded-full bg-white/50 blur-xl" />
          </div>
          <div className="absolute top-[220px] right-[5%] md:right-[10%] w-48 md:w-64 h-32 md:h-40 z-10 animate-pulse" style={{ animationDelay: '1.5s' }}>
            <div className="w-full h-full rounded-full bg-white/50 blur-xl" />
          </div>
          <div className="absolute top-[700px] left-[2%] md:left-[10%] w-20 md:w-28 h-28 md:h-36 z-30 -rotate-12 opacity-90 shadow-xl bg-white rounded-lg flex items-center justify-center">
            <FileText className="text-red-500" size={32} />
          </div>
          <div className="absolute top-[750px] right-[2%] md:right-[15%] w-24 md:w-32 h-24 md:h-32 z-30 rotate-12 opacity-90 shadow-xl bg-white rounded-lg flex items-center justify-center">
            <FileText className="text-blue-500" size={32} />
          </div>
          
          {/* ROAD PATH - Hero'nun altında */}
          <div className="absolute z-10 pointer-events-none" style={{ top: '500px', left: '50%', transform: 'translateX(-50%)', width: '1400px', maxWidth: '100vw', height: '2400px', opacity: 0.9 }}>
             <div className="relative w-full h-full opacity-30">
               <Image src="/hero.png" alt="Road Path" fill className="object-cover" />
             </div>
          </div>

          {/* FOOTER */}
          {/* Container bitişi ~2658px. Sayfa sonu 3600px. Footer en altta. */}
          {/* Container ile Footer arasında ciddi bir boşluk oluştu. */}
          <div className="absolute bottom-0 w-full h-[500px] z-50 flex justify-center items-end">
               <div className="w-full max-w-[1440px] h-[550px] relative">
                  <div className="relative w-full h-full">
                    <Image src="/footer.png" alt="City Footer" fill className="object-cover object-top" />
                  </div>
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
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Inter+Tight:wght@500;600&family=JetBrains+Mono:wght@400;500&display=swap');
        body { font-family: 'Inter', sans-serif; }
        .font-tight { font-family: 'Inter Tight', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
      `}</style>
      <DashboardSidebar currentView={currentView} setView={setCurrentView} />
      <div className="flex-1 ml-64 p-8 md:p-12 overflow-y-auto h-screen">
         <div className="flex justify-between items-center mb-10">
            <div>
               <h1 className="text-3xl font-extrabold tracking-tight text-[#212844]">
                  {currentView === 'overview' && 'Dashboard'}
                  {currentView === 'reports' && 'Analysis Reports'}
                  {currentView === 'settings' && 'System Settings'}
               </h1>
               <p className="text-[#212844]/50 font-mono text-xs mt-1">WORKSPACE_ID: 9482-A</p>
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
         {currentView === 'overview' && <OverviewView />}
         {currentView === 'reports' && <ReportsView />}
         {currentView === 'settings' && <SettingsView />}
      </div>
    </div>
  );
}