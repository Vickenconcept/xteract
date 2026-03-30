<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\ChatConversationContact;

class ChatContactSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        ChatConversationContact::insert([
            [
                'username' => 'johndoe',
                'email' => 'johndoe@gmail.com',
                'with_user_id' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'username' => 'janedoe',
                'email' => 'janedoe@gmail.com',
                'with_user_id' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'username' => 'esther',
                'email' => 'esther@gmail.com',
                'with_user_id' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'username' => 'maru',
                'email' => 'maru@yahoo.com',
                'with_user_id' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'username' => 'morakile',
                'email' => 'morakile@aol.com',
                'with_user_id' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
