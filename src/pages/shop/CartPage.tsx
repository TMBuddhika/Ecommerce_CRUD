import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Layout } from '../../components/layout/Layout';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter } from
'../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useCart } from '../../contexts/CartContext';
import { formatLKR } from '../../utils/formatCurrency';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from 'lucide-react';
export function CartPage() {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } =
  useCart();
  const navigate = useNavigate();
  if (items.length === 0) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="bg-gray-100 p-6 rounded-full mb-6">
            <ShoppingBag className="h-12 w-12 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Your cart is empty
          </h2>
          <p className="text-gray-500 mb-8 max-w-md">
            Looks like you haven't added any university merchandise to your cart
            yet.
          </p>
          <Link to="/shop">
            <Button size="lg">Start Shopping</Button>
          </Link>
        </div>
      </Layout>);

  }
  const tax = totalPrice * 0.08;
  const finalTotal = totalPrice + tax;
  return (
    <Layout>
      <div className="space-y-8">
        {/* Back Button */}
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>

        <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) =>
            <Card
              key={item.id}
              className="flex flex-col sm:flex-row overflow-hidden">

                <div className="w-full sm:w-32 h-32 bg-gray-100 shrink-0">
                  <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-full h-full object-cover" />

                </div>
                <div className="flex-1 p-4 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-lg">{item.name}</h3>
                      <p className="text-sm text-gray-500">{item.category}</p>
                    </div>
                    <p className="font-bold text-lg">
                      {formatLKR(item.price * item.quantity)}
                    </p>
                  </div>

                  <div className="flex justify-between items-center mt-4">
                    <div className="flex items-center space-x-2">
                      <Button
                      variant="outline"
                      size="sm"
                      className="h-8 w-8 p-0"
                      onClick={() =>
                      updateQuantity(item.id, item.quantity - 1)
                      }>

                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-8 text-center font-medium">
                        {item.quantity}
                      </span>
                      <Button
                      variant="outline"
                      size="sm"
                      className="h-8 w-8 p-0"
                      onClick={() =>
                      updateQuantity(item.id, item.quantity + 1)
                      }>

                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                    <Button
                    variant="ghost"
                    size="sm"
                    className="text-red-500 hover:text-red-600 hover:bg-red-50"
                    onClick={() => removeFromCart(item.id)}>

                      <Trash2 className="h-4 w-4 mr-2" /> Remove
                    </Button>
                  </div>
                </div>
              </Card>
            )}

            <div className="flex justify-between pt-4">
              <Link to="/shop">
                <Button variant="ghost">
                  <ArrowLeft className="mr-2 h-4 w-4" /> Continue Shopping
                </Button>
              </Link>
              <Button
                variant="outline"
                onClick={clearCart}
                className="text-red-500 border-red-200 hover:bg-red-50">

                Clear Cart
              </Button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-medium">{formatLKR(totalPrice)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Shipping</span>
                  <span className="font-medium text-green-600">Free</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Tax (8%)</span>
                  <span className="font-medium">{formatLKR(tax)}</span>
                </div>
                <div className="border-t pt-4 flex justify-between items-center">
                  <span className="font-bold text-lg">Total</span>
                  <span className="font-bold text-xl text-primary">
                    {formatLKR(finalTotal)}
                  </span>
                </div>
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full"
                  size="lg"
                  onClick={() => navigate('/shop/checkout')}>

                  Proceed to Checkout
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </Layout>);

}