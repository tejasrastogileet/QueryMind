'use client';

import { AlertCircle, Database, CheckCircle2, Settings, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import Link from 'next/link';

interface DatabaseInfo {
    configured: boolean;
    type?: string;
    database?: string;
    host?: string;
}

export function DatabaseStatusBanner() {
    const [isLoading, setIsLoading] = useState(true);
    const [databaseInfo, setDatabaseInfo] = useState<DatabaseInfo | null>(null);
    const [isSeeding, setIsSeeding] = useState(false);
    const [seedStatus, setSeedStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [dismissed, setDismissed] = useState(false);

    useEffect(() => {
        fetchDatabaseStatus();
    }, []);

    const fetchDatabaseStatus = async () => {
        try {
            const response = await fetch('/api/save-connection');
            const data = await response.json();
            setDatabaseInfo(data);
        } catch (error) {
            setDatabaseInfo({ configured: false });
        } finally {
            setIsLoading(false);
        }
    };

    const handleSeed = async () => {
        setIsSeeding(true);
        try {
            const response = await fetch('/api/seed');
            const data = await response.json();

            if (data.success) {
                setSeedStatus('success');
                setTimeout(() => {
                    window.location.reload();
                }, 2000);
            } else {
                setSeedStatus('error');
            }
        } catch (error) {
            console.error('Seed error:', error);
            setSeedStatus('error');
        } finally {
            setIsSeeding(false);
        }
    };

    if (isLoading) {
        return (
            <div className="bg-[#0d1117] border-b border-[#2a2d38]/50 px-6 py-2">
                <div className="flex items-center gap-2 max-w-7xl mx-auto">
                    <Loader2 className="w-4 h-4 animate-spin text-cyan-400" />
                    <span className="text-xs text-gray-400">Loading database status...</span>
                </div>
            </div>
        );
    }

    if (dismissed || seedStatus === 'success') return null;

    // No database configured
    if (!databaseInfo?.configured) {
        return (
            <div className="bg-[#0d1117] border-b border-cyan-500/20 px-6 py-3">
                <div className="flex items-center justify-between max-w-7xl mx-auto">
                    <div className="flex items-center gap-3">
                        <Database className="w-5 h-5 text-cyan-400" />
                        <div>
                            <p className="text-xs font-medium text-gray-200">
                                No database connected
                            </p>
                            <p className="text-xs text-gray-500">
                                Connect your database to query your own data
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Link
                            href="/setup"
                            className="px-3 py-1.5 bg-cyan-500 text-[#0B0E14] rounded text-xs font-medium hover:bg-cyan-400 transition-all flex items-center gap-2"
                        >
                            <Database className="w-4 h-4" />
                            Connect Database
                        </Link>
                        <button
                            onClick={() => setDismissed(true)}
                            className="px-3 py-1.5 text-xs text-gray-400 hover:text-gray-300"
                        >
                            Dismiss
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // Database configured - show status
    const databaseLabel = databaseInfo.database || databaseInfo.host || databaseInfo.type;

    return (
        <div className="bg-[#0d1117] border-b border-cyan-500/20 px-6 py-2">
            <div className="flex items-center justify-between max-w-7xl mx-auto">
                <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-cyan-400" />
                    <span className="text-xs text-gray-300">
                        Connected to <strong className="font-mono text-cyan-400">{databaseLabel}</strong>
                        <span className="ml-2 text-gray-600 text-xs">
                            ({databaseInfo.type})
                        </span>
                    </span>
                </div>
                <div className="flex items-center gap-2">
                    {seedStatus === 'idle' && (
                        <button
                            onClick={handleSeed}
                            disabled={isSeeding}
                            className="px-3 py-1 text-xs text-gray-400 hover:text-cyan-400 hover:bg-[#121826] rounded transition-all flex items-center gap-1"
                        >
                            {isSeeding ? (
                                <>
                                    <div className="w-3 h-3 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                                    Seeding...
                                </>
                            ) : (
                                'Seed Sample Data'
                            )}
                        </button>
                    )}
                    {seedStatus === 'error' && (
                        <span className="text-xs text-red-400 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            Seed failed
                        </span>
                    )}
                    <Link
                        href="/setup"
                        className="p-1.5 text-gray-400 hover:text-cyan-400 hover:bg-[#121826] rounded transition-all"
                        title="Database settings"
                    >
                        <Settings className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </div>
    );
}

// Keep backward compatibility
export { DatabaseStatusBanner as SetupBanner };
