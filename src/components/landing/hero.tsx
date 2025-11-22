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
