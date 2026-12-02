import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <div className="text-center max-w-md">
        <p className="text-[80px] font-bold text-navy-900 leading-none tnum">404</p>
        <h1 className="mt-4 text-h2 font-semibold text-navy-900">Page not found</h1>
        <p className="mt-2 text-sm text-gray-500">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6 flex flex-wrap gap-2 justify-center">
          <Link to="/">
            <Button variant="primary" leftIcon={<Home className="w-4 h-4" />}>
              Go home
            </Button>
          </Link>
          <button onClick={() => window.history.back()}>
            <Button variant="secondary" leftIcon={<ArrowLeft className="w-4 h-4" />}>
              Go back
            </Button>
          </button>
        </div>
      </div>
    </div>
  );
}
