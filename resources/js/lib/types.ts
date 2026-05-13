export type AnswerValue = string | string[];

export interface SignalQuestion {
    key: string;
    label: string;
    options: string[];
    allows_multiple?: boolean;
}

export interface SignalPathConfig {
    label: string;
    matches: string[];
    questions: SignalQuestion[];
}

export interface SignalOptionsData {
    identity_options: string[];
    goal_options: string[];
    paths: Record<string, SignalPathConfig>;
    user_type_to_path: Record<string, string>;
}

export interface ScoreDimensions {
    clarity: number;
    urgency: number;
    budget_fit: number;
    execution_readiness: number;
    ivee_match_potential: number;
    collaboration_potential: number;
}

export interface SignalSubmissionPayload {
    full_name: string;
    email: string;
    whatsapp: string;
    country: string;
    user_type: string;
    goal: string;
    path?: string | null;
    answers: Record<string, AnswerValue>;
    source_page?: string;
    notes?: string;
}

export interface SignalSubmissionResult {
    id: number;
    score: number;
    rank: string;
    user_type: string;
    lead_tag: string;
    recommended_action: string;
    cta_type: string;
    cta_url: string | null;
    whatsapp_url: string | null;
    dimensions: ScoreDimensions;
    path?: string | null;
}

export interface StoredSignalResult extends SignalSubmissionResult {
    full_name?: string;
    goal?: string;
}

export interface HiringApplicationPayload {
    full_name: string;
    email: string;
    whatsapp: string;
    country: string;
    role_applied: string;
    experience_level: string;
    languages: string[];
    availability: string;
    expected_salary?: string;
    voice_sample_url?: string;
    cv_url?: string;
    notes?: string;
}

export interface AdminSignalSubmission {
    id: number;
    full_name: string;
    email: string;
    whatsapp: string;
    country: string;
    user_type: string;
    goal: string;
    score: number;
    rank: string;
    lead_tag: string;
    recommended_action: string;
    cta_type: string;
    created_at: string;
}

export interface AdminHiringApplication {
    id: number;
    full_name: string;
    email: string;
    whatsapp: string;
    country: string;
    role_applied: string;
    experience_level: string;
    availability: string;
    expected_salary?: string | null;
    status: string;
    created_at: string;
}

export interface ApiEnvelope<T> {
    success: boolean;
    message?: string;
    data: T;
}
