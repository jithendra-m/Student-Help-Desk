import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '@/lib/api';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { motion } from 'framer-motion';

export default function Login() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState<'student' | 'staff' | 'admin'>('student');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const checkUser = useAuthStore((s) => s.checkUser);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (isSignUp) {
        // Spring Boot /api/auth/register
        const { data } = await api.post('/auth/register', { email, password, fullName, role });
        localStorage.setItem('jwt', data.token);
        
        toast({ title: "Account created successfully!" });
        await checkUser();
        navigate('/');
      } else {
        // Spring Boot /api/auth/login
        const { data } = await api.post('/auth/login', { email, password });
        localStorage.setItem('jwt', data.token);

        await checkUser();
        toast({ title: "Logged in successfully!" });
        navigate('/');
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.response?.data || error.message || "An error occurred during authentication.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/50 p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md rounded-2xl bg-card p-8 shadow-elevated"
      >
        <div className="text-center mb-8">
          <h1 className="font-display text-3xl font-bold">CampusFix</h1>
          <p className="text-muted-foreground mt-2">
            {isSignUp ? 'Create a new account' : 'Welcome back, please log in'}
          </p>
        </div>

        <form onSubmit={handleAuth} className="space-y-4">
          {isSignUp && (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Full Name</label>
                <Input required value={fullName} onChange={e => setFullName(e.target.value)} placeholder="John Doe" />
              </div>
              <div>
                <label className="text-sm font-medium">Role</label>
                <select 
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background disabled:cursor-not-allowed disabled:opacity-50"
                  value={role} 
                  onChange={e => setRole(e.target.value as any)}
                >
                  <option value="student">Student</option>
                  <option value="staff">Staff</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
            </div>
          )}

          <div>
            <label className="text-sm font-medium">Email Address</label>
            <Input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="user@campus.edu" />
          </div>

          <div>
            <label className="text-sm font-medium">Password</label>
            <Input required type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" />
          </div>

          <Button type="submit" className="w-full gradient-hero text-primary-foreground" disabled={isLoading}>
            {isLoading ? 'Processing...' : (isSignUp ? 'Sign Up' : 'Log In')}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm">
          <p className="text-muted-foreground">
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button 
              type="button" 
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-primary hover:underline font-medium"
            >
              {isSignUp ? 'Log in' : 'Sign up'}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
