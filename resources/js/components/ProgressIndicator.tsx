interface ProgressIndicatorProps {
    steps: string[];
    currentStep: number;
}

export function ProgressIndicator({ steps, currentStep }: ProgressIndicatorProps) {
    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.28em] text-slate-400">
                <span>Assessment Flow</span>
                <span>{currentStep + 1}/{steps.length}</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-4">
                {steps.map((step, index) => {
                    const isActive = index === currentStep;
                    const isComplete = index < currentStep;

                    return (
                        <div
                            key={step}
                            className={`glass-panel px-4 py-3 transition ${
                                isActive ? 'border-sky-300/30 bg-sky-400/10' : ''
                            }`}
                        >
                            <div className="mb-2 flex items-center justify-between">
                                <span
                                    className={`text-[10px] font-semibold uppercase tracking-[0.3em] ${
                                        isComplete ? 'text-emerald-300' : isActive ? 'text-sky-200' : 'text-slate-500'
                                    }`}
                                >
                                    Step {index + 1}
                                </span>
                                <span
                                    className={`h-2.5 w-2.5 rounded-full ${
                                        isComplete ? 'bg-emerald-300' : isActive ? 'bg-sky-300' : 'bg-slate-700'
                                    }`}
                                />
                            </div>
                            <p className="text-sm text-slate-200">{step}</p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
