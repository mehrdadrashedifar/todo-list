<?php

namespace App\Policies;

use App\Enums\UserRole;
use App\Models\Todo;
use App\Models\Users;
use Illuminate\Auth\Access\Response;

class TodoPolicy
{
    public function before(Users $user, string $ability): ?bool
    {
        return $user->role === UserRole::Admin ? true : null;
    }

    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(Users $user): bool
    {
        return $user->isActive();
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(Users $user, Todo $todo): bool
    {
        return $user->id === $todo->user_id;
    }

    /**
     * Determine whether the user can create models.
     */
    public function create(Users $user): bool
    {
        return $user->isActive();
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(Users $user, Todo $todo): bool
    {
        return $user->id === $todo->user_id;
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(Users $user, Todo $todo): bool
    {
        return $user->id === $todo->user_id;
    }

    /**
     * Determine whether the user can restore the model.
     */
    public function restore(Users $user, Todo $todo): bool
    {
        return $user->id === $todo->user_id;
    }

    /**
     * Determine whether the user can permanently delete the model.
     */
    public function forceDelete(Users $user, Todo $todo): bool
    {
        return false;
    }
}