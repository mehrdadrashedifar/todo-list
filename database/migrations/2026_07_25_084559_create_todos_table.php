<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('todos', function (Blueprint $table) {
            $table->id();
            $table->timestamps();

            $table->foreignId('user_id')
                ->constrained()
                ->cascadeOnDelete();

                $table->string('title', 150);


                $table->text('description')
                    ->nullable();
    
    
                $table->string('status', 30)
                    ->default('pending');
    
    
                $table->string('priority', 20)
                    ->default('medium');
    
    
                $table->dateTime('due_at')
                    ->nullable();
    
    
                $table->dateTime('completed_at')
                    ->nullable();
    
    
                $table->softDeletes();
    
    
                // Indexes
                $table->index([
                    'user_id',
                    'status'
                ]);
    
    
                $table->index([
                    'user_id',
                    'priority'
                ]);
    
    
                $table->index([
                    'user_id',
                    'due_at'
                ]);

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('todos');
    }
};
