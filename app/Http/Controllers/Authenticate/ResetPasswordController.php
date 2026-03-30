<?php

namespace App\Http\Controllers\Authenticate;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Validation\Rules\Password;
use Illuminate\Support\Facades\Notification;
use App\Notifications\ResetPasswordNotification;
use App\Models\User;
use App\Models\PasswordResets;
use Carbon\Carbon;
use Log;

class ResetPasswordController extends Controller
{
    public function __invoke(Request $request)
    {
        $data = $request->validate([
            'email' => 'required|email|string|exists:users,email',
            'password' => [
                'required', 'confirmed',
                // Password::min(8)->mixedCase()->numbers()->symbols()
            ]
        ]);

        $token = $request->verification_code;

        $user = User::where('email', $data['email'])->first();
        $tokenValid = PasswordResets::where('token', $token)
            ->where('email', $data['email'])
            ->first();

        if(!$tokenValid) {
            return response([
                'error' => 'Invalid Code.'
            ], 422);
        }else {
            $now = Carbon::now();
            $expiredTime = Carbon::create($tokenValid->created_at)->add('2 hour');

            // if($now > $expiredTime) {
            //     return response([
            //         'error' => 'Verification code has expired.'
            //     ], 422);
            // }else {
                $user->update([
                    'password' => bcrypt($data['password'])
                ]);

                PasswordResets::where('email', $data['email'])->delete();

                try {
                    Notification::send($user, new ResetPasswordNotification(['name' => $user->name]));
                } catch (\Throwable $th) {
                    Log::debug($th);
    
                    return response()->json([
                        'message' => $th->getMessage()
                    ],422);
                }
            // }
        }

        return response([
            'message' => 'Password reset successfully.'
        ]);
    }
}
