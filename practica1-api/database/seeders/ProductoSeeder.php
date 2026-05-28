<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Producto;

class ProductoSeeder extends Seeder
{
    public function run(): void
    {
        Producto::create([
            'nombre' => 'Laptop ASUS Vivobook 15',
            'descripcion' => 'Procesador Intel Core i5, 16GB RAM, 512GB SSD.',
            'precio' => 13499.00,
            'stock' => 8
        ]);

        Producto::create([
            'nombre' => 'Monitor Gamer Samsung Odyssey G3',
            'descripcion' => 'Pantalla de 24 pulgadas, Full HD, 144Hz.',
            'precio' => 3199.50,
            'stock' => 12
        ]);
    }
}
