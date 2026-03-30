<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;

class RoleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $roles = ['Admin','User','FE','Bundle','OTO1','OTO2','OTO3','OTO4','OTO5'];

        foreach ($roles as $role) {
            Role::updateOrCreate(
                ['name' => $role],
                [
                    'guard_name' => 'sanctum', 
                    'created_at' => now(), 
                    'updated_at' => now()
                ]
            );
        }
    }
}
