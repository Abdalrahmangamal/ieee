interface WhatsAppCTAProps {
    url: string;
}

export function WhatsAppCTA({ url }: WhatsAppCTAProps) {
    return (
        <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="signal-button-secondary w-full sm:w-auto"
        >
            Continue on WhatsApp
        </a>
    );
}
