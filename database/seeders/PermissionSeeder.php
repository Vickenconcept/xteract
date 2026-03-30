<?php

namespace Database\Seeders;

use Spatie\Permission\Models\Permission;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class PermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $permissions = [
            'Bonus',
            'DFY Website Engagement Agency Setup',
            'Unlimited Traffic',
            'Reseller',
            'Affiliate Marketing Course',
        ];

        foreach ($permissions as $permission) {
            Permission::updateOrCreate(
                ['name' => $permission],
                [
                    'guard_name' => 'sanctum', 
                    'created_at' => now(), 
                    'updated_at' => now()
                ]
            );
        }
    }
}
