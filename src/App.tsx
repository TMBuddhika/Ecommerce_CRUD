import React, { Component } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { LoginPage } from './pages/LoginPage';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { ShopPage } from './pages/shop/ShopPage';
import { CartPage } from './pages/shop/CartPage';
import { CheckoutPage } from './pages/shop/CheckoutPage';
// Protected Route Component
const ProtectedRoute = ({
  children,
  allowedRole



}: {children: React.ReactNode;allowedRole?: 'ADMIN' | 'USER';}) => {
  const { user, isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  if (allowedRole && user?.role !== allowedRole) {
    // Redirect to appropriate dashboard if role doesn't match
    return <Navigate to={user?.role === 'ADMIN' ? '/admin' : '/shop'} replace />;
  }
  return <>{children}</>;
};
export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route path="/login" element={<LoginPage />} />

            {/* Admin Routes */}
            <Route
              path="/admin"
              element={
              <ProtectedRoute allowedRole="ADMIN">
                  <AdminDashboard />
                </ProtectedRoute>
              } />


            {/* User Routes */}
            <Route
              path="/shop"
              element={
              <ProtectedRoute allowedRole="USER">
                  <ShopPage />
                </ProtectedRoute>
              } />

            <Route
              path="/shop/cart"
              element={
              <ProtectedRoute allowedRole="USER">
                  <CartPage />
                </ProtectedRoute>
              } />

            <Route
              path="/shop/checkout"
              element={
              <ProtectedRoute allowedRole="USER">
                  <CheckoutPage />
                </ProtectedRoute>
              } />


            {/* Default Redirect */}
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>);

}