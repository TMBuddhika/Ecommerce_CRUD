import React from 'react';
import { Navbar } from './Navbar';
import { Toaster } from 'sonner';
interface LayoutProps {
  children: React.ReactNode;
}
export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">{children}</main>
      <footer className="border-t bg-white py-6 text-center text-sm text-gray-500">
        <div className="container mx-auto">
          &copy; {new Date().getFullYear()} Uni Mart. All rights reserved.
          University Merchandise Store.
        </div>
      </footer>
      <Toaster position="top-right" />
    </div>);

}