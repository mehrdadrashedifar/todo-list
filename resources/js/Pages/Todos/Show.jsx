import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import StatusBadge from '@/Components/StatusBadge';
import PriorityIndicator from '@/Components/PriorityIndicator';
import SecondaryButton from '@/Components/SecondaryButton';
import DangerButton from '@/Components/DangerButton';
import ConfirmModal from '@/Components/ConfirmModal';

export default function Show({ todo }) {
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    const formatDate = (dateString) => {
        if (!dateString) return 'Not set';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const handleDelete = () => {
        router.delete(route('todos.destroy', todo.id));
        setShowDeleteModal(false);
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-gray-900">
                        Todo Details
                    </h2>
                    <div className="flex items-center gap-3">
                        <Link href={route('todos.edit', todo.id)}>
                            <SecondaryButton>Edit</SecondaryButton>
                        </Link>
                        <DangerButton onClick={() => setShowDeleteModal(true)}>
                            Delete
                        </DangerButton>
                    </div>
                </div>
            }
        >
            <Head title="Todo Details" />

            <div className="py-8">
                <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h1 className="text-2xl font-bold text-gray-900 mb-4">
                            {todo.title}
                        </h1>

                        <div className="flex items-center gap-3 mb-6">
                            <StatusBadge status={todo.status} />
                            <PriorityIndicator priority={todo.priority} />
                        </div>

                        {todo.description && (
                            <div className="mb-6">
                                <h3 className="text-sm font-medium text-gray-500 mb-2">
                                    Description
                                </h3>
                                <p className="text-gray-700 whitespace-pre-line">
                                    {todo.description}
                                </p>
                            </div>
                        )}

                        <div className="border-t border-gray-100 pt-6">
                            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <dt className="text-sm font-medium text-gray-500">
                                        Due Date
                                    </dt>
                                    <dd className="mt-1 text-sm text-gray-900">
                                        {todo.due_at
                                            ? formatDate(todo.due_at)
                                            : 'No due date'}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm font-medium text-gray-500">
                                        Completed
                                    </dt>
                                    <dd className="mt-1 text-sm text-gray-900">
                                        {todo.completed_at
                                            ? formatDate(todo.completed_at)
                                            : 'Not completed'}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm font-medium text-gray-500">
                                        Created
                                    </dt>
                                    <dd className="mt-1 text-sm text-gray-900">
                                        {formatDate(todo.created_at)}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm font-medium text-gray-500">
                                        Last Updated
                                    </dt>
                                    <dd className="mt-1 text-sm text-gray-900">
                                        {formatDate(todo.updated_at)}
                                    </dd>
                                </div>
                            </dl>
                        </div>

                        <div className="border-t border-gray-100 pt-6 mt-6">
                            <Link
                                href={route('todos.index')}
                                className="text-sm font-medium text-primary-600 hover:text-primary-700"
                            >
                                &larr; Back to Todos
                            </Link>
                        </div>
                    </div>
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
        </AuthenticatedLayout>
    );
}