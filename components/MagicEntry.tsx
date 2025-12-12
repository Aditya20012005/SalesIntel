import React, { useState, useRef } from 'react';
import { GeminiService } from '../services/geminiService';
import { Opportunity } from '../types';

interface MagicEntryProps {
  onOpportunityCreated: (opp: Opportunity) => void;
  onCancel: () => void;
}

export const MagicEntry: React.FC<MagicEntryProps> = ({ onOpportunityCreated, onCancel }) => {
  // Context Fields
  const [accountName, setAccountName] = useState('');
  const [persona, setPersona] = useState('');
  const [oppType, setOppType] = useState('Growth Consulting');
  
  const [textInput, setTextInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const loadSampleData = () => {
    setAccountName('Zephyr Logistics');
    setPersona('VP of Operations');
    setOppType('KnowledgeStore');
    setTextInput(`Call Notes with Zephyr Logistics (VP Ops - Sarah Miller)
    
Date: Oct 24th
Goal: Close the pilot for the Supply Chain Intelligence module.

Discussion:
Sarah confirmed they are bleeding money on shipping delays in APAC. She loves the dashboard visuals but is worried about the $50k upfront cost. I explained how we saved a similar logistics firm $200k in Q1.
She mentioned her CFO, Mike, is the blocker. He only cares about EBITDA impact.
I didn't really push for a meeting with Mike yet, just said I'd send a case study.
Next steps: I need to send the case study by Friday.
Urgency: High, they have board meeting in 2 weeks.`);
  };

  const processContent = async () => {
    setIsProcessing(true);
    const context = {
        accountName: accountName || undefined,
        persona: persona || undefined,
        type: oppType || undefined
    };

    const opp = await GeminiService.extractOpportunityFromText(textInput, context);
    setIsProcessing(false);
    if (opp) {
      onOpportunityCreated(opp);
    } else {
      alert("Could not extract valid opportunity data. Please try more detailed text.");
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];
      mediaRecorder.ondataavailable = (e) => audioChunksRef.current.push(e.data);
      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = async () => {
           const base64 = (reader.result as string).split(',')[1];
           setIsProcessing(true);
           setTextInput("Transcribing audio...");
           const transcription = await GeminiService.transcribeAudio(base64);
           setTextInput(transcription);
           // We don't auto-process here anymore, we let the user review the transcription and metadata
           setIsProcessing(false); 
        };
        stream.getTracks().forEach(t => t.stop());
      };
      mediaRecorder.start();
      setIsRecording(true);
    } catch (e) { alert("Mic error"); }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden animate-fade-in">
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-6 text-white flex justify-between items-center">
        <div>
            <h2 className="text-2xl font-bold flex items-center">
            <span className="text-3xl mr-3">✨</span> Magic Entry
            </h2>
            <p className="opacity-90 mt-1">Upload context and notes. Gemini will structure the deal data.</p>
        </div>
        <button 
            onClick={loadSampleData}
            className="text-xs bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg font-medium transition-colors border border-white/20"
        >
            Load Demo Data
        </button>
      </div>
      
      <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left Column: Context Metadata */}
        <div className="md:col-span-1 space-y-5 border-r border-gray-100 pr-0 md:pr-8">
            <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wide mb-2">Deal Context</h3>
            
            <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1">Account Name</label>
                <input 
                    type="text" 
                    value={accountName}
                    onChange={(e) => setAccountName(e.target.value)}
                    placeholder="e.g. Acme Corp"
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none text-sm"
                />
            </div>
            
            <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1">Client Persona</label>
                <input 
                    type="text" 
                    value={persona}
                    onChange={(e) => setPersona(e.target.value)}
                    placeholder="e.g. CTO"
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none text-sm"
                />
            </div>

            <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1">Opportunity Type</label>
                <select 
                    value={oppType}
                    onChange={(e) => setOppType(e.target.value)}
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none text-sm"
                >
                    <option>Growth Consulting</option>
                    <option>KnowledgeStore</option>
                    <option>Custom Research</option>
                    <option>Renewal</option>
                </select>
            </div>
        </div>

        {/* Right Column: Text/Audio Input */}
        <div className="md:col-span-2 flex flex-col h-full">
            <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wide mb-2">Transcript / Raw Notes</h3>
            <textarea
                className="flex-1 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none text-sm leading-relaxed"
                placeholder="Paste call transcript, rough notes, or email thread here..."
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                disabled={isProcessing}
                style={{minHeight: '200px'}}
            />

            <div className="flex gap-4 mt-6 justify-end items-center">
            <button onClick={onCancel} className="text-gray-500 hover:text-gray-800 font-medium text-sm">Cancel</button>
            
            <button 
                onClick={isRecording ? () => mediaRecorderRef.current?.stop() : startRecording}
                className={`flex items-center px-4 py-2 rounded-lg font-bold text-sm transition-all ${isRecording ? 'bg-red-500 text-white animate-pulse' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
            >
                {isRecording ? "Stop Recording" : "🎤 Record"}
            </button>

            <button 
                onClick={processContent}
                disabled={isProcessing || !textInput}
                className="bg-purple-600 text-white px-6 py-2.5 rounded-lg font-bold hover:bg-purple-700 disabled:opacity-50 flex items-center text-sm shadow-lg hover:shadow-purple-500/30 transition-all"
            >
                {isProcessing ? (
                <>
                    <svg className="animate-spin h-4 w-4 mr-2 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    Analyzing...
                </>
                ) : "Generate Scorecard"}
            </button>
            </div>
        </div>
      </div>
    </div>
  );
};