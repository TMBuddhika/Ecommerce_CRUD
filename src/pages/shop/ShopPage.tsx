import React, { useEffect, useState } from 'react';
import { Layout } from '../../components/layout/Layout';
import { Card, CardContent, CardFooter } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { api } from '../../services/api';
import { useCart } from '../../contexts/CartContext';
import { Product } from '../../types';
import { formatLKR } from '../../utils/formatCurrency';
import { Search, ShoppingCart } from 'lucide-react';
import { toast } from 'sonner';
export function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const { addToCart } = useCart();
  useEffect(() => {
    loadProducts();
  }, []);
  const loadProducts = async () => {
    try {
      setIsLoading(true);
      const data = await api.getProducts();
      setProducts(data);
    } catch (error) {
      toast.error('Failed to load products');
    } finally {
      setIsLoading(false);
    }
  };
  const handleAddToCart = (product: Product) => {
    addToCart(product);
    toast.success(`Added ${product.name} to cart`);
  };
  const categories = [
  'All',
  ...Array.from(new Set(products.map((p) => p.category).filter(Boolean)))];

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.
    toLowerCase().
    includes(searchTerm.toLowerCase());
    const matchesCategory =
    selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
  return (
    <Layout>
      <div className="space-y-8">
        {/* Header & Filters */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-6 rounded-lg shadow-sm border">
          <div>
            <h1 className="text-3xl font-bold text-primary">
              University Store
            </h1>
            <p className="text-gray-500">
              Show your school spirit with official merchandise
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search products..."
                className="pl-8 w-full sm:w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)} />

            </div>
            <select
              className="h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}>

              {categories.map((cat) =>
              <option key={cat} value={cat}>
                  {cat}
                </option>
              )}
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {isLoading ?
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) =>
          <div
            key={i}
            className="h-80 bg-gray-100 animate-pulse rounded-lg">
          </div>
          )}
          </div> :
        filteredProducts.length === 0 ?
        <div className="text-center py-12">
            <p className="text-xl text-gray-500">
              No products found matching your criteria.
            </p>
          </div> :

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) =>
          <Card
            key={product.id}
            className="flex flex-col overflow-hidden hover:shadow-lg transition-shadow duration-200">

                <div className="aspect-square relative overflow-hidden bg-gray-100">
                  <img
                src={product.imageUrl}
                alt={product.name}
                className="object-cover w-full h-full hover:scale-105 transition-transform duration-300" />

                  {product.stock < 5 && product.stock > 0 &&
              <Badge variant="warning" className="absolute top-2 right-2">
                      Low Stock
                    </Badge>
              }
                  {product.stock === 0 &&
              <Badge
                variant="destructive"
                className="absolute top-2 right-2">

                      Out of Stock
                    </Badge>
              }
                </div>
                <CardContent className="flex-1 p-4">
                  <div className="text-sm text-muted-foreground mb-1">
                    {product.category}
                  </div>
                  <h3 className="font-semibold text-lg leading-tight mb-2 line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="text-2xl font-bold text-primary">
                    {formatLKR(product.price)}
                  </p>
                </CardContent>
                <CardFooter className="p-4 pt-0">
                  <Button
                className="w-full"
                onClick={() => handleAddToCart(product)}
                disabled={product.stock === 0}>

                    <ShoppingCart className="mr-2 h-4 w-4" />
                    {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                  </Button>
                </CardFooter>
              </Card>
          )}
          </div>
        }
      </div>
    </Layout>);

}