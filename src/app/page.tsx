"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Search, Cpu } from 'lucide-react';
import Image from 'next/image';

// --- CONFIGURATION & STYLES ---

// Grid Background Component (Matematik Defteri Stili)
const MathGridBackground = () => (
  <div 
    className="fixed inset-0 pointer-events-none z-[-1]"
    style={{
      backgroundColor: "#F0E8D5", // Cream
      backgroundImage: `
        linear-gradient(to right, rgba(33, 40, 68, 0.05) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(33, 40, 68, 0.05) 1px, transparent 1px)
      `,
      backgroundSize: '40px 40px'
    }}
  />
);

// --- MAIN PAGE COMPONENT ---
export default function Home() {
  return (
    <div className="min-h-screen font-sans text-[#212844] selection:bg-[#212844] selection:text-[#F0E8D5] overflow-x-hidden relative">

      {/* 1. Global Background */}
      <MathGridBackground />

      {/* Font Styles Injection */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Inter+Tight:wght@500;600&family=JetBrains+Mono:wght@400;500&display=swap');
        body { font-family: 'Inter', sans-serif; }
        .font-tight { font-family: 'Inter Tight', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
      `}</style>

      {/* 2. Header */}
      <header className="fixed top-0 w-full z-50 px-6 py-6">
         <div className="container mx-auto max-w-[1230px] flex justify-between items-center">
            <div className="font-extrabold text-xl tracking-tighter flex items-center gap-2">
               <div className="w-4 h-4 bg-[#212844]" />
               filer.
            </div>
            <div className="text-[10px] font-mono opacity-50 bg-[#F0E8D5] px-2 py-1 rounded">
               V 1.0 / GRID_ACTIVE
            </div>
         </div>
      </header>

      {/* 3. Main Wrapper */}
      {/* Sayfanın toplam yüksekliğini, içerik + container uzunluğuna göre ayarlıyoruz */}
      <main className="relative w-full" style={{ height: '2800px' }}>

        {/* --- SECTION 1: HERO CONTENT (Text & Input) --- */}
        <section className="relative z-20 pt-32 w-full flex flex-col items-center">

            {/* Badge */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#212844] text-[#F0E8D5] text-[10px] font-mono uppercase tracking-wider shadow-xl"
            >
                <Cpu size={12} /> Powered by IBM watsonx
            </motion.div>

            {/* Headline */}
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-6xl md:text-8xl font-extrabold tracking-tighter text-[#212844] mb-8 leading-[0.9] text-center font-tight"
            >
                INSTANT<br/>INTELLIGENCE
            </motion.h1>

            {/* Input Field */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="w-full max-w-lg relative group z-30"
            >
                {/* Shadow Layer */}
                <div className="absolute inset-0 bg-[#212844] rounded-2xl translate-y-2 translate-x-2 transition-transform group-hover:translate-y-3 group-hover:translate-x-3"></div>
                {/* Input Layer */}
                <div className="relative bg-white border-2 border-[#212844] rounded-2xl p-2 flex items-center shadow-xl">
                    <Search className="ml-3 w-5 h-5 text-[#212844]" />
                    <input
                        type="text"
                        placeholder="Enter company domain..."
                        className="flex-1 h-12 px-4 outline-none text-lg font-medium bg-transparent placeholder:text-gray-400 text-[#212844]"
                    />
                    <button className="bg-[#212844] text-white h-12 px-6 rounded-xl font-bold hover:bg-[#212844]/90 transition-colors flex items-center gap-2">
                        SCAN <ArrowRight size={16} />
                    </button>
                </div>
            </motion.div>

        </section>


        {/* --- SECTION 2: THE LAYERS (Images & Container) --- */}
        {/* Tüm görsel elementlerin pozisyonlandığı devasa alan */}

        {/* A. HERO IMAGES (Absolute Positioned Elements) */}
        {/* Bu görseller Container'ın arkasında veya üstünde, Z-Index'e dikkat */}

        {/* 1. CLOUDS (En Üstte) */}
        {/* Placeholder clouds - keeping div for now as no asset provided for clouds specifically, or user implied they are part of other assets? User didn't provide cloud assets. I will hide them or keep as subtle placeholders if needed. I'll comment them out to avoid broken images. */}
        {/* 
        <div className="absolute top-[100px] left-[10%] w-48 h-32 z-10 animate-pulse">
            <div className="w-full h-full bg-white/50 rounded-full blur-xl" />
        </div>
        <div className="absolute top-[180px] right-[10%] w-64 h-40 z-10 animate-pulse" style={{ animationDelay: '1.5s' }}>
            <div className="w-full h-full bg-white/50 rounded-full blur-xl" />
        </div>
        */}

        {/* 2. CHARACTERS (Melek & Yoda) */}
        {/* Melek Container'ın biraz üstünde solda */}
        <div className="absolute top-[380px] left-[15%] w-48 h-64 z-40 hover:-translate-y-2 transition-transform">
             <div className="relative w-full h-full">
                <Image src="/angel.png" alt="Angel" fill className="object-contain" />
             </div>
        </div>

        {/* Yoda aşağıda, container'ın içinde gibi duracak ama üstte */}
        <div className="absolute top-[1200px] left-[18%] w-40 h-40 z-40 hover:rotate-2 transition-transform">
             <div className="relative w-full h-full">
                <Image src="/yoda.png" alt="Yoda" fill className="object-contain" />
             </div>
        </div>

        {/* 3. FILES (PDF / Word) - No assets provided, commenting out or using placeholders */}
        {/* 
        <div className="absolute top-[600px] left-[8%] w-24 h-32 z-20 -rotate-12 opacity-80 bg-white border border-gray-200 rounded-lg shadow-sm flex items-center justify-center">
            <span className="text-[10px] font-bold text-red-500">PDF</span>
        </div>
        <div className="absolute top-[650px] right-[12%] w-28 h-28 z-20 rotate-12 opacity-80 bg-white border border-gray-200 rounded-lg shadow-sm flex items-center justify-center">
            <span className="text-[10px] font-bold text-blue-500">DOC</span>
        </div>
        */}


        {/* B. THE BIG CONTAINER (Rectangle 66) */}
        <div
            className="absolute bg-[#212844] overflow-hidden z-0"
            style={{
                width: '1230px',
                height: '1608px',
                top: '467px',
                left: '50%',
                transform: 'translateX(-50%)', // Tam ortalamak için
                borderRadius: '100px',
                boxShadow: '0 60px 120px -30px rgba(33, 40, 68, 0.4)'
            }}
        >
            {/* Container İçindeki Izgaralar (Blueprint Havası) */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
                {[...Array(20)].map((_, i) => (
                    <div key={i} className="absolute w-full h-px bg-white" style={{ top: `${(i + 1) * 5}%` }} />
                ))}
                <div className="absolute left-1/2 -translate-x-1/2 h-full w-px bg-white" />
            </div>

            {/* Container İçeriği (İkonlar, Çizgiler, Metinler) */}
            <div className="relative w-full h-full flex flex-col items-center pt-32 px-20">

                {/* Top Section inside Navy Box */}
                <div className="flex flex-col gap-8 w-full max-w-2xl mb-40">
                    {/* Placeholder Slot 1 */}
                    <div className="h-24 w-full rounded-full border border-[#F0E8D5]/10 bg-[#F0E8D5]/5 flex items-center justify-between px-8 backdrop-blur-sm">
                        <div className="w-1/2 h-4 bg-[#F0E8D5]/10 rounded-full" />
                        <div className="w-8 h-8 rounded-full bg-[#F0E8D5]/20" />
                    </div>
                    {/* Placeholder Slot 2 */}
                    <div className="h-24 w-full rounded-full border border-[#F0E8D5]/10 bg-[#F0E8D5]/5 flex items-center justify-between px-8 backdrop-blur-sm">
                        <div className="w-2/3 h-4 bg-[#F0E8D5]/10 rounded-full" />
                        <div className="w-8 h-8 rounded-full bg-[#F0E8D5]/20" />
                    </div>
                </div>

                {/* Center Image Placeholder (Melek/Process) -> center-think.png */}
                <div className="relative w-48 h-48 mb-32 border border-[#F0E8D5]/20 rounded-full p-2">
                     <div className="relative w-full h-full rounded-full overflow-hidden opacity-80">
                        <Image src="/center-think.png" alt="Processing" fill className="object-cover" />
                     </div>
                     {/* Decorative Lines */}
                     <div className="absolute top-1/2 -left-32 w-32 h-px bg-[#F0E8D5]/20"></div>
                     <div className="absolute top-1/2 -right-32 w-32 h-px bg-[#F0E8D5]/20"></div>
                </div>

                {/* Bottom Image Placeholder (Yoda/Result) -> This was yoda in the spec, but yoda is also mapped to YODA_ZEN outside. 
                    The user said: "container icerisindeki yoda: @[public/yoda.png]". 
                    Wait, the spec has "YODA_ZEN" at top:1200px left:18% (outside container roughly?) and "RESULT_ICON" at bottom of container.
                    Let's assume yoda.png goes to the YODA_ZEN spot. 
                    The "RESULT_ICON" in the spec was:
                    <div className="relative w-40 h-40 mt-auto mb-64 border border-[#F0E8D5]/20 rounded-2xl p-2 rotate-3">
                         <ImageZone label="RESULT_ICON" ... />
                    </div>
                    The user mapped "container icerisindeki yoda" to yoda.png. 
                    But there is also "YODA_ZEN" outside. 
                    Let's put yoda.png in YODA_ZEN (the floating one). 
                    What about RESULT_ICON? The user didn't specify a separate image for RESULT_ICON.
                    Maybe "container icerisindeki yoda" refers to YODA_ZEN if it visually overlaps?
                    Actually, looking at coordinates:
                    Container top: 467px. Height: 1608px. Bottom: ~2075px.
                    Yoda Zen top: 1200px. Left: 18%.
                    Container left: 50% - 615px.
                    Screen width ~1440px -> 50% = 720px. Left edge = 105px.
                    18% of 1440px = 259px.
                    So Yoda Zen is INSIDE the horizontal bounds of the container (105px to 1335px).
                    So "YODA_ZEN" is likely the "container icerisindeki yoda".
                    
                    The "RESULT_ICON" at the bottom... I'll leave it empty or put yoda there too if it looks empty?
                    Actually, let's re-read the user request:
                    "container icerisindeki yoda: @[public/yoda.png]"
                    "yoda: @[public/yoda.png]" (User listed it as just "container icerisindeki yoda")
                    
                    The spec has:
                    1. ANGEL_HERO (top left) -> angel.png
                    2. YODA_ZEN (top 1200px, left 18%) -> yoda.png
                    3. CENTER_ICON (center of container) -> center-think.png
                    
                    I will use yoda.png for YODA_ZEN.
                    I will leave RESULT_ICON as a placeholder or remove it if not specified.
                    
                    Wait, the spec says:
                    "Yoda aşağıda, container'ın içinde gibi duracak ama üstte" (Yoda below, will look like inside container but on top).
                    This confirms YODA_ZEN is the one.
                */}
                
                {/* RESULT_ICON - I'll hide it or keep it subtle since no asset was provided for it specifically, unless center-think goes here? No, center-think is CENTER_ICON. */}
                {/* <div className="relative w-40 h-40 mt-auto mb-64 border border-[#F0E8D5]/20 rounded-2xl p-2 rotate-3">
                     <div className="w-full h-full bg-[#F0E8D5]/10 rounded-xl" />
                </div> */}

            </div>
        </div>


        {/* C. ROAD PATH (Yol Görseli) */}
        {/* Yol, Container'ın altında ama en dipte olmalı. Top değerini container ile uyumlu ayarladım */}
        <div
            className="absolute z-10 pointer-events-none"
            style={{
                top: '400px', // Container'ın biraz üstünden başlasın
                left: '50%',
                transform: 'translateX(-50%)',
                width: '1400px',
                height: '1800px',
                opacity: 0.9
            }}
        >
            <div className="relative w-full h-full">
                <Image src="/hero.png" alt="Road Path" fill className="object-contain" priority />
            </div>
        </div>


        {/* D. FOOTER SECTION (En Altta) */}
        {/* Footer container'ın bittiği yerde başlıyor */}
        <div
            className="absolute bottom-0 w-full h-[500px] z-50 flex justify-center items-end"
        >
             <div className="w-full max-w-[1440px] h-[400px] relative">
                {/* Footer Şehir Görseli */}
                <div className="relative w-full h-full">
                    <Image src="/footer.png" alt="City Footer" fill className="object-cover object-top" />
                </div>

                {/* Konuşma Balonu (Design System) */}
                <div className="absolute top-10 right-[20%] bg-[#F0E8D5] px-8 py-6 rounded-3xl rounded-bl-none shadow-[8px_8px_0px_#212844] border-2 border-[#212844] max-w-xs">
                    <p className="font-bold text-[#212844] text-lg leading-tight">
                        Still not ready in your thinks?
                    </p>
                    <div className="mt-2 text-xs font-mono text-[#212844]/60">Start free trial &rarr;</div>
                </div>
             </div>
        </div>

      </main>

    </div>
  );
}
