import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { signUpWithEmail, signInWithGoogle } from '@/lib/supabase';
import Button from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AuthLayout, GoogleButton } from './Login';

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 8) {
      return toast.error('Password must be at least 8 characters');
    }
    setLoading(true);
    try {
      await signUpWithEmail({
        email: form.email,
        password: form.password,
        fullName: form.fullName,
      });
      toast.success('Account created! Check your email to verify.');
      navigate('/verify-email', { state: { email: form.email } });
    } catch (err) {
      toast.error(err.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    try {
      await signInWithGoogle();
    } catch (err) {
      toast.error(err.message || 'Google signup failed');
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start free. 3 credits included. No card required."
    >
      <GoogleButton onClick={handleGoogle} label="Sign up with Google" />
      <div className="flex items-center gap-3 my-5">
        <div className="flex-1 h-px bg-gray-200" />
        <span className="text-xs text-gray-400">or</span>
        <div className="flex-1 h-px bg-gray-200" />
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Full name"
          type="text"
          placeholder="Jane Doe"
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          leftIcon={<User className="w-4 h-4" />}
          required
        />
        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          leftIcon={<Mail className="w-4 h-4" />}
          required
        />
        <Input
          label="Password"
          type="password"
          placeholder="At least 8 characters"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          leftIcon={<Lock className="w-4 h-4" />}
          required
          minLength={8}
        />
        <Button type="submit" variant="primary" className="w-full" loading={loading}>
          Create Account <ArrowRight className="w-4 h-4" />
        </Button>
      </form>
      <p className="mt-6 text-center text-xs text-gray-500">
        By signing up, you agree to our{' '}
        <Link to="/legal/terms" className="text-emerald-600 hover:underline">Terms</Link> and{' '}
        <Link to="/legal/privacy" className="text-emerald-600 hover:underline">Privacy Policy</Link>.
      </p>
      <p className="mt-3 text-center text-sm text-gray-500">
        Already have an account?{' '}
        <Link to="/login" className="text-emerald-600 hover:underline font-medium">Log in</Link>
      </p>
    </AuthLayout>
  );
}
