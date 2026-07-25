import { Link, router } from '@inertiajs/react';
import { useState } from 'react';
import StatusBadge from './StatusBadge';
import PriorityIndicator from './PriorityIndicator';
import ConfirmModal from './ConfirmModal';

export default function TodoCard({ todo }) {
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    const formatDate = (dateString) => {
        if (!dateString) return null;
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
        });
    };

    const handleDelete = () => {
        router.delete(route('todos.destroy', todo.id));
        setShowDeleteModal(false);
    };

    return (
        <>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 hover:shadow-md transition-shadow duration-200">
                <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                        <Link
                            href={route('todos.show', todo.id)}
                            className="text-sm font-semibold text-gray-900 hover:text-primary-600 transition-colors line-clamp-2"
                        >
                            {todo.title}
                        </Link>
                        {todo.description && (
                            <p className="mt-1 text-xs text-gray-500 line-clamp-2">
                                {todo.description}
                            </p>
                        )}
                    </div>
                </div>

                <div className="mt-3 flex items-center gap-2 flex-wrap">
                    <StatusBadge status={todo.status} />
                    <PriorityIndicator priority={todo.priority} />
                    {todo.due_at && (
                        <span className="text-xs text-gray-500">
                            Due {formatDate(todo.due_at)}
                        </span>
                    )}
                </div>

                <div className="mt-3 flex items-center gap-2">
                    <Link
                        href={route('todos.edit', todo.id)}
                        className="text-xs font-medium text-primary-600 hover:text-primary-700"
                    >
                        Edit
                    </Link>
                    <span className="text-gray-300">·</span>
                    <button
                        onClick={() => setShowDeleteModal(true)}
                        className="text-xs font-medium text-danger-600 hover:text-danger-700"
                    >
                        Delete
                    </button>
                </div>
            </div>

            <ConfirmModal
                show={showDeleteModal}
                onClose={() => setShowDeleteModal(false)}
                onConfirm={handleDelete}
                title="Delete Todo"
                message="Are you sure you want to delete this todo? This action cannot be undone."
                confirmText="Delete"
            />
        </>
    );
}