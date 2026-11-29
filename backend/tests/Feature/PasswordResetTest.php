<?php

namespace Tests\Feature;

use App\Mail\ResetPasswordMail;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Password;
use Tests\TestCase;

class PasswordResetTest extends TestCase
{
    use RefreshDatabase;

    public function test_reset_link_is_emailed_for_a_registered_address(): void
    {
        Mail::fake();

        $user = User::factory()->student()->create();

        $response = $this->postJson('/api/forgot-password', ['email' => $user->email]);

        $response->assertOk();
        Mail::assertSent(ResetPasswordMail::class, fn (ResetPasswordMail $mail) => $mail->hasTo($user->email));
    }

    public function test_unknown_email_does_not_reveal_account_existence(): void
    {
        Mail::fake();

        $response = $this->postJson('/api/forgot-password', ['email' => 'tidak-ada@students.undip.ac.id']);

        $response->assertOk();
        Mail::assertNothingSent();
    }

    public function test_forgot_password_requires_valid_email_format(): void
    {
        $response = $this->postJson('/api/forgot-password', ['email' => 'bukan-email']);

        $response->assertStatus(422);
    }

    public function test_user_can_reset_password_with_valid_token(): void
    {
        $user = User::factory()->student()->create();
        $token = Password::broker()->createToken($user);

        $response = $this->postJson('/api/reset-password', [
            'email' => $user->email,
            'token' => $token,
            'password' => 'PasswordBaru123',
            'password_confirmation' => 'PasswordBaru123',
        ]);

        $response->assertOk();
        $this->assertTrue(Hash::check('PasswordBaru123', $user->fresh()->password));
    }

    public function test_invalid_token_is_rejected(): void
    {
        $user = User::factory()->student()->create();

        $response = $this->postJson('/api/reset-password', [
            'email' => $user->email,
            'token' => 'token-palsu',
            'password' => 'PasswordBaru123',
            'password_confirmation' => 'PasswordBaru123',
        ]);

        $response->assertStatus(422);
        $this->assertFalse(Hash::check('PasswordBaru123', $user->fresh()->password));
    }
}
