import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { RefreshCw, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import { endpoints } from '@/lib/api';
import Button from '@/components/Button';
import { Input } from '@/components/Input';
import { Card } from '@/components/Card';
import { Spinner } from '@/components/Spinner';
import { EmptyState } from '@/components/EmptyState';

export default function RepurposeEngine() {
  const [title, setTitle] = useState('');
  const [data, setData] = useState(null);
  const [tab, setTab] = useState('pinterest');

  const run = useMutation({
    mutationFn: async (payload) => (await endpoints.repurpose(payload)).data,
    onSuccess: (d) => { setData(d); toast.success('Ideas ready'); },
    onError: (e) => toast.error(e.message),
  });

  const submit = (e) => {
    e.preventDefault();
    if (!title) return toast.error('Enter article title');
    run.mutate({ articleTitle: title });
  };

  const TABS = [
    { key: 'pinterest', label: 'Pinterest' },
    { key: 'twitter', label: 'Twitter' },
    { key: 'newsletter', label: 'Newsletter' },
    { key: 'video', label: 'Video' },
    { key: 'leadMagnet', label: 'Lead Magnet' },
  ];

  return (
    <div className="space-y-4">
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <RefreshCw className="w-5 h-5 text-emerald-500" />
          <h2 className="text-h3 font-semibold text-navy-900">Repurpose any article</h2>
        </div>
        <form onSubmit={submit} className="flex gap-3">
          <div className="flex-1">
            <Input
              placeholder="e.g., Best Budget Laptops Under $500 in 2026"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <Button type="submit" variant="primary" loading={run.isPending}>
            Generate ideas
          </Button>
        </form>
      </Card>

      {run.isPending && <Card className="py-20 flex justify-center"><Spinner size="lg" /></Card>}

      {!run.isPending && !data && (
        <Card className="py-20">
          <EmptyState
            icon={<RefreshCw className="w-6 h-6" />}
            title="Ready to multiply reach"
            description="Turn one article into pins, threads, newsletters, and short video hooks."
          />
        </Card>
      )}

      {data && !run.isPending && (
        <Card>
          <div className="flex border-b border-gray-100 overflow-x-auto no-scrollbar">
            {TABS.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`px-4 h-10 text-sm font-medium whitespace-nowrap ${
                  tab === t.key
                    ? 'text-emerald-600 border-b-2 border-emerald-500'
                    : 'text-gray-500 hover:text-navy-900'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="p-6">
            {tab === 'leadMagnet' ? (
              <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-4">
                <p className="text-sm font-semibold text-emerald-900">{data.ideas.leadMagnet?.title}</p>
                <p className="text-xs text-emerald-800 mt-1">{data.ideas.leadMagnet?.description}</p>
              </div>
            ) : (
              <ul className="space-y-2">
                {(data.ideas[tab] || []).map((idea, i) => (
                  <li key={i} className="flex items-start gap-2 p-3 rounded-lg bg-gray-50 text-sm text-navy-700">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{typeof idea === 'string' ? idea : JSON.stringify(idea)}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}
