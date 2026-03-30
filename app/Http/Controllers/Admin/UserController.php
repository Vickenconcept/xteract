<?php

namespace App\Http\Controllers\Admin;

use App\Models\User;
use App\Models\ModelHasRoles;

use App\Http\Resources\UserResource;
use App\Http\Resources\RoleResource;
use Spatie\Permission\Models\Role;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class UserController extends Controller
{
    public function users(Request $request)
    {
        if($request->has('email')) {
            $email = $request->query('email');

            $users = User::select('users.id','users.name as username', 'users.email as uemail', 'r.name as role','r.id as role_id', 'users.created_at as joined_date')
                ->leftjoin('model_has_roles as mr','mr.model_id','=','users.id')
                ->leftjoin('roles as r','r.id','=','mr.role_id')
                ->where('users.email','like', '%'.$email.'%')
                ->orderBy('users.created_at', 'desc')
                ->paginate(15);
        }else {
            $users = User::select('users.id','users.name as username', 'users.email as uemail', 'r.name as role','r.id as role_id', 'users.created_at as joined_date')
                ->leftjoin('model_has_roles as mr','mr.model_id','=','users.id')
                ->leftjoin('roles as r','r.id','=','mr.role_id')
                ->orderBy('users.created_at', 'desc')
                ->paginate(15);
        }

        return UserResource::collection($users);
    }

    public function resellerUsers(Request $request)
    {
        $user = $request->user();

        if($request->has('email')) {
            $email = $request->query('email');

            $users = User::select('users.id','users.name as username', 'users.email as uemail', 'r.name as role','r.id as role_id', 'users.created_at as joined_date')
                ->leftjoin('model_has_roles as mr','mr.model_id','=','users.id')
                ->leftjoin('roles as r','r.id','=','mr.role_id')
                ->where('users.email','like', '%'.$email.'%')
                ->where('users.created_by', $user->id)
                ->orderBy('users.created_at', 'desc')
                ->paginate(15);
        }else {
            $users = User::select('users.id','users.name as username', 'users.email as uemail', 'r.name as role','r.id as role_id', 'users.created_at as joined_date')
                ->leftjoin('model_has_roles as mr','mr.model_id','=','users.id')
                ->leftjoin('roles as r','r.id','=','mr.role_id')
                ->where('users.created_by', $user->id)
                ->orderBy('users.created_at', 'desc')
                ->paginate(15);
        }

        return UserResource::collection($users);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $user = $request->user();
        $data = $request->validate([
            'name' => 'required|string',
            'email' => 'required|email|max:50|string|unique:users,email',
            'password' => [
                'required','max:30','confirmed',
                // Password::min(8)->mixedCase()->numbers()->symbols()
            ],
            'role' => 'required|numeric'
        ]);

        $user = User::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => bcrypt($data['password']),
            'timezone_id' => 395,
            'created_by' => $user->id,
        ])->assignRole($data['role']);

        return response([
            'message' => 'User created.'
        ], 201);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $user = User::findOrFail($id);
        $data = $request->all();

        if($data['password'] == '') {
            $request->validate([
                'email' => 'required|email|string',
            ]);

            $user->update([
                'name' => $data['name'],
                'email' => $data['email']
            ]);
        }else {
            $request->validate([
                'email' => 'required|email|string',
                'password' => [
                    'required', 'confirmed',
                    // Password::min(8)->mixedCase()->numbers()->symbols()
                ]
            ]);

            $user->update([
                'name' => $data['name'],
                'email' => $data['email'],
                'password' => bcrypt($data['password']),
            ]);
        }

        if($data['old_role'] != $data['new_role'] && $data['old_role'] != null) {
            $user->removeRole($data['old_role']);
            $user->assignRole($data['new_role']);
        }else{
            $user->assignRole($data['new_role']);
        }

        return response([
            'message' => 'User updated.'
        ], 201);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $user = User::findOrFail($id);

        $user->removeRole($user->getRoleNames()[0]);

        $user->delete();

        return response([
            'message' => 'User deleted.'
        ]);
    }

    public function roles()
    {
        $roles = Role::all();

        return RoleResource::collection($roles);
    }

    public function resellerRoles()
    {
        $roles = Role::whereNotIn('name', ['Admin','User'])->get();

        return RoleResource::collection($roles);
    }
}
