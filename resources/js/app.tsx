import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import './bootstrap';
import { ApplyPage } from './pages/ApplyPage';
import { AdminHiringApplicationsPage } from './pages/AdminHiringApplicationsPage';
import { AdminSignalSubmissionsPage } from './pages/AdminSignalSubmissionsPage';
import { SignalPage } from './pages/SignalPage';
import { ThanksPage } from './pages/ThanksPage';

function AppShell() {
    const location = useLocation();

    const nav = [
        { to: '/signal', label: 'Signal' },
        { to: '/apply', label: 'Apply' },
        { to: '/thanks', label: 'Thanks' },
        { to: '/admin/signal-submissions', label: 'Signal Admin' },
        { to: '/admin/hiring-applications', label: 'Hiring Admin' },
    ];

    return (
        <div className="ivee-shell">
            <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
                <header className="glass-card mb-6 px-5 py-4">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <Link to="/signal" className="text-xl font-semibold text-white">
                                Ivee Core
                            </Link>
                            <p className="mt-1 text-sm text-slate-400">
                                Human Operating System for recruitment, trust-based hiring, startup systems, and guidance.
                            </p>
                        </div>
                        <nav className="flex flex-wrap gap-2">
                            {nav.map((item) => {
                                const isActive = location.pathname === item.to;

                                return (
                                    <Link
                                        key={item.to}
                                        to={item.to}
                                        className={`rounded-full px-4 py-2 text-sm transition ${
                                            isActive
                                                ? 'bg-sky-400/15 text-sky-100 shadow-[0_0_0_1px_rgba(125,211,252,0.18)]'
                                                : 'text-slate-400 hover:bg-white/6 hover:text-white'
                                        }`}
                                    >
                                        {item.label}
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>
                </header>

                <main className="flex-1 pb-10">
                    <Routes>
                        <Route path="/" element={<Navigate to="/signal" replace />} />
                        <Route path="/signal" element={<SignalPage />} />
                        <Route path="/apply" element={<ApplyPage />} />
                        <Route path="/thanks" element={<ThanksPage />} />
                        <Route path="/admin/signal-submissions" element={<AdminSignalSubmissionsPage />} />
                        <Route path="/admin/hiring-applications" element={<AdminHiringApplicationsPage />} />
                    </Routes>
                </main>
            </div>
        </div>
    );
}

const rootElement = document.getElementById('app');

if (rootElement) {
    ReactDOM.createRoot(rootElement).render(
        <React.StrictMode>
            <BrowserRouter>
                <AppShell />
            </BrowserRouter>
        </React.StrictMode>
    );
}
