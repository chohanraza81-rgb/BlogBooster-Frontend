import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MailCheck } from 'lucide-react';
import { AuthLayout } from './Login';
import Button from '@/components/ui/Button';

export default function VerifyEmail() {
  const location = useLocation();
  const email = location.state?.email || 'your email';

  return (
    <AuthLayout
      title="Check your inbox"
      subtitle="One more step to unlock your BlogBooster account."
    >
      <div className="flex flex-col items-center text-center py-4">
        <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mb-4">
          <MailCheck className="w-8 h-8 text-emerald-500" />
        </div>
        <p className="text-sm text-navy-700">
          We sent a verification link to <strong>{email}</strong>.
          Click the link to verify and start using BlogBooster.
        </p>
        <p className="mt-3 text-xs text-gray-500">
          Didn't receive it? Check spam, or wait a minute and try again.
        </p>
        <div className="mt-6 flex gap-2 w-full">
          <Link to="/login" className="flex-1">
            <Button variant="secondary" className="w-full">Back to login</Button>
          </Link>
          <Link to="/signup" className="flex-1">
            <Button variant="primary" className="w-full">New signup</Button>
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}
