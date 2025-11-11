const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  original_price?: number;
  category: string;
  image: string;
  is_new: boolean;
  is_on_sale: boolean;
  stock: number;
  created_at?: string;
  updated_at?: string;
}

export const api = {
  async getProducts(params?: { category?: string; search?: string }): Promise<Product[]> {
    try {
      const queryParams = new URLSearchParams();
      if (params?.category) queryParams.append('category', params.category);
      if (params?.search) queryParams.append('search', params.search);

      const url = `${API_BASE_URL}/products${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
      const response = await fetch(url);
      
      if (!response.ok) {
        console.error('Error en la respuesta de la API:', response.status, response.statusText);
        return []; // Retornar array vacío en lugar de lanzar error
      }
      
      const data = await response.json();
      
      // Asegurar que los datos estén en el formato correcto
      return Array.isArray(data) ? data.map(product => ({
        ...product,
        price: typeof product.price === 'string' ? parseFloat(product.price) : product.price,
        original_price: product.original_price ? (typeof product.original_price === 'string' ? parseFloat(product.original_price) : product.original_price) : undefined,
        is_new: Boolean(product.is_new),
        is_on_sale: Boolean(product.is_on_sale),
        stock: typeof product.stock === 'string' ? parseInt(product.stock, 10) : product.stock,
      })) : [];
    } catch (error) {
      console.error('Error al obtener productos:', error);
      return []; // Retornar array vacío en caso de error
    }
  },

  async getProduct(id: string): Promise<Product> {
    try {
      const response = await fetch(`${API_BASE_URL}/products/${id}`);
      
      if (!response.ok) {
        console.error('Error en la respuesta de la API:', response.status, response.statusText);
        throw new Error('Error al obtener el producto');
      }
      
      const data = await response.json();
      
      // Asegurar que los datos estén en el formato correcto
      return {
        ...data,
        price: typeof data.price === 'string' ? parseFloat(data.price) : data.price,
        original_price: data.original_price ? (typeof data.original_price === 'string' ? parseFloat(data.original_price) : data.original_price) : undefined,
        is_new: Boolean(data.is_new),
        is_on_sale: Boolean(data.is_on_sale),
        stock: typeof data.stock === 'string' ? parseInt(data.stock, 10) : data.stock,
      };
    } catch (error) {
      console.error('Error al obtener el producto:', error);
      throw error;
    }
  },
};

