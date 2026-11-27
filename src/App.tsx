import React, { useState } from 'react';
import { 
  Sparkles, Cpu, Calculator, Compass, Terminal, Shield, Zap, BookOpen, 
  Layers, ArrowRight, CheckCircle2, AlertTriangle, DollarSign, Clock, 
  HelpCircle, RefreshCw, Copy, Check, Send, Award, Server, Sliders, ExternalLink
} from 'lucide-react';

interface ModelSpec {
  id: string;
  name: string;
  code: string;
  badge: string;
  badgeColor: string;
  role: string;
  speed: string;
  contextWindow: string;
  maxOutput: string;
  thinkingLevels: string[];
  freeTier: boolean;
  inputPrice: number;
  outputPrice: number;
  cachedPrice: number;
  pricingNote?: string;
  description: string;
  strengths: string[];
}

const MODELS: ModelSpec[] = [
  {
    id: 'gemini-4-hydrogen',
    name: 'Gemini 4 Hydrogen',
    code: 'gemini-4-hydrogen',
    badge: 'Default General-Purpose',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    role: 'Everyday coding, parallel subagents & interactive UI',
    speed: '⚡ 2.5x Faster',
    contextWindow: '1M unified (input + output)',
    maxOutput: '64K sync / 1M long decode',
    thinkingLevels: ['low', 'medium', 'high (default)', 'xhigh'],
    freeTier: true,
    inputPrice: 1.50,
    outputPrice: 7.50,
    cachedPrice: 0.075,
    pricingNote: 'Free tier available (used for product improvement)',
    description: 'Brings cutting-edge intelligence to everyone with speed and efficiency for everyday coding and agentic workflows, featuring a unified 1M-token context window.',
    strengths: ['2.5x faster than 3.8 Flash', 'Low hallucination rate', 'Unified 1M context', 'Great for parallel subagents']
  },
  {
    id: 'gemini-4-neon',
    name: 'Gemini 4 Neon',
    code: 'gemini-4-neon',
    badge: 'Coding & Science Powerhouse',
    badgeColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    role: 'Multi-file refactoring, repository-wide debugging & science',
    speed: '🚀 Moderate & Balanced',
    contextWindow: '1M unified (input + output)',
    maxOutput: '64K sync / 1M long decode',
    thinkingLevels: ['low', 'medium', 'high (default)', 'xhigh'],
    freeTier: false,
    inputPrice: 3.00,
    outputPrice: 15.00,
    cachedPrice: 0.15,
    pricingNote: 'Paid tier only ($3.00 / $15.00 per 1M tokens)',
    description: 'Sits right between Hydrogen and Carbon. Optimized for high-frequency complex tasks like software engineering, multi-file refactoring, and deep code analysis.',
    strengths: ['Repository-wide code comprehension', 'Advanced reasoning without heavy Carbon lag', 'Exceptional multi-file refactoring']
  },
  {
    id: 'gemini-4-carbon',
    name: 'Gemini 4 Carbon',
    code: 'gemini-4-carbon',
    badge: 'Frontier Reasoning',
    badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    role: 'Architecture, formal verification, deep math & security audits',
    speed: '🧠 Deliberate & Thorough',
    contextWindow: '1M unified (input + output)',
    maxOutput: '64K sync / 1M long decode',
    thinkingLevels: ['low', 'medium (default)', 'high'],
    freeTier: false,
    inputPrice: 4.00,
    outputPrice: 20.00,
    cachedPrice: 0.20,
    pricingNote: '$2/$10 thru Nov 30, then $4/$20 starting Dec 1',
    description: 'The heaviest reasoning model, spending more thinking tokens per turn to verify hypotheses, catch edge cases, and solve complex mathematical or security challenges.',
    strengths: ['Formal proof verification', 'Deep security auditing', 'Complex architectural planning', 'Zero-shot vulnerability discovery']
  },
  {
    id: 'gemini-3.8-flash',
    name: 'Gemini 3.8 Flash',
    code: 'gemini-3.8-flash',
    badge: 'Previous Gen Flash',
    badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    role: 'Legacy agentic tasks & transitional workloads',
    speed: '⚡ Moderate',
    contextWindow: '1M input tokens',
    maxOutput: '64K tokens',
    thinkingLevels: ['low', 'medium (default)', 'high'],
    freeTier: true,
    inputPrice: 1.50,
    outputPrice: 7.50,
    cachedPrice: 0.15,
    pricingNote: '$0.75/$3.75 thru Dec 31, then rises to $1.50/$7.50 on Jan 1',
    description: 'Previous generation workhorse model. Introductory pricing expires January 1, aligning its price with Gemini 4 Hydrogen.',
    strengths: ['Established stability', 'Explicit and implicit caching support']
  },
  {
    id: 'gemini-3.5-flash-lite',
    name: 'Gemini 3.5 Flash-Lite',
    code: 'gemini-3.5-flash-lite',
    badge: 'Ultra High-Volume',
    badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    role: 'Classification, routing, data extraction & sub-second tasks',
    speed: '⚡⚡ Lightning Fast',
    contextWindow: '1M input tokens',
    maxOutput: '64K tokens',
    thinkingLevels: ['minimal (default)', 'low', 'medium', 'high'],
    freeTier: true,
    inputPrice: 0.30,
    outputPrice: 2.50,
    cachedPrice: 0.05,
    pricingNote: 'Rock-bottom pricing for high-volume pipelines',
    description: 'Ultra-fast speed and low cost for high-volume classification, intent routing, and extraction pipelines where sub-second latency matters most.',
    strengths: ['Lowest latency', 'Lowest cost per million tokens', 'Ideal for automated routing & tagging']
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'explorer' | 'estimator' | 'wizard' | 'playground' | 'access'>('explorer');

  // Estimator State
  const [dailyRequests, setDailyRequests] = useState<number>(500);
  const [avgInputTokens, setAvgInputTokens] = useState<number>(4000);
  const [avgOutputTokens, setAvgOutputTokens] = useState<number>(800);
  const [cacheRatio, setCacheRatio] = useState<number>(50); // percentage of input cached

  // Wizard State
  const [wizardStep, setWizardStep] = useState<number>(1);
  const [taskType, setTaskType] = useState<string>('coding');
  const [speedPriority, setSpeedPriority] = useState<string>('fast');
  const [budgetType, setBudgetType] = useState<string>('free-or-low');

  // Playground State
  const [selectedPlaygroundModel, setSelectedPlaygroundModel] = useState<string>('gemini-4-hydrogen');
  const [playgroundPrompt, setPlaygroundPrompt] = useState<string>('Explain how quantum entanglement can be understood through the lens of information theory in 3 concise paragraphs.');
  const [systemInstruction, setSystemInstruction] = useState<string>('You are an expert theoretical physicist and brilliant communicator.');
  const [thinkingLevel, setThinkingLevel] = useState<string>('high');
  const [temperature, setTemperature] = useState<number>(0.7);
  const [maxOutput, setMaxOutput] = useState<number>(2048);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [playgroundResult, setPlaygroundResult] = useState<any>(null);
  const [playgroundError, setPlaygroundError] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  // Copy helper
  const copyText = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Run Playground Generation
  const handleGenerate = async () => {
    setIsGenerating(true);
    setPlaygroundError('');
    setPlaygroundResult(null);

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: selectedPlaygroundModel,
          prompt: playgroundPrompt,
          systemInstruction,
          thinkingLevel,
          temperature,
          maxOutputTokens: maxOutput
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate response.');
      }
      setPlaygroundResult(data);
    } catch (err: any) {
      setPlaygroundError(err.message || 'An error occurred during generation.');
    } finally {
      setIsGenerating(false);
    }
  };

  // Calculate monthly costs
  const calculateCost = (model: ModelSpec) => {
    const monthlyRequests = dailyRequests * 30;
    const totalInputTokens = monthlyRequests * avgInputTokens;
    const cachedTokens = totalInputTokens * (cacheRatio / 100);
    const nonCachedTokens = totalInputTokens * (1 - cacheRatio / 100);
    const totalOutputTokens = monthlyRequests * avgOutputTokens;

    const inputCost = (nonCachedTokens / 1_000_000) * model.inputPrice;
    const cacheCost = (cachedTokens / 1_000_000) * model.cachedPrice;
    const outputCost = (totalOutputTokens / 1_000_000) * model.outputPrice;

    return (inputCost + cacheCost + outputCost);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* Top Banner / Header */}
      <header className="border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-slate-200 to-cyan-400 bg-clip-text text-transparent">
                  Gemini 4 Nexus
                </h1>
                <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-medium">
                  Ecosystem Studio
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Hydrogen, Neon, Carbon & Flash Intelligence Platform
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center space-x-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800">
            {[
              { id: 'explorer', label: 'Model Matrix', icon: Cpu },
              { id: 'estimator', label: 'Cost Estimator', icon: Calculator },
              { id: 'wizard', label: 'Model Advisor', icon: Compass },
              { id: 'playground', label: 'API Playground', icon: Terminal },
              { id: 'access', label: 'Trial & Access', icon: Shield },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* ================= MODEL EXPLORER TAB ================= */}
        {activeTab === 'explorer' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-medium">
                <Zap className="w-3.5 h-3.5" />
                <span>November 2026 Release Lineup</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Gemini 4 Model Architecture & Specs
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                Explore the capabilities, speed benchmarks, unified 1M context limits, and pricing structure across the entire Gemini 4 and Flash family.
              </p>
            </div>

            {/* Models Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {MODELS.map((model) => (
                <div 
                  key={model.id}
                  className="bg-slate-900/60 border border-slate-800/80 hover:border-cyan-500/40 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/5 group relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 rounded-bl-full pointer-events-none group-hover:from-cyan-500/10 transition-all" />
                  
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${model.badgeColor}`}>
                          {model.badge}
                        </span>
                        <h3 className="text-xl font-bold text-white mt-2 group-hover:text-cyan-300 transition-colors">
                          {model.name}
                        </h3>
                      </div>
                      <span className="text-xs font-mono bg-slate-800 text-slate-300 px-2 py-1 rounded">
                        {model.speed}
                      </span>
                    </div>

                    <p className="text-slate-300 text-sm leading-relaxed">
                      {model.description}
                    </p>

                    <div className="space-y-2 pt-2 border-t border-slate-800/80 text-xs text-slate-300">
                      <div className="flex justify-between py-1 border-b border-slate-800/40">
                        <span className="text-slate-400">Context Window</span>
                        <span className="font-medium text-white">{model.contextWindow}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-slate-800/40">
                        <span className="text-slate-400">Max Output</span>
                        <span className="font-medium text-white">{model.maxOutput}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-slate-800/40">
                        <span className="text-slate-400">Thinking Levels</span>
                        <span className="font-mono text-cyan-400 text-right">{model.thinkingLevels.join(', ')}</span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-slate-400">Paid Pricing (1M)</span>
                        <span className="font-mono text-emerald-400">${model.inputPrice.toFixed(2)} in / ${model.outputPrice.toFixed(2)} out</span>
                      </div>
                    </div>

                    <div className="space-y-1.5 pt-2">
                      <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Key Strengths</div>
                      <ul className="space-y-1">
                        {model.strengths.map((str, idx) => (
                          <li key={idx} className="flex items-center text-xs text-slate-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 mr-2 shrink-0" />
                            <span>{str}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                    <span className="text-xs text-slate-400 italic">
                      {model.pricingNote || (model.freeTier ? 'Free Tier available' : 'Paid only')}
                    </span>
                    <button
                      onClick={() => {
                        setSelectedPlaygroundModel(model.code);
                        setActiveTab('playground');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 text-xs font-medium border border-cyan-500/20 flex items-center space-x-1 transition-all"
                    >
                      <span>Test in Playground</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Orchestrator Pattern Banner */}
            <div className="bg-gradient-to-r from-indigo-950/60 via-slate-900 to-purple-950/60 border border-indigo-500/30 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center space-x-2 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
                  <Layers className="w-4 h-4" />
                  <span>Pro Architectural Pattern</span>
                </div>
                <h3 className="text-xl font-bold text-white">
                  The Orchestrator-Worker Multi-Agent Pattern
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Combine <strong className="text-cyan-300">Gemini 4 Carbon</strong> or <strong className="text-cyan-300">Neon</strong> for system architecture, complex planning, and security validation, while delegating parallel code edits, test runs, and doc generation to fast <strong className="text-emerald-300">Hydrogen</strong> subagents.
                </p>
              </div>
              <button
                onClick={() => setActiveTab('wizard')}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-lg shadow-indigo-600/30 transition-all flex items-center space-x-2 shrink-0"
              >
                <span>Find Your Model Match</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ================= COST ESTIMATOR TAB ================= */}
        {activeTab === 'estimator' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-medium">
                <Calculator className="w-3.5 h-3.5" />
                <span>Token & Cost Modeling</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Interactive Monthly Cost Estimator
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                Configure your API usage parameters below to estimate monthly token consumption and cost across all Gemini models.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Sliders Panel */}
              <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-6">
                <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                  <Sliders className="w-4 h-4 text-cyan-400" />
                  <span>Usage Parameters</span>
                </h3>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-medium mb-1.5">
                      <span className="text-slate-300">Daily Requests</span>
                      <span className="font-mono text-cyan-400">{dailyRequests.toLocaleString()} req/day</span>
                    </div>
                    <input 
                      type="range" 
                      min="50" 
                      max="10000" 
                      step="50"
                      value={dailyRequests} 
                      onChange={(e) => setDailyRequests(Number(e.target.value))}
                      className="w-full accent-cyan-500 bg-slate-800 rounded-lg h-2 cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                      <span>50 / day</span>
                      <span>5,000</span>
                      <span>10,000 / day</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-medium mb-1.5">
                      <span className="text-slate-300">Avg Input Tokens / Request</span>
                      <span className="font-mono text-cyan-400">{avgInputTokens.toLocaleString()} tokens</span>
                    </div>
                    <input 
                      type="range" 
                      min="500" 
                      max="32000" 
                      step="500"
                      value={avgInputTokens} 
                      onChange={(e) => setAvgInputTokens(Number(e.target.value))}
                      className="w-full accent-cyan-500 bg-slate-800 rounded-lg h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-medium mb-1.5">
                      <span className="text-slate-300">Avg Output Tokens / Request</span>
                      <span className="font-mono text-cyan-400">{avgOutputTokens.toLocaleString()} tokens</span>
                    </div>
                    <input 
                      type="range" 
                      min="100" 
                      max="8000" 
                      step="100"
                      value={avgOutputTokens} 
                      onChange={(e) => setAvgOutputTokens(Number(e.target.value))}
                      className="w-full accent-cyan-500 bg-slate-800 rounded-lg h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-medium mb-1.5">
                      <span className="text-slate-300">Implicit Context Caching Ratio</span>
                      <span className="font-mono text-cyan-400">{cacheRatio}% of input</span>
                    </div>
                    <input 
                      type="range" 
                      min="0" 
                      max="90" 
                      step="5"
                      value={cacheRatio} 
                      onChange={(e) => setCacheRatio(Number(e.target.value))}
                      className="w-full accent-cyan-500 bg-slate-800 rounded-lg h-2 cursor-pointer"
                    />
                    <p className="text-[11px] text-slate-500 mt-1">
                      Implicit caching reduces cached input token costs by up to 95%.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
                  <div className="flex justify-between text-slate-400">
                    <span>Monthly Requests:</span>
                    <span className="font-mono text-slate-200">{(dailyRequests * 30).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Total Monthly Input:</span>
                    <span className="font-mono text-slate-200">{((dailyRequests * 30 * avgInputTokens) / 1_000_000).toFixed(1)}M tokens</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Total Monthly Output:</span>
                    <span className="font-mono text-slate-200">{((dailyRequests * 30 * avgOutputTokens) / 1_000_000).toFixed(1)}M tokens</span>
                  </div>
                </div>
              </div>

              {/* Results Comparison Table */}
              <div className="lg:col-span-2 space-y-4">
                <div className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
                  <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/90">
                    <h3 className="font-bold text-white text-sm sm:text-base flex items-center space-x-2">
                      <DollarSign className="w-4 h-4 text-emerald-400" />
                      <span>Estimated Monthly Cost Comparison</span>
                    </h3>
                    <span className="text-xs text-slate-400 font-mono">30-day billing cycle</span>
                  </div>

                  <div className="divide-y divide-slate-800">
                    {MODELS.map((model) => {
                      const cost = calculateCost(model);
                      return (
                        <div key={model.id} className="p-4 sm:p-5 flex items-center justify-between hover:bg-slate-800/30 transition-colors">
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <span className="font-bold text-white text-sm sm:text-base">{model.name}</span>
                              <span className={`text-[10px] px-2 py-0.5 rounded-full border ${model.badgeColor}`}>
                                {model.badge}
                              </span>
                            </div>
                            <div className="text-xs text-slate-400">
                              Input: ${model.inputPrice.toFixed(2)}/1M · Output: ${model.outputPrice.toFixed(2)}/1M
                            </div>
                          </div>

                          <div className="text-right">
                            <div className="text-lg sm:text-xl font-mono font-bold text-emerald-400">
                              ${cost < 1 ? cost.toFixed(2) : cost.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </div>
                            <div className="text-[10px] text-slate-500">
                              {model.freeTier ? 'Free tier available for low volume' : 'Standard paid tier'}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs text-cyan-300 flex items-start space-x-3">
                  <Sparkles className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold">Cost Optimization Tip:</span> Using <strong className="text-white">Batch API</strong> or <strong className="text-white">Flex Inference</strong> cuts these costs by up to 50% for asynchronous workloads, making high-volume runs on Hydrogen or Neon extremely economical.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= MODEL ADVISOR WIZARD TAB ================= */}
        {activeTab === 'wizard' && (
          <div className="space-y-8 animate-fadeIn max-w-3xl mx-auto">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-medium">
                <Compass className="w-3.5 h-3.5" />
                <span>Intelligent Decision Matrix</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Find Your Perfect Gemini Model
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                Answer 3 quick questions about your workload to receive an expert model recommendation with exact rationale.
              </p>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-8 shadow-2xl">
              {wizardStep === 1 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    <span>Question 1 of 3</span>
                    <span className="text-cyan-400">Step 1</span>
                  </div>
                  <h3 className="text-xl font-bold text-white">What is your primary use case or domain?</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { id: 'coding', title: 'Coding & Agentic Workflows', desc: 'App building, subagents, multi-file editing & debugging', icon: Terminal },
                      { id: 'reasoning', title: 'Complex Math & Security Audits', desc: 'Formal proofs, vulnerability discovery, deep reasoning', icon: Shield },
                      { id: 'volume', title: 'High-Volume Classification & Routing', desc: 'Tagging, extraction, sentiment analysis, routing', icon: Zap },
                      { id: 'general', title: 'General Creative & Knowledge Work', desc: 'Summarization, Q&A, content generation', icon: BookOpen },
                    ].map((opt) => {
                      const Icon = opt.icon;
                      const selected = taskType === opt.id;
                      return (
                        <div
                          key={opt.id}
                          onClick={() => setTaskType(opt.id)}
                          className={`p-5 rounded-xl border cursor-pointer transition-all flex items-start space-x-4 ${
                            selected 
                              ? 'bg-cyan-500/10 border-cyan-500 text-white shadow-md shadow-cyan-500/10' 
                              : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                          }`}
                        >
                          <div className={`p-2.5 rounded-lg ${selected ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-400'}`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="font-bold text-sm text-white">{opt.title}</div>
                            <div className="text-xs text-slate-400 mt-1">{opt.desc}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex justify-end pt-4">
                    <button
                      onClick={() => setWizardStep(2)}
                      className="px-6 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-sm transition-all flex items-center space-x-2"
                    >
                      <span>Next Step</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {wizardStep === 2 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    <span>Question 2 of 3</span>
                    <span className="text-cyan-400">Step 2</span>
                  </div>
                  <h3 className="text-xl font-bold text-white">What is your speed and latency requirement?</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { id: 'fast', title: 'Ultra Fast', desc: 'Sub-second response for interactive UI & parallel loops' },
                      { id: 'balanced', title: 'Balanced', desc: 'Moderate speed for deep multi-file code understanding' },
                      { id: 'deliberate', title: 'Deliberate & Deep', desc: 'Thorough reasoning tokens for hard architectural problems' },
                    ].map((opt) => {
                      const selected = speedPriority === opt.id;
                      return (
                        <div
                          key={opt.id}
                          onClick={() => setSpeedPriority(opt.id)}
                          className={`p-5 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                            selected 
                              ? 'bg-cyan-500/10 border-cyan-500 text-white shadow-md shadow-cyan-500/10' 
                              : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                          }`}
                        >
                          <div>
                            <div className="font-bold text-sm text-white">{opt.title}</div>
                            <div className="text-xs text-slate-400 mt-2">{opt.desc}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex justify-between pt-4">
                    <button
                      onClick={() => setWizardStep(1)}
                      className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-sm"
                    >
                      Back
                    </button>
                    <button
                      onClick={() => setWizardStep(3)}
                      className="px-6 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-sm transition-all flex items-center space-x-2"
                    >
                      <span>Next Step</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {wizardStep === 3 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    <span>Question 3 of 3</span>
                    <span className="text-cyan-400">Step 3</span>
                  </div>
                  <h3 className="text-xl font-bold text-white">What is your budget or trial preference?</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { id: 'free-or-low', title: 'Free Tier / Low Cost', desc: 'Prefer models with free tier access or lowest token cost' },
                      { id: 'frontier', title: 'Frontier Power', desc: 'No budget constraint; maximum capability and reasoning depth matter most' },
                    ].map((opt) => {
                      const selected = budgetType === opt.id;
                      return (
                        <div
                          key={opt.id}
                          onClick={() => setBudgetType(opt.id)}
                          className={`p-5 rounded-xl border cursor-pointer transition-all ${
                            selected 
                              ? 'bg-cyan-500/10 border-cyan-500 text-white shadow-md shadow-cyan-500/10' 
                              : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                          }`}
                        >
                          <div className="font-bold text-sm text-white">{opt.title}</div>
                          <div className="text-xs text-slate-400 mt-1">{opt.desc}</div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex justify-between pt-4">
                    <button
                      onClick={() => setWizardStep(2)}
                      className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-sm"
                    >
                      Back
                    </button>
                    <button
                      onClick={() => setWizardStep(4)}
                      className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-cyan-500/20 flex items-center space-x-2"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Get My Recommendation</span>
                    </button>
                  </div>
                </div>
              )}

              {wizardStep === 4 && (() => {
                // Determine recommendation
                let recommendedId = 'gemini-4-hydrogen';
                let reason = 'Gemini 4 Hydrogen is your ideal match. It delivers 2.5x faster speed, a unified 1M context window, and a robust free tier.';

                if (taskType === 'reasoning' || budgetType === 'frontier') {
                  recommendedId = speedPriority === 'deliberate' ? 'gemini-4-carbon' : 'gemini-4-neon';
                  reason = speedPriority === 'deliberate'
                    ? 'Gemini 4 Carbon provides peak frontier reasoning, formal proof verification, and deep security auditing.'
                    : 'Gemini 4 Neon sits in the sweet spot for complex multi-file refactoring and advanced code generation at moderate speed.';
                } else if (taskType === 'volume') {
                  recommendedId = 'gemini-3.5-flash-lite';
                  reason = 'Gemini 3.5 Flash-Lite offers ultra-fast speed and rock-bottom pricing ($0.30/1M input) for high-volume pipelines.';
                }

                const recModel = MODELS.find(m => m.code === recommendedId) || MODELS[0];

                return (
                  <div className="space-y-6 animate-fadeIn">
                    <div className="p-6 rounded-2xl bg-gradient-to-br from-cyan-950/40 via-slate-900 to-indigo-950/40 border border-cyan-500/30 space-y-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
                          <Award className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="text-xs text-cyan-400 font-semibold uppercase tracking-wider">Recommended Match</div>
                          <h3 className="text-2xl font-bold text-white">{recModel.name}</h3>
                        </div>
                      </div>

                      <p className="text-slate-300 text-base leading-relaxed">
                        {reason}
                      </p>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-800 text-xs">
                        <div>
                          <span className="text-slate-400 block">Speed</span>
                          <span className="font-bold text-white mt-0.5 block">{recModel.speed}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block">Context</span>
                          <span className="font-bold text-white mt-0.5 block">{recModel.contextWindow}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block">Input Price</span>
                          <span className="font-mono text-emerald-400 mt-0.5 block">${recModel.inputPrice.toFixed(2)} / 1M</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block">Free Tier</span>
                          <span className="font-bold text-cyan-400 mt-0.5 block">{recModel.freeTier ? 'Available' : 'Paid Only'}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between pt-2">
                      <button
                        onClick={() => { setWizardStep(1); }}
                        className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-sm flex items-center space-x-2"
                      >
                        <RefreshCw className="w-4 h-4" />
                        <span>Start Over</span>
                      </button>
                      <button
                        onClick={() => {
                          setSelectedPlaygroundModel(recModel.code);
                          setActiveTab('playground');
                        }}
                        className="px-6 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-sm transition-all flex items-center space-x-2 shadow-lg shadow-cyan-600/20"
                      >
                        <span>Test This Model in Playground</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        )}

        {/* ================= API PLAYGROUND TAB ================= */}
        {activeTab === 'playground' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-medium">
                <Terminal className="w-3.5 h-3.5" />
                <span>Live SDK Integration via `@google/genai`</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Live Gemini API Playground
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                Test prompts live against any Gemini model with configurable thinking levels, temperature, and system instructions.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Configuration Sidebar */}
              <div className="lg:col-span-5 bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-6">
                <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                  <Sliders className="w-4 h-4 text-cyan-400" />
                  <span>Request Configuration</span>
                </h3>

                <div className="space-y-4 text-xs">
                  <div>
                    <label className="block font-semibold text-slate-300 mb-1.5">Select Model</label>
                    <select
                      value={selectedPlaygroundModel}
                      onChange={(e) => setSelectedPlaygroundModel(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-200 focus:outline-none focus:border-cyan-500 font-medium"
                    >
                      {MODELS.map((m) => (
                        <option key={m.id} value={m.code}>
                          {m.name} ({m.code})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-300 mb-1.5">System Instruction</label>
                    <textarea
                      rows={2}
                      value={systemInstruction}
                      onChange={(e) => setSystemInstruction(e.target.value)}
                      placeholder="Optional system guidance..."
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-300 mb-1.5">Thinking Level / Budget</label>
                    <select
                      value={thinkingLevel}
                      onChange={(e) => setThinkingLevel(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-200 focus:outline-none focus:border-cyan-500 font-medium"
                    >
                      <option value="default">Default</option>
                      <option value="low">Low (Fast)</option>
                      <option value="medium">Medium</option>
                      <option value="high">High (Recommended for reasoning)</option>
                      <option value="xhigh">Extra High (32k token budget)</option>
                    </select>
                  </div>

                  <div>
                    <div className="flex justify-between font-semibold text-slate-300 mb-1.5">
                      <span>Temperature</span>
                      <span className="font-mono text-cyan-400">{temperature}</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="2"
                      step="0.1"
                      value={temperature}
                      onChange={(e) => setTemperature(Number(e.target.value))}
                      className="w-full accent-cyan-500 bg-slate-800 rounded-lg h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between font-semibold text-slate-300 mb-1.5">
                      <span>Max Output Tokens</span>
                      <span className="font-mono text-cyan-400">{maxOutput}</span>
                    </div>
                    <input
                      type="range"
                      min="256"
                      max="8192"
                      step="256"
                      value={maxOutput}
                      onChange={(e) => setMaxOutput(Number(e.target.value))}
                      className="w-full accent-cyan-500 bg-slate-800 rounded-lg h-2 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* Prompt Input & Output Panel */}
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-4">
                  <label className="block font-bold text-white text-sm">Prompt / Query</label>
                  <textarea
                    rows={4}
                    value={playgroundPrompt}
                    onChange={(e) => setPlaygroundPrompt(e.target.value)}
                    placeholder="Enter your prompt here..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-slate-200 focus:outline-none focus:border-cyan-500 text-sm leading-relaxed font-mono"
                  />

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xs text-slate-500">
                      Powered by server proxy route <code className="text-cyan-400">/api/generate</code>
                    </span>
                    <button
                      onClick={handleGenerate}
                      disabled={isGenerating || !playgroundPrompt.trim()}
                      className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 disabled:opacity-50 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-cyan-500/20 flex items-center space-x-2"
                    >
                      {isGenerating ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                          <span>Generating...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 text-slate-950" />
                          <span>Run Generation</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Error Banner */}
                {playgroundError && (
                  <div className="p-4 rounded-xl bg-red-950/40 border border-red-500/30 text-red-300 text-xs flex items-start space-x-3">
                    <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold block text-red-200">API Execution Error</span>
                      <span>{playgroundError}</span>
                      <p className="mt-1 text-slate-400">Make sure <code className="text-red-300">GEMINI_API_KEY</code> is configured in your environment or AI Studio secrets.</p>
                    </div>
                  </div>
                )}

                {/* Result Output Box */}
                {playgroundResult && (
                  <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-4 animate-fadeIn shadow-xl">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs">
                      <div className="flex items-center space-x-3">
                        <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-mono">
                          {playgroundResult.model}
                        </span>
                        <span className="text-slate-400 flex items-center space-x-1">
                          <Clock className="w-3.5 h-3.5 text-slate-500 mr-1" />
                          <span>{playgroundResult.durationMs}ms</span>
                        </span>
                        <span className="text-slate-400 font-mono">
                          {playgroundResult.usageMetadata?.totalTokenCount || 0} tokens
                        </span>
                      </div>
                      <button
                        onClick={() => copyText(playgroundResult.text)}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors flex items-center space-x-1 text-xs"
                      >
                        {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copied ? 'Copied!' : 'Copy'}</span>
                      </button>
                    </div>

                    <div className="bg-slate-950 rounded-xl p-4 font-mono text-xs text-slate-200 whitespace-pre-wrap leading-relaxed max-h-96 overflow-y-auto">
                      {playgroundResult.text}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================= TRIAL & ACCESS TAB ================= */}
        {activeTab === 'access' && (
          <div className="space-y-8 animate-fadeIn max-w-4xl mx-auto">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-medium">
                <Shield className="w-3.5 h-3.5" />
                <span>November 2026 Policy Guide</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Trial & Access Advisor
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                Avoid trial pitfalls, GCP credit restrictions, and pricing changes when exploring Gemini 4 Neon and Carbon.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Catch 1 */}
              <div className="bg-slate-900/60 border border-red-500/20 rounded-2xl p-6 space-y-4">
                <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">The $300 GCP Free Trial Trap</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  For new free-trial signups on or after <strong className="text-red-300">November 16, 2026</strong>, Google excludes Vertex AI and Gemini API platform costs in AI Studio from the $300 welcome credit. Do not rely on new GCP trial credits for Gemini API testing.
                </p>
              </div>

              {/* Catch 2 */}
              <div className="bg-slate-900/60 border border-amber-500/20 rounded-2xl p-6 space-y-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">Free Pro Trials Exclude Antigravity</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Standard, promotional, and 1-year student trials of Google AI Pro give you Neon in the Gemini app and AI Studio, <strong className="text-amber-300">not</strong> in Google Antigravity unless your trial bundled with an eligible premium hardware device.
                </p>
              </div>
            </div>

            {/* Best Ways to Try */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
              <h3 className="text-xl font-bold text-white flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                <span>Best Ways to Try Neon & Carbon for ≤ 1 Month</span>
              </h3>

              <div className="space-y-6 divide-y divide-slate-800 text-sm">
                <div className="pt-4 first:pt-0 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white text-base">1. Pay-As-You-Go API Only (~$5 or less)</span>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">Zero Monthly Commitment</span>
                  </div>
                  <p className="text-slate-300">
                    Add a billing account or prepay plan in Google AI Studio to test both Neon and Carbon with zero monthly lock-in. Note that Carbon's introductory price ($2/$10) expires November 30 before doubling to $4/$20.
                  </p>
                </div>

                <div className="pt-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white text-base">2. One Month of Google AI Pro ($19.99)</span>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">Bonus $10 Cloud Credit</span>
                  </div>
                  <p className="text-slate-300">
                    Subscribe for one month ($19.99) and cancel auto-renew. You get Gemini 4 Neon across the Gemini app, AI Studio, and Antigravity, plus you can claim a <strong className="text-cyan-300">$10/month Google Cloud credit</strong> through the Google Developer Program to test Carbon in AI Studio.
                  </p>
                </div>

                <div className="pt-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white text-base">3. Google Research Program ($0)</span>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Academic & Scientific</span>
                  </div>
                  <p className="text-slate-300">
                    If you are engaged in academic or scientific research, you can apply through Google's Research Program for <strong className="text-emerald-300">6 months free</strong> of top Ultra-tier access, including Gemini 4 Carbon.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-900/40 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 space-y-3 sm:space-y-0">
          <div>
            Gemini 4 Nexus & Ecosystem Studio · Powered by Google AI Studio & `@google/genai`
          </div>
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-slate-400">All Systems Operational</span>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
