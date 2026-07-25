# Laravel Todo List Training Project Plan

## Project Overview

A practical Laravel training project focused on building a Todo List
application while learning Laravel core concepts.

## Technology Stack

-   Laravel 12
-   PHP 8.2+
-   MySQL
-   Blade
-   Tailwind CSS
-   Laravel Socialite
-   PHPUnit / Pest
-   Git

------------------------------------------------------------------------

# Project Features

## Authentication System

The application should support:

-   User registration
-   Login and logout
-   Password reset
-   Email verification
-   Google OAuth 2.0 login
-   User profile management

------------------------------------------------------------------------

## User Roles and Authorization

The system has two roles:

-   User
-   Admin

Authorization will be implemented using:

-   Middleware
-   Gates
-   Policies

Rules:

-   Users can manage only their own todos.
-   Admins can manage all users and todos.

------------------------------------------------------------------------

## Todo Management

Users can:

-   Create todos
-   View their todos
-   Update todos
-   Delete todos
-   Change todo status
-   Mark todos as completed

Todo fields:

-   id
-   user_id
-   title
-   description
-   status
-   priority
-   due_date
-   completed_at
-   created_at
-   updated_at
-   deleted_at

Todo statuses:

-   pending
-   in_progress
-   completed
-   cancelled

Todo priorities:

-   low
-   medium
-   high

Additional features:

-   Soft delete
-   Search
-   Filtering
-   Sorting
-   Pagination

------------------------------------------------------------------------

# Development Phases

## Phase 0: Requirements Analysis and Design

Goals:

-   Understand project requirements.
-   Design database structure.
-   Define user roles and permissions.
-   Define routes and pages.

Tasks:

-   Create ERD.
-   Design database tables.
-   Define authorization rules.
-   Plan application structure.

Deliverables:

-   Database design
-   Route list
-   Permission matrix
-   Application structure

------------------------------------------------------------------------

# Phase 1: Project Setup and MySQL Configuration

Tasks:

-   Install Laravel.
-   Configure PHP environment.
-   Create MySQL database.
-   Configure `.env`.
-   Run initial migrations.
-   Initialize Git repository.

Learning Topics:

-   Laravel folder structure
-   Artisan commands
-   Environment configuration
-   Database connection
-   Migration system

------------------------------------------------------------------------

# Phase 2: Authentication Implementation

Tasks:

-   Install Laravel authentication starter kit.
-   Implement registration.
-   Implement login/logout.
-   Implement password reset.
-   Implement email verification.
-   Create profile management.

Learning Topics:

-   Authentication guards
-   Sessions
-   Middleware
-   Password hashing
-   CSRF protection
-   Authentication flow

------------------------------------------------------------------------

# Phase 3: User Roles and Admin Access

Tasks:

-   Add user role system.
-   Create UserRole enum.
-   Add admin middleware.
-   Protect admin routes.
-   Create admin seeder.
-   Implement authorization rules.

Learning Topics:

-   PHP enums
-   Middleware
-   Gates
-   Route groups
-   HTTP authorization responses

------------------------------------------------------------------------

# Phase 4: Todo Database and Models

Tasks:

-   Create Todo migration.
-   Create Todo model.
-   Define User-Todo relationship.
-   Add enums for status and priority.
-   Add factories and seeders.
-   Add soft deletes.

Learning Topics:

-   Eloquent models
-   One-to-many relationships
-   Foreign keys
-   Model casting
-   Factories
-   Seeders
-   Soft deletes

------------------------------------------------------------------------

# Phase 5: Todo CRUD Implementation

Tasks:

-   Create Todo resource controller.
-   Create Todo routes.
-   Implement create operation.
-   Implement read operation.
-   Implement update operation.
-   Implement delete operation.
-   Add validation.

Learning Topics:

-   Resource controllers
-   Resource routes
-   Route model binding
-   Form requests
-   Blade forms
-   Mass assignment

------------------------------------------------------------------------

# Phase 6: Authorization Using Policies

Tasks:

-   Create TodoPolicy.
-   Restrict todo ownership.
-   Protect update/delete actions.
-   Allow admin access.

Learning Topics:

-   Policies
-   Authorization methods
-   Ownership validation
-   Server-side security

------------------------------------------------------------------------

# Phase 7: Search, Filtering, and Pagination

Tasks:

-   Search by title and description.
-   Filter by status.
-   Filter by priority.
-   Filter by due date.
-   Add sorting.
-   Add pagination.

Learning Topics:

-   Query Builder
-   Eloquent scopes
-   Conditional queries
-   Query parameters
-   Pagination

------------------------------------------------------------------------

# Phase 8: Google OAuth 2.0 Authentication

Tasks:

-   Install Laravel Socialite.
-   Configure Google credentials.
-   Create Google login routes.
-   Handle callback.
-   Create or connect user accounts.
-   Handle OAuth errors.

Learning Topics:

-   OAuth flow
-   Third-party authentication
-   External providers
-   Social login architecture

------------------------------------------------------------------------

# Phase 9: Admin Panel

Tasks:

Create admin dashboard:

-   User statistics
-   Todo statistics
-   User management
-   Todo management

Admin features:

-   View users
-   Search users
-   Change roles
-   Activate/deactivate users
-   View all todos
-   Delete todos

Learning Topics:

-   Admin architecture
-   Aggregate queries
-   Eager loading
-   Authorization

------------------------------------------------------------------------

# Phase 10: Testing

Create tests for:

## Authentication

-   Registration works.
-   Login works.
-   Guests cannot access protected pages.
-   Password reset works.

## Todo

-   User can create todos.
-   User can update own todos.
-   User cannot update another user's todo.
-   User cannot delete another user's todo.
-   Validation works.

## Admin

-   Normal users cannot access admin panel.
-   Admin can manage users.
-   Admin can manage todos.

## Google Login

-   New Google users are created.
-   Existing users are connected.
-   Duplicate accounts are prevented.

Learning Topics:

-   Feature tests
-   Database testing
-   HTTP testing
-   Test factories

------------------------------------------------------------------------

# Phase 11: Code Quality and Documentation

Tasks:

-   Refactor duplicated code.
-   Review database queries.
-   Optimize relationships.
-   Check N+1 queries.
-   Improve project structure.
-   Add documentation.
-   Create README.
-   Run full test suite.

Learning Topics:

-   Code quality
-   Optimization
-   Documentation
-   Laravel best practices

------------------------------------------------------------------------

# Final Project Requirements

The project is considered complete when:

-   Authentication works.
-   Google OAuth login works.
-   User and Admin roles exist.
-   Users can manage only their own todos.
-   Admins can manage all resources.
-   Todos support status and priority.
-   Search and filtering work.
-   Validation is implemented.
-   Authorization is implemented.
-   Tests are written.
-   Data is stored in MySQL.

------------------------------------------------------------------------

# Recommended Git Commit Structure

    chore: initialize Laravel project
    feat: implement authentication
    feat: add user roles
    feat: create todo management
    feat: implement todo policies
    feat: add todo filtering
    feat: implement Google OAuth login
    feat: create admin dashboard
    test: add feature tests
    docs: add project documentation
