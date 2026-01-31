import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter } from
'../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { GraduationCap, Lock, User } from 'lucide-react';
import { toast } from 'sonner';
export function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    try {
      if (username === 'Admin' && password === 'admin123') {
        login(username, 'ADMIN');
        toast.success('Welcome back, Admin!');
        navigate('/admin');
      } else if (username === 'User' && password === 'user123') {
        login(username, 'USER');
        toast.success('Welcome to Uni Mart!');
        navigate('/shop');
      } else {
        toast.error('Invalid credentials. Please try again.');
      }
    } catch (error) {
      toast.error('An error occurred during login.');
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <Card className="w-full max-w-md shadow-xl border-t-4 border-t-primary">
        <CardHeader className="text-center space-y-4 pb-8">
          <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
            <GraduationCap className="h-12 w-12 text-primary" />
          </div>
          <div>
            <CardTitle className="text-3xl font-bold text-primary">
              Uni Mart
            </CardTitle>
            <p className="text-muted-foreground mt-2">
              University Merchandise Portal
            </p>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="pl-10"
                  required />

              </div>
            </div>
            <div className="space-y-2">
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10"
                  required />

              </div>
            </div>
            <Button
              type="submit"
              className="w-full"
              size="lg"
              isLoading={isLoading}>

              Sign In
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col text-sm text-center text-gray-500 bg-gray-50 p-6 rounded-b-lg">
          <p className="font-medium mb-2">Demo Credentials:</p>
          <div className="grid grid-cols-2 gap-4 w-full">
            <div className="bg-white p-2 rounded border text-xs">
              <span className="font-bold block text-primary">Admin</span>
              Pass: admin123
            </div>
            <div className="bg-white p-2 rounded border text-xs">
              <span className="font-bold block text-primary">User</span>
              Pass: user123
            </div>
          </div>
        </CardFooter>
      </Card>
    </div>);

}