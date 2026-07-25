<?php

namespace Database\Seeders;

use App\Enums\TodoPriority;
use App\Enums\TodoStatus;
use App\Models\Todos;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class TodoSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $user = DB::table('users')->where('email' , 'user@example.com')->first();

        Todos::create([
            'user_id' => $user->id,
            'title' => 'Todo 1',
            'description' => 'Todo 1 description',
            "status" => TodoStatus::Pending,
            'priority' => TodoPriority::Low,
        ]);
    }
}
