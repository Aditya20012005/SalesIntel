import { GoogleGenAI } from "@google/genai";
import { Opportunity } from '../types';

// Helper to lazily get the AI client
const getAI = () => {
  // Safe access to process.env for browser environments
  const apiKey = (typeof process !== 'undefined' && process.env && process.env.API_KEY) 
    ? process.env.API_KEY 
    : '';
  return new GoogleGenAI({ apiKey });
};

export const GeminiService = {
  /**
   * Deep Strategic Analysis using Thinking Mode (Gemini 3 Pro)
   */
  async generateDeepStrategy(opportunity: Opportunity): Promise<string> {
    try {
      const ai = getAI();
      const model = 'gemini-3-pro-preview';
      const prompt = `
        You are a master sales strategist. Analyze this deal deeply.
        Deal Data: ${JSON.stringify(opportunity)}
        
        I need a "Turn-by-Turn" negotiation script for the next meeting.
        Think through the client's hidden political motivations, the risk of status quo, and our differentiation.
        
        Output a script with:
        1. Opening Hook (Psychological safety)
        2. The "Challenger" Question (Disrupt their thinking)
        3. Closing the Gap (The ask)
      `;

      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          thinkingConfig: { thinkingBudget: 1024 }, // Enable thinking for strategy
        }
      });

      return response.text || "Analysis failed.";
    } catch (error) {
      console.error("Strategy Error", error);
      return "Could not generate strategy. Please check your API configuration.";
    }
  },

  /**
   * Market Recon using Google Search Grounding
   */
  async getCompanyNews(companyName: string): Promise<string> {
    try {
      const ai = getAI();
      const model = 'gemini-2.5-flash';
      const response = await ai.models.generateContent({
        model,
        contents: `Find the latest strategic news, earnings reports, or challenges for ${companyName} from the last 3 months. Summarize 3 key triggers I can use in a sales conversation.`,
        config: {
          tools: [{ googleSearch: {} }],
        }
      });
      return response.text || "No news found.";
    } catch (error) {
      console.error("Search Error", error);
      return "Unable to fetch news.";
    }
  },

  /**
   * "Magic Entry": Extract JSON from raw text/transcript with optional metadata context
   */
  async extractOpportunityFromText(text: string, context?: { accountName?: string, persona?: string, type?: string }): Promise<Opportunity | null> {
    try {
      const ai = getAI();
      const model = 'gemini-2.5-flash';
      
      const contextString = context ? `
        User Provided Context (Use these values if not found in text):
        - Account Name: ${context.accountName || 'Infer from text'}
        - Client Persona: ${context.persona || 'Infer from text'}
        - Opportunity Type: ${context.type || 'Infer from text'}
      ` : '';

      const prompt = `
        Analyze this sales call transcript/notes and extract a JSON object matching this exact TypeScript interface:
        
        interface Opportunity {
          account_name: string;
          client_persona: string;
          interaction_stage: string;
          opportunity_type: string;
          opportunity_score: {
             discovery_depth: number (1-10);
             value_articulation: number (1-10);
             differentiation_strength: number (1-10);
             multi_stakeholder_strategy: number (1-10);
             next_step_clarity: number (1-10);
             urgency_creation: number (1-10);
             follow_up_effectiveness: number (1-10);
             total_score: number;
             closure_probability_percentage: number;
          };
          detailed_reasoning: string (Combine key evidence for D, V, Delta, M, NS, U, F into one string);
          strengths: string[];
          gaps: string[];
          recommendations: string[];
          suggested_prompters_for_next_call: string[];
          risk_level: "High" | "Medium" | "Low";
          is_escalation_required: "Yes" | "No";
          mandatory_follow_up_deadline: string (YYYY-MM-DD, infer +7 days if unknown);
        }

        ${contextString}

        Transcript/Notes: ${text}
        
        Return ONLY valid JSON.
      `;

      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: { responseMimeType: 'application/json' }
      });

      if (response.text) {
        const data = JSON.parse(response.text);
        // Add random ID
        data.opportunity_id = Math.random().toString(36).substr(2, 9);
        return data as Opportunity;
      }
      return null;
    } catch (error) {
      console.error("Extraction Error", error);
      return null;
    }
  },

  /**
   * Chat with Coach
   */
  async chatWithCoach(history: {role: string, parts: {text: string}[]}[], message: string) {
    try {
      const ai = getAI();
      const chat = ai.chats.create({
        model: 'gemini-3-pro-preview',
        history: history,
        config: {
          systemInstruction: "You are a ruthless but helpful Enterprise Sales Director. Coach the user on their deals.",
        }
      });
      const result = await chat.sendMessage({ message });
      return result.text;
    } catch (error) {
       console.error("Chat Error", error);
       return "I am having trouble connecting to the strategy room. Please try again.";
    }
  },

  async transcribeAudio(base64Audio: string): Promise<string> {
    try {
      const ai = getAI();
      const model = 'gemini-2.5-flash';
      const response = await ai.models.generateContent({
        model,
        contents: {
          parts: [
            { inlineData: { mimeType: "audio/wav", data: base64Audio } },
            { text: "Transcribe this sales meeting exactly." }
          ]
        }
      });
      return response.text || "";
    } catch (error) {
      return "Transcription failed.";
    }
  }
};