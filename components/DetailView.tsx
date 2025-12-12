import React, { useState } from 'react';
import { Opportunity } from '../types';
import { COLORS } from '../constants';
import { GeminiService } from '../services/geminiService';
import { MarkdownRenderer } from './MarkdownRenderer';

interface DetailViewProps {
  opportunity: Opportunity;
  onBack: () => void;
}

// Maps short codes to JSON keys and Labels
const TABLE_CONFIG = [
  { code: 'D', label: 'Discovery Depth', key: 'discovery_depth', parseKey: 'Discovery' },
  { code: 'V', label: 'Value Demonstration', key: 'value_articulation', parseKey: 'Value' },
  { code: 'Δ', label: 'Differentiation', key: 'differentiation_strength', parseKey: 'Differentiation' },
  { code: 'M', label: 'Multi-Stakeholder', key: 'multi_stakeholder_strategy', parseKey: 'Stakeholders' },
  { code: 'NS', label: 'Next Step Clarity', key: 'next_step_clarity', parseKey: 'Next steps' },
  { code: 'U', label: 'Urgency', key: 'urgency_creation', parseKey: 'Urgency' },
  { code: 'F', label: 'Follow-up Discipline', key: 'follow_up_effectiveness', parseKey: 'Follow-up email' },
] as const;

export const DetailView: React.FC<DetailViewProps> = ({ opportunity, onBack }) => {
  const [activeTab, setActiveTab] = useState<'scorecard' | 'strategy' | 'recon'>('scorecard');
  const [strategy, setStrategy] = useState<string | null>(null);
  const [recon, setRecon] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const parseReasoning = (fullText: string, key: string): string => {
    const regex = new RegExp(`${key}:\\s*(.*?)(?=\\n|$)`, 'i');
    const match = fullText.match(regex);
    return match && match[1] && match[1].trim() !== '…' ? match[1].trim() : '—';
  };

  const loadStrategy = async () => {
    if (strategy) return;
    setLoading(true);
    const res = await GeminiService.generateDeepStrategy(opportunity);
    setStrategy(res);
    setLoading(false);
  };

  const loadRecon = async () => {
    if (recon) return;
    setLoading(true);
    const res = await GeminiService.getCompanyNews(opportunity.account_name);
    setRecon(res);
    setLoading(false);
  };

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto animate-fade-in pb-10 h-full flex flex-col">
      <button onClick={onBack} className="mb-6 text-gray-500 hover:text-gray-800 font-medium flex items-center transition-colors shrink-0">
         <span className="mr-2">←</span> Back to Dashboard
      </button>

      {/* Hero Header */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden mb-8 shrink-0">
        <div className="bg-[#003f5c] p-6 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{opportunity.account_name}</h1>
            <p className="text-blue-200 mt-1 font-medium">{opportunity.client_persona} <span className="text-blue-400 mx-2">|</span> {opportunity.opportunity_type}</p>
          </div>
          <div className="text-left md:text-right bg-white/10 p-3 rounded-lg backdrop-blur-sm border border-white/20">
             <div className="text-xs uppercase tracking-widest opacity-80 font-semibold mb-1">Closure Probability</div>
             <div className="text-4xl md:text-5xl font-bold text-teal-300">{opportunity.opportunity_score.closure_probability_percentage}%</div>
          </div>
        </div>
        
        {/* Tab Navigation */}
        <div className="flex border-b border-gray-200 bg-gray-50/50">
           <button onClick={() => setActiveTab('scorecard')} className={`flex-1 md:flex-none px-6 py-4 font-semibold text-sm transition-all border-b-2 ${activeTab === 'scorecard' ? 'border-teal-500 text-teal-700 bg-white' : 'border-transparent text-gray-500 hover:bg-gray-100 hover:text-gray-700'}`}>
             📊 Scorecard
           </button>
           <button onClick={() => { setActiveTab('strategy'); loadStrategy(); }} className={`flex-1 md:flex-none px-6 py-4 font-semibold text-sm transition-all border-b-2 ${activeTab === 'strategy' ? 'border-teal-500 text-teal-700 bg-white' : 'border-transparent text-gray-500 hover:bg-gray-100 hover:text-gray-700'}`}>
             ⚡️ Strategic Plan
           </button>
           <button onClick={() => { setActiveTab('recon'); loadRecon(); }} className={`flex-1 md:flex-none px-6 py-4 font-semibold text-sm transition-all border-b-2 ${activeTab === 'recon' ? 'border-teal-500 text-teal-700 bg-white' : 'border-transparent text-gray-500 hover:bg-gray-100 hover:text-gray-700'}`}>
             🌍 Market Recon
           </button>
        </div>

        <div className="p-6 bg-gray-50 min-h-[500px]">
           {activeTab === 'scorecard' && (
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
               <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                 <div className="overflow-x-auto">
                   <table className="w-full">
                     <thead className="bg-gray-800 text-white text-xs uppercase tracking-wider">
                       <tr>
                         <th className="p-4 w-16 text-center">Dim</th>
                         <th className="p-4 w-16 text-center">Score</th>
                         <th className="p-4 text-left">Strength</th>
                         <th className="p-4 text-left">Gap</th>
                       </tr>
                     </thead>
                     <tbody className="text-sm divide-y divide-gray-100">
                       {TABLE_CONFIG.map((row) => {
                         const score = opportunity.opportunity_score[row.key as keyof typeof opportunity.opportunity_score] as number;
                         const text = parseReasoning(opportunity.detailed_reasoning, row.parseKey);
                         const isStrength = score >= 7;
                         return (
                           <tr key={row.code} className="hover:bg-gray-50 transition-colors">
                             <td className="p-4 font-bold text-center text-gray-500 bg-gray-50 border-r border-gray-100">{row.code}</td>
                             <td className="p-4 font-bold text-center border-r border-gray-100">
                               <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-white shadow-sm ${score >=8 ? 'bg-[#2ecc71]' : score >=5 ? 'bg-[#f1c40f]' : 'bg-[#e74c3c]'}`}>{score}</span>
                             </td>
                             <td className="p-4 text-gray-700 leading-relaxed align-top">{isStrength ? text : '-'}</td>
                             <td className="p-4 text-gray-700 leading-relaxed align-top">{!isStrength ? text : '-'}</td>
                           </tr>
                         )
                       })}
                     </tbody>
                   </table>
                 </div>
                 <div className="p-4 bg-gray-100 text-center font-bold text-gray-700 border-t border-gray-200">
                    Total Score: {opportunity.opportunity_score.total_score} / 70
                 </div>
               </div>
               
               <div className="space-y-6">
                  <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                    <h3 className="font-bold text-gray-800 mb-4 uppercase text-xs tracking-wide flex items-center">
                      <span className="w-2 h-2 bg-teal-500 rounded-full mr-2"></span>
                      AI Recommendations
                    </h3>
                    <ul className="space-y-4">
                      {opportunity.recommendations.slice(0, 3).map((r, i) => (
                        <li key={i} className="text-sm text-gray-600 flex items-start bg-teal-50/50 p-3 rounded-lg border border-teal-100">
                          <span className="text-teal-600 mr-2 font-bold mt-0.5">✓</span>
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-white p-6 rounded-xl border-l-4 border-red-400 shadow-sm">
                     <h3 className="font-bold text-gray-800 mb-3 uppercase text-xs tracking-wide">Risk Assessment</h3>
                     <div className="flex justify-between items-center mb-4">
                       <span className="text-sm text-gray-600 font-medium">Risk Level</span>
                       <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
                         opportunity.risk_level === 'High' ? 'bg-red-100 text-red-700' : 
                         opportunity.risk_level === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                       }`}>
                         {opportunity.risk_level}
                       </span>
                     </div>
                     <div className="text-sm border-t border-gray-100 pt-3 mt-2">
                        <span className="text-gray-500 block text-xs mb-1">Mandatory Deadline</span>
                        <span className="font-mono font-bold text-red-600 bg-red-50 px-2 py-1 rounded">{opportunity.mandatory_follow_up_deadline}</span>
                     </div>
                  </div>
               </div>
             </div>
           )}

           {activeTab === 'strategy' && (
             <div className="animate-fade-in h-full">
                {loading ? (
                  <div className="flex flex-col items-center justify-center h-96 text-gray-500 bg-white rounded-xl shadow-sm border border-gray-200">
                    <div className="relative w-16 h-16 mb-6">
                        <div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
                        <div className="absolute inset-0 border-4 border-teal-500 rounded-full border-t-transparent animate-spin"></div>
                    </div>
                    <p className="font-medium text-lg text-gray-700">Designing Negotiation Strategy...</p>
                    <p className="text-sm mt-2 text-teal-600 bg-teal-50 px-3 py-1 rounded-full border border-teal-100">Thinking Budget: 32k tokens</p>
                  </div>
                ) : (
                  <div className="bg-white rounded-xl shadow-sm border border-gray-200 mx-auto max-w-4xl max-h-[65vh] flex flex-col">
                     <div className="p-6 md:px-10 md:pt-10 md:pb-6 border-b border-gray-100 flex items-center justify-between bg-white rounded-t-xl shrink-0 z-10">
                        <h2 className="text-2xl font-bold text-gray-800">Turn-by-Turn Script</h2>
                        <span className="bg-purple-100 text-purple-700 text-xs font-bold px-3 py-1 rounded-full uppercase">AI Generated Strategy</span>
                     </div>
                     <div className="p-6 md:px-10 md:pb-10 overflow-y-auto custom-scrollbar">
                        <MarkdownRenderer content={strategy || ''} />
                     </div>
                  </div>
                )}
             </div>
           )}

           {activeTab === 'recon' && (
             <div className="animate-fade-in h-full">
               {loading ? (
                  <div className="flex flex-col items-center justify-center h-96 text-gray-500 bg-white rounded-xl shadow-sm border border-gray-200">
                    <div className="relative w-16 h-16 mb-6">
                        <div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
                        <div className="absolute inset-0 border-4 border-blue-500 rounded-full border-t-transparent animate-spin"></div>
                    </div>
                    <p className="font-medium text-lg text-gray-700">Scouring the web for {opportunity.account_name} intel...</p>
                  </div>
                ) : (
                  <div className="bg-white rounded-xl shadow-sm border border-gray-200 mx-auto max-w-4xl max-h-[65vh] flex flex-col">
                     <div className="p-6 md:px-10 md:pt-10 md:pb-6 border-b border-gray-100 flex items-center bg-white rounded-t-xl shrink-0 z-10">
                        <span className="text-2xl mr-3">🌍</span> 
                        <h3 className="font-bold text-xl text-gray-800">Market Intelligence Report</h3>
                     </div>
                     <div className="p-6 md:px-10 md:pb-10 overflow-y-auto custom-scrollbar">
                        <MarkdownRenderer content={recon || ''} />
                     </div>
                  </div>
                )}
             </div>
           )}
        </div>
      </div>
    </div>
  );
};