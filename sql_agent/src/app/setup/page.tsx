'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import NextImage from 'next/image';
import { Database, ArrowRight, Sparkles } from 'lucide-react';
import { DatabaseWizard } from '@/components/DatabaseWizard';

export default function SetupPage() {
    const router = useRouter();

    const handleComplete = () => {
        router.push('/chat');
    };

    const handleCancel = () => {
        router.push('/');
    };

    const handleUseDemo = async () => {
        // Use the default Turso demo database
        try {
            const response = await fetch('/api/save-connection', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    type: 'turso',
                    url: process.env.NEXT_PUBLIC_DEMO_DATABASE_URL || 'demo',
                    authToken: process.env.NEXT_PUBLIC_DEMO_AUTH_TOKEN || 'demo',
                }),
            });

            if (response.ok) {
                router.push('/chat');
            }
        } catch (error) {
            console.error('Failed to set demo database:', error);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#0B0E14] via-[#0d1117] to-[#0B0E14]">
            {/* Minimal background accent */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute inset-0 bg-radial-gradient(circle at 50% 50%, transparent 0%, rgba(11, 14, 20, 0.4) 100%)"></div>
                <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl opacity-20"></div>
            </div>

            {/* Header */}
            <header className="relative z-10 px-6 py-5 flex items-center justify-between border-b border-[#2a2d38]/30 bg-[#0B0E14]/70 backdrop-blur-md shadow-lg shadow-black/20">
                <Link href="/" className="flex items-center gap-4">
                    <div className="p-1.5 bg-[#121826] rounded border border-[#2a2d38] hover:border-cyan-500/50 transition-colors">
                        <NextImage src="/querymind-logo.svg" alt="QueryMind Logo" width={32} height={32} className="w-8 h-8 rounded-md" />
                    </div>
                    <span className="text-xl font-semibold text-white tracking-tight">
                        QueryMind
                    </span>
                </Link>
            </header>

            {/* Main Content */}
            <main className="relative z-10 px-6 py-16">
                <div className="max-w-3xl mx-auto">
                    {/* Hero Section */}
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#121826] border border-[#2a2d38] rounded text-cyan-400 text-sm font-medium mb-6 tracking-wide">
                            <span className="inline-block w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>
                            <span>Agent Setup</span>
                        </div>
                        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                            Connect Your Data Source
                        </h1>
                        <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                            QueryMind learns your database structure and begins autonomous reasoning over your schema. Just enter your credentials.
                        </p>
                    </div>

                    {/* Option: Use Demo */}
                    <div className="mb-8 text-center">
                        <button
                            onClick={handleUseDemo}
                            className="inline-flex items-center gap-2 px-6 py-3 text-gray-400 hover:text-cyan-400 transition-colors text-sm"
                        >
                            <span>Want to explore first?</span>
                            <span className="font-semibold text-cyan-400 hover:underline">
                                Use Demo Database
                            </span>
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Wizard */}
                    <DatabaseWizard
                        onComplete={handleComplete}
                        onCancel={handleCancel}
                    />

                    {/* Skip link */}
                    <div className="mt-8 text-center">
                        <Link
                            href="/chat"
                            className="text-xs text-gray-500 hover:text-cyan-400 transition-colors"
                        >
                            Skip for now →
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}
