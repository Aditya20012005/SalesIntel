import { Opportunity } from './types';

export const MOCK_OPPORTUNITIES: Opportunity[] = [
  {
    "opportunity_id": "190076",
    "account_name": "Elekta AB (Publ)",
    "client_persona": "Strategy & Business Insights Manager",
    "interaction_stage": "Closure",
    "opportunity_type": "Growth Consulting",
    "opportunity_score": { "discovery_depth": 10, "value_articulation": 8, "differentiation_strength": 8, "multi_stakeholder_strategy": 5, "next_step_clarity": 10, "urgency_creation": 5, "follow_up_effectiveness": 10, "total_score": 56, "closure_probability_percentage": 80 },
    "detailed_reasoning": "Discovery: “…Mm. Farhan Hussain 0:11 Mm. Lennhammer, Philip 0:21…”\nValue: “…(no direct extract found)…”\nDifferentiation: “…MarketsandMarkets|MnM|Knowledge Store|SalesPlay…”\nStakeholders: “…Strategy & Business Insights Manager…”\nNext steps: “…let’s do that…” | “…schedule…”\nUrgency: “…risk…”\nFollow-up email: “…Perfect, let’s do that…” | “…let me know what works…”",
    "strengths": [ "Discovery depth", "Next-step clarity", "Follow-up" ],
    "gaps": [ "Stakeholder strategy", "Urgency creation" ],
    "recommendations": [ "Map the buying committee explicitly (economic buyer, technical evaluator, procurement) and ask who must sign off. Sample line: “Who else needs to be confident in this decision (Finance/Procurement/BU leadership), and what will they care about most?”", "Quantify cost-of-delay using their timelines/risks and create a decision date. Sample line: “If this slips by one quarter, what’s the business impact (lost revenue / delayed launch / higher risk)?”" ],
    "suggested_prompters_for_next_call": [ "“Who else needs to be confident in this decision (Finance/Procurement/BU leadership), and what will they care about most?”", "“If this slips by one quarter, what’s the business impact (lost revenue / delayed launch / higher risk)?”" ],
    "risk_level": "Medium",
    "is_escalation_required": "Yes",
    "mandatory_follow_up_deadline": "2025-12-19"
  },
  {
    "opportunity_id": "190283",
    "account_name": "H.B. Fuller Company",
    "client_persona": "Vice President - New Business Development",
    "interaction_stage": "Discovery/Follow-Up",
    "opportunity_type": "Growth Consulting",
    "opportunity_score": { "discovery_depth": 10, "value_articulation": 7, "differentiation_strength": 5, "multi_stakeholder_strategy": 9, "next_step_clarity": 7, "urgency_creation": 4, "follow_up_effectiveness": 4, "total_score": 42, "closure_probability_percentage": 60 },
    "detailed_reasoning": "Discovery: “…discussion… next steps… what… how…”\nValue: “…approval… budget…”\nDifferentiation: “…(limited MnM-specific positioning found)…\nStakeholders: “…executive team… approval…”\nNext steps: “…next steps discussion…”\nUrgency: “…(few explicit cost-of-delay / deadlines)…\nFollow-up email: “…Yes, we do have…” | “…Happy Tuesday…”",
    "strengths": [ "Discovery depth", "Stakeholder strategy" ],
    "gaps": [ "Differentiation", "Urgency creation", "Follow-up" ],
    "recommendations": [ "Quantify cost-of-delay using their timelines/risks and create a decision date. Sample line: “If this slips by one quarter, what’s the business impact (lost revenue / delayed launch / higher risk)?”", "Send a follow-up email that restates outcomes, confirms next step with dates, and requests a specific reply/approval. Sample line: “Reply ‘Approved’ or share the approver name, and I’ll send the finalized proposal + onboarding plan today.”", "Reinforce why MnM is uniquely positioned (data assets, benchmarks, speed, prior wins) vs internal teams/other providers. Sample line: “What would you need to see to believe MnM is the fastest/lowest-risk path versus doing this internally?”" ],
    "suggested_prompters_for_next_call": [ "“If this slips by one quarter, what’s the business impact (lost revenue / delayed launch / higher risk)?”", "“Reply ‘Approved’ or share the approver name, and I’ll send the finalized proposal + onboarding plan today.”", "“What would you need to see to believe MnM is the fastest/lowest-risk path versus doing this internally?”" ],
    "risk_level": "High",
    "is_escalation_required": "Yes",
    "mandatory_follow_up_deadline": "2025-12-14"
  },
  {
     "opportunity_id": "192691",
     "account_name": "Becton Dickinson",
     "client_persona": "Senior Surgery Business Unit Director EMEA",
     "interaction_stage": "Discovery/Follow-Up",
     "opportunity_type": "KnowledgeStore",
     "opportunity_score": { "discovery_depth": 10, "value_articulation": 10, "differentiation_strength": 5, "multi_stakeholder_strategy": 10, "next_step_clarity": 8, "urgency_creation": 0, "follow_up_effectiveness": 2, "total_score": 45, "closure_probability_percentage": 64 },
     "detailed_reasoning": "Discovery: “…what… how… priority… goal…”\nValue: “…market… growth… opportunity… (multiple value terms present)…\nDifferentiation: “…(limited explicit MnM/KS uniqueness statements found)…\nStakeholders: “…director… decision… stakeholder…”\nNext steps: “…follow up… schedule…”\nUrgency: “(no direct extract found)”\nFollow-up email: “(no direct extract found)”",
     "strengths": ["Discovery depth", "Value articulation", "Stakeholder strategy", "Next-step clarity"],
     "gaps": ["Differentiation", "Urgency creation", "Follow-up"],
     "recommendations": ["Quantify cost-of-delay using their timelines/risks and create a decision date. Sample line: “If this slips by one quarter, what’s the business impact (lost revenue / delayed launch / higher risk)?”", "Send a follow-up email that restates outcomes, confirms next step with dates, and requests a specific reply/approval. Sample line: “Reply ‘Approved’ or share the approver name, and I’ll send the finalized proposal + onboarding plan today.”", "Reinforce why MnM is uniquely positioned (data assets, benchmarks, speed, prior wins) vs internal teams/other providers. Sample line: “What would you need to see to believe MnM is the fastest/lowest-risk path versus doing this internally?”"],
     "suggested_prompters_for_next_call": [ "“If this slips by one quarter, what’s the business impact (lost revenue / delayed launch / higher risk)?”", "“Reply ‘Approved’ or share the approver name, and I’ll send the finalized proposal + onboarding plan today.”", "“What would you need to see to believe MnM is the fastest/lowest-risk path versus doing this internally?”" ],
     "risk_level": "Medium",
     "is_escalation_required": "Yes",
     "mandatory_follow_up_deadline": "2025-12-14"
  },
  {
    "opportunity_id": "190981",
    "account_name": "Kyndryl",
    "client_persona": "Global Sustainability & ESG Officer",
    "interaction_stage": "Closure",
    "opportunity_type": "KnowledgeStore",
    "opportunity_score": { "discovery_depth": 10, "value_articulation": 10, "differentiation_strength": 5, "multi_stakeholder_strategy": 8, "next_step_clarity": 6, "urgency_creation": 7, "follow_up_effectiveness": 4, "total_score": 50, "closure_probability_percentage": 71 },
    "detailed_reasoning": "Discovery: “…what… how… focus on markets…”\nValue: “…markets… growth… strategy…”\nDifferentiation: “…(limited explicit MnM/KS uniqueness statements found)…\nStakeholders: “…Global… Officer… (stakeholder references present)…\nNext steps: “…good update… (weaker explicit time-bound next step)…\nUrgency: “…risk… timing…”\nFollow-up email: “…it was a good update yesterday…”",
    "strengths": [ "Discovery depth", "Value articulation", "Stakeholder strategy" ],
    "gaps": [ "Differentiation", "Next-step clarity", "Follow-up" ],
    "recommendations": [ "Lock a time-bound next step on the call (calendar invite + agenda + owner + deliverable). Sample line: “Can we align on one concrete next step: a 30-min working session on <date>, where we finalize scope and success metrics?”", "Send a follow-up email that restates outcomes, confirms next step with dates, and requests a specific reply/approval. Sample line: “Reply ‘Approved’ or share the approver name, and I’ll send the finalized proposal + onboarding plan today.”", "Reinforce why MnM is uniquely positioned (data assets, benchmarks, speed, prior wins) vs internal teams/other providers. Sample line: “What would you need to see to believe MnM is the fastest/lowest-risk path versus doing this internally?”" ],
    "suggested_prompters_for_next_call": [ "“Can we align on one concrete next step: a 30-min working session on <date>, where we finalize scope and success metrics?”", "“Reply ‘Approved’ or share the approver name, and I’ll send the finalized proposal + onboarding plan today.”", "“What would you need to see to believe MnM is the fastest/lowest-risk path versus doing this internally?”" ],
    "risk_level": "Medium",
    "is_escalation_required": "No",
    "mandatory_follow_up_deadline": "2025-12-19"
  }
];

export const COLORS = {
  green: '#2ecc71',
  yellow: '#f1c40f',
  red: '#e74c3c',
  darkBlue: '#003f5c',
  teal: '#2f8e8e',
  background: '#f4f6f8'
};