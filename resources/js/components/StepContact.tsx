interface ContactValues {
    full_name: string;
    email: string;
    whatsapp: string;
    country: string;
    notes: string;
}

interface StepContactProps {
    values: ContactValues;
    errors: Partial<Record<keyof ContactValues, string>>;
    onChange: (field: keyof ContactValues, value: string) => void;
}

export function StepContact({ values, errors, onChange }: StepContactProps) {
    const fields: Array<{ key: keyof ContactValues; label: string; type?: string; required?: boolean; placeholder: string }> = [
        { key: 'full_name', label: 'Full Name', required: true, placeholder: 'Your full name' },
        { key: 'email', label: 'Email', type: 'email', required: true, placeholder: 'you@example.com' },
        { key: 'whatsapp', label: 'WhatsApp Number', required: true, placeholder: '+20 1x xxx xxxx' },
        { key: 'country', label: 'Country', required: true, placeholder: 'Egypt' },
    ];

    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.3em] text-sky-300">Step 4</p>
                <h2 className="text-2xl font-semibold text-white">Where should we send your next step?</h2>
                <p className="max-w-2xl text-sm text-slate-400">
                    WhatsApp is required so the Ivee Core team can follow up quickly with the best next action.
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                {fields.map((field) => (
                    <label key={field.key} className="space-y-2">
                        <span className="text-sm font-medium text-slate-200">
                            {field.label}
                            {field.required ? ' *' : ''}
                        </span>
                        <input
                            type={field.type ?? 'text'}
                            value={values[field.key]}
                            onChange={(event) => onChange(field.key, event.target.value)}
                            placeholder={field.placeholder}
                            className="signal-input"
                        />
                        {errors[field.key] ? <span className="text-xs text-rose-300">{errors[field.key]}</span> : null}
                    </label>
                ))}
            </div>

            <label className="block space-y-2">
                <span className="text-sm font-medium text-slate-200">Optional Message</span>
                <textarea
                    rows={5}
                    value={values.notes}
                    onChange={(event) => onChange('notes', event.target.value)}
                    placeholder="Anything useful we should know before reaching out?"
                    className="signal-input resize-none"
                />
                {errors.notes ? <span className="text-xs text-rose-300">{errors.notes}</span> : null}
            </label>
        </div>
    );
}
