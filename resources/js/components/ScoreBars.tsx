import { useEffect, useState } from 'react';
import { dimensionLabels } from '../lib/formConfig';
import type { ScoreDimensions } from '../lib/types';

interface ScoreBarsProps {
    dimensions: ScoreDimensions;
}

export function ScoreBars({ dimensions }: ScoreBarsProps) {
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        const timer = window.setTimeout(() => setAnimate(true), 120);
        return () => window.clearTimeout(timer);
    }, []);

    return (
        <div className="glass-card p-6">
            <div className="mb-5 space-y-2">
                <p className="text-xs uppercase tracking-[0.3em] text-sky-300">Signal Breakdown</p>
                <h3 className="text-xl font-semibold text-white">Readiness across the core hiring signals</h3>
            </div>
            <div className="space-y-4">
                {Object.entries(dimensions).map(([key, value]) => (
                    <div key={key} className="space-y-2">
                        <div className="flex items-center justify-between text-sm text-slate-300">
                            <span>{dimensionLabels[key as keyof ScoreDimensions]}</span>
                            <span>{value}%</span>
                        </div>
                        <div className="h-3 rounded-full bg-slate-800/90">
                            <div
                                className="h-3 rounded-full bg-gradient-to-r from-sky-400 to-blue-500 transition-all duration-700 ease-out"
                                style={{ width: `${animate ? value : 0}%` }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
