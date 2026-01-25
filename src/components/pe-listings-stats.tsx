"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"
import { 
  Bar, 
  BarChart, 
  Cell, 
  Pie, 
  PieChart, 
  ResponsiveContainer, 
  Tooltip, 
  XAxis, 
  YAxis,
  CartesianGrid,
  Legend
} from "recharts"

// Mock Data - "Just Imagine"
const typeData = [
  { name: "Residential", value: 45, color: "#D89E28" }, // Gold
  { name: "Commercial", value: 25, color: "#C28E23" }, // Darker Gold
  { name: "Industrial", value: 15, color: "#A6791E" }, // Even Darker Gold
  { name: "Agricultural", value: 15, color: "#8C6519" }, // Darkest Gold
]

const priceData = [
  { range: "< 50L", count: 120 },
  { range: "50L-1Cr", count: 85 },
  { range: "1Cr-3Cr", count: 45 },
  { range: "3Cr-5Cr", count: 20 },
  { range: "> 5Cr", count: 10 },
]

const cityData = [
  { name: "Bengaluru", value: 150 },
  { name: "Mysore", value: 80 },
  { name: "Mangalore", value: 40 },
  { name: "Hubli", value: 30 },
]

const areaData = [
  { name: "Whitefield", value: 65 },
  { name: "Indiranagar", value: 45 },
  { name: "Koramangala", value: 35 },
  { name: "Jayanagar", value: 30 },
  { name: "Hebbal", value: 25 },
]

const RADIAN = Math.PI / 180

export function PEListingsStats() {
  const [isMobileOrTablet, setIsMobileOrTablet] = useState(false)

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobileOrTablet(window.innerWidth < 1024) // Tablet and mobile: < 1024px
    }
    
    checkScreenSize()
    window.addEventListener('resize', checkScreenSize)
    return () => window.removeEventListener('resize', checkScreenSize)
  }, [])

  return (
    <section className="hidden py-24 px-4 bg-[#2d2d2d] border-t border-[#D89E28]/10 relative overflow-hidden">
      {/* Animated Background Universe */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Subtle Breathing Gradient Background */}
        <motion.div
          className="absolute inset-0 z-0 opacity-30"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "linear",
          }}
          style={{
            backgroundImage: "radial-gradient(circle at center, #3a3a3a 0%, #2d2d2d 100%)",
            backgroundSize: "200% 200%",
          }}
        />

         {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20"></div>
        
        {/* Floating Blobs */}
        <motion.div 
          animate={{ 
            x: [0, 100, 0], 
            y: [0, -50, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#D89E28]/5 rounded-full blur-[100px]" 
        />
        <motion.div 
          animate={{ 
            x: [0, -100, 0], 
            y: [0, 50, 0],
            scale: [1, 1.5, 1]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#C28E23]/5 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-1 bg-gradient-to-r from-transparent via-[#D89E28]/20 to-transparent blur-sm"
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Reimagined Center Section (Header) */}
        <div className="mb-20 flex flex-col items-center justify-center">
          <motion.div 
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: "200px", opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-px bg-gradient-to-r from-transparent via-[#D89E28] to-transparent mb-6"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-[#D89E28]/10 blur-xl rounded-full opacity-50"></div>
            <h2 className="text-4xl md:text-6xl font-thin text-white tracking-tighter relative z-10">
              MARKET <span className="font-light text-[#D89E28]">INSIGHTS</span>
            </h2>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 flex items-center gap-4"
          >
             <div className="h-px w-12 bg-gradient-to-r from-transparent to-white/20"></div>
             <p className="text-neutral-400 font-light text-sm uppercase tracking-widest">
               Live Data Stream
             </p>
             <div className="h-px w-12 bg-gradient-to-l from-transparent to-white/20"></div>
          </motion.div>
        </div>

        {/* Row 1: Key Stats & Type/Price Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Stat Card: Total Listings */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#33333a]/80 backdrop-blur-md border border-white/5 rounded-3xl p-8 flex flex-col justify-center items-center relative group hover:border-[#D89E28]/30 transition-all duration-500 min-h-[300px]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#D89E28]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />
            
            <div className="absolute top-6 right-6 p-3 bg-[#D89E28]/10 rounded-full border border-[#D89E28]/20 group-hover:scale-110 transition-transform duration-300">
               <svg className="w-5 h-5 text-[#D89E28]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
            </div>
            
            <div className="relative z-10 text-center">
              <span className="block text-7xl md:text-8xl font-thin text-white mb-4 tabular-nums tracking-tighter drop-shadow-2xl">
                280<span className="text-[#D89E28] text-4xl align-top">+</span>
              </span>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-xs uppercase tracking-widest text-neutral-300 font-light">Active Listings</span>
              </div>
            </div>
          </motion.div>

          {/* Chart: Property Types (Pie) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-[#33333a]/80 backdrop-blur-md border border-white/5 rounded-3xl p-8 flex flex-col group hover:border-[#D89E28]/30 transition-all duration-500 min-h-[300px]"
          >
            <h3 className="text-xs uppercase tracking-[0.2em] text-neutral-400 mb-6 font-light text-center">Asset Distribution</h3>
            <div className="flex-grow w-full h-full min-h-[200px] relative">
               {/* Subtle rotation animation for the chart container */}
               <motion.div 
                 animate={{ rotate: 360 }}
                 transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
                 className="absolute inset-0 opacity-5 pointer-events-none"
               >
                  <div className="w-full h-full rounded-full border-2 border-dashed border-white"></div>
               </motion.div>

              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={typeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {typeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="rgba(0,0,0,0.5)" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#2d2d2d', border: '1px solid #444', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
                    itemStyle={{ color: '#fff', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 mt-4 flex-wrap">
              {typeData.map((item) => (
                <div key={item.name} className="flex items-center gap-2 bg-white/5 px-2 py-1 rounded-md border border-white/5">
                  <div className="w-1.5 h-1.5 rounded-full shadow-[0_0_5px_currentColor]" style={{ backgroundColor: item.color, color: item.color }} />
                  <span className="text-[9px] uppercase text-neutral-300 tracking-wide">{item.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Chart: Price Range (Bar) */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="bg-[#33333a]/80 backdrop-blur-md border border-white/5 rounded-3xl p-8 flex flex-col group hover:border-[#D89E28]/30 transition-all duration-500 min-h-[300px]"
          >
            <h3 className="text-xs uppercase tracking-[0.2em] text-neutral-400 mb-6 font-light text-center">Price Volume</h3>
            <div className="flex-grow w-full h-full min-h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={priceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                  <XAxis 
                    dataKey="range" 
                    tick={{ fill: '#666', fontSize: 10 }} 
                    axisLine={false}
                    tickLine={false}
                    dy={10}
                  />
                  <YAxis 
                    tick={{ fill: '#666', fontSize: 10 }} 
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(216,158,40,0.1)' }}
                    contentStyle={{ backgroundColor: '#2d2d2d', border: '1px solid #444', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
                    itemStyle={{ color: '#D89E28' }}
                  />
                  <Bar dataKey="count" fill="#D89E28" radius={[4, 4, 0, 0]} barSize={20}>
                     {priceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#D89E28' : '#8C6519'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Row 2: Cities & Areas */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Chart: Top Cities */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="bg-[#33333a]/80 backdrop-blur-md border border-white/5 rounded-3xl p-8 flex flex-col group hover:border-[#D89E28]/30 transition-all duration-500 min-h-[300px]"
          >
            <h3 className="text-xs uppercase tracking-[0.2em] text-neutral-400 mb-6 font-light">Regional Hotspots</h3>
            <div className="flex-grow w-full h-full min-h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={cityData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" horizontal={false} />
                  <XAxis type="number" hide />
                  <YAxis 
                    dataKey="name" 
                    type="category" 
                    width={100}
                    tick={{ fill: '#999', fontSize: 11, fontWeight: 300 }} 
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(216,158,40,0.1)' }}
                    contentStyle={{ backgroundColor: '#2d2d2d', border: '1px solid #444', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
                    itemStyle={{ color: '#D89E28' }}
                  />
                  <Bar dataKey="value" fill="#D89E28" radius={[0, 4, 4, 0]} barSize={16}>
                    {cityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={`rgba(216, 158, 40, ${1 - index * 0.15})`} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Chart: Popular Areas */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="bg-[#33333a]/80 backdrop-blur-md border border-white/5 rounded-3xl p-8 flex flex-col group hover:border-[#D89E28]/30 transition-all duration-500 min-h-[300px]"
          >
            <h3 className="text-xs uppercase tracking-[0.2em] text-neutral-400 mb-6 font-light">High Demand Zones</h3>
            <div className="flex-grow w-full h-full min-h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={areaData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    tick={{ fill: '#666', fontSize: 10 }} 
                    axisLine={false}
                    tickLine={false}
                    interval={0}
                    angle={isMobileOrTablet ? -90 : 0}
                    textAnchor={isMobileOrTablet ? 'end' : 'middle'}
                    height={isMobileOrTablet ? 80 : 30}
                    dy={isMobileOrTablet ? 0 : 10}
                  />
                  <YAxis 
                    tick={{ fill: '#666', fontSize: 10 }} 
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(216,158,40,0.1)' }}
                    contentStyle={{ backgroundColor: '#2d2d2d', border: '1px solid #444', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
                    itemStyle={{ color: '#D89E28' }}
                  />
                  <Bar dataKey="value" fill="#C28E23" radius={[4, 4, 0, 0]} barSize={24}>
                     {areaData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={`rgba(194, 142, 35, ${1 - index * 0.1})`} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}