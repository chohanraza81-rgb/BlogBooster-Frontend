import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { User, CreditCard, AlertTriangle, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { endpoints } from '@/lib/api';
import { supabase } from '@/lib/supabase';
import Button from '@/components/Button';
import { Card } from '@/components/Card';
import Badge from '@/components/Badge';
import { Spinner } from '@/components/Spinner';

export default function Settings() {
  const navigate = useNavigate();
  const [confirmDelete, setConfirmDelete] = useState(false);

  const { data: profile, isLoading } = useQuery({
    queryKey: ['profile'],
    queryFn: async () => (await endpoints.getProfile()).data.profile,
  });

  const handleDelete = async () => {
    if (!confirmDelete) return setConfirmDelete(true);
    try {
      await endpoints.deleteAccount();
      await supabase.auth.signOut();
      toast.success('Account deleted');
      navigate('/');
    } catch (e) {
      toast.error(e.message);
    }
  };

  if (isLoading) return <div className="py-20 flex justify-center"><Spinner size="lg" /></div>;

  return (
    <div className="max-w-2xl space-y-4">
      {/* Profile */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <User className="w-4 h-4 text-emerald-500" />
          <h2 className="text-h3 font-semibold text-navy-900">Profile</h2>
        </div>
        <dl className="space-y-3">
          <div>
            <dt className="text-micro text-gray-500 uppercase">Full name</dt>
            <dd className="text-sm text-navy-900 mt-1">{profile?.fullName || '—'}</dd>
          </div>
          <div>
            <dt className="text-micro text-gray-500 uppercase">Email</dt>
            <dd className="text-sm text-navy-900 mt-1">{profile?.email}</dd>
          </div>
        </dl>
      </Card>

      {/* Plan */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <CreditCard className="w-4 h-4 text-emerald-500" />
          <h2 className="text-h3 font-semibold text-navy-900">Plan</h2>
        </div>
        <div className="flex items-center justify-between p-4 rounded-lg bg-gray-50">
          <div>
            <p className="text-sm font-semibold text-navy-900 capitalize">{profile?.plan} Plan</p>
            <p className="text-xs text-gray-500 mt-0.5">
              {profile?.plan === 'pro' ? 'Unlimited tools' : `${profile?.creditsLeft} credits left`}
            </p>
          </div>
          {profile?.plan === 'pro' ? (
            <Badge variant="pro" showStar>Pro</Badge>
          ) : (
            <Button size="sm" variant="pro" onClick={() => navigate('/pricing')}>
              Upgrade
            </Button>
          )}
        </div>
      </Card>

      {/* Danger zone */}
      <Card className="p-6 border-red-200">
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle className="w-4 h-4 text-red-500" />
          <h2 className="text-h3 font-semibold text-red-600">Danger zone</h2>
        </div>
        <p className="text-sm text-gray-600 mb-4">
          Deleting your account removes all projects, articles, and data permanently. This cannot be undone.
        </p>
        <Button
          variant={confirmDelete ? 'danger' : 'secondary'}
          leftIcon={<Trash2 className="w-4 h-4" />}
          onClick={handleDelete}
        >
          {confirmDelete ? 'Click again to confirm deletion' : 'Delete my account'}
        </Button>
      </Card>
    </div>
  );
}
