import React from 'react';
import { Link } from 'react-router-dom';
import futuristicImg from '../../assets/futuristic_ai_driving.png';

const About1 = () => {
  return (
    <div className="bg-slate-50 dark:bg-slate-950 dark:text-slate-100 duration-300 min-h-screen py-16 px-4 sm:px-8 lg:px-20">
      
      {/* Header Banner */}
      <div className="max-w-4xl mx-auto text-center mb-16 space-y-4">
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
          Architecting the Future of Intelligent Automotive Perception
        </h1>
        <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
          Discover how our real-time computer vision and machine learning platform safeguards drivers, recognizes road signs in sub-millisecond speeds, and transforms vehicle assistance technology.
        </p>
      </div>

      {/* Main Grid Content */}
      <div className="max-w-6xl mx-auto space-y-16">

        {/* Section 1: Purpose of the System */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-xl">
          <div className="lg:col-span-7 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xl">
              01
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Purpose of the System
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
              The primary purpose of our Real-Time AI Road Sign Detection and Driver Assistance System is to drastically reduce traffic accidents caused by driver inattention, obscured signage, and low-visibility conditions. By serving as an active digital co-pilot, the platform continuously monitors road geometry and regulatory signals to keep drivers informed and vigilant at all times.
            </p>
          </div>
          <div className="lg:col-span-5 relative">
            <img
              src={futuristicImg}
              alt="System Purpose Visual"
              className="rounded-2xl shadow-lg border border-slate-700/40 w-full object-cover"
            />
          </div>
        </div>

        {/* Section 2: Real-Time Road Sign Detection & Computer Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Card 2A: How AI Detects Road Signs */}
          <div className="p-8 rounded-3xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-xl space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-xl">
              02
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Real-Time AI Road Sign Detection
            </h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
              Utilizing high-speed camera feeds, our neural network models perform bounding-box identification and feature extraction in real time. The system categorizes regulatory signs (Speed Limits, Stop, Yield, No Entry) and warning signs (Pedestrian Crossings, Sharp Turns, Construction Ahead) with exceptional temporal stability.
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 pt-2">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span> Multi-class Traffic Sign Recognition Engine
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span> Robust against heavy rain, fog, and night illumination
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span> Sub-20 millisecond frame classification latency
              </li>
            </ul>
          </div>

          {/* Card 2B: Computer Vision & ML Safety Improvements */}
          <div className="p-8 rounded-3xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-xl space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex items-center justify-center font-bold text-xl">
              03
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Computer Vision & Driver Safety
            </h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
              Human error accounts for over 90% of vehicle collisions. By integrating deep convolutional networks and vision transformers, our computer vision pipeline overcomes human optical limitations, providing unbroken coverage of blind spots, fast-approaching sign changes, and lane drift hazards.
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 pt-2">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500"></span> Continuous cognitive load reduction for drivers
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500"></span> Early obstacle and sign distance estimation
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500"></span> Machine learning continuous improvement on real edge data
              </li>
            </ul>
          </div>

        </div>

        {/* Section 3: Intelligent Alerts & Recommendations */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white shadow-2xl border border-blue-500/30 space-y-6">
          <div className="inline-block px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-mono uppercase">
            04 • Interactive Safety Layer
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold">
            Intelligent Driving Alerts & Recommendations
          </h3>
          <p className="text-slate-200 leading-relaxed text-sm sm:text-base max-w-4xl">
            When a critical road sign or potential hazard is recognized, the system triggers proactive notifications designed to assist without distracting. Audio chimes, visual HUD popups, and dynamic speed advisories warn drivers before speed limit transitions or dangerous intersections.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
            <div className="p-5 rounded-2xl bg-white/10 border border-white/10">
              <h4 className="font-bold text-white mb-1">Visual HUD Overlays</h4>
              <p className="text-xs text-slate-300">Clean bounding boxes and icon highlighting on dashcam display feeds.</p>
            </div>
            <div className="p-5 rounded-2xl bg-white/10 border border-white/10">
              <h4 className="font-bold text-white mb-1">Audio Warning Alerts</h4>
              <p className="text-xs text-slate-300">Instant acoustic cues for critical stop signs, over-speeding, and one-way violations.</p>
            </div>
            <div className="p-5 rounded-2xl bg-white/10 border border-white/10">
              <h4 className="font-bold text-white mb-1">Smart Speed Advisory</h4>
              <p className="text-xs text-slate-300">Contextual speed recommendations based on sign distance and road surface telemetry.</p>
            </div>
          </div>
        </div>

        {/* Section 4: Goal of Safer & Smarter Transportation */}
        <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-xl text-center space-y-6">
          <span className="px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-widest">
            05 • Our Vision
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Creating Safer & Smarter Transportation Networks
          </h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base max-w-3xl mx-auto">
            Our vision extends beyond individual vehicles. By connecting vision AI models into cooperative transport ecosystems, we aim to eliminate traffic fatalities, make roadways accessible and predictable, and lay the technological groundwork for fully autonomous driver assistance.
          </p>

          <div className="pt-4 flex justify-center gap-4">
            <Link to="/ai-assistant">
              <button className="px-5 py-2.5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-medium text-sm border border-[#1d4ed8] shadow-md shadow-blue-500/25 transition-all duration-200 inline-flex items-center gap-2">
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path d="M15 10l4.553-2.069A1 1 0 0121 8.87v6.26a1 1 0 01-1.447.894L15 14M4 8a2 2 0 00-2 2v4a2 2 0 002 2h8a2 2 0 002-2v-4a2 2 0 00-2-2H4z" />
                </svg>
                <span>Experience AI Assistant Now</span>
              </button>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About1;
