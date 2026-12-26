<?php

use App\models\Category;
use App\Models\Product;

it('lists product with pagination', function() {
    Product::factory()->count(15)->create();

    $this->getJson('/api/v1/products')
        ->assertOk()
        ->assertJsonCount(12, 'data')
        ->assertJsonPath('meta.total', 15)
        ->assertJsonPath('meta.last_page', 2);
});

it('searches products by name', function () {
    Product::factory()->create(['name' => 'Red Sneakers', 'slug' => 'red-sneakers']);
    Product::factory()->create(['name' => 'Blue Jacket', 'slug' => 'blue-jacket']);

    $this->getJson('/api/v1/products?search=sneakers')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.slug', 'red-sneakers');
});

it('filters products by category', function () {
    $shoes = Category::factory()->create(['name' => 'Shoes', 'slug' => 'shoes']);
    Product::factory()->count(2)->create(['category_id' => $shoes->id]);
    Product::factory()->count(3)->create();

    $this->getJson('/api/v1/products?category=shoes')
        ->assertOk()
        ->assertJsonCount(2, 'data');
});

it('shows a product by slug', function () {
    $product = Product::factory()->create();

    $this->getJson("/api/v1/products/{$product->slug}")
        ->assertOk()
        ->assertJsonPath('data.id', $product->id)
        ->assertJsonPath('data.category.id', $product->category_id);
});

it('returns 404 for an unknown product', function () {
    $this->getJson('/api/v1/products/does-not-exist')->assertNotFound();
});