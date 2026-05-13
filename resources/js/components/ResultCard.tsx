import type { StoredSignalResult } from '../lib/types';

interface ResultCardProps {
    result: StoredSignalResult;
}

export function ResultCard({ result }: ResultCardProps) {
    const rankCode = result.rank.split(' / ')[0];
    const rankLabel = result.rank.split(' / ')[1] ?? result.rank;

    return (
        <div className="glass-card relative overflow-hidden p-8">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/50 to-transparent" />
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-sky-300">Assessment Complete</p>
                    <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                        Ivee Signal Score: <span className="headline-gradient">{result.score}/100</span>
                    </h1>
                    <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
                        {rankCode} {result.user_type} - {result.recommended_action}
                    </p>
                    <p className="mt-2 text-sm text-slate-400">
                        {result.full_name ? `${result.full_name}, ` : ''}{rankLabel}. Your system is ready for the next move.
                    </p>
                </div>
                <div className="rounded-[24px] border border-sky-300/20 bg-sky-400/10 px-5 py-4 text-right">
                    <p className="text-xs uppercase tracking-[0.3em] text-sky-200">Lead Tag</p>
                    <p className="mt-2 text-lg font-semibold text-white">{result.lead_tag.replaceAll('_', ' ')}</p>
                </div>
            </div>
        </div>
    );
}
