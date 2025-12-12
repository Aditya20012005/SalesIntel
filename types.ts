export interface OpportunityScore {
  discovery_depth: number;
  value_articulation: number;
  differentiation_strength: number;
  multi_stakeholder_strategy: number;
  next_step_clarity: number;
  urgency_creation: number;
  follow_up_effectiveness: number;
  total_score: number;
  closure_probability_percentage: number;
}

export interface Opportunity {
  opportunity_id: string;
  account_name: string;
  client_persona: string;
  interaction_stage: string;
  opportunity_type: string;
  opportunity_score: OpportunityScore;
  detailed_reasoning: string;
  strengths: string[];
  gaps: string[];
  recommendations: string[];
  suggested_prompters_for_next_call: string[];
  risk_level: "High" | "Medium" | "Low";
  is_escalation_required?: string;
  mandatory_follow_up_deadline: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model' | 'system';
  content: string;
  timestamp: Date;
  isThinking?: boolean;
}

export type ViewState = 'AUTH' | 'DASHBOARD' | 'DETAIL' | 'COACH' | 'SIMULATOR' | 'ADD_OPP';

export interface UserProfile {
  name: string;
  role: string;
  avatar: string;
}

export type DimensionKey = 'D' | 'V' | 'Δ' | 'M' | 'NS' | 'U' | 'F';