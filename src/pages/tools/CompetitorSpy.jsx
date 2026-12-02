import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Crown, Link2, Lock } from 'lucide-react';
import toast from 'react-hot-toast';
import { useOutletContext } from 'react-router-dom';
import { endpoints } from '@/lib/api';
import { formatNumber } from '@/lib/utils';
import Button from '@/components/Button';
import { Input } from '@/components/Input';
import { Card } from '@/components/Card';
import Badge from '@/components/Badge';
import Table, { THead, TBody, TR, TH, TD } from '@/components/Table';
import { Spinner } from '@/components/Spinner';
import { EmptyState } from '@/components/EmptyState';

export default function CompetitorSpy() {
  const { isPro, triggerUpgrade } = useOutletContext();
  const [url, setUrl] = useState('');
  const [data, setData] = useState(null);
  const [tab, setTab] = useState('keywords');

  const analyze = useMutation({
    mutationFn: async (payload) => (await endpoints.analyzeCompetitor(payload)).data,
    onSuccess: (d) => { setData(d); toast.success('Analysis complete'); },
    onError: (e) => toast.error(e.message),
  });

  const submit = (e) => {
    e.preventDefault();
    if (!isPro) return triggerUpgrade('pro');
    if (!/^https?:\/\//.test(url)) return toast.error('Enter a valid URL');
    analyze.mutate({ competitorUrl: url });
  };

  if (!isPro) {
    return (
      <Card className="p-10 text-center">
        <div className="w-14 h-14 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-4">
          <Lock className="w-6 h-6" />
        </div>
        <h2 className="text-h2 font-bold text-navy-900">Competitor Spy Pro</h2>
        <p className="mt-2 text-sm text-gray-500 max-w-md mx-auto">
          See competitor weak keywords, content gaps, thin pages, and monetization gaps.
          Steal the exact plays a new blogger can win.
        </p>
        <Button variant="pro" className="mt-5" onClick={() => triggerUpgrade('pro')}>
          <Crown className="w-4 h-4" /> Upgrade to Pro — $19/mo
        </Button>
      </Card>
    );
  }

  const tabs = [
    { key: 'keywords', label: 'Steal keywords' },
    { key: 'gaps', label: 'Content gaps' },
    { key: 'weak', label: 'Weak pages' },
    { key: 'monetization', label: 'Monetization' },
    { key: 'ai', label: 'AI visibility' },
  ];

  return (
    <div className="space-y-4">
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Crown className="w-5 h-5 text-amber-500" />
          <h2 className="text-h3 font-semibold text-navy-900">Analyze a competitor</h2>
          <Badge variant="pro" showStar>Pro</Badge>
        </div>
        <form onSubmit={submit} className="flex gap-3">
          <div className="flex-1">
            <Input
              placeholder="https://competitor.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              leftIcon={<Link2 className="w-4 h-4" />}
            />
          </div>
          <Button type="submit" variant="primary" loading={analyze.isPending}>
            Analyze
          </Button>
        </form>
      </Card>

      {analyze.isPending && (
        <Card className="py-20 flex justify-center">
          <div className="text-center">
            <Spinner size="lg" className="mx-auto" />
            <p className="text-sm text-gray-500 mt-3">Crawling competitor pages… ~30-60s</p>
          </div>
        </Card>
      )}

      {!analyze.isPending && !data && (
        <Card className="py-20">
          <EmptyState
            icon={<Crown className="w-6 h-6" />}
            title="Ready to spy"
            description="Paste a competitor URL. We'll find their weaknesses and your winnable plays."
          />
        </Card>
      )}

      {data && !analyze.isPending && (
        <>
          <Card className="p-5">
            <p className="text-sm text-navy-700 leading-relaxed">{data.insights?.summary}</p>
          </Card>

          <Card className="overflow-hidden">
            <div className="flex border-b border-gray-100 overflow-x-auto no-scrollbar">
              {tabs.map((t) => (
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

            <div className="p-4">
              {tab === 'keywords' && (
                <Table>
                  <THead>
                    <TR>
                      <TH>Keyword</TH>
                      <TH align="right">Volume</TH>
                      <TH align="right">Their rank</TH>
                    </TR>
                  </THead>
                  <TBody>
                    {data.stealKeywords.map((k, i) => (
                      <TR key={i}>
                        <TD className="font-medium text-navy-900">{k.keyword}</TD>
                        <TD align="right">{formatNumber(k.volume)}</TD>
                        <TD align="right">
                          <Badge variant={k.position > 10 ? 'success' : 'info'}>#{k.position}</Badge>
                        </TD>
                      </TR>
                    ))}
                  </TBody>
                </Table>
              )}

              {tab === 'gaps' && (
                <ul className="space-y-2">
                  {data.insights.contentGaps.map((g, i) => (
                    <li key={i} className="flex items-start gap-2 p-3 rounded-lg bg-gray-50">
                      <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold flex items-center justify-center shrink-0">
                        {i + 1}
                      </span>
                      <span className="text-sm text-navy-700">{g}</span>
                    </li>
                  ))}
                </ul>
              )}

              {tab === 'weak' && (
                <ul className="space-y-2">
                  {data.insights.weakPages.map((w, i) => (
                    <li key={i} className="p-3 rounded-lg bg-gray-50 text-sm">
                      <p className="font-medium text-navy-900 truncate">{w.url}</p>
                      <p className="text-xs text-gray-600 mt-1">{w.weakness}</p>
                    </li>
                  ))}
                </ul>
              )}

              {tab === 'monetization' && (
                <ul className="space-y-2">
                  {data.insights.monetizationGaps.map((m, i) => (
                    <li key={i} className="p-3 rounded-lg bg-amber-50 text-sm text-amber-900">
                      {m}
                    </li>
                  ))}
                </ul>
              )}

              {tab === 'ai' && (
                <ul className="space-y-2">
                  {data.insights.aiVisibilityGaps.map((a, i) => (
                    <li key={i} className="p-3 rounded-lg bg-blue-50 text-sm text-blue-900">
                      {a}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Card>

          {data.insights?.youVsThem && Object.keys(data.insights.youVsThem).length > 0 && (
            <Card className="p-6">
              <h3 className="text-h3 font-semibold text-navy-900 mb-3">You vs Them</h3>
              <Table>
                <THead>
                  <TR>
                    <TH>Metric</TH>
                    <TH align="right">You</TH>
                    <TH align="right">Competitor</TH>
                  </TR>
                </THead>
                <TBody>
                  {Object.entries(data.insights.youVsThem).map(([key, val]) => (
                    <TR key={key}>
                      <TD className="font-medium text-navy-900 capitalize">{key.replace(/_/g, ' ')}</TD>
                      <TD align="right">{val.you ?? '—'}</TD>
                      <TD align="right">{val.them ?? '—'}</TD>
                    </TR>
                  ))}
                </TBody>
              </Table>
            </Card>
          )}
        </>
      )}
    </div>
  );
}
