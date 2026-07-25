export default function PriorityIndicator({ priority, className = '' }) {
    const priorityConfig = {
        low: {
            label: 'Low',
            dotColor: 'bg-slate-400',
            textColor: 'text-slate-600',
        },
        medium: {
            label: 'Medium',
            dotColor: 'bg-amber-400',
            textColor: 'text-amber-700',
        },
        high: {
            label: 'High',
            dotColor: 'bg-red-400',
            textColor: 'text-red-700',
        },
    };

    const config = priorityConfig[priority] || priorityConfig.low;

    return (
        <span className={`inline-flex items-center gap-1.5 ${className}`}>
            <span className={`h-2 w-2 rounded-full ${config.dotColor}`} />
            <span className={`text-sm font-medium ${config.textColor}`}>
                {config.label}
            </span>
        </span>
    );
}