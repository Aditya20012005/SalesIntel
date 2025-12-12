import React from 'react';
import { MOCK_OPPORTUNITIES, COLORS } from '../constants';
import { Opportunity } from '../types';

interface DashboardProps {
  onSelect: (opp: Opportunity) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onSelect }) => {
  
  const getScoreDot = (score: number) => {
    let color = '';
    if (score >= 8) color = 'bg-[#2ecc71]';
    else if (score >= 5) color = 'bg-[#f1c40f]';
    else color = 'bg-[#e74c3c]';

    return (
      <div className="flex items-center justify-center space-x-1">
        <span className={`w-3 h-3 rounded-full ${color}`}></span>
        <span className="font-semibold text-gray-700">{score}</span>
      </div>
    );
  };

  return (
    <div className="p-8 max-w-7xl mx-auto animate-fade-in pb-20">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 tracking-tight">Team Heatmap</h1>
      
      <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-white border-b-2 border-gray-100">
                <th className="p-4 font-bold text-gray-800 text-sm w-48 sticky left-0 bg-white shadow-sm z-10">Client Name</th>
                <th className="p-4 font-bold text-gray-800 text-center w-16" title="Discovery Depth">D</th>
                <th className="p-4 font-bold text-gray-800 text-center w-16" title="Value Demonstration">V</th>
                <th className="p-4 font-bold text-gray-800 text-center w-16" title="Differentiation">Δ</th>
                <th className="p-4 font-bold text-gray-800 text-center w-16" title="Multi-Stakeholder Strategy">M</th>
                <th className="p-4 font-bold text-gray-800 text-center w-16" title="Next Step Clarity">NS</th>
                <th className="p-4 font-bold text-gray-800 text-center w-16" title="Urgency / Fear of Inaction">U</th>
                <th className="p-4 font-bold text-gray-800 text-center w-16" title="Follow-up Discipline">F</th>
                <th className="p-4 font-bold text-gray-800 text-center w-20">Total</th>
                <th className="p-4 font-bold text-gray-800 text-center w-24">Close %</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_OPPORTUNITIES.map((opp) => (
                <tr 
                  key={opp.opportunity_id} 
                  onClick={() => onSelect(opp)}
                  className="hover:bg-blue-50 cursor-pointer transition-colors duration-150 border-b border-gray-100 last:border-0 h-16 group"
                >
                  <td className="p-4 font-medium text-gray-800 sticky left-0 bg-white group-hover:bg-blue-50 shadow-sm transition-colors">
                    {opp.account_name}
                  </td>
                  <td className="p-3 text-center">{getScoreDot(opp.opportunity_score.discovery_depth)}</td>
                  <td className="p-3 text-center">{getScoreDot(opp.opportunity_score.value_articulation)}</td>
                  <td className="p-3 text-center">{getScoreDot(opp.opportunity_score.differentiation_strength)}</td>
                  <td className="p-3 text-center">{getScoreDot(opp.opportunity_score.multi_stakeholder_strategy)}</td>
                  <td className="p-3 text-center">{getScoreDot(opp.opportunity_score.next_step_clarity)}</td>
                  <td className="p-3 text-center">{getScoreDot(opp.opportunity_score.urgency_creation)}</td>
                  <td className="p-3 text-center">{getScoreDot(opp.opportunity_score.follow_up_effectiveness)}</td>
                  
                  <td className="p-4 text-center text-gray-600 font-medium">{opp.opportunity_score.total_score}</td>
                  <td className="p-4 text-center">
                    <span className="text-gray-600 font-medium">
                      {opp.opportunity_score.closure_probability_percentage}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};