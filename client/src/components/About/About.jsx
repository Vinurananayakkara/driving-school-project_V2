import React from 'react';
import futuristicHeroImg from '../../assets/futuristic_ai_driving.png';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="dark:bg-slate-900 bg-slate-100 dark:text-white duration-300 py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Visual illustration / Image */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-400 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition duration-500"></div>
            <img
              src={futuristicHeroImg}
              alt="AI Road Sign Detection and Driver Assistance"
              className="relative rounded-2xl shadow-2xl w-full object-cover border border-slate-700/40"
            />
          </div>

          {/* Content Column */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider">
              About VisionDrive AI
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              Pioneering Safer Roads with Real-Time AI Perception
            </h2>

            <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
              Our system was built to revolutionize road safety by augmenting human drivers with state-of-the-art computer vision and machine learning models. By analyzing real-time video streams, our AI rapidly identifies traffic signs, detects road anomalies, and issues intelligent driver alerts before hazards occur.
            </p>

            <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
              Whether navigating high-density urban intersections or long expressway trips, VisionDrive AI empowers drivers with continuous situational awareness, drastically reducing distracted driving incidents and fostering smarter transportation networks.
            </p>

            {/* Key feature pills */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center font-bold">
                  ✓
                </div>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">Real-Time Sign Perception</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-500 flex items-center justify-center font-bold">
                  ✓
                </div>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">Predictive Safety Alerts</span>
              </div>
            </div>

            <div className="pt-4">
              <Link to="/about1">
                <button className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-lg shadow-blue-500/25 transition duration-300">
                  Read Full AI System Specifications →
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
