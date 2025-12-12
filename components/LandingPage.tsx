import React from 'react';

interface LandingPageProps {
  onLogin: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 animate-fade-in">
      {/* Navbar */}
      <nav className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        <div className="flex items-center space-x-2 cursor-pointer">
           <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-teal-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-md">S</div>
           <span className="text-2xl font-bold text-[#003f5c] tracking-tight">SalesIntel</span>
        </div>
        <div className="flex items-center space-x-6">
           <button onClick={onLogin} className="text-gray-600 hover:text-[#003f5c] font-semibold transition-colors">Log in</button>
           <button onClick={onLogin} className="bg-[#003f5c] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#002a3d] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
             Sign Up
           </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="max-w-7xl mx-auto px-6 py-16 md:py-28 flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1 space-y-8 animate-fade-in">
           <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-800 px-4 py-2 rounded-full text-sm font-bold tracking-wide border border-teal-100 shadow-sm">
             <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
             </span>
             Powered by Gemini 3.0 Thinking Mode
           </div>
           <h1 className="text-5xl md:text-7xl font-extrabold text-[#003f5c] leading-[1.1] tracking-tight">
             Close deals with <br/>
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-600">Superhuman Context.</span>
           </h1>
           <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
             The first AI-powered workspace for Sales Directors. Analyze deal health, generate negotiation scripts, and coach your team with precision.
           </p>
           <div className="flex flex-col sm:flex-row gap-4 pt-6">
             <button onClick={onLogin} className="bg-teal-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-teal-600 transition-all shadow-lg hover:shadow-teal-500/30 flex items-center justify-center">
               Start Free Trial
             </button>
             <button onClick={onLogin} className="px-8 py-4 rounded-xl font-bold text-lg text-[#003f5c] border-2 border-gray-200 hover:border-[#003f5c] hover:bg-white transition-all flex items-center justify-center">
               View Demo
             </button>
           </div>
           <div className="flex items-center gap-6 text-sm text-gray-500 pt-4 font-medium">
              <span className="flex items-center"><span className="text-green-500 mr-2 text-lg">✓</span> No credit card required</span>
              <span className="flex items-center"><span className="text-green-500 mr-2 text-lg">✓</span> SOC2 Compliant</span>
           </div>
        </div>
        
        {/* Abstract Visual/Mockup */}
        <div className="flex-1 relative animate-fade-in w-full max-w-lg md:max-w-none" style={{animationDelay: '0.2s'}}>
           <div className="absolute inset-0 bg-gradient-to-tr from-teal-400 to-blue-500 rounded-full blur-[120px] opacity-20"></div>
           <div className="relative bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden transform rotate-[-2deg] hover:rotate-0 transition-transform duration-700 ease-out group">
              {/* Fake UI Header */}
              <div className="bg-[#003f5c] p-4 flex items-center gap-3">
                 <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                 </div>
                 <div className="h-2 w-32 bg-white/10 rounded-full ml-4"></div>
              </div>
              
              {/* Fake UI Body */}
              <div className="p-6 space-y-5 bg-gray-50 min-h-[300px]">
                 <div className="flex justify-between items-center mb-6">
                    <div className="h-8 w-48 bg-gray-200 rounded shadow-sm"></div>
                    <div className="h-8 w-24 bg-teal-100 rounded shadow-sm"></div>
                 </div>
                 
                 <div className="grid grid-cols-4 gap-3">
                    <div className="h-24 bg-white rounded-lg shadow-sm col-span-1 border-t-4 border-green-400 flex flex-col justify-end p-2 gap-2">
                        <div className="h-2 w-full bg-gray-100 rounded"></div>
                        <div className="h-2 w-2/3 bg-gray-100 rounded"></div>
                    </div>
                    <div className="h-24 bg-white rounded-lg shadow-sm col-span-1 border-t-4 border-yellow-400 flex flex-col justify-end p-2 gap-2">
                        <div className="h-2 w-full bg-gray-100 rounded"></div>
                        <div className="h-2 w-2/3 bg-gray-100 rounded"></div>
                    </div>
                    <div className="h-24 bg-white rounded-lg shadow-sm col-span-1 border-t-4 border-green-400 flex flex-col justify-end p-2 gap-2">
                        <div className="h-2 w-full bg-gray-100 rounded"></div>
                        <div className="h-2 w-2/3 bg-gray-100 rounded"></div>
                    </div>
                    <div className="h-24 bg-white rounded-lg shadow-sm col-span-1 border-t-4 border-red-400 flex flex-col justify-end p-2 gap-2">
                        <div className="h-2 w-full bg-gray-100 rounded"></div>
                        <div className="h-2 w-2/3 bg-gray-100 rounded"></div>
                    </div>
                 </div>
                 
                 <div className="mt-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-teal-500"></div>
                    <div className="flex gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-teal-100"></div>
                        <div className="h-3 w-32 bg-gray-200 rounded mt-2"></div>
                    </div>
                    <div className="space-y-2 pl-11">
                        <div className="h-2 w-full bg-gray-100 rounded"></div>
                        <div className="h-2 w-5/6 bg-gray-100 rounded"></div>
                        <div className="h-2 w-4/6 bg-gray-100 rounded"></div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </header>

      {/* Features Grid */}
      <section className="bg-[#f8fafc] py-24 border-t border-gray-100">
         <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-20">
               <h2 className="text-3xl md:text-4xl font-extrabold text-[#003f5c] mb-6 tracking-tight">Everything you need to close the gap</h2>
               <p className="text-gray-600 text-lg leading-relaxed">
                 From deep discovery scoring to real-time market reconnaissance, SalesIntel gives you the unfair advantage in complex enterprise deals.
               </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
               <FeatureCard 
                 icon="📊" 
                 title="Deal Health Heatmaps" 
                 desc="Instantly spot risks across 7 dimensions (Discovery, Urgency, Stakeholders) with our proprietary scoring engine."
                 color="text-blue-500"
                 bg="bg-blue-50"
               />
               <FeatureCard 
                 icon="🧠" 
                 title="AI Strategic Planning" 
                 desc="Gemini 3.0 'Thinking Mode' acts as your Chief Strategy Officer, generating turn-by-turn negotiation scripts."
                 color="text-teal-500"
                 bg="bg-teal-50"
               />
               <FeatureCard 
                 icon="🌍" 
                 title="Market Reconnaissance" 
                 desc="Automated Google Search grounding finds recent earnings reports, strategic shifts, and sales triggers for every account."
                 color="text-indigo-500"
                 bg="bg-indigo-50"
               />
            </div>
         </div>
      </section>

      {/* Social Proof / Trust */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-8">Trusted by Revenue Leaders at</p>
            <div className="flex flex-wrap justify-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
               <div className="text-2xl font-bold text-gray-800 flex items-center gap-2"><div className="w-6 h-6 bg-black rounded-full"></div> Acme Corp</div>
               <div className="text-2xl font-bold text-gray-800 flex items-center gap-2"><div className="w-6 h-6 bg-blue-600 rounded"></div> GlobalTech</div>
               <div className="text-2xl font-bold text-gray-800 flex items-center gap-2"><div className="w-6 h-6 bg-green-600 rounded-full"></div> Nexus</div>
               <div className="text-2xl font-bold text-gray-800 flex items-center gap-2"><div className="w-6 h-6 bg-purple-600 rounded-tl-xl rounded-br-xl"></div> Orbit</div>
            </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#003f5c] text-white py-12 border-t border-white/10">
         <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center space-x-2">
               <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center font-bold">S</div>
               <span className="font-bold text-xl tracking-tight">SalesIntel</span>
            </div>
            <div className="text-blue-200 text-sm">
               © 2024 SalesIntel Inc. Built with Google Gemini.
            </div>
         </div>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc, color, bg }: { icon: string, title: string, desc: string, color: string, bg: string }) => (
  <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
    <div className={`w-14 h-14 ${bg} rounded-2xl flex items-center justify-center text-3xl mb-6 ${color} group-hover:scale-110 transition-transform`}>{icon}</div>
    <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{desc}</p>
  </div>
);