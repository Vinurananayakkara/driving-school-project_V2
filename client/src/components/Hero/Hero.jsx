import React from 'react';
import futuristicHeroImg from '../../assets/futuristic_ai_driving.png';
import { Link } from 'react-router-dom';

const Hero = ({ theme }) => {
  return (
    <div className="dark:bg-slate-950 bg-slate-50 dark:text-white duration-300 relative z-20 py-12 overflow-hidden">
      {/* Background Ambient Lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-500/10 dark:bg-blue-600/20 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-[400px] h-[250px] bg-purple-500/10 dark:bg-purple-600/20 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 min-h-[620px]">
        {/* Main Hero Header & Image Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Text Content Column */}
          <div className="lg:col-span-6 space-y-6">
            {/* Main Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-slate-900 dark:text-white">
              <span className="text-[#2563eb]">
                Real-Time AI-Based
              </span>{' '}
              Road Sign Detection and Driver Assistance System
            </h1>

            {/* Tagline / Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
              Empower your vehicle with advanced computer vision and neural intelligence. Our system processes real-time road video feeds to detect traffic signs, issue instantaneous hazard alerts, and provide continuous driving guidance for safer, smarter mobility.
            </p>

            {/* Quick Tech Metrics Badges */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm">
                <p className="text-xl sm:text-2xl font-black text-[#2563eb]">99.4%</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Detection Accuracy</p>
              </div>
              <div className="p-3 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm">
                <p className="text-xl sm:text-2xl font-black text-[#2563eb]">&lt;15ms</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Inference Latency</p>
              </div>
              <div className="p-3 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm">
                <p className="text-xl sm:text-2xl font-black text-[#2563eb]">24/7</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Real-Time Alerting</p>
              </div>
            </div>
          </div>

          {/* Futuristic Hero Image Column */}
          <div
            data-aos="zoom-in"
            data-aos-duration="1200"
            className="lg:col-span-6 relative flex justify-center"
          >
            <div className="relative group max-w-full">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-2xl blur-lg opacity-40 group-hover:opacity-60 transition duration-500"></div>
              <img
                src={futuristicHeroImg}
                alt="AI-Powered Driver Assistance System Dashboard"
                className="relative rounded-2xl shadow-2xl object-cover w-full border border-slate-700/50"
              />
              {/* Overlay HUD badge */}
              <div className="absolute bottom-4 left-4 right-4 bg-slate-950/80 backdrop-blur-md p-3.5 rounded-xl border border-white/10 flex items-center justify-between text-xs text-white">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
                  <span className="font-semibold text-emerald-400">AI Model Status: ACTIVE</span>
                </div>
                <span className="text-slate-400 font-mono">1080p @ 60 FPS</span>
              </div>
            </div>
          </div>
        </div>

        {/* REQ 3: AI ASSISTANT FEATURE SECTION & HOME FLOW */}
        <div className="mt-16 pt-12 border-t border-slate-200 dark:border-slate-800">
          
          {/* STEP 1: AI Assistant Introduction Section */}
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
            <span className="px-3 py-1 text-xs font-bold tracking-widest text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 rounded-full uppercase">
              Core Platform Feature
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              Meet Your Intelligent AI Co-Pilot
            </h2>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
              The AI Assistant is the central intelligence hub of our platform, working continuously to interpret camera feeds, evaluate road scenarios, and deliver proactive driver safety support.
            </p>
          </div>

          {/* 4 Core Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            
            {/* Feature 1 */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-md hover:shadow-xl hover:border-blue-500/40 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Real-Time Driving Guidance</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Adaptive lane positioning, navigation prompts, and speed recommendations tailored to live traffic and weather conditions.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-md hover:shadow-xl hover:border-indigo-500/40 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Road Sign Recognition</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Instant identification of regulatory signs, speed limits, stop signs, yield warnings, and turn restrictions with bounding box tracking.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-md hover:shadow-xl hover:border-red-500/40 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Driver Safety Alerts</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Zero-latency audio-visual warnings for over-speeding, missed road signs, approaching pedestrian zones, and sudden hazards.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-md hover:shadow-xl hover:border-cyan-500/40 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636-.707.707M21 12h-1M4 12H3m3.343-5.657-.707-.707m2.828 9.9a5 5 0 1 1 7.072 0l-.548.547A3.374 3.374 0 0 0 14 18.469V19a2 2 0 1 1-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Intelligent Recommendations</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Contextual insights analyzing driver behavior, optimal braking distance, and proactive lane advice to minimize accident risks.
              </p>
            </div>

          </div>

          {/* STEP 2: AI Driving System Explanation */}
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white shadow-2xl border border-indigo-500/20 mb-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-mono uppercase">
                  <span>How the System Works</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold">
                  Deep Learning & Computer Vision Architecture
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Our platform connects vehicle dashcams and mobile camera inputs directly to lightweight, high-performance object detection neural networks. The model scans up to 60 video frames per second to recognize traffic signs in diverse environmental conditions—including night driving, heavy rain, and glare.
                </p>
                <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-400 pt-2">
                  <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-cyan-400"></span> YOLO Vision Backbone</span>
                  <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-blue-400"></span> Real-time Symbol Classification</span>
                  <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-purple-400"></span> Instant Audio Alert Engine</span>
                </div>
              </div>
              <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
                  <span className="text-3xl font-extrabold text-white block mb-1">0.02s</span>
                  <span className="text-xs text-slate-300">Sign Classification Speed</span>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
                  <span className="text-3xl font-extrabold text-white block mb-1">100+</span>
                  <span className="text-xs text-slate-300">Road Sign Categories</span>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
                  <span className="text-3xl font-extrabold text-white block mb-1">Night/Day</span>
                  <span className="text-xs text-slate-300">All-Weather Reliability</span>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
                  <span className="text-3xl font-extrabold text-white block mb-1">100%</span>
                  <span className="text-xs text-slate-300">Local & Web Stream Ready</span>
                </div>
              </div>
            </div>
          </div>

          {/* STEP 3: Get Started Button */}
          <div className="text-center py-6">
            <div className="inline-flex flex-col sm:flex-row gap-4 items-center justify-center">
              <Link to="/ai-assistant">
                <button className="px-5 py-2.5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-medium text-sm border border-[#1d4ed8] shadow-md shadow-blue-500/25 transition-all duration-200 flex items-center gap-2">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path d="M15 10l4.553-2.069A1 1 0 0121 8.87v6.26a1 1 0 01-1.447.894L15 14M4 8a2 2 0 00-2 2v4a2 2 0 002 2h8a2 2 0 002-2v-4a2 2 0 00-2-2H4z" />
                  </svg>
                  <span>Launch AI Assistant</span>
                </button>
              </Link>
              <Link to="/register">
                <button className="px-5 py-2.5 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white font-medium text-sm hover:bg-slate-300 dark:hover:bg-slate-700 transition-all duration-200">
                  Get Started / Sign Up
                </button>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;
