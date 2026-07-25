import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState, useEffect, useRef } from 'react';
import FlashMessage from '@/Components/FlashMessage';
import TodoCard from '@/Components/TodoCard';
import Pagination from '@/Components/Pagination';
import EmptyState from '@/Components/EmptyState';
import SelectInput from '@/Components/SelectInput';
import PrimaryButton from '@/Components/PrimaryButton';

export default function Index({ todos, filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const [status, setStatus] = useState(filters.status || 'all');
    const [priority, setPriority] = useState(filters.priority || 'all');
    const timeoutRef = useRef(null);

    const statusOptions = [
        { value: 'all', label: 'All Statuses' },
        { value: 'pending', label: 'Pending' },
        { value: 'in_progress', label: 'In Progress' },
        { value: 'completed', label: 'Completed' },
        { value: 'cancelled', label: 'Cancelled' },
    ];

    const priorityOptions = [
        { value: 'all', label: 'All Priorities' },
        { value: 'low', label: 'Low' },
        { value: 'medium', label: 'Medium' },
        { value: 'high', label: 'High' },
    ];

    const handleSearch = (value) => {
        setSearch(value);
        clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => {
            router.get(
                route('todos.index'),
                { search: value, status, priority },
                { preserveState: true, replace: true },
            );
        }, 300);
    };

    const handleFilterChange = (filterType, value) => {
        if (filterType === 'status') {
            setStatus(value);
        } else {
            setPriority(value);
        }
        router.get(
            route('todos.index'),
            { search, status: filterType === 'status' ? value : status, priority: filterType === 'priority' ? value : priority },
            { preserveState: true, replace: true },
        );
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-gray-900">
                        My Todos
                    </h2>
                    <Link href={route('todos.create')}>
                        <PrimaryButton>+ New Todo</PrimaryButton>
                    </Link>
                </div>
            }
        >
            <Head title="My Todos" />

            <div className="py-8">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <FlashMessage />

                    {/* Filter Bar */}
                    <div className="mb-6 bg-white rounded-xl shadow-sm border border-gray-100 p-4">
                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="flex-1">
                                <input
                                    type="text"
                                    placeholder="Search todos..."
                                    value={search}
                                    onChange={(e) => handleSearch(e.target.value)}
                                    className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 text-sm"
                                />
                            </div>
                            <div className="w-full sm:w-40">
                                <SelectInput
                                    options={statusOptions}
                                    value={status}
                                    onChange={(e) =>
                                        handleFilterChange('status', e.target.value)
                                    }
                                    className="w-full text-sm"
                                />
                            </div>
                            <div className="w-full sm:w-40">
                                <SelectInput
                                    options={priorityOptions}
                                    value={priority}
                                    onChange={(e) =>
                                        handleFilterChange('priority', e.target.value)
                                    }
                                    className="w-full text-sm"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Todo List */}
                    {todos.data.length > 0 ? (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {todos.data.map((todo) => (
                                    <TodoCard key={todo.id} todo={todo} />
                                ))}
                            </div>

                            <div className="mt-6">
                                <Pagination paginator={todos} />
                            </div>
                        </>
                    ) : (
                        <EmptyState
                            title="No todos found"
                            description={
                                search || status !== 'all' || priority !== 'all'
                                    ? 'Try adjusting your search or filters.'
                                    : 'Get started by creating your first todo.'
                            }
                            actionLabel={
                                !search && status === 'all' && priority === 'all'
                                    ? 'Create Todo'
                                    : null
                            }
                            actionHref={
                                !search && status === 'all' && priority === 'all'
                                    ? route('todos.create')
                                    : null
                            }
                        />
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}