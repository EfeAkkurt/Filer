## 3. Global CSS & Font Kurulumu

Tasarımın ruhunu oluşturan "Cream" arka plan ve "Navy" metin rengini globals.css içinde default olarak atıyoruz. layout.tsx dosyasında fontları optimize edilmiş şekilde yüklüyoruz.

### Global Styles:

@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
--foreground-rgb: 33, 40, 68; /_ #212844 _/
--background-rgb: 240, 232, 213; /_ #F0E8D5 _/
}

body {
color: rgb(var(--foreground-rgb));
background: rgb(var(--background-rgb));
/_ Design System Rule: Preserve Whitespace & Clear Hierarchy _/
-webkit-font-smoothing: antialiased;
-moz-osx-font-smoothing: grayscale;
}

/_ Custom Selection Color for Brand Identity _/
::selection {
background: #212844;
color: #F0E8D5;
}

/_ Utility for Interactions _/
.hover-lift {
transition: transform 150ms ease-out, box-shadow 150ms ease-out;
}
.hover-lift:hover {
transform: translateY(-2px);
}

---

### Root Layout

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Primary Font - Inter
const inter = Inter({
subsets: ["latin"],
variable: "--font-inter",
display: "swap",
});

export const metadata: Metadata = {
title: "Filer | Instant AI Meeting Dossiers",
description: "Prepare for any meeting in 30 seconds with IBM watsonx powered dossiers.",
};

export default function RootLayout({
children,
}: Readonly<{
children: React.ReactNode;
}>) {
return (

<html lang="en">
<body className={`${inter.variable} font-sans antialiased min-h-screen flex flex-col bg-primary-cream text-primary-navy`}>
{/_ Navigation Component will be injected here _/}
<main className="flex-grow">
{children}
</main>
{/_ Footer Component will be injected here _/}
</body>
</html>
);
}

### UI Primitives (Design System Uygulaması)

import \* as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils" // clsx ve tailwind-merge helper'ı oluşturduğunu varsayıyorum

// Design System Rules applied directly to variants
const buttonVariants = cva(
"inline-flex items-center justify-center whitespace-nowrap rounded-btn text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-navy disabled:pointer-events-none disabled:opacity-40",
{
variants: {
variant: {
default:
"bg-primary-navy text-primary-cream shadow hover:brightness-110 active:scale-98", // Interaction rules
secondary:
"bg-primary-cream text-primary-navy border border-primary-navy/10 hover:bg-white shadow-sm active:scale-98",
outline:
"border border-primary-navy bg-transparent text-primary-navy hover:bg-primary-navy/5 active:scale-98",
ghost: "hover:bg-primary-navy/10 text-primary-navy active:scale-98",
link: "text-primary-navy underline-offset-4 hover:underline",
},
size: {
default: "h-12 px-6 py-2", // Standart 48px height
sm: "h-9 rounded-btn px-3 text-xs",
lg: "h-14 rounded-btn px-8 text-base",
icon: "h-10 w-10",
},
},
defaultVariants: {
variant: "default",
size: "default",
},
}
)

export interface ButtonProps
extends React.ButtonHTMLAttributes<HTMLButtonElement>,
VariantProps<typeof buttonVariants> {
asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
({ className, variant, size, asChild = false, ...props }, ref) => {
const Comp = asChild ? Slot : "button"
return (
<Comp
className={cn(buttonVariants({ variant, size, className }))}
ref={ref}
{...props}
/>
)
}
)
Button.displayName = "Button"

export { Button, buttonVariants }

--

### Input Component

import \* as React from "react"
import { cn } from "@/lib/utils"

export interface InputProps
extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
({ className, type, ...props }, ref) => {
return (
<input
type={type}
className={cn(
"flex h-12 w-full rounded-input border border-primary-navy/20 bg-white px-4 py-2 text-sm text-primary-navy shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-neutrals-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-navy disabled:cursor-not-allowed disabled:opacity-50",
className
)}
ref={ref}
{...props}
/>
)
}
)
Input.displayName = "Input"

export { Input }

---

### Hero Section

"use client";

import { motion } from "framer-motion";
import { ArrowRight, Search, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Hero() {
return (

<section className="relative w-full pt-20 pb-32 md:pt-32 md:pb-48 overflow-hidden">

      {/* Background Elements (Subtle Grid or Gradient) */}
      <div className="absolute inset-0 -z-10 opacity-30 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-white/80 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-[620px] mx-auto md:mx-0 flex flex-col items-start text-left">

          {/* Badge / Label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-navy/5 border border-primary-navy/10 mb-6"
          >
            <Sparkles className="w-4 h-4 text-primary-navy" />
            <span className="text-body-s font-medium text-primary-navy">Powered by IBM watsonx</span>
          </motion.div>

          {/* Headline - Typography: Display XL */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-display-xl font-extrabold tracking-tight text-primary-navy mb-6 leading-[1.05]"
          >
            Instant AI <br />
            Meeting Dossiers.
          </motion.h1>

          {/* Subheadline - Typography: Body L (Lead) */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-body-l text-neutrals-700 mb-10 max-w-[540px] leading-[1.55]"
          >
            Enter a company name, get a full briefing in 30 seconds.
            Financials, risks, strategy, and recent news—delivered instantly.
          </motion.p>

          {/* Input Action Area */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="w-full flex flex-col sm:flex-row gap-3 items-center"
          >
            <div className="relative w-full sm:max-w-md group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutrals-500 group-focus-within:text-primary-navy transition-colors" />
              <Input
                placeholder="Enter company domain (e.g. ibm.com)"
                className="pl-10 h-14 text-body-m border-primary-navy/20 focus:border-primary-navy bg-white shadow-card hover:shadow-card-hover transition-all duration-300"
              />
            </div>
            <Button size="lg" className="w-full sm:w-auto h-14 shadow-card hover:shadow-card-hover hover-lift">
              Generate Dossier
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </motion.div>

          {/* Social Proof / Trust */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-8 flex items-center gap-4 text-caption text-neutrals-500"
          >
            <div className="flex -space-x-2">
               {[1,2,3].map((i) => (
                 <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-primary-cream flex items-center justify-center text-[10px] font-bold text-gray-500">
                   U{i}
                 </div>
               ))}
            </div>
            <p>Trusted by 10,000+ sales pros</p>
          </motion.div>

        </div>
      </div>

      {/* Visual / 3D Placeholder Position - Right Side */}
      <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full pointer-events-none">
          {/* This implies where the Three.js Dither Sphere would go */}
          <div className="w-full h-full flex items-center justify-center opacity-80 mix-blend-multiply">
              {/* Future Integration Point for <DitherSphere /> */}
          </div>
      </div>

    </section>

);
}

### Main Page

import Hero from "@/components/landing/hero";

export default function Home() {
return (

<div className="flex flex-col min-h-screen bg-primary-cream">
{/_ Design System Guideline:
"Dont: overdecorate hero" -> We keep the layout clean, allowing typography to lead.
_/}
<Hero />

      {/* Next Sections would be: Value Props, How it Works, Pricing */}
    </div>

);
}

### Filer App

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Search, Sparkles, FileText, TrendingUp, AlertTriangle, Users } from 'lucide-react';

// --- Design System & Configuration ---

// Colors (Tailwind arbitrary values used for precision)
const COLORS = {
navy: "#212844",
cream: "#F0E8D5",
neutral900: "#1A1A1A",
neutral700: "#4A4A4A",
neutral500: "#8E8E8E",
};

// --- UI Components ---

// Button Component
const Button = ({ children, variant = 'primary', className = '', ...props }) => {
const baseStyles = "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#212844] disabled:pointer-events-none disabled:opacity-40 h-12 px-6 py-2";

const variants = {
primary: "bg-[#212844] text-[#F0E8D5] shadow-sm hover:brightness-110 active:scale-95",
secondary: "bg-[#F0E8D5] text-[#212844] border border-[#212844]/10 hover:bg-white shadow-sm active:scale-95",
ghost: "hover:bg-[#212844]/10 text-[#212844] active:scale-95"
};

return (
<button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
{children}
</button>
);
};

// Input Component
const Input = ({ className = '', ...props }) => {
return (
<input
className={`flex h-14 w-full rounded-xl border border-[#212844]/20 bg-white px-4 py-2 text-sm text-[#212844] shadow-sm transition-colors placeholder:text-[#8E8E8E] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#212844] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
{...props}
/>
);
};

// Badge Component
const Badge = ({ children }) => (

  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#212844]/5 border border-[#212844]/10 mb-6">
    <Sparkles className="w-3.5 h-3.5 text-[#212844]" />
    <span className="text-xs font-medium text-[#212844] tracking-wide uppercase">Powered by IBM watsonx</span>
  </div>
);

// --- Sections ---

const Hero = () => {
return (

<section className="relative w-full pt-20 pb-32 md:pt-32 md:pb-48 overflow-hidden px-6">

      {/* Background Ambience */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-white/40 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div className="max-w-[620px] flex flex-col items-start text-left">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-[64px] font-extrabold tracking-tight text-[#212844] mb-6 leading-[1.05]"
            style={{ fontFamily: '"Inter", sans-serif' }}
          >
            Instant AI <br />
            Meeting Dossiers.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-[#4A4A4A] mb-10 max-w-[540px] leading-[1.55]"
          >
            Enter a company name, get a full briefing in 30 seconds.
            Financials, risks, strategy, and recent news—delivered instantly.
          </motion.p>

          {/* Input Area */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="w-full flex flex-col sm:flex-row gap-3 items-center"
          >
            <div className="relative w-full sm:max-w-md group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8E8E8E] group-focus-within:text-[#212844] transition-colors" />
              <Input
                placeholder="Enter company domain (e.g. ibm.com)"
                className="pl-11"
              />
            </div>
            <Button className="w-full sm:w-auto h-14 px-8 text-base shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200">
              Generate Dossier
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </motion.div>

          {/* Social Proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-8 flex items-center gap-4 text-xs text-[#8E8E8E]"
          >
            <div className="flex -space-x-2">
               {[1,2,3,4].map((i) => (
                 <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-[#F0E8D5] flex items-center justify-center text-[10px] font-bold text-gray-500 overflow-hidden">
                   <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                 </div>
               ))}
            </div>
            <p>Trusted by <strong className="text-[#212844]">10,000+</strong> sales pros</p>
          </motion.div>
        </div>

        {/* Right Visual (Mockup Card) */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="hidden lg:block relative"
        >
          {/* Abstract Dither/Sphere Placeholder */}
          <div className="absolute -right-20 -top-20 w-96 h-96 bg-gradient-to-br from-[#212844]/10 to-transparent rounded-full blur-3xl" />

          {/* Mock Dossier Card */}
          <div className="relative bg-white/60 backdrop-blur-md rounded-2xl p-6 border border-white/50 shadow-2xl max-w-sm ml-auto rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
             <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#212844] rounded-lg flex items-center justify-center text-white font-bold text-lg">A</div>
                <div>
                   <h3 className="font-bold text-[#212844]">Acme Corp.</h3>
                   <p className="text-xs text-[#8E8E8E]">Q3 2024 • Strategic Brief</p>
                </div>
             </div>

             <div className="space-y-4">
                <div className="p-3 bg-white rounded-xl border border-gray-100 shadow-sm">
                   <div className="flex items-center gap-2 text-xs font-semibold text-[#EB5757] mb-1">
                      <AlertTriangle size={14} /> High Risk Detected
                   </div>
                   <p className="text-xs text-[#4A4A4A]">Supply chain volatility in APAC region expected to impact Q4 margins by 12%.</p>
                </div>

                <div className="p-3 bg-white rounded-xl border border-gray-100 shadow-sm">
                   <div className="flex items-center gap-2 text-xs font-semibold text-[#2ECC71] mb-1">
                      <TrendingUp size={14} /> Opportunity
                   </div>
                   <p className="text-xs text-[#4A4A4A]">New CTO actively seeking AI governance solutions for Q1 implementation.</p>
                </div>

                <div className="h-16 bg-gray-50 rounded-lg animate-pulse" />
             </div>

             <div className="mt-6 flex justify-between items-center border-t border-gray-100 pt-4">
                <div className="text-[10px] text-[#8E8E8E]">Generated by watsonx</div>
                <div className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
             </div>
          </div>
        </motion.div>

      </div>
    </section>

);
};

// --- Main App Layout ---

export default function App() {
return (

<div className="min-h-screen bg-[#F0E8D5] font-sans text-[#212844] selection:bg-[#212844] selection:text-[#F0E8D5]">
{/_ Font Injection via Style Tag for Preview Environment _/}
<style>{`
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Inter+Tight:wght@500;600&display=swap');

        body {
          font-family: 'Inter', sans-serif;
        }

        .font-tight {
          font-family: 'Inter Tight', sans-serif;
        }
      `}</style>

      {/* Navbar Placeholder */}
      <header className="fixed top-0 w-full z-50 px-6 py-4 bg-[#F0E8D5]/80 backdrop-blur-md border-b border-[#212844]/5">
         <div className="container mx-auto max-w-6xl flex justify-between items-center">
            <div className="font-extrabold text-xl tracking-tighter flex items-center gap-2">
               <div className="w-6 h-6 bg-[#212844] rounded-md" />
               filer.
            </div>
            <nav className="hidden md:flex gap-6 text-sm font-medium text-[#4A4A4A]">
               <a href="#" className="hover:text-[#212844]">Product</a>
               <a href="#" className="hover:text-[#212844]">Enterprise</a>
               <a href="#" className="hover:text-[#212844]">Pricing</a>
            </nav>
            <div className="flex gap-3">
               <Button variant="ghost" className="hidden sm:inline-flex h-10">Sign In</Button>
               <Button variant="primary" className="h-10 text-xs px-4 rounded-lg">Get Started</Button>
            </div>
         </div>
      </header>

      <main>
        <Hero />
      </main>

    </div>

);
}

---

## DIKKAT BU LOADING ANIMASYONUNU TUM UYGULAMADA LOADING STATE ICIN KULLAN

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Filer Loading State | Dither Shader</title>
    <style>
        body {
            margin: 0;
            overflow: hidden;
            background-color: #212844; /* Brand Navy */
            font-family: 'Inter', sans-serif;
        }

        #canvas-container {
            width: 100vw;
            height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            position: relative;
            z-index: 1;
        }

        #loading-text {
            position: absolute;
            bottom: 15%;
            left: 50%;
            transform: translateX(-50%);
            color: #F0E8D5; /* Brand Cream */
            font-size: 12px;
            letter-spacing: 4px;
            text-transform: uppercase;
            opacity: 0; /* GSAP will handle this */
            pointer-events: none;
        }

        /* Subtle grain overlay for texture */
        .noise-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E");
            z-index: 2;
        }
    </style>

</head>
<body>

    <div class="noise-overlay"></div>
    <div id="canvas-container"></div>
    <div id="loading-text">Processing Assets</div>

    <script type="importmap">
        {
            "imports": {
                "three": "https://unpkg.com/three@0.160.0/build/three.module.js",
                "gsap": "https://unpkg.com/gsap@3.12.5/index.js"
            }
        }
    </script>

    <script type="module">
        import * as THREE from 'three';
        import gsap from 'gsap';

        // --- CONFIGURATION ---
        const COLORS = {
            background: new THREE.Color('#212844'),
            foreground: new THREE.Color('#F0E8D5')
        };

        // --- SCENE SETUP ---
        const container = document.getElementById('canvas-container');
        const scene = new THREE.Scene();
        scene.background = COLORS.background;

        const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
        camera.position.z = 3.5;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Optimization
        container.appendChild(renderer.domElement);

        // --- CUSTOM SHADERS (The "Top 0.1%" Magic) ---

        // Vertex Shader: Handles the "Breathing" and shape distortion
        const vertexShader = `
            uniform float uTime;
            varying vec2 vUv;
            varying vec3 vNormal;
            varying vec3 vPos;

            // Simplex noise function for organic movement
            vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
            vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
            vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
            vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

            float snoise(vec3 v) {
                const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
                const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);
                vec3 i  = floor(v + dot(v, C.yyy) );
                vec3 x0 = v - i + dot(i, C.xxx) ;
                vec3 g = step(x0.yzx, x0.xyz);
                vec3 l = 1.0 - g;
                vec3 i1 = min( g.xyz, l.zxy );
                vec3 i2 = max( g.xyz, l.zxy );
                vec3 x1 = x0 - i1 + C.xxx;
                vec3 x2 = x0 - i2 + C.yyy;
                vec3 x3 = x0 - D.yyy;
                i = mod289(i);
                vec4 p = permute( permute( permute(
                        i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
                        + i.y + vec4(0.0, i1.y, i2.y, 1.0 ))
                        + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));
                float n_ = 0.142857142857;
                vec3  ns = n_ * D.wyz - D.xzx;
                vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
                vec4 x_ = floor(j * ns.z);
                vec4 y_ = floor(j - 7.0 * x_ );
                vec4 x = x_ *ns.x + ns.yyyy;
                vec4 y = y_ *ns.x + ns.yyyy;
                vec4 h = 1.0 - abs(x) - abs(y);
                vec4 b0 = vec4( x.xy, y.xy );
                vec4 b1 = vec4( x.zw, y.zw );
                vec4 s0 = floor(b0)*2.0 + 1.0;
                vec4 s1 = floor(b1)*2.0 + 1.0;
                vec4 sh = -step(h, vec4(0.0));
                vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
                vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;
                vec3 p0 = vec3(a0.xy,h.x);
                vec3 p1 = vec3(a0.zw,h.y);
                vec3 p2 = vec3(a1.xy,h.z);
                vec3 p3 = vec3(a1.zw,h.w);
                vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
                p0 *= norm.x;
                p1 *= norm.y;
                p2 *= norm.z;
                p3 *= norm.w;
                vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
                m = m * m;
                return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3) ) );
            }

            void main() {
                vUv = uv;
                vNormal = normal;

                // Distort the mesh to make it look "liquid" or "processing"
                float noiseVal = snoise(position * 1.5 + uTime * 0.5);
                vec3 newPos = position + normal * noiseVal * 0.2;

                vPos = newPos;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
            }
        `;

        // Fragment Shader: Handles the Dither / Dot effect
        const fragmentShader = `
            uniform float uTime;
            uniform vec3 uColor;
            uniform vec3 uBgColor;
            uniform vec2 uResolution;

            varying vec3 vNormal;
            varying vec3 vPos;

            // Standard 4x4 Bayer Matrix for Ordered Dithering
            float bayerDither(vec2 position) {
                int x = int(mod(position.x, 4.0));
                int y = int(mod(position.y, 4.0));
                int index = x + y * 4;
                float limit = 0.0;

                if (index == 0) limit = 0.0625;
                if (index == 1) limit = 0.5625;
                if (index == 2) limit = 0.1875;
                if (index == 3) limit = 0.6875;
                if (index == 4) limit = 0.8125;
                if (index == 5) limit = 0.3125;
                if (index == 6) limit = 0.9375;
                if (index == 7) limit = 0.4375;
                if (index == 8) limit = 0.25;
                if (index == 9) limit = 0.75;
                if (index == 10) limit = 0.125;
                if (index == 11) limit = 0.625;
                if (index == 12) limit = 1.0;
                if (index == 13) limit = 0.5;
                if (index == 14) limit = 0.875;
                if (index == 15) limit = 0.375;

                return limit;
            }

            void main() {
                // Basic directional lighting
                vec3 lightDir = normalize(vec3(1.0, 1.0, 2.0));
                float diff = max(dot(vNormal, lightDir), 0.0);

                // Add some ambient light
                float intensity = diff + 0.2;

                // Calculate Dither
                // gl_FragCoord gives us screen pixel coordinates
                float ditherLimit = bayerDither(gl_FragCoord.xy);

                // The "Dot" effect: If intensity > dither threshold, show color, else show background
                vec3 finalColor = intensity > ditherLimit ? uColor : uBgColor;

                // Optional: Rim light for extra definition
                float viewFactor = 1.0 - max(dot(normalize(vNormal), vec3(0,0,1)), 0.0);
                if(viewFactor > 0.6 && intensity < ditherLimit) {
                   // finalColor = mix(uBgColor, uColor, 0.2); // Subtle rim
                }

                gl_FragColor = vec4(finalColor, 1.0);
            }
        `;

        // --- OBJECT CREATION ---
        // Using Icosahedron for good geometric distribution
        const geometry = new THREE.IcosahedronGeometry(1, 60);

        const material = new THREE.ShaderMaterial({
            vertexShader: vertexShader,
            fragmentShader: fragmentShader,
            uniforms: {
                uTime: { value: 0 },
                uColor: { value: COLORS.foreground },
                uBgColor: { value: COLORS.background },
                uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) }
            },
            side: THREE.DoubleSide
        });

        const sphere = new THREE.Mesh(geometry, material);
        scene.add(sphere);

        // --- ANIMATION LOOP ---
        const clock = new THREE.Clock();

        function animate() {
            requestAnimationFrame(animate);

            const elapsedTime = clock.getElapsedTime();
            material.uniforms.uTime.value = elapsedTime;

            // Slow rotation
            sphere.rotation.y = elapsedTime * 0.2;
            sphere.rotation.z = elapsedTime * 0.1;

            renderer.render(scene, camera);
        }

        animate();

        // --- GSAP ANIMATIONS (Entrance) ---
        // 1. Animate the text
        gsap.to("#loading-text", {
            opacity: 1,
            duration: 1.5,
            y: 0,
            ease: "power3.out",
            delay: 0.5,
            repeat: -1,
            yoyo: true
        });

        // 2. Animate the sphere scale (pop in)
        sphere.scale.set(0, 0, 0);
        gsap.to(sphere.scale, {
            x: 1,
            y: 1,
            z: 1,
            duration: 1.5,
            ease: "elastic.out(1, 0.5)",
            delay: 0.2
        });

        // --- RESIZE HANDLER ---
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
            material.uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
        });

    </script>

</body>
</html>
