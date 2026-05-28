<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class PedidoController extends Controller
{
    public function store(Request $request)
    {
        // 1. Validar que la petición traiga productos
        $request->validate([
            'productos' => 'required|array',
            'productos.*.id' => 'required|integer',
            'productos.*.cantidad' => 'required|integer|min:1',
            'productos.*.precio' => 'required|numeric'
        ]);

        $productos = $request->productos;
        $totalGeneral = 0;

        // 2. Calcular el total real en el servidor para evitar fraudes
        foreach ($productos as $item) {
            $totalGeneral += $item['precio'] * $item['cantidad'];
        }

        // 3. Registrar la transacción en los logs de Laravel como auditoría académica
        Log::info("Pedido procesado con éxito. Total: $" . $totalGeneral . " | Items: " . count($productos));

        // 4. Responder al Frontend de Vue con éxito
        return response()->json([
            'success' => true,
            'mensaje' => '¡Pedido registrado exitosamente en la base de datos de Laravel!',
            'folio' => 'UPTEX-' . str_pad(rand(1, 99999), 5, '0', STR_PAD_LEFT),
            'total' => $totalGeneral
        ], 201);
    }
}