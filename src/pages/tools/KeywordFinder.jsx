import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Search, Download } from 'lucide-react';
import toast from 'react-hot-toast';
import { endpoints } from '@/lib/api';
import { formatNumber, formatCurrency, difficultyBadge, exportToCSV } from '@/lib/utils';
import Button from '@/components/Button';
import { Input, Select } from '@/components/Input';
import { Card } from '@/components/Card';
import Badge from '@/components/Badge';
import Table, { THead, TBody, TR, TH, TD } from '@/components/Table';
import { Spinner } from '@/components/Spinner';
import { EmptyState } from '@/components/EmptyState';

export default function KeywordFinder() {
  const [form, setForm] = useState({ seed: '', country: 'us' });
  const [data, setData] = useState(null);

  const find = useMutation({
    mutationFn: async (payload) => (await endpoints.findKeywords(payload)).data,
    onSuccess: (d) => {
      setData(d);
      toast.success(`Found ${d.keywords.length} keywords`);
    },
    onError: (e) => toast.error(e.message),
  });

  const submit = (e) => {
    e.preventDefault();
    if (!form.seed) return toast.error('Enter a seed keyword');
    find.mutate(form);
  };

  const handleExport = () => {
    if (!data?.keywords?.length) return;
    exportToCSV(`keywords-${data.seed}.csv`, data.keywords, [
      'keyword', 'volume', 'difficulty', 'cpc', 'intent',
    ]);
    toast.success('CSV downloaded');
  };

  return (
    <div className="space-y-4">
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Search className="w-5 h-5 text-emerald-500" />
          <h2 className="text-h3 font-semibold text-navy-900">Find low-competition keywords</h2>
        </div>
        <form onSubmit={submit} className="flex flex-wrap gap-3 items-end">
          <div className="flex-1 min-w-[200px]">
            <Input
              label="Seed keyword"
              placeholder="e.g., best laptop under $500"
              value={form.seed}
              onChange={(e) => setForm({ ...form, seed: e.target.value })}
            />
          </div>
          <div className="w-40">
            <Select
              label="Country"
              value={form.country}
              onChange={(e) => setForm({ ...form, country: e.target.value })}
            >
              <option value="us">USA</option>
              <option value="gb">UK</option>
              <option value="ae">UAE</option>
              <option value="ca">Canada</option>
              <option value="au">Australia</option>
            </Select>
          </div>
          <Button type="submit" variant="primary" loading={find.isPending}>
            Find keywords
          </Button>
        </form>
      </Card>

      {find.isPending && (
        <Card className="py-20 flex justify-center"><Spinner size="lg" /></Card>
      )}

      {!find.isPending && !data && (
        <Card className="py-20">
          <EmptyState
            icon={<Search className="w-6 h-6" />}
            title="Ready to research"
            description="Enter a seed keyword. We filter for volumes 50–1,500 and difficulty under 30 — perfect for new blogs."
          />
        </Card>
      )}

      {data && !find.isPending && (
        <Card>
          <div className="p-4 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h3 className="text-sm font-semibold text-navy-900">
                {data.keywords.length} keywords for "{data.seed}"
              </h3>
              {data.cached && <Badge variant="info">Cached</Badge>}
            </div>
            <Button size="sm" variant="secondary" leftIcon={<Download className="w-3.5 h-3.5" />} onClick={handleExport}>
              Export CSV
            </Button>
          </div>
          {data.keywords.length === 0 ? (
            <div className="p-8 text-center text-sm text-gray-500">
              No low-competition keywords found. Try a broader seed.
            </div>
          ) : (
            <Table>
              <THead>
                <TR>
                  <TH>Keyword</TH>
                  <TH align="right">Volume</TH>
                  <TH align="right">Difficulty</TH>
                  <TH align="right">CPC</TH>
                  <TH align="right">Intent</TH>
                </TR>
              </THead>
              <TBody>
                {data.keywords.map((k, i) => {
                  const d = difficultyBadge(k.difficulty);
                  return (
                    <TR key={i}>
                      <TD className="font-medium text-navy-900">{k.keyword}</TD>
                      <TD align="right">{formatNumber(k.volume)}</TD>
                      <TD align="right">
                        <Badge variant={d.cls.replace('badge-', '')}>{d.label} · {k.difficulty}</Badge>
                      </TD>
                      <TD align="right">{formatCurrency(k.cpc)}</TD>
                      <TD align="right">
                        <Badge variant="neutral">{k.intent}</Badge>
                      </TD>
                    </TR>
                  );
                })}
              </TBody>
            </Table>
          )}
        </Card>
      )}
    </div>
  );
}
