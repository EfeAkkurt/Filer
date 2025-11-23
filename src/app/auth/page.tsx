"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
ArrowRight, Mail, Lock, User, Github, Twitter,
Linkedin, Eye, EyeOff, ArrowLeft
} from 'lucide-react';

// --- STYLES & UTILS ---

const MathGridBackground = ({ opacity = 0.05 }) => (

  <div 
    className="fixed inset-0 pointer-events-none z-0"
    style={{
      backgroundColor: "#F0E8D5", // Cream Background
      backgroundImage: `
        linear-gradient(to right, rgba(33, 40, 68, ${opacity}) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(33, 40, 68, ${opacity}) 1px, transparent 1px)
      `,
      backgroundSize: '40px 40px'
    }}
  />
);

const SocialButton = ({ icon: Icon }: { icon: React.ElementType }) => (
<button className="w-10 h-10 rounded-full border border-[#212844]/20 flex items-center justify-center text-[#212844] hover:bg-[#212844] hover:text-[#F0E8D5] transition-all duration-300 hover:scale-110">
<Icon size={18} />
</button>
);

const InputField = ({ type, placeholder, icon: Icon }: { type: string, placeholder: string, icon: React.ElementType }) => {
const [showPassword, setShowPassword] = useState(false);
const isPassword = type === "password";

return (
<div className="relative w-full group mb-4">
<div className="relative flex items-center bg-white border border-[#212844]/20 rounded-xl overflow-hidden focus-within:border-[#212844] focus-within:ring-1 focus-within:ring-[#212844]/20 transition-all h-12">
<div className="pl-4 text-[#212844]/40 group-focus-within:text-[#212844]">
<Icon size={18} />
</div>
<input
type={isPassword && showPassword ? "text" : type}
placeholder={placeholder}
className="w-full h-full px-4 bg-transparent outline-none text-sm text-[#212844] placeholder:text-[#212844]/30 font-medium"
/>
{isPassword && (
<button
type="button"
onClick={() => setShowPassword(!showPassword)}
className="pr-4 text-[#212844]/40 hover:text-[#212844] transition-colors" >
{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
</button>
)}
</div>
</div>
);
};

// --- MAIN COMPONENT ---

export default function AuthPage() {
const [isSignUp, setIsSignUp] = useState(false);
const router = useRouter();

const handleLogin = (e: React.FormEvent) => {
  e.preventDefault();
  router.push('/');
};

return (
<div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden font-sans selection:bg-[#212844] selection:text-[#F0E8D5]">

      {/* 1. Global Background */}
      <MathGridBackground opacity={0.08} />

      {/* Font Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Inter+Tight:wght@500;600&family=JetBrains+Mono:wght@400;500&display=swap');
        .font-tight { font-family: 'Inter Tight', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
      `}</style>

      {/* 2. Main Card Container */}
      <div className="relative w-[1000px] min-h-[600px] bg-white rounded-[30px] shadow-[0_20px_50px_-12px_rgba(33,40,68,0.15)] overflow-hidden">

        {/* --- LAYER 1: FORMS (Static Positioned, Overlay moves over them) --- */}

        {/* LOGIN FORM (Left Side) */}
        <div className={`absolute top-0 left-0 w-1/2 h-full flex flex-col items-center justify-center p-12 transition-all duration-500 ${isSignUp ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'}`}>
             <div className="w-full max-w-xs flex flex-col items-center">
                 <div className="mb-6 font-extrabold text-2xl tracking-tighter flex items-center gap-2 text-[#212844]">
                    <div className="w-6 h-6 bg-[#212844]" />
                    filer.
                 </div>

                 <h2 className="text-3xl font-bold text-[#212844] mb-2 font-tight">Welcome Back</h2>
                 <p className="text-[#212844]/50 mb-8 text-center text-sm">Enter credentials to access your agent swarm.</p>

                 <div className="flex gap-4 mb-6">
                   <SocialButton icon={Github} />
                   <SocialButton icon={Twitter} />
                   <SocialButton icon={Linkedin} />
                 </div>

                 <div className="w-full flex items-center gap-4 mb-6">
                   <div className="h-px bg-[#212844]/10 flex-1" />
                   <span className="text-[10px] text-[#212844]/40 font-mono uppercase">Or use email</span>
                   <div className="h-px bg-[#212844]/10 flex-1" />
                 </div>

                 <form className="w-full" onSubmit={handleLogin}>
                   <InputField type="email" placeholder="Email Address" icon={Mail} />
                   <InputField type="password" placeholder="Password" icon={Lock} />

                   <div className="flex items-center justify-between text-xs mb-6">
                     <label className="flex items-center gap-2 cursor-pointer text-[#212844]/70">
                       <input type="checkbox" className="rounded border-gray-300 text-[#212844] focus:ring-[#212844]" />
                       Remember me
                     </label>
                     <a href="#" className="text-[#212844] font-bold hover:underline">Forgot?</a>
                   </div>

                   <button type="submit" className="w-full h-12 bg-[#212844] text-[#F0E8D5] rounded-xl font-bold shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                     SIGN IN <ArrowRight size={18} />
                   </button>
                 </form>

                 <p className="mt-6 text-xs text-[#212844]/60">
                    Don&apos;t have an account? <button onClick={() => setIsSignUp(true)} className="font-bold text-[#212844] hover:underline">Register</button>
                 </p>
             </div>
        </div>

        {/* REGISTER FORM (Right Side) */}
        <div className={`absolute top-0 right-0 w-1/2 h-full flex flex-col items-center justify-center p-12 transition-all duration-500 ${!isSignUp ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'}`}>
             <div className="w-full max-w-xs flex flex-col items-center">
                 <div className="mb-6 font-extrabold text-2xl tracking-tighter flex items-center gap-2 text-[#212844]">
                    <div className="w-6 h-6 bg-[#212844]" />
                    filer.
                 </div>

                 <h2 className="text-3xl font-bold text-[#212844] mb-2 font-tight">Create Account</h2>
                 <p className="text-[#212844]/50 mb-8 text-center text-sm">Start your 14-day free trial instantly.</p>

                 <div className="flex gap-4 mb-6">
                   <SocialButton icon={Github} />
                   <SocialButton icon={Twitter} />
                   <SocialButton icon={Linkedin} />
                 </div>

                 <div className="w-full flex items-center gap-4 mb-6">
                   <div className="h-px bg-[#212844]/10 flex-1" />
                   <span className="text-[10px] text-[#212844]/40 font-mono uppercase">Or register with</span>
                   <div className="h-px bg-[#212844]/10 flex-1" />
                 </div>

                 <form className="w-full" onSubmit={handleLogin}>
                   <InputField type="text" placeholder="Full Name" icon={User} />
                   <InputField type="email" placeholder="Email Address" icon={Mail} />
                   <InputField type="password" placeholder="Password" icon={Lock} />

                   <button type="submit" className="w-full h-12 bg-[#212844] text-[#F0E8D5] rounded-xl font-bold shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-2">
                     REGISTER <ArrowRight size={18} />
                   </button>
                 </form>

                 <p className="mt-6 text-xs text-[#212844]/60">
                    Already have an account? <button onClick={() => setIsSignUp(false)} className="font-bold text-[#212844] hover:underline">Sign In</button>
                 </p>
             </div>
        </div>


        {/* --- LAYER 2: THE SLIDING OVERLAY (Blue Area) --- */}
        <motion.div
           className="absolute top-0 left-0 h-full w-1/2 z-20 overflow-hidden"
           initial={false}
           animate={{ x: isSignUp ? "0%" : "100%" }} // 0% = Left (Covers Login), 100% = Right (Covers Register)
           transition={{ type: "spring", stiffness: 200, damping: 25, mass: 1 }}
           style={{
             borderRadius: isSignUp ? '30px 0 0 30px' : '0 30px 30px 0' // Köşe yuvarlamayı dinamik değiştiriyoruz
           }}
        >
           {/* Background of Overlay */}
           <div className="absolute inset-0 bg-[#212844] text-[#F0E8D5]">
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#F0E8D5 1px, transparent 1px), linear-gradient(90deg, #F0E8D5 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

              {/* Content Container - Moves Opposite to Overlay to create "Parallax/Reveal" effect */}
              <motion.div
                 className="relative h-full w-[200%] flex"
                 animate={{ x: isSignUp ? "0%" : "-50%" }}
                 transition={{ type: "spring", stiffness: 200, damping: 25, mass: 1 }}
              >

                  {/* LEFT PANEL CONTENT (Visible when Overlay is on LEFT / Register Mode) */}
                  <div className="w-1/2 h-full flex flex-col items-center justify-center p-12 text-center">
                      <div className="w-32 h-32 bg-[#F0E8D5]/10 rounded-full mb-6 flex items-center justify-center backdrop-blur-sm border border-[#F0E8D5]/20 relative overflow-hidden">
                          <Image src="/login.png" alt="Login" fill className="object-cover" />
                      </div>
                      <h2 className="text-3xl font-bold mb-4 font-tight">Welcome Back!</h2>
                      <p className="text-[#F0E8D5]/70 mb-8 font-light max-w-xs">
                          To keep connected with us please login with your personal info.
                      </p>
                      <button
                        onClick={() => setIsSignUp(false)}
                        className="px-10 py-3 border-2 border-[#F0E8D5] text-[#F0E8D5] rounded-xl font-bold hover:bg-[#F0E8D5] hover:text-[#212844] transition-all shadow-lg active:scale-95 flex items-center gap-2"
                      >
                         <ArrowLeft size={18} /> SIGN IN
                      </button>
                  </div>

                  {/* RIGHT PANEL CONTENT (Visible when Overlay is on RIGHT / Login Mode) */}
                  <div className="w-1/2 h-full flex flex-col items-center justify-center p-12 text-center">
                      <div className="w-32 h-32 bg-[#F0E8D5]/10 rounded-full mb-6 flex items-center justify-center backdrop-blur-sm border border-[#F0E8D5]/20 relative overflow-hidden">
                          <Image src="/register.png" alt="Register" fill className="object-cover" />
                      </div>
                      <h2 className="text-3xl font-bold mb-4 font-tight">Hello, Friend!</h2>
                      <p className="text-[#F0E8D5]/70 mb-8 font-light max-w-xs">
                          Enter your personal details and start your journey with us.
                      </p>
                      <button
                        onClick={() => setIsSignUp(true)}
                        className="px-10 py-3 border-2 border-[#F0E8D5] text-[#F0E8D5] rounded-xl font-bold hover:bg-[#F0E8D5] hover:text-[#212844] transition-all shadow-lg active:scale-95 flex items-center gap-2"
                      >
                         REGISTER <ArrowRight size={18} />
                      </button>
                  </div>

              </motion.div>
           </div>
        </motion.div>

      </div>

      {/* Footer Info */}
      <div className="absolute bottom-6 text-[#212844]/30 text-xs font-mono">
         FILER_AUTH // SECURE CONNECTION
      </div>

    </div>

);
}
