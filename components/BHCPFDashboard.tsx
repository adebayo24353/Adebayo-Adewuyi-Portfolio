import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend
} from 'recharts';
import { X, Activity, Users, Home, Wrench, Sparkles, BrainCircuit, Loader2 } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

const facilityData = [
  { name: 'Umuahia Gen.', score: 85, hr: 80, infra: 90, equip: 85 },
  { name: 'Aba Central', score: 72, hr: 65, infra: 75, equip: 76 },
  { name: 'Ohafia Zonal', score: 91, hr: 95, infra: 88, equip: 90 },
  { name: 'Ikwuano PHC', score: 64, hr: 70, infra: 55, equip: 67 },
  { name: 'Bende Gen.', score: 78, hr: 75, infra: 80, equip: 79 },
];

const statusDistribution = [
  { name: 'Excellent', value: 15, color: '#10b981' },
  { name: 'High Perf.', value: 35, color: '#3b82f6' },
  { name: 'Average', value: 40, color: '#f59e0b' },
  { name: 'Below Avg.', value: 10, color: '#ef4444' },
];

const radarData = [
  { subject: 'Human Resources', A: 82, fullMark: 100 },
  { subject: 'Infrastructure', A: 78, fullMark: 100 },
  { subject: 'Equipment', A: 85, fullMark: 100 },
  { subject: 'Clinical Srv.', A: 90, fullMark: 100 },
  { subject: 'Maternal Care', A: 88, fullMark: 100 },
];

interface BHCPFDashboardProps {
  onClose: () => void;
}

const BHCPFDashboard: React.FC<BHCPFDashboardProps> = ({ onClose }) => {
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateAIInsight = async () => {
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Act as a senior Health Data Consultant. Analyze the following Abia State BHCPF monitoring data: ${JSON.stringify(facilityData)}. 
        Provide a concise, professional summary including:
        1. A brief status overview.
        2. Identification of the highest and lowest performers.
        3. Three actionable strategic recommendations for the Ministry of Health.
        Keep the tone executive and data-driven.`,
      });
      setAiInsight(response.text || "Unable to generate insights at this time.");
    } catch (error) {
      console.error("AI Insight Error:", error);
      setAiInsight("Error: Ensure your API_KEY is correctly set in the environment variables.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8 bg-zinc-900/95 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-6xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden h-[90vh] flex flex-col">
        {/* Dashboard Header */}
        <div className="p-6 md:p-8 border-b border-zinc-100 flex justify-between items-center bg-zinc-50/50">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-emerald-100 text-emerald-600 rounded-2xl">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-zinc-900 tracking-tight uppercase">Abia State BHCPF Monitoring</h2>
              <p className="text-xs md:text-sm text-zinc-500 font-medium">Supportive Supervision Real-time Analytics</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={generateAIInsight}
              disabled={isGenerating}
              className="hidden md:flex items-center gap-2 px-4 py-2 bg-zinc-900 text-white rounded-xl text-sm font-bold hover:bg-zinc-800 transition-all disabled:opacity-50"
            >
              {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-emerald-400" />}
              {isGenerating ? 'Analyzing...' : 'Generate AI Narrative'}
            </button>
            <button 
              onClick={onClose}
              className="p-3 bg-zinc-100 text-zinc-500 rounded-full hover:bg-zinc-200 hover:text-zinc-900 transition-all"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="flex-1 p-6 md:p-8 space-y-8 overflow-y-auto custom-scrollbar">
          {/* AI Insight Section (Visible if generated or generating) */}
          {(aiInsight || isGenerating) && (
            <div className="relative group bg-gradient-to-br from-emerald-600 to-teal-700 rounded-[2rem] p-8 text-white shadow-xl overflow-hidden reveal active">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <BrainCircuit className="w-32 h-32" />
              </div>
              <div className="relative z-10 space-y-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-emerald-200" />
                  <span className="text-xs font-black uppercase tracking-widest text-emerald-100">AI-Powered Executive Summary</span>
                </div>
                {isGenerating ? (
                  <div className="space-y-3">
                    <div className="h-4 w-3/4 animate-shimmer rounded-full opacity-20"></div>
                    <div className="h-4 w-1/2 animate-shimmer rounded-full opacity-20"></div>
                    <div className="h-4 w-2/3 animate-shimmer rounded-full opacity-20"></div>
                  </div>
                ) : (
                  <div className="prose prose-invert max-w-none">
                    <p className="text-emerald-50 leading-relaxed font-medium whitespace-pre-line">
                      {aiInsight}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Quick Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              { label: 'Total Facilities', value: '142', icon: Home, color: 'text-blue-600', bg: 'bg-blue-50' },
              { label: 'Avg Performance', value: '78.4%', icon: Activity, color: 'text-emerald-600', bg: 'bg-emerald-50' },
              { label: 'Active Supervisors', value: '28', icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
              { label: 'Equipment Status', value: '85%', icon: Wrench, color: 'text-amber-600', bg: 'bg-amber-50' },
            ].map((stat, idx) => (
              <div key={idx} className={`${stat.bg} p-6 rounded-3xl border border-transparent hover:border-zinc-200 transition-all`}>
                <div className={`${stat.color} mb-4`}><stat.icon className="w-6 h-6" /></div>
                <div className="text-3xl font-bold text-zinc-900">{stat.value}</div>
                <div className="text-xs font-black text-zinc-500 uppercase tracking-widest mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Main Bar Chart */}
            <div className="bg-white p-6 md:p-8 rounded-[2rem] border border-zinc-100 shadow-sm">
              <h3 className="text-lg font-bold text-zinc-900 mb-6">Facility Performance Ranking</h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={facilityData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                      cursor={{ fill: '#f9fafb' }}
                    />
                    <Bar dataKey="score" fill="#10b981" radius={[8, 8, 0, 0]} barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Performance Breakdown Radar */}
            <div className="bg-white p-6 md:p-8 rounded-[2rem] border border-zinc-100 shadow-sm">
              <h3 className="text-lg font-bold text-zinc-900 mb-6">Quality Dimension Metrics</h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" fontSize={11} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} fontSize={10} />
                    <Radar
                      name="State Avg"
                      dataKey="A"
                      stroke="#8b5cf6"
                      fill="#8b5cf6"
                      fillOpacity={0.5}
                    />
                    <Tooltip contentStyle={{ borderRadius: '16px' }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
             {/* Status Distribution Pie */}
             <div className="lg:col-span-1 bg-white p-6 md:p-8 rounded-[2rem] border border-zinc-100 shadow-sm">
              <h3 className="text-lg font-bold text-zinc-900 mb-6">Status Categorization</h3>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {statusDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: '16px' }} />
                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Detailed Data Table */}
            <div className="lg:col-span-2 bg-white p-6 md:p-8 rounded-[2rem] border border-zinc-100 shadow-sm overflow-hidden">
              <h3 className="text-lg font-bold text-zinc-900 mb-6">Facility Audit Log</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-zinc-100 text-zinc-400 font-bold uppercase tracking-wider">
                      <th className="pb-4 px-2 text-[10px]">Facility</th>
                      <th className="pb-4 px-2 text-[10px]">HR Score</th>
                      <th className="pb-4 px-2 text-[10px]">Infrastructure</th>
                      <th className="pb-4 px-2 text-[10px]">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-50">
                    {facilityData.map((f, i) => (
                      <tr key={i} className="hover:bg-zinc-50/50 transition-colors">
                        <td className="py-4 px-2 font-bold text-zinc-900">{f.name}</td>
                        <td className="py-4 px-2 text-zinc-600">{f.hr}%</td>
                        <td className="py-4 px-2 text-zinc-600">{f.infra}%</td>
                        <td className="py-4 px-2">
                          <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                            f.score > 80 ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'
                          }`}>
                            {f.score > 80 ? 'High' : 'Stable'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="p-6 bg-zinc-50 text-center text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em]">
          Internal Use Only • Data Source: Abia State Bureau of Statistics
        </div>
      </div>
    </div>
  );
};

export default BHCPFDashboard;