"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
ArrowRight, Search, Globe,
LayoutDashboard, FileText, Settings, Plus, Upload,
ChevronRight, File,
LogOut, User, Bell,
Zap, Shield, MessageSquare, Layers, BarChart3, X
} from 'lucide-react';

// --- NEW COMPONENTS FROM TODO.MD ---

const NAV_ITEMS = ["Overview", "Reports", "Settings"];

function AnimatedNavbar({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (tab: string) => void }) {
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);

  // Map string tabs to indices for the animation
  const tabToIndex: Record<string, number> = {
    'overview': 0,
    'reports': 1,
    'settings': 2
  };
  
  const targetTab = hoveredTab || activeTab;
  const activeIndex = tabToIndex[targetTab] ?? 0;

  return (
    <nav 
      className="relative flex w-fit items-center rounded-full bg-[#212944] px-1 py-1 text-sm font-medium text-slate-100 shadow-lg"
      onMouseLeave={() => setHoveredTab(null)}
    >
      {/* Sliding indicator */}
      <span
        className="pointer-events-none absolute inset-y-1 left-0 z-0 h-8 rounded-full bg-[rgb(45,45,241)] transition-all duration-300 ease-out will-change-transform"
        style={{
          width: `${100 / NAV_ITEMS.length}%`,
          transform: `translateX(${activeIndex * 100}%)`,
        }}
      />

      {NAV_ITEMS.map((item) => {
        const id = item.toLowerCase();
        return (
          <button
            key={item}
            onClick={() => setActiveTab(id)}
            onMouseEnter={() => setHoveredTab(id)}
            className={`
              relative z-10 flex h-8 flex-1 items-center justify-center
              rounded-full px-4 transition-colors
              ${targetTab === id ? "text-white" : "text-slate-300"}
            `}
          >
            {item}
          </button>
        );
      })}
    </nav>
  );
}


// --- CONFIGURATION & STYLES ---

const MathGridBackground = ({ opacity = 0.05 }: { opacity?: number }) => (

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

// --- AGENT CAPABILITIES DATA (NEW) ---
const AGENT_MODULES = [
{
id: 1,
title: "Web Surveillance",
desc: "Scans live news, financial reports, and market signals instantly.",
icon: Globe,
color: "text-blue-400"
},
{
id: 2,
title: "Document Neural Core",
desc: "Parses 10-K, Annual Reports & PDFs to extract hidden risks.",
icon: Layers,
color: "text-purple-400"
},
{
id: 3,
title: "Risk Radar",
desc: "Identifies financial volatility and regulatory compliance gaps.",
icon: BarChart3,
color: "text-red-400"
},
{
id: 4,
title: "Executive Profiling",
desc: "Maps strategic goals, recent hires, and decision-maker personas.",
icon: User,
color: "text-orange-400"
},
{
id: 5,
title: "Sales Cheat Sheet",
desc: "Generates perfect talking points and objection handlers.",
icon: MessageSquare,
color: "text-green-400"
},
{
id: 6,
title: "IBM Governance",
desc: "Output validation powered by watsonx.governance logic.",
icon: Shield,
color: "text-cyan-400"
}
];

interface Report {
  id: number;
  company: string;
  date: string;
  type: string;
  status: string;
}

// --- REPORT DETAIL MODAL ---
const ReportDetailModal = ({ report, onClose }: { report: Report, onClose: () => void }) => {
  if (!report) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-[#212844]/60 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl bg-[#F0E8D5] rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
            {/* Header */}
            <div className="flex items-center justify-between px-8 py-6 border-b border-[#212844]/10 bg-white/50">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-[#212844] text-[#F0E8D5] flex items-center justify-center font-bold text-lg">
                        {report.company.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-[#212844]">{report.company}</h2>
                        <div className="flex items-center gap-3 text-sm text-[#212844]/60 font-mono">
                            <span>{report.date}</span>
                            <span className="w-1 h-1 rounded-full bg-[#212844]/30" />
                            <StatusBadge status={report.status} />
                        </div>
                    </div>
                </div>
                <button onClick={onClose} className="p-2 rounded-full hover:bg-[#212844]/5 text-[#212844] transition-colors">
                    <X size={24} />
                </button>
            </div>

            {/* Content - Bento Grid */}
            <div className="p-8 overflow-y-auto custom-scrollbar">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Executive Summary */}
                    <div className="md:col-span-2 bg-white p-6 rounded-2xl border border-[#212844]/5 shadow-sm backdrop-blur-sm">
                        <h3 className="font-bold text-[#212844] mb-3 flex items-center gap-2">
                            <FileText size={18} /> Executive Summary
                        </h3>
                        <p className="text-[#212844]/80 text-sm leading-relaxed">
                            {report.company} has undergone significant leadership restructuring with a new CEO appointed in Q3 2024. 
                            The company faces supply chain vulnerabilities in the APAC region but maintains strong financial fundamentals 
                            with 15% YoY revenue growth. Strategic investments in AI-driven logistics position them well for market expansion, 
                            particularly in emerging LATAM markets. Board confidence remains high despite regulatory scrutiny on data privacy practices.
                        </p>
                    </div>

                    {/* Key Risks - Red Theme */}
                    <div className="bg-gradient-to-br from-red-50 to-white p-6 rounded-2xl border border-red-200/50 shadow-sm">
                        <h3 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                            <Shield size={18} className="text-red-600" /> Key Risks
                        </h3>
                        <ul className="space-y-3">
                            {[
                                "Supply chain volatility in APAC region (28% exposure)",
                                "Regulatory scrutiny on data privacy (GDPR compliance gap)",
                                "Executive turnover rate at 35% annually",
                                "Dependency on single manufacturing partner in Taiwan"
                            ].map((risk, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-red-900/80">
                                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-red-600 shrink-0" />
                                    {risk}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Strategic Opportunities - Green Theme */}
                    <div className="bg-gradient-to-br from-green-50 to-white p-6 rounded-2xl border border-green-200/50 shadow-sm">
                        <h3 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                            <Zap size={18} className="text-green-600" /> Strategic Opportunities
                        </h3>
                        <ul className="space-y-3">
                            {[
                                "Expansion into LATAM markets (projected $50M ARR)",
                                "AI integration in customer support (30% cost reduction)",
                                "Strategic partnership with TechGiant Inc. ($100M deal)",
                                "New product line launch Q4 2024 (15% margin improvement)"
                            ].map((opp, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-green-900/80">
                                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-green-600 shrink-0" />
                                    {opp}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Meeting Cheat Sheet - Yellow/Amber Theme */}
                    <div className="md:col-span-2 bg-gradient-to-br from-amber-50 to-white p-6 rounded-2xl border border-amber-200/50 shadow-sm">
                        <h3 className="font-bold text-amber-900 mb-4 flex items-center gap-2">
                            <MessageSquare size={18} className="text-amber-600" /> Meeting Cheat Sheet
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <h4 className="text-xs font-bold text-amber-900/70 uppercase mb-2">💡 Questions to Ask</h4>
                                <ul className="space-y-2">
                                    {[
                                        "What's the timeline for the new CEO's strategic review?",
                                        "How are you mitigating APAC supply chain risks?",
                                        "Can you share AI integration ROI projections?"
                                    ].map((q, i) => (
                                        <li key={i} className="text-sm text-amber-900/80 pl-3 border-l-2 border-amber-400">
                                            {q}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h4 className="text-xs font-bold text-amber-900/70 uppercase mb-2">⚠️ Watch Out For</h4>
                                <ul className="space-y-2">
                                    {[
                                        "Vague answers about executive retention plans",
                                        "Data privacy compliance roadmap details",
                                        "Partnership terms with TechGiant Inc."
                                    ].map((w, i) => (
                                        <li key={i} className="text-sm text-amber-900/80 pl-3 border-l-2 border-amber-400">
                                            {w}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Meeting Transcript Highlights */}
                    <div className="md:col-span-2 bg-white p-6 rounded-2xl border border-[#212844]/5 shadow-sm backdrop-blur-sm">
                        <h3 className="font-bold text-[#212844] mb-3 flex items-center gap-2">
                            <FileText size={18} /> Key Quotes from Earnings Call
                        </h3>
                        <div className="space-y-3">
                            <div className="p-4 rounded-lg bg-[#F0E8D5]/30 text-sm text-[#212844]/80 italic border-l-4 border-[#212844]">
                                &quot;We are confident that the new product line will exceed expectations in Q4, driving 15% margin improvement.&quot; 
                                <span className="block mt-1 text-xs font-bold not-italic text-[#212844]/60">— CEO, Q3 2024 Earnings Call</span>
                            </div>
                             <div className="p-4 rounded-lg bg-[#F0E8D5]/30 text-sm text-[#212844]/80 italic border-l-4 border-[#212844]">
                                &quot;Cost cutting measures are effectively in place, with operational efficiency up 12% YoY.&quot;
                                <span className="block mt-1 text-xs font-bold not-italic text-[#212844]/60">— CFO, Investor Update</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bibliography */}
                <div className="mt-8 pt-6 border-t border-[#212844]/10">
                    <h4 className="text-xs font-bold text-[#212844]/50 uppercase mb-3 flex items-center gap-2">
                        <Globe size={14} /> Sources Reviewed (AI-Aggregated)
                    </h4>
                    <div className="flex flex-wrap gap-2">
                        {["10-K Report (SEC)", "Annual Report 2023", "Live News (Bloomberg)", "Insider Trading Logs", "Earnings Call Transcript", "Glassdoor Reviews"].map((source) => (
                            <span key={source} className="px-3 py-1 rounded-full bg-[#212844]/5 text-[#212844]/60 text-xs font-medium border border-[#212844]/5 hover:bg-[#212844]/10 transition-colors cursor-pointer">
                                {source}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Footer Actions - Sticky */}
            <div className="p-6 border-t border-[#212844]/10 bg-white/80 backdrop-blur-md flex justify-between items-center">
                <button className="text-xs text-[#212844]/50 hover:text-[#212844] transition-colors flex items-center gap-1">
                    <File size={14} /> Copy Link
                </button>
                <div className="flex gap-3">
                    <button 
                        onClick={() => window.print()}
                        className="px-5 py-2.5 rounded-xl border-2 border-[#212844]/20 text-[#212844] text-sm font-bold hover:bg-[#212844]/5 transition-all flex items-center gap-2 hover:scale-105 active:scale-95"
                    >
                        <FileText size={16} /> Print PDF
                    </button>
                    <button className="px-5 py-2.5 rounded-xl bg-[#212844] text-[#F0E8D5] text-sm font-bold hover:bg-[#212844]/90 transition-all flex items-center gap-2 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95">
                        <Globe size={16} /> Share Report
                    </button>
                </div>
            </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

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
             }`} >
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

const OverviewView = () => {
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

  return (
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
             <div 
                key={report.id} 
                onClick={() => setSelectedReport(report)}
                className="px-6 py-4 border-b border-[#212844]/5 hover:bg-[#F0E8D5]/20 transition-colors flex items-center justify-between last:border-0 cursor-pointer"
             >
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
    
    {/* Modal */}
    {selectedReport && (
        <ReportDetailModal report={selectedReport} onClose={() => setSelectedReport(null)} />
    )}
  </div>
  );
};

const ReportsView = () => {
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

  return (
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
         <div key={report.id} onClick={() => setSelectedReport(report)} className="px-6 py-5 border-b border-[#212844]/5 hover:bg-[#F0E8D5]/20 cursor-pointer transition-colors flex items-center justify-between group">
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
    
    {/* Modal */}
    {selectedReport && (
        <ReportDetailModal report={selectedReport} onClose={() => setSelectedReport(null)} />
    )}
  </div>
  );
};

const SettingsView = () => (

  <div className="space-y-8 max-w-2xl animate-in fade-in duration-500">
     <div className="bg-white p-8 rounded-3xl border border-[#212844]/10 shadow-sm">
        <h3 className="font-bold text-lg text-[#212844] mb-6 flex items-center gap-2">
           <User size={20} /> Profile
        </h3>
        <div className="space-y-4">
           <div>
              <label className="block text-xs font-bold text-[#212844] uppercase mb-2">Email Address</label>
              <input disabled readOnly defaultValue="mert@filer.ai" className="w-full h-10 px-3 rounded-lg border border-[#212844]/10 bg-[#F0E8D5]/10 text-sm text-[#212844]/60 cursor-not-allowed" />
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
const [showNoteModal, setShowNoteModal] = useState(false);
const [noteContent, setNoteContent] = useState('# ✨ My Notes\n\nStart writing your thoughts here...\n\n## Features\n- **Bold text**\n- *Italic text*\n- `Code snippets`\n\n> Beautiful quotes\n\n');
const router = useRouter();

// --- RENDER LANDING PAGE ---
if (currentView === 'landing') {
return (

<div className="min-h-screen font-sans text-[#212844] selection:bg-[#212844] selection:text-[#F0E8D5] overflow-x-hidden relative bg-[#F0E8D5]">
<MathGridBackground />
<style>{`          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Inter+Tight:wght@500;600&family=JetBrains+Mono:wght@400;500&display=swap');
          body { font-family: 'Inter', sans-serif; }
          .font-tight { font-family: 'Inter Tight', sans-serif; }
          .font-mono { font-family: 'JetBrains Mono', monospace; }
       `}</style>

        {/* Header */}
        <header className="fixed top-0 w-full z-50 px-6 py-6">
           <div className="w-full px-6 md:px-12 flex justify-between items-center">
              <div className="font-extrabold text-xl tracking-tighter flex items-center gap-2">
                  <Image src="/logo.png" alt="Filer Logo" width={32} height={32} className="object-contain" />
                  filer.
              </div>
              
              {/* Centered Navbar */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                 <AnimatedNavbar activeTab={currentView} setActiveTab={setCurrentView} />
              </div>


              <div className="flex gap-4">
                  <button onClick={() => router.push('/auth')} className="text-xs font-bold text-[#212844] hover:underline">LOG IN</button>
              </div>
           </div>
        </header>

        {/* Main Content */}
        <main className="relative w-full" style={{ height: '3800px' }}>

          {/* HERO IMAGE */}
          <div className="absolute z-0 pointer-events-none top-0 left-0 w-full h-[1024px]">
             <Image src="/hero.png" alt="Hero Background" fill className="object-cover" priority />
          </div>

          {/* HERO CONTENT */}
          <section className="relative z-20 pt-64 w-full flex flex-col items-center">
              {/* Hero Title & Subtitle */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ delay: 0.1 }}
                className="text-center mb-12 px-6 max-w-4xl mt-8"
              >
                <h1 className="text-4xl md:text-[56px] font-extrabold text-[#212844] tracking-tighter font-tight mb-6 leading-none">
                  INSTANT CORPORATE<br/>INTELLIGENCE
                </h1>
                <p className="text-sm md:text-base text-[#4A4A4A] max-w-3xl mx-auto leading-relaxed">
                  Deploy autonomous AI agents to research, analyze, and report on any company in seconds. 
                  From 10-K filings to live news—get the full picture instantly.
                </p>
              </motion.div>
              
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="w-full max-w-md relative z-30 flex justify-center">
                  {/* Quick Start Button with Background Image */}
                  <button 
                    onClick={() => setCurrentView('overview')}
                    className="relative overflow-hidden bg-[#212844] text-white px-6 py-3 rounded-xl font-bold text-sm hover:scale-105 transition-transform shadow-xl"
                  >
                    <div className="absolute inset-0 opacity-20">
                      <Image src="/footer.png" alt="" fill className="object-cover" />
                    </div>
                    <span className="relative z-10">Quick Start</span>
                  </button>
              </motion.div>
          </section>

          {/* MIDDLE LAYER (Angel + Pills) */}
          <div className="absolute z-40 w-full px-4 md:px-20 left-0 flex flex-col md:flex-row items-center justify-between pointer-events-none" style={{ top: '1050px' }}>
              {/* ANGEL IMAGE */}
              <div
                className="relative pointer-events-auto hover:-translate-y-2 transition-transform duration-500"
                style={{
                  width: '388px',
                  height: '520px',
                  transform: 'rotate(15deg)'
                }}
              >
                  <Image src="/angel.png" alt="Angel" fill className="object-contain" />
              </div>

              {/* Floating Note Container - Between Angel and Pills */}
              <div className="relative pointer-events-auto flex items-center justify-center mx-6">
                  <motion.div
                    initial={{ y: 0 }}
                    animate={{ y: [-8, 8, -8] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    onClick={() => setShowNoteModal(true)}
                    className="w-[360px] h-[280px] bg-[#212844] rounded-3xl shadow-[0_12px_48px_rgba(33,40,68,0.4)] relative overflow-hidden cursor-pointer hover:scale-105 transition-transform"
                  >
                    {/* Subtle gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
                    
                    {/* Decorative elements */}
                    <div className="absolute top-6 left-6 w-24 h-2 bg-[#F0E8D5]/30 rounded-full" />
                    <div className="absolute top-12 left-6 w-16 h-2 bg-[#F0E8D5]/20 rounded-full" />
                    <div className="absolute bottom-6 right-6 w-4 h-4 rounded-full bg-[#F0E8D5]/40" />
                    
                    {/* Note icon */}
                    <div className="absolute bottom-6 left-6 text-[#F0E8D5]/50">
                      <FileText size={32} />
                    </div>
                  </motion.div>
              </div>

              {/* Angel Pills - Speed & Scale */}
              <div className="flex flex-col gap-6 mt-8 md:mt-0 pointer-events-auto mx-auto md:mr-0 md:ml-auto">
                  {/* Speed Pill - Top */}
                  <div className="h-24 w-[300px] md:w-[400px] rounded-full bg-[#212844] border-2 border-[#212844] shadow-xl flex items-center justify-between px-8 text-[#F0E8D5] overflow-hidden relative">
                      <div className="flex flex-col gap-1 z-10">
                          <span className="text-xs font-mono text-[#F0E8D5]/60">SPEED</span>
                          <span className="text-sm font-bold">Ready in 30 Seconds</span>
                      </div>
                      {/* Progress Bar */}
                      <div className="absolute bottom-2 left-8 right-8 h-1 bg-[#F0E8D5]/10 rounded-full overflow-hidden">
                          <div className="h-full bg-[#F0E8D5] rounded-full" style={{ 
                            animation: 'progress 2s ease-in-out infinite',
                            width: '0%'
                          }} />
                      </div>
                      <div className="w-10 h-10 rounded-full bg-[#F0E8D5]/20 flex items-center justify-center z-10">
                          <Zap size={20} className="text-[#F0E8D5]" />
                      </div>
                  </div>
                  
                  {/* Scale Pill - Bottom */}
                  <div className="h-24 w-[300px] md:w-[400px] rounded-full bg-[#212844] border-2 border-[#212844] shadow-xl flex items-center justify-between px-8 text-[#F0E8D5] ml-auto md:ml-12 overflow-hidden relative">
                      <div className="flex flex-col gap-1 z-10">
                          <span className="text-xs font-mono text-[#F0E8D5]/60">SCALE</span>
                          <span className="text-sm font-bold">Millions of Data Scanned</span>
                      </div>
                      {/* Data Flow Visual */}
                      <div className="absolute inset-0 flex items-center justify-end pr-20 opacity-20">
                          <div className="flex gap-1">
                              {[15, 25, 18, 32, 22, 28, 20, 35].map((height, i) => (
                                  <div 
                                      key={i} 
                                      className="w-1 bg-[#F0E8D5] rounded-full"
                                      style={{ 
                                          height: `${height}px`,
                                          animation: 'dataflow 1.5s ease-in-out infinite',
                                          animationDelay: `${i * 0.1}s`
                                      }}
                                  />
                              ))}
                          </div>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-[#F0E8D5]/20 flex items-center justify-center z-10">
                          <BarChart3 size={20} className="text-[#F0E8D5]" />
                      </div>
                  </div>
              </div>
          </div>

          {/* BIG CONTAINER - INTELLIGENCE HUB */}
          <div
            className="absolute bg-[#212844] overflow-hidden z-20 left-1/2 -translate-x-1/2"
            style={{
              width: '90%',
              maxWidth: '1440px',
              height: '1608px',
              top: '1600px',
              borderRadius: '100px',
              boxShadow: '0 60px 120px -30px rgba(33, 40, 68, 0.4)'
            }}
          >
              {/* Tight Grid */}
              <div
                className="absolute inset-0 pointer-events-none opacity-[0.08]"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(240, 232, 213, 0.3) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(240, 232, 213, 0.3) 1px, transparent 1px)
                  `,
                  backgroundSize: '20px 20px'
                }}
              />
              <div className="absolute left-1/2 -translate-x-1/2 h-full w-px bg-[#F0E8D5]/20" />

              {/* Container Header */}
              <div className="relative z-10 pt-24 px-12 text-center">
                  <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-[#F0E8D5]/20 bg-[#F0E8D5]/5 mb-6">
                      <Zap size={12} className="text-[#F0E8D5]" />
                      <span className="text-[#F0E8D5] text-[10px] font-mono uppercase tracking-widest">The Neural Pipeline</span>
                  </div>
                  <h2 className="text-4xl md:text-6xl font-extrabold text-[#F0E8D5] mb-6 font-tight tracking-tight">
                      Architecture of<br/>Autonomy.
                  </h2>
                  <p className="text-[#F0E8D5]/60 max-w-xl mx-auto font-mono text-xs md:text-sm">
                      {`// Deploys a swarm of specialized AI agents to analyze, synthesize, and report on any corporate entity in seconds.`}
                  </p>
              </div>

              {/* THE 6 GRID SYSTEM - Alternating Layout */}
              <div className="relative w-full max-w-5xl mx-auto mt-20 px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-12">
                  {AGENT_MODULES.map((module, index) => (
                      <motion.div
                        key={module.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: module.id * 0.1 }}
                        whileHover={{ y: -5 }}
                        className={`group relative h-64 bg-[#F0E8D5]/[0.03] hover:bg-[#F0E8D5]/[0.06] border border-[#F0E8D5]/10 hover:border-[#F0E8D5]/30 rounded-3xl p-8 transition-all duration-300 flex flex-col justify-between backdrop-blur-sm overflow-hidden ${index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'} w-full max-w-md`}
                      >
                          {/* Hover Gradient Effect */}
                          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-2xl group-hover:bg-white/10 transition-all" />

                          <div>
                              <div className={`w-12 h-12 rounded-2xl bg-[#F0E8D5]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 ${module.color}`}>
                                  <module.icon size={24} className="text-[#F0E8D5]" />
                              </div>
                              <h3 className="text-xl font-bold text-[#F0E8D5] mb-3 font-tight">{module.title}</h3>
                              <p className="text-[#F0E8D5]/50 text-sm leading-relaxed">{module.desc}</p>
                          </div>

                          <div className="flex items-center justify-between border-t border-[#F0E8D5]/10 pt-4">
                              <span className="text-[10px] font-mono text-[#F0E8D5]/30">MOD_{module.id < 10 ? `0${module.id}` : module.id}</span>
                              <ChevronRight size={14} className="text-[#F0E8D5]/30 group-hover:translate-x-1 transition-transform" />
                          </div>
                      </motion.div>
                  ))}
              </div>

              {/* Center Processing Unit Visualization (Optional / Background) */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#F0E8D5]/[0.02] rounded-full blur-3xl pointer-events-none" />

              {/* RESTORED IMAGES */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] pointer-events-none opacity-80 mix-blend-screen">
                  <Image src="/center-think.png" alt="Center Think" fill className="object-contain" />
              </div>
              <div className="absolute bottom-0 right-0 w-[300px] h-[300px] pointer-events-none opacity-60 mix-blend-screen">
                  <Image src="/yoda.png" alt="Yoda" fill className="object-contain" />
              </div>

              <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-[#F0E8D5]/20 font-mono text-xs">SYSTEM_ID: 884-291 // END OF STREAM</div>
          </div>

          {/* DECORATIVE ELEMENTS */}
          <div className="absolute top-[150px] left-[5%] w-32 h-24 z-10 animate-pulse">
            <div className="w-full h-full rounded-full bg-white/50 blur-xl" />
          </div>
          <div className="absolute top-[220px] right-[5%] w-48 h-32 z-10 animate-pulse" style={{ animationDelay: '1.5s' }}>
            <div className="w-full h-full rounded-full bg-white/50 blur-xl" />
          </div>


          {/* FOOTER IMAGE */}
          <div
            className="absolute z-50 pointer-events-none bottom-0 left-0 w-full h-[300px]"
          >
             <div className="relative w-full h-full">
               <Image src="/footer.png" alt="City Footer" fill className="object-cover object-top" />
             </div>
             <div className="absolute top-[90px] right-[15%] pointer-events-auto bg-[#F0E8D5] px-8 py-6 rounded-3xl rounded-bl-none shadow-[8px_8px_0px_#212844] border-2 border-[#212844] max-w-[280px]">
                  <p className="font-bold text-[#212844] text-lg leading-tight">Still not ready in your thinks?</p>
                  <button onClick={() => setCurrentView('overview')} className="mt-2 text-xs font-mono text-[#212844]/60 hover:text-[#212844] hover:underline">Start free trial &rarr;</button>
             </div>
          </div>

        </main>

        {/* Markdown Note Modal */}
        <AnimatePresence>
          {showNoteModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#212844]/60 backdrop-blur-md"
              onClick={() => setShowNoteModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-6xl h-[80vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col"
              >
                {/* Modal Header */}
                <div className="flex items-center justify-between px-8 py-6 border-b border-[#212844]/10 bg-[#F0E8D5]/30">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#212844] flex items-center justify-center">
                      <FileText size={20} className="text-[#F0E8D5]" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-[#212844]">Quick Notes</h2>
                      <p className="text-xs text-[#212844]/50">Markdown Editor</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowNoteModal(false)}
                    className="w-10 h-10 rounded-xl hover:bg-[#212844]/10 transition-colors flex items-center justify-center text-[#212844]"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Split View: Editor + Preview */}
                <div className="flex-1 flex overflow-hidden">
                  {/* Left: Editor */}
                  <div className="w-1/2 border-r border-[#212844]/10 flex flex-col bg-[#F0E8D5]/10">
                    <div className="px-6 py-3 border-b border-[#212844]/10 bg-white/50">
                      <h3 className="text-sm font-bold text-[#212844]/70 uppercase tracking-wider">Editor</h3>
                    </div>
                    <textarea
                      value={noteContent}
                      onChange={(e) => setNoteContent(e.target.value)}
                      className="flex-1 p-6 font-mono text-sm text-[#212844] bg-transparent resize-none outline-none leading-relaxed"
                      placeholder="Start writing in Markdown..."
                    />
                  </div>

                  {/* Right: Preview */}
                  <div className="w-1/2 flex flex-col bg-white">
                    <div className="px-6 py-3 border-b border-[#212844]/10 bg-[#F0E8D5]/10">
                      <h3 className="text-sm font-bold text-[#212844]/70 uppercase tracking-wider">Preview</h3>
                    </div>
                    <div className="flex-1 p-6 overflow-y-auto">
                      <div 
                        className="text-[#212844] leading-relaxed"
                        dangerouslySetInnerHTML={{
                          __html: noteContent
                            .replace(/^# (.*$)/gim, '<h1 class="text-3xl font-bold mb-4 text-[#212844]">$1</h1>')
                            .replace(/^## (.*$)/gim, '<h2 class="text-2xl font-bold mb-3 mt-6 text-[#212844]">$1</h2>')
                            .replace(/^### (.*$)/gim, '<h3 class="text-xl font-bold mb-2 mt-4 text-[#212844]">$1</h3>')
                            .replace(/\*\*(.*?)\*\*/gim, '<strong class="font-bold">$1</strong>')
                            .replace(/\*(.*?)\*/gim, '<em class="italic">$1</em>')
                            .replace(/`(.*?)`/gim, '<code class="px-2 py-1 bg-[#212844]/5 rounded text-sm font-mono text-[#212844]">$1</code>')
                            .replace(/^> (.*$)/gim, '<blockquote class="border-l-4 border-[#212844] pl-4 italic text-[#212844]/70 my-4">$1</blockquote>')
                            .replace(/^- (.*$)/gim, '<li class="ml-4 list-disc">$1</li>')
                            .replace(/\n/gim, '<br />')
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="px-8 py-4 border-t border-[#212844]/10 bg-[#F0E8D5]/10 flex justify-between items-center">
                  <div className="text-xs text-[#212844]/50 font-mono">
                    {noteContent.length} characters • {noteContent.split('\n').length} lines
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setNoteContent('# ✨ My Notes\n\nStart writing your thoughts here...\n\n')}
                      className="px-4 py-2 rounded-xl border border-[#212844]/20 text-[#212844] text-sm font-bold hover:bg-[#212844]/5 transition-colors"
                    >
                      Clear
                    </button>
                    <button
                      onClick={() => setShowNoteModal(false)}
                      className="px-6 py-2 rounded-xl bg-[#212844] text-[#F0E8D5] text-sm font-bold hover:bg-[#212844]/90 transition-colors shadow-lg"
                    >
                      Save & Close
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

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
{/* Added AnimatedNavbar here as a demo/feature since user requested it applied */}
{/* Removed AnimatedNavbar from here as it is moved to Header */}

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