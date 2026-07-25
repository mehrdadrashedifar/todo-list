<?php

namespace App\Models;

use App\Enums\TodoStatus;
use App\Enums\TodoPriority;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class Todo extends Model
{
    /** @use HasFactory<\Database\Factories\TodoFactory> */
    use HasFactory , SoftDeletes;

    protected $fillable = [
        'user_id',
        'title',
        'description',
        'status',
        'priority',
        'due_at',
        'completed_at'
    ];

    /**
     * Todo owner
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(Users::class, 'user_id');
    }

    protected function casts(): array
    {
        return [

            'status' => TodoStatus::class,

            'priority' => TodoPriority::class,

            'due_at' => 'datetime',

            'completed_at' => 'datetime',

        ];
    }
}
