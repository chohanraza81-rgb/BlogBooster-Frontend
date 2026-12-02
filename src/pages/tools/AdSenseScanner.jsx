import { useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { ShieldCheck, ExternalLink, CheckCircle2, XCircle, Link2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { endpoints } from '@/lib/api';
import { formatRelative } from '@/lib/utils';
import Button from '@/components/Button';
import { Input } from '@/components/Input';
import { Card } from '@/components/Card';
import Badge from '@/components/Badge';
import ScoreCircle from '@/components/ScoreCircle';
import { Spinner } from '@/components/Spinner';
import { EmptyState } from '@/components/EmptyState';

const LABELS = {
  has_ssl: 'HTTPS enabled',
  has_title: 'Title tag present',
  has_meta_description: 'Meta description',
  has_h1: 'H1 heading',
  sufficient_content: '500+ words on page',
  has_internal_links: 'Internal links',
  images_have_alt: 'Images have alt text',
  has_about_page: 'About page exists',
  has_contact_page: 'Contact page exists',
  has_privacy_policy: 'Privacy Policy page',
  has_terms: 'Terms page',
};

export default function AdSenseScanner() {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState(null);

  const { data: history } = useQuery({
    queryKey: ['adsense-history'],
    queryFn: async () => (await endpoints.adsenseHistory()).data.scans,
  });

  const scan = useMutation({
    mutationFn: async (payload) => (await endpoints.adsenseScan(payload)).data,
    onSuccess: (data) => { setResult(data); toast.success(`Score: ${data.score}/100`); },
    onError: (e) => toast.error(e.message),
  });

  const submit = (e) => {
    e.preventDefault();
    if (!/^https?:\/\//.test(url)) return toast.error('Enter a valid URL (http/https)');
    scan.mutate({ url });
  };

  return (
    <div className="grid lg:grid-cols-5 gap-6">
      {/* Left: Form */}
      <div className="lg:col-span-2 space-y-4">
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <ShieldCheck className="w-5 h-5 text-emerald-500" />
            <h2 className="text-h3 font-semibold text-navy-900">Scan your blog</h2>
          </div>
          <form onSubmit={submit} className="space-y-4">
            <Input
              label="Blog URL"
              placeholder="https://yourblog.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              leftIcon={<Link2 className="w-4 h-4" />}
            />
            <Button type="submit" variant="primary" className="w-full" loading={scan.isPending}>
              Scan for AdSense readiness
            </Button>
          </form>
          <p className="text-xs text-gray-500 mt-3">
            We check 11 factors Google looks at before approving sites.
          </p>
        </Card>

        {history && history.length > 0 && (
          <Card className="p-4">
            <p className="text-micro uppercase text-gray-500 mb-2">Recent scans</p>
            <ul className="space-y-1.5">
              {history.slice(0, 5).map((s) => (
                <li key={s.id} className="flex items-center justify-between text-sm p-1.5 rounded-lg hover:bg-gray-50">
                  <span className="truncate text-navy-700">{s.domain || s.url}</span>
                  <span className="text-xs text-gray-400">{formatRelative(s.created_at)}</span>
                </li>
              ))}
            </ul>
          </Card>
        )}
      </div>

      {/* Right: Result */}
      <div className="lg:col-span-3">
        {!result && !scan.isPending && (
          <Card className="h-full min-h-[400px] flex items-center justify-center">
            <EmptyState
              icon={<ShieldCheck className="w-6 h-6" />}
              title="Ready to scan"
              description="Paste your blog URL on the left to get your AdSense readiness score and a fix list."
            />
          </Card>
        )}

        {scan.isPending && (
          <Card className="h-full min-h-[400px] flex items-center justify-center">
            <div className="text-center">
              <Spinner size="lg" className="mx-auto" />
              <p className="text-sm text-gray-500 mt-3">Scanning pages and checking 11 factors…</p>
            </div>
          </Card>
        )}

        {result && !scan.isPending && (
          <div className="space-y-4">
            <Card className="p-6">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <ScoreCircle score={result.score} size={120} />
                <div className="text-center sm:text-left flex-1">
                  <h3 className="text-h2 font-bold text-navy-900">
                    {result.score >= 80 ? 'You are AdSense-ready' : result.score >= 50 ? 'Almost there' : 'Needs work'}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {result.score >= 80
                      ? 'Apply now — you meet the key requirements.'
                      : 'Fix the items below to increase approval chances.'}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3 justify-center sm:justify-start">
                    <Badge variant="neutral">{result.domain}</Badge>
                    <Badge variant="success">{result.crawlSummary.wordCount} words</Badge>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-h3 font-semibold text-navy-900 mb-3">Checks</h3>
              <ul className="space-y-1.5">
                {Object.entries(result.checks).map(([key, ok]) => (
                  <li key={key} className="flex items-center gap-2 py-1.5">
                    {ok ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                    )}
                    <span className={`text-sm ${ok ? 'text-navy-700' : 'text-navy-900 font-medium'}`}>
                      {LABELS[key] || key}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>

            {result.fixes && result.fixes.length > 0 && (
              <Card className="p-6">
                <h3 className="text-h3 font-semibold text-navy-900 mb-3">AI-powered fixes</h3>
                <div className="space-y-3">
                  {result.fixes.map((fix, i) => (
                    <div key={i} className="rounded-lg border border-gray-200 p-3">
                      <p className="text-sm font-medium text-navy-900">{fix.title}</p>
                      <p className="text-xs text-gray-600 mt-1">{fix.fixSummary}</p>
                      {fix.codeOrText && (
                        <pre className="mt-2 p-2 bg-gray-50 rounded text-[11px] text-navy-700 overflow-x-auto whitespace-pre-wrap">
                          {fix.codeOrText}
                        </pre>
                      )}
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
