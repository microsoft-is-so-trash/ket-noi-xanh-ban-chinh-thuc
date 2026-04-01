"use client";
import { useEffect, useState } from "react";
import { fetchWeather } from "@/lib/api";
import { CloudRain, Wind, Droplets, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

export default function WeatherBanner() {
  const [weather, setWeather] = useState<any>(null);

  useEffect(() => {
    fetchWeather().then(data => setWeather(data)).catch(console.error);
  }, []);

  if (!weather) return <div className="h-24 w-full bg-blue-50 dark:bg-blue-900/10 animate-pulse rounded-2xl mb-4"></div>;

  const isWarning = !!weather.warning;

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`p-4 rounded-3xl shadow-sm border mb-6 relative overflow-hidden flex flex-col gap-3 transition-all ${
        isWarning 
          ? 'bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/40 dark:to-orange-950/20 border-red-200 dark:border-red-800/50' 
          : 'bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/40 dark:to-cyan-950/20 border-blue-100 dark:border-blue-800/50'
      }`}
    >
      <div className="flex items-center justify-between z-10">
        <div>
          <h4 className="text-sm font-bold text-gray-600 dark:text-gray-400">{weather.location}</h4>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-3xl">{weather.icon}</span>
            <span className="text-2xl font-bold text-gray-800 dark:text-white">{weather.temperature}°C</span>
          </div>
          <p className="text-sm text-gray-700 dark:text-gray-300 font-bold mt-1">{weather.condition}</p>
        </div>
        
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-bold text-gray-600 dark:text-gray-400 opacity-90">
           <div className="flex items-center gap-1.5">
             <Droplets size={14} className="text-blue-500 dark:text-blue-400" />
             {weather.humidity}%
           </div>
           <div className="flex items-center gap-1.5">
             <Wind size={14} className="text-gray-500 dark:text-gray-500" />
             {weather.wind_speed}km/h
           </div>
        </div>
      </div>

      {weather.warning && (
        <div className="bg-white/60 dark:bg-gray-900/60 backdrop-blur border border-red-200 dark:border-red-800/50 p-2.5 rounded-xl flex items-start gap-2 text-sm text-red-700 dark:text-red-400 font-bold shadow-sm z-10">
           <AlertTriangle size={18} className="text-red-500 shrink-0 mt-0.5" />
           <p className="leading-tight">{weather.warning}</p>
        </div>
      )}
      
      {/* Decorative background shapes */}
      <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/20 dark:bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
    </motion.div>
  );
}
