import { useEffect, useState } from 'react';
import { fetchHiringApplications } from '../lib/api';
import type { AdminHiringApplication } from '../lib/types';

export function AdminHiringApplicationsPage() {
    const [rows, setRows] = useState<AdminHiringApplication[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let active = true;

        const load = async () => {
            try {
                const response = await fetchHiringApplications();
                if (active) {
                    setRows(response);
                }
            } catch (loadError) {
                if (active) {
                    setError('We could not load hiring applications.');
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
                <h1 className="text-3xl font-semibold text-white">Hiring applications</h1>
                <p className="text-sm text-slate-400">
                    TODO: secure this page with authentication before going live.
                </p>
            </div>

            {loading ? <p className="text-sm text-slate-400">Loading applications...</p> : null}
            {error ? <p className="text-sm text-rose-300">{error}</p> : null}

            {!loading && !error ? <ResponsiveApplicationsTable rows={rows} /> : null}
        </div>
    );
}

function ResponsiveApplicationsTable({ rows }: { rows: AdminHiringApplication[] }) {
    return (
        <>
            <div className="hidden overflow-x-auto lg:block">
                <table className="min-w-full text-left text-sm text-slate-300">
                    <thead className="text-xs uppercase tracking-[0.24em] text-slate-500">
                        <tr>
                            <th className="px-4 py-3">Full Name</th>
                            <th className="px-4 py-3">Email</th>
                            <th className="px-4 py-3">WhatsApp</th>
                            <th className="px-4 py-3">Role</th>
                            <th className="px-4 py-3">Experience</th>
                            <th className="px-4 py-3">Availability</th>
                            <th className="px-4 py-3">Expected Salary</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3">Created</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row) => (
                            <tr key={row.id} className="border-t border-white/8">
                                <td className="px-4 py-4">{row.full_name}</td>
                                <td className="px-4 py-4">{row.email}</td>
                                <td className="px-4 py-4">{row.whatsapp}</td>
                                <td className="px-4 py-4">{row.role_applied}</td>
                                <td className="px-4 py-4">{row.experience_level}</td>
                                <td className="px-4 py-4">{row.availability}</td>
                                <td className="px-4 py-4">{row.expected_salary ?? '-'}</td>
                                <td className="px-4 py-4">{row.status}</td>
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
                            <span className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-100">
                                {row.status}
                            </span>
                        </div>
                        <div className="mt-4 grid gap-2 text-sm text-slate-300">
                            <p>{row.whatsapp}</p>
                            <p>{row.role_applied}</p>
                            <p>{row.experience_level}</p>
                            <p>{row.availability}</p>
                            <p>{row.expected_salary ?? '-'}</p>
                            <p className="text-slate-500">{new Date(row.created_at).toLocaleString()}</p>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}
