import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col items-center bg-gradient-to-br from-primary-50 via-white to-primary-100 pt-6 sm:justify-center sm:pt-0">
            <div>
                <Link href="/">
                    <ApplicationLogo className="h-20 w-20 fill-current text-primary-500" />
                </Link>
            </div>

            <div className="mt-6 w-full overflow-hidden rounded-2xl border border-primary-100 bg-white/80 px-6 py-4 shadow-lg shadow-primary-100/20 backdrop-blur-sm sm:max-w-md sm:p-8">
                {children}
            </div>
        </div>
    );
}
