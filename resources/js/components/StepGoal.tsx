interface StepGoalProps {
    options: string[];
    value: string;
    onSelect: (value: string) => void;
}

export function StepGoal({ options, value, onSelect }: StepGoalProps) {
    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.3em] text-sky-300">Step 2</p>
                <h2 className="text-2xl font-semibold text-white">What are you looking for?</h2>
                <p className="max-w-2xl text-sm text-slate-400">
                    Pick the main outcome you want from Ivee Core today. We will tune the next questions around this goal.
                </p>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
                {options.map((option) => (
                    <button
                        key={option}
                        type="button"
                        onClick={() => onSelect(option)}
                        className={`signal-option ${value === option ? 'signal-option-active' : ''}`}
                    >
                        <span>{option}</span>
                        <span className="text-xs uppercase tracking-[0.28em] text-slate-500">Goal</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
