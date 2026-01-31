import React, { useEffect, useState, useRef } from 'react';
import { Layout } from '../../components/layout/Layout';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle } from
'../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { api } from '../../services/api';
import { Product, Order } from '../../types';
import { formatLKR } from '../../utils/formatCurrency';
import {
  Plus,
  Pencil,
  Trash2,
  Package,
  Search,
  AlertCircle,
  ShoppingBag,
  CheckCircle,
  Upload,
  Image as ImageIcon } from
'lucide-react';
import { toast } from 'sonner';
type TabType = 'products' | 'orders';
export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<TabType>('products');
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    stock: '',
    description: '',
    imageUrl: '',
    category: ''
  });
  useEffect(() => {
    loadProducts();
    loadOrders();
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
  const loadOrders = async () => {
    try {
      const data = await api.getOrders();
      setOrders(data);
    } catch (error) {
      toast.error('Failed to load orders');
    }
  };
  const handleOpenModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        price: product.price.toString(),
        stock: product.stock.toString(),
        description: product.description,
        imageUrl: product.imageUrl,
        category: product.category || ''
      });
      setImagePreview(product.imageUrl);
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        price: '',
        stock: '',
        description: '',
        imageUrl: '',
        category: ''
      });
      setImagePreview('');
    }
    setIsModalOpen(true);
  };
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setImagePreview(base64String);
        setFormData({
          ...formData,
          imageUrl: base64String
        });
      };
      reader.readAsDataURL(file);
    }
  };
  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await api.deleteProduct(id);
        setProducts(products.filter((p) => p.id !== id));
        toast.success('Product deleted successfully');
      } catch (error) {
        toast.error('Failed to delete product');
      }
    }
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const productData = {
        name: formData.name,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        description: formData.description,
        imageUrl: formData.imageUrl,
        category: formData.category
      };
      if (editingProduct) {
        const updated = await api.updateProduct(editingProduct.id, productData);
        setProducts(products.map((p) => p.id === updated.id ? updated : p));
        toast.success('Product updated successfully');
      } else {
        const created = await api.createProduct(productData);
        setProducts([...products, created]);
        toast.success('Product created successfully');
      }
      setIsModalOpen(false);
    } catch (error) {
      toast.error('Failed to save product');
    }
  };
  const handleOrderStatusChange = async (orderId: string) => {
    try {
      const updated = await api.updateOrderStatus(orderId, 'Completed');
      setOrders(orders.map((o) => o.id === updated.id ? updated : o));
      toast.success('Order marked as completed');
    } catch (error) {
      toast.error('Failed to update order status');
    }
  };
  const handleDeleteOrder = async (orderId: string) => {
    if (window.confirm('Are you sure you want to delete this order?')) {
      try {
        await api.deleteOrder(orderId);
        setOrders(orders.filter((o) => o.id !== orderId));
        toast.success('Order deleted successfully');
      } catch (error) {
        toast.error('Failed to delete order');
      }
    }
  };
  const filteredProducts = products.filter(
    (p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category?.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const filteredOrders = orders.filter(
    (o) =>
    o.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    o.customerName.toLowerCase().includes(searchTerm.toLowerCase())
  );
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Admin Dashboard
            </h1>
            <p className="text-gray-500">
              Manage your store inventory and orders
            </p>
          </div>
          {activeTab === 'products' &&
          <Button onClick={() => handleOpenModal()}>
              <Plus className="mr-2 h-4 w-4" /> Add New Product
            </Button>
          }
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
          <button
            onClick={() => setActiveTab('products')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'products' ? 'bg-white text-primary shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}>

            <Package className="inline-block mr-2 h-4 w-4" />
            Product Management
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'orders' ? 'bg-white text-primary shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}>

            <ShoppingBag className="inline-block mr-2 h-4 w-4" />
            Order Management
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6 flex items-center space-x-4">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-full">
                <Package className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Total Products
                </p>
                <h3 className="text-2xl font-bold">{products.length}</h3>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 flex items-center space-x-4">
              <div className="p-3 bg-red-100 text-red-600 rounded-full">
                <AlertCircle className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Low Stock Items
                </p>
                <h3 className="text-2xl font-bold">
                  {products.filter((p) => p.stock < 10).length}
                </h3>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 flex items-center space-x-4">
              <div className="p-3 bg-yellow-100 text-yellow-600 rounded-full">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Pending Orders
                </p>
                <h3 className="text-2xl font-bold">
                  {orders.filter((o) => o.status === 'Pending').length}
                </h3>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 flex items-center space-x-4">
              <div className="p-3 bg-green-100 text-green-600 rounded-full">
                <CheckCircle className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Completed Orders
                </p>
                <h3 className="text-2xl font-bold">
                  {orders.filter((o) => o.status === 'Completed').length}
                </h3>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Products Tab Content */}
        {activeTab === 'products' &&
        <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Products</CardTitle>
                <div className="relative w-64">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
                  <Input
                  placeholder="Search products..."
                  className="pl-8"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)} />

                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                    <tr>
                      <th className="px-6 py-3">Product</th>
                      <th className="px-6 py-3">Category</th>
                      <th className="px-6 py-3">Price</th>
                      <th className="px-6 py-3">Stock</th>
                      <th className="px-6 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {isLoading ?
                  <tr>
                        <td colSpan={5} className="text-center py-8">
                          Loading...
                        </td>
                      </tr> :
                  filteredProducts.length === 0 ?
                  <tr>
                        <td
                      colSpan={5}
                      className="text-center py-8 text-gray-500">

                          No products found
                        </td>
                      </tr> :

                  filteredProducts.map((product) =>
                  <tr
                    key={product.id}
                    className="bg-white border-b hover:bg-gray-50">

                          <td className="px-6 py-4 font-medium text-gray-900">
                            <div className="flex items-center gap-3">
                              <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="w-10 h-10 rounded object-cover" />

                              {product.name}
                            </div>
                          </td>
                          <td className="px-6 py-4">{product.category}</td>
                          <td className="px-6 py-4">
                            {formatLKR(product.price)}
                          </td>
                          <td className="px-6 py-4">
                            <Badge
                        variant={
                        product.stock < 10 ? 'destructive' : 'success'
                        }>

                              {product.stock}
                            </Badge>
                          </td>
                          <td className="px-6 py-4 text-right space-x-2">
                            <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleOpenModal(product)}>

                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        onClick={() => handleDelete(product.id)}>

                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </td>
                        </tr>
                  )
                  }
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        }

        {/* Orders Tab Content */}
        {activeTab === 'orders' &&
        <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Orders</CardTitle>
                <div className="relative w-64">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
                  <Input
                  placeholder="Search orders..."
                  className="pl-8"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)} />

                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                    <tr>
                      <th className="px-6 py-3">Order ID</th>
                      <th className="px-6 py-3">Customer</th>
                      <th className="px-6 py-3">Date</th>
                      <th className="px-6 py-3">Total</th>
                      <th className="px-6 py-3">Status</th>
                      <th className="px-6 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.length === 0 ?
                  <tr>
                        <td
                      colSpan={6}
                      className="text-center py-8 text-gray-500">

                          No orders found
                        </td>
                      </tr> :

                  filteredOrders.map((order) =>
                  <tr
                    key={order.id}
                    className="bg-white border-b hover:bg-gray-50">

                          <td className="px-6 py-4 font-medium text-gray-900">
                            {order.id}
                          </td>
                          <td className="px-6 py-4">
                            <div>
                              <p className="font-medium">
                                {order.customerName}
                              </p>
                              <p className="text-xs text-gray-500">
                                {order.customerEmail}
                              </p>
                            </div>
                          </td>
                          <td className="px-6 py-4">{order.date}</td>
                          <td className="px-6 py-4 font-medium">
                            {formatLKR(order.total)}
                          </td>
                          <td className="px-6 py-4">
                            <Badge
                        variant={
                        order.status === 'Completed' ?
                        'success' :
                        'warning'
                        }>

                              {order.status}
                            </Badge>
                          </td>
                          <td className="px-6 py-4 text-right space-x-2">
                            {order.status === 'Pending' &&
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-green-600 hover:text-green-700 hover:bg-green-50"
                        onClick={() =>
                        handleOrderStatusChange(order.id)
                        }>

                                <CheckCircle className="h-4 w-4 mr-1" />
                                Complete
                              </Button>
                      }
                            <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        onClick={() => handleDeleteOrder(order.id)}>

                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </td>
                        </tr>
                  )
                  }
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        }

        {/* Add/Edit Product Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={editingProduct ? 'Edit Product' : 'Add New Product'}>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Product Name"
              value={formData.name}
              onChange={(e) =>
              setFormData({
                ...formData,
                name: e.target.value
              })
              }
              required />

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Price (LKR)"
                type="number"
                min="1000"
                step="100"
                value={formData.price}
                onChange={(e) =>
                setFormData({
                  ...formData,
                  price: e.target.value
                })
                }
                required />

              <Input
                label="Stock Quantity"
                type="number"
                value={formData.stock}
                onChange={(e) =>
                setFormData({
                  ...formData,
                  stock: e.target.value
                })
                }
                required />

            </div>
            <Input
              label="Category"
              value={formData.category}
              onChange={(e) =>
              setFormData({
                ...formData,
                category: e.target.value
              })
              }
              required />


            {/* Image Upload Section */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Product Image</label>
              <div className="flex flex-col gap-3">
                <div className="flex gap-2">
                  <Input
                    placeholder="Image URL or upload file"
                    value={
                    formData.imageUrl.startsWith('data:') ?
                    'Image uploaded' :
                    formData.imageUrl
                    }
                    onChange={(e) => {
                      setFormData({
                        ...formData,
                        imageUrl: e.target.value
                      });
                      setImagePreview(e.target.value);
                    }}
                    className="flex-1" />

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => fileInputRef.current?.click()}>

                    <Upload className="h-4 w-4 mr-2" />
                    Upload
                  </Button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden" />

                </div>
                {imagePreview &&
                <div className="relative w-full h-40 bg-gray-100 rounded-lg overflow-hidden border">
                    <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full h-full object-contain" />

                  </div>
                }
                {!imagePreview &&
                <div className="flex items-center justify-center w-full h-40 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                    <div className="text-center text-gray-500">
                      <ImageIcon className="h-8 w-8 mx-auto mb-2" />
                      <p className="text-sm">No image selected</p>
                    </div>
                  </div>
                }
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Description</label>
              <textarea
                className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                value={formData.description}
                onChange={(e) =>
                setFormData({
                  ...formData,
                  description: e.target.value
                })
                }
                required />

            </div>
            <div className="flex justify-end gap-2 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsModalOpen(false)}>

                Cancel
              </Button>
              <Button type="submit">
                {editingProduct ? 'Save Changes' : 'Create Product'}
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </Layout>);

}