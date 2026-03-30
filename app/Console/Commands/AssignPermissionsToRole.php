<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

class AssignPermissionsToRole extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'app:assign-permissions-to-role';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Command description';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $roles = Role::all();

        $permissions = [
            'Bonus',
            'DFY Website Engagement Agency Setup',
            'Unlimited Traffic',
            'Reseller',
            'Affiliate Marketing Course',
        ];

        foreach ($roles as $role){
            switch ($role->name) {
                case 'Admin':
                case 'Bundle':
                case 'OTO1':
                    $role->givePermissionTo($permissions);
                    break;
                case 'OTO2':
                    $role->givePermissionTo([$permissions[1], 'Bonus']);
                    break;
                case 'OTO3':
                    $role->givePermissionTo([$permissions[2], 'Bonus']);
                    break;
                case 'OTO4':
                    $role->givePermissionTo([$permissions[3], 'Bonus']);
                    break;
                case 'OTO5':
                    $role->givePermissionTo([$permissions[4], 'Bonus']);
                    break;
            }
        }
    }
}

// php artisan db:seed --class=ProductSeeder --class=RoleSeeder --class=PermissionSeeder 
// php artisan app:assign-permissions-to-role
