import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../../components/layout/Layout';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter } from
'../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../services/api';
import { formatLKR } from '../../utils/formatCurrency';
import { CheckCircle2, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
export function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    studentId: '',
    address: '',
    city: '',
    zipCode: ''
  });
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      // Create order via API
      await api.createOrder({
        items: items,
        total: totalPrice * 1.08,
        customerName: `${formData.firstName} ${formData.lastName}`,
        customerEmail: formData.email,
        date: new Date().toISOString().split('T')[0],
        status: 'Pending',
        username: user?.username
      });
      setIsLoading(false);
      setIsSuccess(true);
      clearCart();
      toast.success('Order placed successfully!');
    } catch (error) {
      setIsLoading(false);
      toast.error('Failed to place order');
    }
  };
  if (isSuccess) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center py-16 text-center max-w-lg mx-auto">
          <div className="bg-green-100 p-6 rounded-full mb-6 animate-in zoom-in duration-300">
            <CheckCircle2 className="h-16 w-16 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Order Confirmed!
          </h2>
          <p className="text-gray-500 mb-8">
            Thank you for your purchase. Your order has been received and is
            being processed. You will receive an email confirmation shortly.
          </p>
          <Button size="lg" onClick={() => navigate('/shop')}>
            Back to Shop
          </Button>
        </div>
      </Layout>);

  }
  if (items.length === 0) {
    navigate('/shop');
    return null;
  }
  const tax = totalPrice * 0.08;
  const finalTotal = totalPrice + tax;
  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>

        <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Checkout Form */}
          <Card>
            <CardHeader>
              <CardTitle>Shipping Information</CardTitle>
            </CardHeader>
            <CardContent>
              <form
                id="checkout-form"
                onSubmit={handleSubmit}
                className="space-y-4">

                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="First Name"
                    value={formData.firstName}
                    onChange={(e) =>
                    setFormData({
                      ...formData,
                      firstName: e.target.value
                    })
                    }
                    required />

                  <Input
                    label="Last Name"
                    value={formData.lastName}
                    onChange={(e) =>
                    setFormData({
                      ...formData,
                      lastName: e.target.value
                    })
                    }
                    required />

                </div>
                <Input
                  label="Email Address"
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                  setFormData({
                    ...formData,
                    email: e.target.value
                  })
                  }
                  required />

                <Input
                  label="Student ID (Optional)"
                  value={formData.studentId}
                  onChange={(e) =>
                  setFormData({
                    ...formData,
                    studentId: e.target.value
                  })
                  } />

                <Input
                  label="Dorm / Address"
                  value={formData.address}
                  onChange={(e) =>
                  setFormData({
                    ...formData,
                    address: e.target.value
                  })
                  }
                  required />

                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="City"
                    value={formData.city}
                    onChange={(e) =>
                    setFormData({
                      ...formData,
                      city: e.target.value
                    })
                    }
                    required />

                  <Input
                    label="Zip Code"
                    value={formData.zipCode}
                    onChange={(e) =>
                    setFormData({
                      ...formData,
                      zipCode: e.target.value
                    })
                    }
                    required />

                </div>
              </form>
            </CardContent>
          </Card>

          {/* Order Summary */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="max-h-60 overflow-y-auto space-y-3 pr-2">
                  {items.map((item) =>
                  <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-gray-600">
                        {item.quantity}x {item.name}
                      </span>
                      <span className="font-medium">
                        {formatLKR(item.price * item.quantity)}
                      </span>
                    </div>
                  )}
                </div>

                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Subtotal</span>
                    <span className="font-medium">{formatLKR(totalPrice)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Tax (8%)</span>
                    <span className="font-medium">{formatLKR(tax)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-2 border-t">
                    <span>Total</span>
                    <span className="text-primary">
                      {formatLKR(finalTotal)}
                    </span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button
                  type="submit"
                  form="checkout-form"
                  className="w-full"
                  size="lg"
                  isLoading={isLoading}>

                  Place Order
                </Button>
              </CardFooter>
            </Card>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 text-sm text-blue-800">
              <p className="font-semibold mb-1">Note for Students:</p>
              <p>
                Orders can be picked up at the Student Center between 9 AM - 5
                PM on weekdays. Please bring your student ID.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>);

}