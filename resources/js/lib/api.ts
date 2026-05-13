import axios from 'axios';
import type {
    AdminHiringApplication,
    AdminSignalSubmission,
    ApiEnvelope,
    HiringApplicationPayload,
    SignalOptionsData,
    SignalSubmissionPayload,
    SignalSubmissionResult,
} from './types';

const api = axios.create({
    baseURL: '/api',
    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
    },
});

export async function fetchSignalOptions(): Promise<SignalOptionsData> {
    const response = await api.get<ApiEnvelope<SignalOptionsData>>('/signal/options');
    return response.data.data;
}

export async function submitSignalAssessment(payload: SignalSubmissionPayload): Promise<SignalSubmissionResult> {
    const response = await api.post<ApiEnvelope<SignalSubmissionResult>>('/signal/submit', payload);
    return response.data.data;
}

export async function submitHiringApplication(payload: HiringApplicationPayload): Promise<void> {
    await api.post<ApiEnvelope<unknown>>('/apply/submit', payload);
}

export async function fetchSignalSubmissions(): Promise<AdminSignalSubmission[]> {
    const response = await api.get<ApiEnvelope<AdminSignalSubmission[]>>('/signal/submissions');
    return response.data.data;
}

export async function fetchHiringApplications(): Promise<AdminHiringApplication[]> {
    const response = await api.get<ApiEnvelope<AdminHiringApplication[]>>('/hiring-applications');
    return response.data.data;
}
