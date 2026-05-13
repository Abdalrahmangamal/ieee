interface CalendlyEmbedProps {
    url: string;
    title: string;
}

export function CalendlyEmbed({ url, title }: CalendlyEmbedProps) {
    return (
        <div className="glass-card overflow-hidden p-3">
            <div className="mb-3 px-3 pt-3">
                <p className="text-xs uppercase tracking-[0.3em] text-sky-300">Instant Booking</p>
                <h3 className="mt-2 text-lg font-semibold text-white">{title}</h3>
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/10">
                <iframe
                    src={url}
                    title={title}
                    className="min-h-[680px] w-full bg-white"
                />
            </div>
        </div>
    );
}
