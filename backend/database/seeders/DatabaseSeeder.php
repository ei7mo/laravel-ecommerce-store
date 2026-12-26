<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Category;
use App\Models\Product;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        // User::factory()->create([
        //     'name' => 'Test User',
        //     'email' => 'test@example.com',
        // ]);

        $categories = Category::factory(5)->create();

        $categories->each(function ($category) {
        Product::factory(6)->create(['category_id' => $category->id]);

        User::factory()->create(['name' => 'Admin', 'email' => 'admin@demo.com', 'role' => 'admin']);
        User::factory()->create(['name' => 'Demo User', 'email' => 'user@demo.com']);
    });
    }
}
