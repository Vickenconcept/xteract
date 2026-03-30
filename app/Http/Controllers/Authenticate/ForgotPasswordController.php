<?php

namespace App\Http\Controllers\Authenticate;

use App\Models\User;
use App\Models\PasswordResets;
use App\Notifications\ForgotPasswordNotification;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Notification;
use Log;

class ForgotPasswordController extends Controller
{
    public function __invoke(Request $request)
    {
        $data = $request->validate([
            'email' => ['required','email','string','max:50','exists:users,email'],
        ]);

        $user = User::where('email', $data['email'])->first();
        $rand = rand(111111, 999999);

        $passwordReset = new PasswordResets;
        $check = $passwordReset->where('email', $data['email'])->first();

        if($check){
            $passwordReset->where('email', $data['email'])->update(['token' => $rand]);
        }else{
            $passwordReset->create(['email' => $data['email'], 'token' => $rand]);
        }

        $userInfo = [
            'name' => $user->name,
            'email' => $user->email,
            'token' => $rand
        ];

        try {
            Notification::send($user, new ForgotPasswordNotification($userInfo));
        } catch (\Throwable $th) {
            Log::debug($th);

            return response()->json([
                'message' => $th->getMessage()
            ],422);
        }

        return response([
            'message' => 'Verification code has been sent to your email.'
        ]);
    }
}
