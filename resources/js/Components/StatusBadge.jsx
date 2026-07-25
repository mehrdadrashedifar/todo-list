export default function StatusBadge({ status, className = '' }) {
    const statusConfig = {
        pending: {
            label: 'Pending',
            classes: 'bg-amber-100 text-amber-700',
        },
        in_progress: {
            label: 'In Progress',
            classes: 'bg-blue-100 text-blue-700',
        },
        completed: {
            label: 'Completed',
            classes: 'bg-emerald-100 text-emerald-700',
        },
        cancelled: {
            label: 'Cancelled',
            classes: 'bg-rose-100 text-rose-700',
        },
    };

    const config = statusConfig[status] || statusConfig.pending;

    return (
        <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${config.classes} ${className}`}
        >
            {config.label}
        </span>
    );
}