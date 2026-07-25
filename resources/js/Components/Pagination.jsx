import { Link } from '@inertiajs/react';

export default function Pagination({ paginator, className = '' }) {
    if (!paginator || paginator.last_page <= 1) {
        return null;
    }

    const { current_page, last_page, links } = paginator;

    return (
        <nav className={`flex items-center justify-between ${className}`}>
            <div className="flex flex-1 items-center justify-between">
                <div>
                    <p className="text-sm text-gray-700">
                        Showing{' '}
                        <span className="font-medium">
                            {(current_page - 1) * paginator.per_page + 1}
                        </span>{' '}
                        to{' '}
                        <span className="font-medium">
                            {Math.min(
                                current_page * paginator.per_page,
                                paginator.total,
                            )}
                        </span>{' '}
                        of{' '}
                        <span className="font-medium">{paginator.total}</span>{' '}
                        results
                    </p>
                </div>
                <div className="flex gap-1">
                    {links.map((link, index) => {
                        if (link.url === null) {
                            return (
                                <span
                                    key={index}
                                    className="px-3 py-2 text-sm font-medium text-gray-300 cursor-not-allowed"
                                    dangerouslySetInnerHTML={{
                                        __html: link.label,
                                    }}
                                />
                            );
                        }

                        return (
                            <Link
                                key={index}
                                href={link.url}
                                className={`px-3 py-2 text-sm font-medium rounded-md ${
                                    link.active
                                        ? 'bg-primary-500 text-white'
                                        : 'text-gray-700 hover:bg-gray-50'
                                }`}
                                dangerouslySetInnerHTML={{
                                    __html: link.label,
                                }}
                            />
                        );
                    })}
                </div>
            </div>
        </nav>
    );
}