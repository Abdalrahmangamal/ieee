interface StepIdentityProps {
    options: string[];
    value: string;
    onSelect: (value: string) => void;
}

export function StepIdentity({ options, value, onSelect }: StepIdentityProps) {
    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.3em] text-sky-300">Step 1</p>
                <h2 className="text-2xl font-semibold text-white">Who are you?</h2>
                <p className="max-w-2xl text-sm text-slate-400">
                    Choose the lane that matches your current role so we can route you into the right Ivee Core path.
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
                        <span className="text-xs uppercase tracking-[0.28em] text-slate-500">Select</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
