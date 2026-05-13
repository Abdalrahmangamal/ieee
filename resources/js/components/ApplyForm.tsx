import type { FormEvent } from 'react';
import { useMemo, useState } from 'react';
import { submitHiringApplication } from '../lib/api';
import type { HiringApplicationPayload } from '../lib/types';

const languageOptions = ['Arabic', 'English', 'French', 'German', 'Other'];
const roleOptions = ['Caller', 'Customer Support', 'Sales / Cold Caller', 'Virtual Assistant', 'Recruiter', 'Developer', 'Marketing', 'Other'];
const experienceOptions = ['No experience', 'Entry', 'Mid', 'Senior'];
const availabilityOptions = ['Full-time', 'Part-time', 'Freelance', 'Daily gigs', 'Remote only'];

type FormErrors = Partial<Record<keyof HiringApplicationPayload, string>>;

const initialState: HiringApplicationPayload = {
    full_name: '',
    email: '',
    whatsapp: '',
    country: '',
    role_applied: '',
    experience_level: '',
    languages: [],
    availability: '',
    expected_salary: '',
    voice_sample_url: '',
    cv_url: '',
    notes: '',
};

export function ApplyForm() {
    const [form, setForm] = useState<HiringApplicationPayload>(initialState);
    const [errors, setErrors] = useState<FormErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);
    const [submitError, setSubmitError] = useState('');

    const canSubmit = useMemo(
        () =>
            Boolean(
                form.full_name &&
                form.email &&
                form.whatsapp &&
                form.country &&
                form.role_applied &&
                form.experience_level &&
                form.languages.length &&
                form.availability
            ),
        [form]
    );

    const toggleLanguage = (language: string) => {
        setForm((current) => ({
            ...current,
            languages: current.languages.includes(language)
                ? current.languages.filter((item) => item !== language)
                : [...current.languages, language],
        }));
    };

    const handleChange = (field: keyof HiringApplicationPayload, value: string) => {
        setForm((current) => ({ ...current, [field]: value }));
        setErrors((current) => ({ ...current, [field]: undefined }));
    };

    const validate = () => {
        const nextErrors: FormErrors = {};

        if (!form.full_name.trim()) nextErrors.full_name = 'Full name is required.';
        if (!form.email.trim()) nextErrors.email = 'Email is required.';
        if (!form.whatsapp.trim()) nextErrors.whatsapp = 'WhatsApp is required.';
        if (!form.country.trim()) nextErrors.country = 'Country is required.';
        if (!form.role_applied.trim()) nextErrors.role_applied = 'Role is required.';
        if (!form.experience_level.trim()) nextErrors.experience_level = 'Experience level is required.';
        if (!form.languages.length) nextErrors.languages = 'Choose at least one language.';
        if (!form.availability.trim()) nextErrors.availability = 'Availability is required.';

        setErrors(nextErrors);

        return Object.keys(nextErrors).length === 0;
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!validate()) {
            return;
        }

        setIsSubmitting(true);
        setSubmitError('');

        try {
            await submitHiringApplication({
                ...form,
                expected_salary: form.expected_salary?.trim() || undefined,
                voice_sample_url: form.voice_sample_url?.trim() || undefined,
                cv_url: form.cv_url?.trim() || undefined,
                notes: form.notes?.trim() || undefined,
            });
            setSuccess(true);
            setForm(initialState);
            setErrors({});
        } catch (error) {
            setSubmitError('We could not submit your hiring application right now. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (success) {
        return (
            <div className="glass-card p-8">
                <p className="text-xs uppercase tracking-[0.3em] text-emerald-300">Application Received</p>
                <h2 className="mt-3 text-3xl font-semibold text-white">You are in the Ivee Core talent queue.</h2>
                <p className="mt-3 max-w-2xl text-sm text-slate-300">
                    We saved your application and the team can now review your profile, language stack, and role fit.
                </p>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="glass-card space-y-6 p-6 sm:p-8">
            <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.3em] text-sky-300">Talent Application</p>
                <h1 className="text-3xl font-semibold text-white">Apply to work with Ivee Core</h1>
                <p className="max-w-2xl text-sm text-slate-400">
                    This is the direct hiring application for candidates and freelancers who are ready to be reviewed by the team.
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <Field label="Full Name *" value={form.full_name} onChange={(value) => handleChange('full_name', value)} error={errors.full_name} placeholder="Your full name" />
                <Field label="Email *" type="email" value={form.email} onChange={(value) => handleChange('email', value)} error={errors.email} placeholder="you@example.com" />
                <Field label="WhatsApp *" value={form.whatsapp} onChange={(value) => handleChange('whatsapp', value)} error={errors.whatsapp} placeholder="+20 1x xxx xxxx" />
                <Field label="Country *" value={form.country} onChange={(value) => handleChange('country', value)} error={errors.country} placeholder="Egypt" />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <SelectField label="Role Applied *" value={form.role_applied} onChange={(value) => handleChange('role_applied', value)} options={roleOptions} error={errors.role_applied} />
                <SelectField label="Experience Level *" value={form.experience_level} onChange={(value) => handleChange('experience_level', value)} options={experienceOptions} error={errors.experience_level} />
                <SelectField label="Availability *" value={form.availability} onChange={(value) => handleChange('availability', value)} options={availabilityOptions} error={errors.availability} />
                <Field label="Expected Salary" value={form.expected_salary ?? ''} onChange={(value) => handleChange('expected_salary', value)} placeholder="10,000-20,000 EGP" />
            </div>

            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-200">Languages *</span>
                    {errors.languages ? <span className="text-xs text-rose-300">{errors.languages}</span> : null}
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {languageOptions.map((language) => (
                        <button
                            key={language}
                            type="button"
                            onClick={() => toggleLanguage(language)}
                            className={`signal-option ${form.languages.includes(language) ? 'signal-option-active' : ''}`}
                        >
                            <span>{language}</span>
                            <span className="text-xs uppercase tracking-[0.28em] text-slate-500">Toggle</span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <Field label="Voice Sample URL" type="url" value={form.voice_sample_url ?? ''} onChange={(value) => handleChange('voice_sample_url', value)} placeholder="https://..." />
                <Field label="CV URL" type="url" value={form.cv_url ?? ''} onChange={(value) => handleChange('cv_url', value)} placeholder="https://..." />
            </div>

            <label className="block space-y-2">
                <span className="text-sm font-medium text-slate-200">Notes</span>
                <textarea
                    rows={4}
                    value={form.notes ?? ''}
                    onChange={(event) => handleChange('notes', event.target.value)}
                    placeholder="Share extra context, links, or portfolio details."
                    className="signal-input resize-none"
                />
            </label>

            {submitError ? <div className="rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-100">{submitError}</div> : null}

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-slate-500">Your data is stored in the Ivee Core hiring application pipeline.</p>
                <button type="submit" disabled={!canSubmit || isSubmitting} className="signal-button-primary">
                    {isSubmitting ? 'Submitting...' : 'Submit Application'}
                </button>
            </div>
        </form>
    );
}

interface FieldProps {
    label: string;
    value: string;
    placeholder: string;
    onChange: (value: string) => void;
    error?: string;
    type?: string;
}

function Field({ label, value, placeholder, onChange, error, type = 'text' }: FieldProps) {
    return (
        <label className="space-y-2">
            <span className="text-sm font-medium text-slate-200">{label}</span>
            <input
                type={type}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                className="signal-input"
            />
            {error ? <span className="text-xs text-rose-300">{error}</span> : null}
        </label>
    );
}

interface SelectFieldProps {
    label: string;
    value: string;
    options: string[];
    onChange: (value: string) => void;
    error?: string;
}

function SelectField({ label, value, options, onChange, error }: SelectFieldProps) {
    return (
        <label className="space-y-2">
            <span className="text-sm font-medium text-slate-200">{label}</span>
            <select value={value} onChange={(event) => onChange(event.target.value)} className="signal-input">
                <option value="">Select an option</option>
                {options.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>
            {error ? <span className="text-xs text-rose-300">{error}</span> : null}
        </label>
    );
}
