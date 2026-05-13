import { startTransition, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchSignalOptions, submitSignalAssessment } from '../lib/api';
import { fallbackSignalOptions, signalStepLabels } from '../lib/formConfig';
import type { AnswerValue, SignalOptionsData } from '../lib/types';
import { ProgressIndicator } from './ProgressIndicator';
import { StepContact } from './StepContact';
import { StepDynamicQuestions } from './StepDynamicQuestions';
import { StepGoal } from './StepGoal';
import { StepIdentity } from './StepIdentity';

interface ContactState {
    full_name: string;
    email: string;
    whatsapp: string;
    country: string;
    notes: string;
}

type ContactErrors = Partial<Record<keyof ContactState, string>>;

const initialContactState: ContactState = {
    full_name: '',
    email: '',
    whatsapp: '',
    country: '',
    notes: '',
};

export function SignalForm() {
    const navigate = useNavigate();
    const [options, setOptions] = useState<SignalOptionsData>(fallbackSignalOptions);
    const [isLoadingOptions, setIsLoadingOptions] = useState(true);
    const [optionsError, setOptionsError] = useState('');
    const [currentStep, setCurrentStep] = useState(0);
    const [dynamicQuestionIndex, setDynamicQuestionIndex] = useState(0);
    const [userType, setUserType] = useState('');
    const [goal, setGoal] = useState('');
    const [path, setPath] = useState<string | null>(null);
    const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});
    const [contact, setContact] = useState<ContactState>(initialContactState);
    const [contactErrors, setContactErrors] = useState<ContactErrors>({});
    const [submitError, setSubmitError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        let active = true;

        const loadOptions = async () => {
            setIsLoadingOptions(true);

            try {
                const response = await fetchSignalOptions();
                if (active) {
                    setOptions(response);
                }
            } catch (error) {
                if (active) {
                    setOptionsError('Using the local signal map for now because the live options feed was unavailable.');
                }
            } finally {
                if (active) {
                    setIsLoadingOptions(false);
                }
            }
        };

        loadOptions();

        return () => {
            active = false;
        };
    }, []);

    const dynamicQuestions = useMemo(() => {
        if (!path) {
            return [];
        }

        return options.paths[path]?.questions ?? [];
    }, [options.paths, path]);

    const pathLabel = path ? options.paths[path]?.label : undefined;

    const canGoNext =
        (currentStep === 0 && Boolean(userType)) ||
        (currentStep === 1 && Boolean(goal)) ||
        currentStep >= 2;

    const handleSelectUserType = (value: string) => {
        setUserType(value);
        setGoal('');
        setAnswers({});
        setDynamicQuestionIndex(0);
        setPath(options.user_type_to_path[value] ?? null);
        setCurrentStep(0);
    };

    const handleSelectGoal = (value: string) => {
        setGoal(value);
    };

    const handleAnswerChange = (key: string, value: AnswerValue) => {
        setAnswers((current) => ({ ...current, [key]: value }));
    };

    const handleContactChange = (field: keyof ContactState, value: string) => {
        setContact((current) => ({ ...current, [field]: value }));
        setContactErrors((current) => ({ ...current, [field]: undefined }));
    };

    const validateContact = () => {
        const nextErrors: ContactErrors = {};

        if (!contact.full_name.trim()) nextErrors.full_name = 'Full name is required.';
        if (!contact.email.trim()) nextErrors.email = 'Email is required.';
        if (!contact.whatsapp.trim()) nextErrors.whatsapp = 'WhatsApp is required.';
        if (!contact.country.trim()) nextErrors.country = 'Country is required.';

        setContactErrors(nextErrors);

        return Object.keys(nextErrors).length === 0;
    };

    const handleSubmit = async () => {
        if (!validateContact()) {
            return;
        }

        setIsSubmitting(true);
        setSubmitError('');

        try {
            const result = await submitSignalAssessment({
                ...contact,
                user_type: userType,
                goal,
                path,
                answers,
                source_page: '/signal',
                notes: contact.notes.trim() || undefined,
            });

            sessionStorage.setItem(
                'ivee_signal_result',
                JSON.stringify({
                    ...result,
                    full_name: contact.full_name,
                    goal,
                })
            );

            startTransition(() => {
                navigate('/thanks');
            });
        } catch (error) {
            setSubmitError('We could not submit the assessment right now. Please try again in a moment.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="glass-card p-6 sm:p-8">
                <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                        <div className="space-y-3">
                            <p className="text-xs uppercase tracking-[0.3em] text-sky-300">Ivee Core Signal Assessment</p>
                            <h1 className="max-w-3xl text-4xl font-semibold text-white sm:text-5xl">
                                Premium intake logic for hiring, recruiting, startup systems, and talent flow.
                            </h1>
                            <p className="max-w-2xl text-sm text-slate-400 sm:text-base">
                                This smart logic form scores intent, fit, urgency, readiness, and collaboration potential before routing the user to the correct next action.
                            </p>
                        </div>
                        <div className="glass-panel px-4 py-3 text-sm text-slate-300">
                            <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Stack</p>
                            <p className="mt-2">Laravel API + React UI + MySQL-ready models</p>
                        </div>
                    </div>

                    <ProgressIndicator steps={signalStepLabels} currentStep={currentStep} />
                </div>
            </div>

            {optionsError ? (
                <div className="rounded-2xl border border-amber-400/20 bg-amber-400/10 px-4 py-3 text-sm text-amber-100">
                    {optionsError}
                </div>
            ) : null}

            <div className="glass-card p-6 sm:p-8">
                {currentStep === 0 ? (
                    <StepIdentity options={options.identity_options} value={userType} onSelect={handleSelectUserType} />
                ) : null}

                {currentStep === 1 ? <StepGoal options={options.goal_options} value={goal} onSelect={handleSelectGoal} /> : null}

                {currentStep === 2 ? (
                    <StepDynamicQuestions
                        pathLabel={pathLabel}
                        questions={dynamicQuestions}
                        answers={answers}
                        activeIndex={dynamicQuestionIndex}
                        onAnswerChange={handleAnswerChange}
                        onPreviousQuestion={() => setDynamicQuestionIndex((current) => Math.max(0, current - 1))}
                        onNextQuestion={() => setDynamicQuestionIndex((current) => Math.min(dynamicQuestions.length - 1, current + 1))}
                        onBackToGoal={() => {
                            setDynamicQuestionIndex(0);
                            setCurrentStep(1);
                        }}
                        onComplete={() => setCurrentStep(3)}
                    />
                ) : null}

                {currentStep === 3 ? (
                    <StepContact values={contact} errors={contactErrors} onChange={handleContactChange} />
                ) : null}

                {currentStep !== 2 ? (
                    <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                        <button
                            type="button"
                            onClick={() => {
                                if (currentStep === 0) {
                                    return;
                                }

                                if (currentStep === 3) {
                                    setCurrentStep(dynamicQuestions.length ? 2 : 1);
                                    return;
                                }

                                setCurrentStep((value) => Math.max(0, value - 1));
                            }}
                            disabled={currentStep === 0}
                            className="signal-button-secondary"
                        >
                            Back
                        </button>

                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                            {submitError ? <span className="text-sm text-rose-300">{submitError}</span> : null}

                            {currentStep < 3 ? (
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (currentStep === 1 && dynamicQuestions.length === 0) {
                                            setCurrentStep(3);
                                            return;
                                        }

                                        if (currentStep === 1) {
                                            setDynamicQuestionIndex(0);
                                        }

                                        setCurrentStep((value) => Math.min(3, value + 1));
                                    }}
                                    disabled={!canGoNext || isLoadingOptions}
                                    className="signal-button-primary"
                                >
                                    {isLoadingOptions ? 'Loading...' : 'Next'}
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    onClick={handleSubmit}
                                    disabled={isSubmitting}
                                    className="signal-button-primary"
                                >
                                    {isSubmitting ? 'Submitting...' : 'Submit Signal Assessment'}
                                </button>
                            )}
                        </div>
                    </div>
                ) : null}
            </div>
        </div>
    );
}
