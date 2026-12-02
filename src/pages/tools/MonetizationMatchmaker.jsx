import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { DollarSign, TrendingUp, Clock, Target } from 'lucide-react';
import toast from 'react-hot-toast';
import { endpoints } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';
import Button from '@/components/Button';
import { Input, Select } from '@/components/Input';
import { Card } from '@/components/Card';
import Badge from '@/components/Badge';
import { Spinner } from '@/components/Spinner';
import { EmptyState } from '@/components/EmptyState';

export default function MonetizationMatchmaker() {
  const [form, setForm] = useState({ traffic: 1000, niche: 'tech', country: 'USA' });
  const [data, setData] = useState(null);

  const run = useMutation({
    mutationFn: async (payload) => (await endpoints.monetization(payload)).data,
    onSuccess: (d) => { setData(d); toast.success('Plan ready'); },
    onError: (e) => toast.error(e.message),
  });

  const submit = (e) => {
    e.preventDefault();
    run.mutate({ ...form, traffic: Number(form.traffic) });
  };

  return (
    <div className="grid lg:grid-cols-5 gap-6">
      <div className="lg:col-span-2">
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <DollarSign className="w-5 h-5 text-emerald-500" />
            <h2 className="text-h3 font-semibold text-navy-900">Monetization plan</h2>
          </div>
          <form onSubmit={submit} className="space-y-4">
            <Input
              label="Current monthly pageviews"
              type="number"
              value={form.traffic}
              onChange={(e) => setForm({ ...form, traffic: e.target.value })}
            />
            <Input
              label="Niche"
              value={form.niche}
              onChange={(e) => setForm({ ...form, niche: e.target.value })}
            />
            <Select
              label="Country"
              value={form.country}
              onChange={(e) => setForm({ ...form, country: e.target.value })}
            >
              <option>USA</option>
              <option>UK</option>
              <option>UAE</option>
              <option>Canada</option>
              <option>Australia</option>
            </Select>
            <Button type="submit" variant="primary" className="w-full" loading={run.isPending}>
              Generate plan
            </Button>
          </form>
        </Card>
      </div>

      <div className="lg:col-span-3">
        {run.isPending && <Card className="py-20 flex justify-center"><Spinner size="lg" /></Card>}

        {!run.isPending && !data && (
          <Card className="py-20">
            <EmptyState
              icon={<DollarSign className="w-6 h-6" />}
              title="Ready to monetize"
              description="Enter your traffic level. Get the exact earning methods to start now."
            />
          </Card>
        )}

        {data && !run.isPending && (
          <div className="space-y-4">
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <Badge variant="success">{data.plan.level} pageviews</Badge>
                  <p className="text-sm text-gray-500 mt-2">Expected starting income</p>
                  <p className="text-h1 font-bold text-emerald-600 tnum">
                    {formatCurrency(data.plan.expectedMonthlyUSD)}/mo
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">First results in</p>
                  <p className="text-lg font-semibold text-navy-900">~{data.plan.timelineWeeks} weeks</p>
                </div>
              </div>
            </Card>

            <div className="space-y-3">
              {data.plan.primaryMethods.map((m, i) => (
                <Card key={i} className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-emerald-500" />
                    <h3 className="text-sm font-semibold text-navy-900">{m.method}</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{m.why}</p>
                  <ol className="space-y-1">
                    {m.steps.map((s, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-navy-700">
                        <span className="w-5 h-5 rounded-full bg-gray-100 text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 tnum">
                          {j + 1}
                        </span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ol>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
