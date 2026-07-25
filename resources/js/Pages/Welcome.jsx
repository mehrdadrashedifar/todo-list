import { Head, Link } from '@inertiajs/react';

export default function Welcome({ auth }) {
    return (
        <>
            <Head title="Welcome" />
            <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-primary-50 via-white to-primary-100">
                {/* Decorative background circles */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    <div className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-primary-200/30 blur-3xl" />
                    <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-primary-300/20 blur-3xl" />
                    <div className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-primary-100/40 blur-3xl" />
                </div>

                <div className="relative">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        {/* Header */}
                        <header className="flex items-center justify-between py-8">
                            <Link href="/" className="flex items-center gap-3">
                                <svg
                                    className="h-10 w-10 text-primary-500"
                                    viewBox="0 0 316 316"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M305.8 81.125C305.77 80.995 305.69 80.885 305.65 80.755C305.56 80.525 305.49 80.285 305.37 80.075C305.29 79.935 305.17 79.815 305.07 79.685C304.94 79.515 304.83 79.325 304.68 79.175C304.55 79.045 304.39 78.955 304.25 78.845C304.09 78.715 303.95 78.575 303.77 78.475L251.32 48.275C249.97 47.495 248.31 47.495 246.96 48.275L194.51 78.475C194.33 78.575 194.19 78.725 194.03 78.845C193.89 78.955 193.73 79.045 193.6 79.175C193.45 79.325 193.34 79.515 193.21 79.685C193.11 79.815 192.99 79.935 192.91 80.075C192.79 80.285 192.71 80.525 192.63 80.755C192.58 80.875 192.51 80.995 192.48 81.125C192.38 81.495 192.33 81.875 192.33 82.265V139.625L148.62 164.795V52.575C148.62 52.185 148.57 51.805 148.47 51.435C148.44 51.305 148.36 51.195 148.32 51.065C148.23 50.835 148.16 50.595 148.04 50.385C147.96 50.245 147.84 50.125 147.74 49.995C147.61 49.825 147.5 49.635 147.35 49.485C147.22 49.355 147.06 49.265 146.92 49.155C146.76 49.025 146.62 48.885 146.44 48.785L93.99 18.585C92.64 17.805 90.98 17.805 89.63 18.585L37.18 48.785C37 48.885 36.86 49.035 36.7 49.155C36.56 49.265 36.4 49.355 36.27 49.485C36.12 49.635 36.01 49.825 35.88 49.995C35.78 50.125 35.66 50.245 35.58 50.385C35.46 50.595 35.38 50.835 35.3 51.065C35.25 51.185 35.18 51.305 35.15 51.435C35.05 51.805 35 52.185 35 52.575V232.235C35 233.795 35.84 235.245 37.19 236.025L142.1 296.425C142.33 296.555 142.58 296.635 142.82 296.725C142.93 296.765 143.04 296.835 143.16 296.865C143.53 296.965 143.9 297.015 144.28 297.015C144.66 297.015 145.03 296.965 145.4 296.865C145.5 296.835 145.59 296.775 145.69 296.745C145.95 296.655 146.21 296.565 146.45 296.435L251.36 236.035C252.72 235.255 253.55 233.815 253.55 232.245V174.885L303.81 145.945C305.17 145.165 306 143.725 306 142.155V82.265C305.95 81.875 305.89 81.495 305.8 81.125ZM144.2 227.205L100.57 202.515L146.39 176.135L196.66 147.195L240.33 172.335L208.29 190.625L144.2 227.205ZM244.75 114.995V164.795L226.39 154.225L201.03 139.625V89.825L219.39 100.395L244.75 114.995Z"
                                        fill="currentColor"
                                    />
                                </svg>
                                <span className="text-xl font-bold text-gray-800">
                                    TaskFlow
                                </span>
                            </Link>

                            <nav className="flex items-center gap-4">
                                {auth.user ? (
                                    <Link
                                        href={route('dashboard')}
                                        className="rounded-xl bg-primary-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary-300/40 transition hover:bg-primary-600 hover:shadow-xl hover:shadow-primary-400/40 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                                    >
                                        Dashboard
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            href={route('login')}
                                            className="rounded-xl px-6 py-2.5 text-sm font-semibold text-primary-600 transition hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                                        >
                                            Log in
                                        </Link>
                                        <Link
                                            href={route('register')}
                                            className="rounded-xl bg-primary-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary-300/40 transition hover:bg-primary-600 hover:shadow-xl hover:shadow-primary-400/40 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                                        >
                                            Get Started
                                        </Link>
                                    </>
                                )}
                            </nav>
                        </header>

                        {/* Hero Section */}
                        <main className="py-16 lg:py-24">
                            <div className="mx-auto max-w-4xl text-center">
                                {/* Badge */}
                                <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-primary-100 px-4 py-2 text-sm font-medium text-primary-700">
                                    <span className="relative flex h-2 w-2">
                                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-400 opacity-75"></span>
                                        <span className="relative inline-flex h-2 w-2 rounded-full bg-primary-500"></span>
                                    </span>
                                    Stay organized, stay productive
                                </div>

                                {/* Heading */}
                                <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 sm:text-6xl lg:text-7xl">
                                    Organize your life
                                    <br />
                                    <span className="bg-gradient-to-r from-primary-500 to-primary-700 bg-clip-text text-transparent">
                                        one task at a time
                                    </span>
                                </h1>

                                {/* Subtitle */}
                                <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600 sm:text-xl">
                                    TaskFlow helps you manage your todos with a
                                    beautiful, intuitive interface. Track
                                    priorities, set deadlines, and crush your
                                    goals.
                                </p>

                                {/* CTA Buttons */}
                                <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                                    {auth.user ? (
                                        <Link
                                            href={route('todos.index')}
                                            className="inline-flex items-center gap-2 rounded-xl bg-primary-500 px-8 py-4 text-lg font-semibold text-white shadow-xl shadow-primary-300/50 transition hover:bg-primary-600 hover:shadow-2xl hover:shadow-primary-400/50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                                        >
                                            <svg
                                                className="h-5 w-5"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                strokeWidth="2"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M12 4.5v15m7.5-7.5h-15"
                                                />
                                            </svg>
                                            View My Todos
                                        </Link>
                                    ) : (
                                        <>
                                            <Link
                                                href={route('register')}
                                                className="inline-flex items-center gap-2 rounded-xl bg-primary-500 px-8 py-4 text-lg font-semibold text-white shadow-xl shadow-primary-300/50 transition hover:bg-primary-600 hover:shadow-2xl hover:shadow-primary-400/50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                                            >
                                                Start for Free
                                                <svg
                                                    className="h-5 w-5"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    strokeWidth="2"
                                                    stroke="currentColor"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                                                    />
                                                </svg>
                                            </Link>
                                            <Link
                                                href={route('login')}
                                                className="inline-flex items-center gap-2 rounded-xl border-2 border-primary-200 bg-white/50 px-8 py-4 text-lg font-semibold text-primary-700 backdrop-blur-sm transition hover:border-primary-300 hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                                            >
                                                I have an account
                                            </Link>
                                        </>
                                    )}
                                </div>
                            </div>

                            {/* Feature Cards */}
                            <div className="mx-auto mt-24 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {/* Card 1 */}
                                <div className="group relative overflow-hidden rounded-2xl border border-primary-100 bg-white/60 p-8 backdrop-blur-sm transition hover:border-primary-200 hover:shadow-lg hover:shadow-primary-100/30">
                                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-primary-600 transition group-hover:bg-primary-500 group-hover:text-white">
                                        <svg
                                            className="h-6 w-6"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            strokeWidth="1.5"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z"
                                            />
                                        </svg>
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-900">
                                        Smart Lists
                                    </h3>
                                    <p className="mt-2 text-sm text-gray-600">
                                        Organize tasks into categories with
                                        powerful filters and search to find
                                        anything instantly.
                                    </p>
                                </div>

                                {/* Card 2 */}
                                <div className="group relative overflow-hidden rounded-2xl border border-primary-100 bg-white/60 p-8 backdrop-blur-sm transition hover:border-primary-200 hover:shadow-lg hover:shadow-primary-100/30">
                                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-warning-100 text-warning-600 transition group-hover:bg-warning-500 group-hover:text-white">
                                        <svg
                                            className="h-6 w-6"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            strokeWidth="1.5"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                                            />
                                        </svg>
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-900">
                                        Priority Tracking
                                    </h3>
                                    <p className="mt-2 text-sm text-gray-600">
                                        Set priority levels to your tasks and
                                        always know what needs your attention
                                        first.
                                    </p>
                                </div>

                                {/* Card 3 */}
                                <div className="group relative overflow-hidden rounded-2xl border border-primary-100 bg-white/60 p-8 backdrop-blur-sm transition hover:border-primary-200 hover:shadow-lg hover:shadow-primary-100/30">
                                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-success-100 text-success-600 transition group-hover:bg-success-500 group-hover:text-white">
                                        <svg
                                            className="h-6 w-6"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            strokeWidth="1.5"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                            />
                                        </svg>
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-900">
                                        Progress Tracking
                                    </h3>
                                    <p className="mt-2 text-sm text-gray-600">
                                        Track your progress with different status
                                        levels and celebrate your completed tasks.
                                    </p>
                                </div>
                            </div>

                            {/* Social Proof / Stats */}
                            <div className="mx-auto mt-24 max-w-3xl">
                                <div className="grid grid-cols-3 gap-8 rounded-2xl border border-primary-100 bg-white/60 p-8 backdrop-blur-sm">
                                    <div className="text-center">
                                        <div className="text-3xl font-bold text-primary-600">
                                            100%
                                        </div>
                                        <div className="mt-1 text-sm text-gray-600">
                                            Free to Use
                                        </div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-3xl font-bold text-primary-600">
                                            ∞
                                        </div>
                                        <div className="mt-1 text-sm text-gray-600">
                                            Unlimited Tasks
                                        </div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-3xl font-bold text-primary-600">
                                            Fast
                                        </div>
                                        <div className="mt-1 text-sm text-gray-600">
                                            & Simple
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </main>

                        {/* Footer */}
                        <footer className="border-t border-primary-100 py-12 text-center">
                            <p className="text-sm text-gray-500">
                                Built with Laravel, Inertia, and Tailwind CSS
                            </p>
                        </footer>
                    </div>
                </div>
            </div>
        </>
    );
}
