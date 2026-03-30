<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class AppNotificationSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        \App\Models\AppNotification::create([
            'type'  => 'views',
            'message' => 'You have new views',
            'seen' => false,
            'user_id' => 1,
        ]);
    }
}
