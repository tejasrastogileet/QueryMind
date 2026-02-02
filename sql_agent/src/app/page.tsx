'use client';

import Link from 'next/link';
import NextImage from 'next/image';
import {
  Database,
  Zap,
  BarChart3,
  Brain,
  ArrowRight,
  Sparkles,
  Shield,
  MessageSquare,
  Code2,
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0B0E14] via-[#0d1117] to-[#0B0E14] overflow-hidden">
      {/* Subtle background accent */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Subtle vignette effect */}
        <div className="absolute inset-0 bg-radial-gradient(circle at 50% 50%, transparent 0%, rgba(11, 14, 20, 0.4) 100%)"></div>
        {/* Minimal accent glow */}
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl opacity-20"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-[#0B0E14]/70 backdrop-blur-md border-b border-[#2a2d38]/30 shadow-lg shadow-black/20 z-50">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative group">
              <div className="absolute -inset-1 bg-cyan-500/10 rounded-lg blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
              <div className="relative p-1.5 bg-[#121826] rounded-lg border border-[#2a2d38] group-hover:border-cyan-500/50 transition-colors">
                <NextImage src="/querymind-logo.svg" alt="QueryMind Logo" width={32} height={32} className="w-8 h-8 rounded-md" />
              </div>
            </div>
            <span className="text-xl font-semibold text-white tracking-tight">
              QueryMind
            </span>
          </div>
          <div className="flex items-center gap-8">
            <Link href="#features" className="hidden md:inline-flex text-gray-300 hover:text-cyan-400 transition-colors text-base font-medium hover:bg-cyan-400/5 px-3 py-2 rounded">
              Features
            </Link>
            <Link
              href="/chat"
              className="px-6 py-2.5 bg-cyan-500 text-[#0B0E14] rounded font-bold hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20 transition-all text-base"
            >
              Start Chatting
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#121826] border border-[#2a2d38] rounded text-cyan-400 text-xs font-medium mb-8 tracking-wide">
            <span className="inline-block w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>
            <span>Powered by AI</span>
          </div>

          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight tracking-tight">
            QueryMind
            <span className="block text-cyan-400">Autonomous SQL Agent</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed max-w-3xl mx-auto">
            Plans, executes, validates, and self-corrects SQL queries using multi-step agentic reasoning. Ask conversational questions about your data and receive accurate insights with full transparency into the agent's reasoning process.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link
              href="/chat"
              className="px-8 py-3 bg-cyan-500 text-[#0B0E14] rounded font-bold hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/30 transition-all text-base"
            >
              <span className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                Start Chatting
              </span>
            </Link>
            <Link
              href="#features"
              className="px-8 py-3 bg-[#121826] border border-[#2a2d38] text-gray-300 rounded hover:border-cyan-500/50 hover:bg-[#1a1d28] transition-all text-base font-medium"
            >
              <span className="flex items-center gap-2">
                <Code2 className="w-5 h-5" />
                View Architecture
              </span>
            </Link>
          </div>

          {/* Supported Databases - Minimal */}
          <div className="flex items-center justify-center gap-4 flex-wrap opacity-75">
            <span className="text-sm text-gray-400 font-medium">Supports:</span>
            <div className="flex items-center gap-3">
              {['PostgreSQL', 'MySQL', 'SQLite', 'Turso'].map((db) => (
                <span key={db} className="text-sm text-gray-400 border-l border-gray-600 pl-3 first:border-0 first:pl-0">
                  {db}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative py-32 px-6 bg-[#0B0E14] border-t border-[#2a2d38]/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight">
              Agent Lifecycle
            </h2>
            <span className="text-cyan-400 text-2xl font-semibold">& Execution</span>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mt-6 leading-relaxed">
              A five-step autonomous reasoning loop: understand intent, plan decomposition, execute queries, validate results, and self-correct on failures.
            </p>
          </div>

          {/* Feature Cards - Grid of 5 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-16">
            {[
              { icon: Brain, title: 'Understand', desc: 'Parse intent from conversational queries' },
              { icon: Code2, title: 'Plan', desc: 'Decompose into logical steps' },
              { icon: Zap, title: 'Act', desc: 'Execute SQL autonomously' },
              { icon: Shield, title: 'Validate', desc: 'Verify correctness & safety' },
              { icon: BarChart3, title: 'Reflect', desc: 'Self-correct on failures' },
            ].map((feature, i) => (
              <div
                key={i}
                className="group p-6 bg-[#121826] border border-[#2a2d38] rounded hover:border-cyan-500/50 hover:bg-[#1a1d28] hover:shadow-lg hover:shadow-cyan-500/10 transition-all"
              >
                <div className="inline-flex p-3 bg-[#1a1d28] rounded border border-[#2a2d38] group-hover:border-cyan-500/30 group-hover:bg-cyan-500/5 mb-4 transition-colors">
                  <feature.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="font-bold text-white mb-3 text-lg group-hover:text-cyan-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>

          {/* Feature Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                icon: Brain,
                title: 'Autonomous Agent Core',
                desc: 'ReAct pattern with tool-aware reasoning. Dynamically discovers database schema and makes context-informed decisions.',
              },
              {
                icon: Zap,
                title: 'Self-Correcting SQL Engine',
                desc: 'Reflection and retry loops detect failures automatically. Corrects syntax errors and logic issues without intervention.',
              },
              {
                icon: Database,
                title: 'Multi-Database Support',
                desc: 'PostgreSQL, MySQL, SQLite, and Turso with unified connection management and dialect adaptation.',
              },
              {
                icon: Shield,
                title: 'Safety Guardrails',
                desc: 'Blocks destructive queries. Sandboxed execution with cost estimation and full audit trails.',
              },
            ].map((feature, i) => (
              <div key={i} className="p-6 bg-[#121826] border border-[#2a2d38] rounded group hover:border-cyan-500/50 hover:bg-[#1a1d28] transition-all">
                <div className="inline-flex p-3 bg-[#1a1d28] rounded border border-[#2a2d38] mb-4 group-hover:border-cyan-500/30 transition-colors">
                  <feature.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <h4 className="text-lg font-bold text-white mb-3">{feature.title}</h4>
                <p className="text-base text-gray-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety & Trust Section */}
      <section className="relative py-32 px-6 bg-[#0d1117] border-t border-[#2a2d38]/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight">
              Safety, Trust
            </h2>
            <span className="text-cyan-400 text-2xl font-semibold">& Transparency</span>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mt-6 leading-relaxed">
              Enterprise-grade safeguards ensure your data remains protected while the agent operates transparently with full auditability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: 'Query Validation',
                desc: 'All SQL is validated against your schema before execution. Column names, types, and constraints are verified to prevent runtime errors.',
              },
              {
                title: 'Destructive Query Blocking',
                desc: 'DELETE, DROP, TRUNCATE, and UPDATE statements are automatically rejected. Read-only queries only.',
              },
              {
                title: 'Cost & Complexity Estimation',
                desc: 'Queries are analyzed for cost and complexity before execution. Expensive queries trigger warnings.',
              },
              {
                title: 'Sandboxed Execution & Audit Trail',
                desc: 'Queries execute in isolated sessions with automatic rollback. Complete logging of all agent decisions.',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="p-6 bg-[#121826] border border-[#2a2d38] rounded group hover:border-cyan-500/50 hover:bg-[#1a1d28] transition-all"
              >
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors flex items-center gap-2">
                  <Shield className="w-5 h-5 text-cyan-400" />
                  {item.title}
                </h3>
                <p className="text-base text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-6 bg-[#0B0E14]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Experience Agentic Reasoning
          </h2>
          <p className="text-xl text-gray-400 mb-12 leading-relaxed">
            Set up in under 2 minutes. Observe the agent reason through your queries in real-time.
          </p>
          <Link
            href="/chat"
            className="inline-flex items-center gap-2 px-8 py-3 bg-cyan-500 text-[#0B0E14] rounded font-bold hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/30 transition-all text-base"
          >
            Start Chatting
            <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="mt-8 text-sm text-gray-500">
            Free & open source • Self-hosted • No data collection
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-16 px-6 border-t border-[#2a2d38]/50 bg-[#0d1117]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="p-1 bg-[#121826] rounded border border-[#2a2d38]">
              <NextImage src="/querymind-logo.svg" alt="QueryMind Logo" width={20} height={20} className="w-5 h-5 rounded-sm" />
            </div>
            <span className="font-semibold text-white text-base">QueryMind</span>
          </div>
          <div className="flex items-center gap-8 text-sm text-gray-500">
            <Link href="/setup" className="hover:text-gray-300 transition-colors">
              Setup
            </Link>
            <Link href="/chat" className="hover:text-gray-300 transition-colors">
              Chat
            </Link>
          </div>
          <div className="text-sm text-gray-600">
            Built with Next.js, Drizzle ORM & Vercel AI SDK
          </div>
        </div>
      </footer>
    </div>
  );
}

