<?php

use App\Models\User;

function validRegistration(array $overrides = []): array
{
    return array_merge([
        'name' => 'Mohammad',
        'email' => 'mo@example.com',
        'password' => 'password123',
        'password_confirmation' => 'password123',
    ], $overrides);
}

it('registers a user', function () {
    $this->postJson('/register', validRegistration())
        ->assertCreated()
        ->assertJsonPath('data.email', 'mo@example.com')
        ->assertJsonPath('data.role', 'customer');

    $this->assertAuthenticated();
    $this->assertDatabaseHas('users', ['email' => 'mo@example.com']);
});

it('does not let a user register as admin', function () {
    $this->postJson('/register', validRegistration([
        'email' => 'hacker@example.com',
        'role' => 'admin',
    ]))->assertCreated();

    $this->assertDatabaseHas('users', [
        'email' => 'hacker@example.com',
        'role' => 'customer',
    ]);
});

it('rejects invalid registration input', function (array $overrides, string $field) {
    $this->postJson('/register', validRegistration($overrides))
        ->assertUnprocessable()
        ->assertJsonValidationErrors($field);
})->with([
    'missing name' => [['name' => ''], 'name'],
    'invalid email' => [['email' => 'not-an-email'], 'email'],
    'short password' => [['password' => 'short', 'password_confirmation' => 'short'], 'password'],
    'mismatched confirmation' => [['password_confirmation' => 'different'], 'password'],
]);

it('requires a unique email', function () {
    User::factory()->create(['email' => 'taken@example.com']);

    $this->postJson('/register', validRegistration(['email' => 'taken@example.com']))
        ->assertUnprocessable()
        ->assertJsonValidationErrors('email');
});

it('logs in with valid credentials', function () {
    $user = User::factory()->create(); // factory password is "password"

    $this->postJson('/login', ['email' => $user->email, 'password' => 'password'])
        ->assertOk()
        ->assertJsonPath('data.id', $user->id);

    $this->assertAuthenticatedAs($user);
});

it('rejects a wrong password', function () {
    $user = User::factory()->create();

    $this->postJson('/login', ['email' => $user->email, 'password' => 'wrong-password'])
        ->assertUnprocessable()
        ->assertJsonValidationErrors('email');

    $this->assertGuest();
});

it('logs out', function () {
    $user = User::factory()->create();

    $this->actingAs($user)->postJson('/logout')->assertNoContent();

    $this->assertGuest();
});

it('blocks guests from the user endpoint', function () {
    $this->getJson('/api/user')->assertUnauthorized();
});

it('returns the authenticated user profile', function () {
    $user = User::factory()->create(['role' => 'customer']);

    $this->actingAs($user, 'sanctum')
        ->getJson('/api/user')
        ->assertOk()
        ->assertJsonPath('data.email', $user->email)
        ->assertJsonPath('data.role', 'customer');
});