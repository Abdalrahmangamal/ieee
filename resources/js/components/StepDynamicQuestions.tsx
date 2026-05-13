import type { AnswerValue, SignalQuestion } from '../lib/types';

interface StepDynamicQuestionsProps {
    pathLabel?: string;
    questions: SignalQuestion[];
    answers: Record<string, AnswerValue>;
    activeIndex: number;
    onAnswerChange: (key: string, value: AnswerValue) => void;
    onPreviousQuestion: () => void;
    onNextQuestion: () => void;
    onBackToGoal: () => void;
    onComplete: () => void;
}

export function StepDynamicQuestions({
    pathLabel,
    questions,
    answers,
    activeIndex,
    onAnswerChange,
    onPreviousQuestion,
    onNextQuestion,
    onBackToGoal,
    onComplete,
}: StepDynamicQuestionsProps) {
    const question = questions[activeIndex];

    if (!question) {
        return null;
    }

    const currentValue = answers[question.key];
    const hasValue = Array.isArray(currentValue) ? currentValue.length > 0 : typeof currentValue === 'string' && currentValue.length > 0;

    const toggleOption = (option: string) => {
        if (!question.allows_multiple) {
            onAnswerChange(question.key, option);
            return;
        }

        const currentList = Array.isArray(currentValue) ? currentValue : [];
        const next = currentList.includes(option)
            ? currentList.filter((item) => item !== option)
            : [...currentList, option];

        onAnswerChange(question.key, next);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-sky-300/20 bg-sky-400/10 px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-sky-200">
                    {pathLabel ?? 'Signal Path'}
                </span>
                <span className="text-xs uppercase tracking-[0.28em] text-slate-500">
                    Question {activeIndex + 1} of {questions.length}
                </span>
            </div>

            <div className="space-y-3">
                <h2 className="text-2xl font-semibold text-white">{question.label}</h2>
                <p className="text-sm text-slate-400">
                    {question.allows_multiple ? 'Choose every option that fits.' : 'Choose the strongest answer for your situation.'}
                </p>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
                {question.options.map((option) => {
                    const isActive = Array.isArray(currentValue) ? currentValue.includes(option) : currentValue === option;

                    return (
                        <button
                            key={option}
                            type="button"
                            onClick={() => toggleOption(option)}
                            className={`signal-option ${isActive ? 'signal-option-active' : ''}`}
                        >
                            <span>{option}</span>
                            <span className="text-xs uppercase tracking-[0.28em] text-slate-500">
                                {question.allows_multiple ? 'Toggle' : 'Select'}
                            </span>
                        </button>
                    );
                })}
            </div>

            <div className="flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex gap-3">
                    <button
                        type="button"
                        onClick={activeIndex === 0 ? onBackToGoal : onPreviousQuestion}
                        className="signal-button-secondary"
                    >
                        {activeIndex === 0 ? 'Back to Goal' : 'Previous Question'}
                    </button>
                </div>
                <button
                    type="button"
                    onClick={activeIndex === questions.length - 1 ? onComplete : onNextQuestion}
                    disabled={!hasValue}
                    className="signal-button-primary"
                >
                    {activeIndex === questions.length - 1 ? 'Continue to Contact' : 'Next Question'}
                </button>
            </div>
        </div>
    );
}
