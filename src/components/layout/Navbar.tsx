import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import {
  ShoppingCart,
  LogOut,
  User as UserIcon,
  GraduationCap } from
'lucide-react';
import { Button } from '../ui/Button';
export function Navbar() {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  return (
    <nav className="sticky top-0 z-40 w-full border-b bg-primary text-primary-foreground shadow-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link
          to={user?.role === 'ADMIN' ? '/admin' : '/shop'}
          className="flex items-center gap-2 font-bold text-xl">

          <GraduationCap className="h-8 w-8" />
          <span>Uni Mart</span>
        </Link>

        <div className="flex items-center gap-4">
          {user &&
          <div className="flex items-center gap-2 text-sm font-medium bg-primary-foreground/10 px-3 py-1 rounded-full">
              <UserIcon className="h-4 w-4" />
              <span>
                {user.username} ({user.role})
              </span>
            </div>
          }

          {user?.role === 'USER' &&
          <Link to="/shop/cart">
              <Button variant="secondary" size="sm" className="relative">
                <ShoppingCart className="h-4 w-4 mr-2" />
                Cart
                {totalItems > 0 &&
              <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                    {totalItems}
                  </span>
              }
              </Button>
            </Link>
          }

          {user &&
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            className="text-primary-foreground hover:bg-primary-foreground/20 hover:text-white">

              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          }
        </div>
      </div>
    </nav>);

}