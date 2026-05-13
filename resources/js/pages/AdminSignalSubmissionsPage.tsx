import { useEffect, useState } from 'react';
import { fetchSignalSubmissions } from '../lib/api';
import type { AdminSignalSubmission } from '../lib/types';

export function AdminSignalSubmissionsPage() {
    const [rows, setRows] = useState<AdminSignalSubmission[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let active = true;

        const load = async () => {
            try {
                const response = await fetchSignalSubmissions();
                if (active) {
                    setRows(response);
                }
            } catch (loadError) {
                if (active) {
                    setError('We could not load signal submissions.');
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        load();

        return () => {
            active = false;
        };
    }, []);

    return (
        <div className="glass-card overflow-hidden p-6 sm:p-8">
            <div className="mb-6 space-y-2">
                <p className="text-xs uppercase tracking-[0.3em] text-sky-300">Admin View</p>
                <h1 className="text-3xl font-semibold text-white">Signal submissions</h1>
                <p className="text-sm text-slate-400">
                    TODO: secure this page with authentication before going live.
                </p>
            </div>

            {loading ? <p className="text-sm text-slate-400">Loading submissions...</p> : null}
            {error ? <p className="text-sm text-rose-300">{error}</p> : null}

            {!loading && !error ? <ResponsiveSubmissionTable rows={rows} /> : null}
        </div>
    );
}

function ResponsiveSubmissionTable({ rows }: { rows: AdminSignalSubmission[] }) {
    return (
        <>
            <div className="hidden overflow-x-auto lg:block">
                <table className="min-w-full text-left text-sm text-slate-300">
                    <thead className="text-xs uppercase tracking-[0.24em] text-slate-500">
                        <tr>
                            <th className="px-4 py-3">Full Name</th>
                            <th className="px-4 py-3">Email</th>
                            <th className="px-4 py-3">WhatsApp</th>
                            <th className="px-4 py-3">User Type</th>
                            <th className="px-4 py-3">Score</th>
                            <th className="px-4 py-3">Rank</th>
                            <th className="px-4 py-3">Lead Tag</th>
                            <th className="px-4 py-3">Action</th>
                            <th className="px-4 py-3">Created</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row) => (
                            <tr key={row.id} className="border-t border-white/8">
                                <td className="px-4 py-4">{row.full_name}</td>
                                <td className="px-4 py-4">{row.email}</td>
                                <td className="px-4 py-4">{row.whatsapp}</td>
                                <td className="px-4 py-4">{row.user_type}</td>
                                <td className="px-4 py-4">{row.score}</td>
                                <td className="px-4 py-4">{row.rank}</td>
                                <td className="px-4 py-4">{row.lead_tag}</td>
                                <td className="px-4 py-4">{row.recommended_action}</td>
                                <td className="px-4 py-4">{new Date(row.created_at).toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="grid gap-4 lg:hidden">
                {rows.map((row) => (
                    <div key={row.id} className="glass-panel p-4">
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <p className="font-semibold text-white">{row.full_name}</p>
                                <p className="text-sm text-slate-400">{row.email}</p>
                            </div>
                            <span className="rounded-full border border-sky-300/20 bg-sky-400/10 px-3 py-1 text-xs text-sky-100">
                                {row.score}
                            </span>
                        </div>
                        <div className="mt-4 grid gap-2 text-sm text-slate-300">
                            <p>{row.whatsapp}</p>
                            <p>{row.user_type}</p>
                            <p>{row.rank}</p>
                            <p>{row.lead_tag}</p>
                            <p>{row.recommended_action}</p>
                            <p className="text-slate-500">{new Date(row.created_at).toLocaleString()}</p>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}
