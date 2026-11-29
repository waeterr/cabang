<?php

namespace App\Http\Controllers\Api\Auth;

use App\Http\Controllers\Controller;
use App\Mail\ResetPasswordMail;
use App\Models\User;
use App\Services\ActivityLogger;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password as PasswordRule;
use Illuminate\Validation\ValidationException;

class ResetPasswordController extends Controller
{
    /**
     * Send a password reset link to the given email address.
     *
     * The response is identical for existing and unknown emails so the
     * endpoint cannot be used to enumerate registered accounts.
     */
    public function sendLink(Request $request)
    {
        $validated = $request->validate([
            'email' => ['required', 'email', 'max:255'],
        ]);

        $user = User::where('email', $validated['email'])->first();

        if ($user) {
            $token = Password::broker()->createToken($user);

            $resetUrl = rtrim((string) config('mail.frontend_url'), '/')
                .'/reset-password?token='.$token
                .'&email='.urlencode($user->email);

            Mail::to($user->email)->send(new ResetPasswordMail($user, $resetUrl));

            ActivityLogger::log(
                $user,
                'password.reset_requested',
                'Meminta tautan reset kata sandi',
                User::class,
                $user->id,
            );
        }

        return response()->json([
            'message' => 'Jika email terdaftar, tautan reset kata sandi telah dikirim.',
        ]);
    }

    /**
     * Reset the user's password using a valid reset token.
     */
    public function reset(Request $request)
    {
        $validated = $request->validate([
            'email' => ['required', 'email'],
            'token' => ['required', 'string'],
            'password' => ['required', 'confirmed', PasswordRule::defaults()],
        ]);

        $status = Password::broker()->reset(
            [
                'email' => $validated['email'],
                'token' => $validated['token'],
                'password' => $validated['password'],
                'password_confirmation' => $request->input('password_confirmation'),
            ],
            function (User $user, string $password): void {
                $user->forceFill([
                    'password' => Hash::make($password),
                    'remember_token' => Str::random(60),
                ])->save();

                $user->tokens()->delete();

                ActivityLogger::log(
                    $user,
                    'password.reset',
                    'Mengubah kata sandi melalui tautan reset',
                    User::class,
                    $user->id,
                );
            },
        );

        if ($status !== Password::PASSWORD_RESET) {
            throw ValidationException::withMessages([
                'token' => [__('auth.'.$status)],
            ]);
        }

        return response()->json([
            'message' => 'Kata sandi berhasil diubah. Silakan masuk dengan kata sandi baru.',
        ]);
    }
}
