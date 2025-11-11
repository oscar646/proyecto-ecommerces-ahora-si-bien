<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $products = Product::orderBy('created_at', 'desc')->get();
        return view('admin.products.index', compact('products'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return view('admin.products.create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'original_price' => 'nullable|numeric|min:0',
            'category' => 'required|string',
            'image' => 'required|string',
            'is_new' => 'sometimes|boolean',
            'is_on_sale' => 'sometimes|boolean',
            'stock' => 'required|integer|min:0',
        ]);

        // Asegurar que los checkboxes tengan valores booleanos (false si no están marcados)
        $validated['is_new'] = $request->has('is_new') && $request->input('is_new') == '1';
        $validated['is_on_sale'] = $request->has('is_on_sale') && $request->input('is_on_sale') == '1';

        $product = Product::create($validated);

        return redirect()->route('admin.products.index')
            ->with('success', 'Producto creado exitosamente');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $product = Product::findOrFail($id);
        return view('admin.products.edit', compact('product'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $product = Product::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'original_price' => 'nullable|numeric|min:0',
            'category' => 'required|string',
            'image' => 'required|string',
            'is_new' => 'sometimes|boolean',
            'is_on_sale' => 'sometimes|boolean',
            'stock' => 'required|integer|min:0',
        ]);

        // Asegurar que los checkboxes tengan valores booleanos (false si no están marcados)
        $validated['is_new'] = $request->has('is_new') && $request->input('is_new') == '1';
        $validated['is_on_sale'] = $request->has('is_on_sale') && $request->input('is_on_sale') == '1';

        $product->update($validated);

        return redirect()->route('admin.products.index')
            ->with('success', 'Producto actualizado exitosamente');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $product = Product::findOrFail($id);
        $product->delete();

        return redirect()->route('admin.products.index')
            ->with('success', 'Producto eliminado exitosamente');
    }
}
