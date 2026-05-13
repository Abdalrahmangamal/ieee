import { Link } from 'react-router-dom';
import { CalendlyEmbed } from '../components/CalendlyEmbed';
import { ResultCard } from '../components/ResultCard';
import { ScoreBars } from '../components/ScoreBars';
import { WhatsAppCTA } from '../components/WhatsAppCTA';
import { getCTAButtonLabel } from '../lib/formConfig';
import type { StoredSignalResult } from '../lib/types';

const emptyState = 'ivee_signal_result';

export function ThanksPage() {
    const rawResult = sessionStorage.getItem(emptyState);
    const result: StoredSignalResult | null = rawResult ? JSON.parse(rawResult) : null;

    if (!result) {
        return (
            <div className="glass-card p-8">
                <p className="text-xs uppercase tracking-[0.3em] text-sky-300">No Signal Found</p>
                <h1 className="mt-3 text-3xl font-semibold text-white">Your result screen is waiting for a completed assessment.</h1>
                <p className="mt-3 max-w-2xl text-sm text-slate-400">
                    Start the Ivee Core Signal Assessment first, then your score and CTA will appear here.
                </p>
                <Link to="/signal" className="signal-button-primary mt-6 inline-flex">
                    Go To Assessment
                </Link>
            </div>
        );
    }

    const showCalendly = result.cta_type.startsWith('calendly') && Boolean(result.cta_url);

    return (
        <div className="space-y-6">
            <ResultCard result={result} />

            <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
                <ScoreBars dimensions={result.dimensions} />

                <div className="glass-card space-y-5 p-6">
                    <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-sky-300">Recommended Action</p>
                        <h2 className="mt-3 text-2xl font-semibold text-white">{result.recommended_action}</h2>
                        <p className="mt-2 text-sm text-slate-400">
                            Route type: <span className="text-slate-200">{result.cta_type}</span>
                        </p>
                    </div>

                    <div className="flex flex-col gap-3">
                        {result.cta_url ? (
                            result.cta_type === 'apply_form' ? (
                                <Link to="/apply" className="signal-button-primary">
                                    {getCTAButtonLabel(result.cta_type)}
                                </Link>
                            ) : (
                                <a href={result.cta_url} target="_blank" rel="noreferrer" className="signal-button-primary">
                                    {getCTAButtonLabel(result.cta_type)}
                                </a>
                            )
                        ) : null}

                        {result.whatsapp_url ? <WhatsAppCTA url={result.whatsapp_url} /> : null}
                    </div>
                </div>
            </div>

            {showCalendly && result.cta_url ? (
                <CalendlyEmbed url={result.cta_url} title={getCTAButtonLabel(result.cta_type)} />
            ) : null}
        </div>
    );
}
