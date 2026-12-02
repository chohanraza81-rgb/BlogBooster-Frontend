import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { FileText, Sparkles, Copy, Save, Wand2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { endpoints } from '@/lib/api';
import { copyToClipboard } from '@/lib/utils';
import Button from '@/components/Button';
import { Input, Textarea, Select } from '@/components/Input';
import { Card } from '@/components/Card';
import Badge from '@/components/Badge';
import { Spinner } from '@/components/Spinner';
import { EmptyState } from '@/components/EmptyState';
import { useOutletContext } from 'react-router-dom';

export default function ArticleWriter() {
  const { isPro, triggerUpgrade } = useOutletContext();
  const [form, setForm] = useState({
    title: '', keyword: '', secondaries: '', tone: 'Professional', words: 1500,
  });
  const [result, setResult] = useState(null);
  const [tab, setTab] = useState('content');

  const write = useMutation({
    mutationFn: async (payload) => (await endpoints.writeArticle(payload)).data,
    onSuccess: (data) => { setResult(data); toast.success('Article generated'); },
    onError: (e) => toast.error(e.message),
  });

  const humanize = useMutation({
    mutationFn: async (id) => (await endpoints.humanizeArticle(id)).data,
    onSuccess: (data) => {
      setResult((r) => ({ ...r, article: data.article, aiScore: data.article.ai_score, humanScore: data.article.human_score }));
      toast.success('Article humanized');
    },
    onError: (e) => toast.error(e.message),
  });

  const submit = (e) => {
    e.preventDefault();
    if (!form.title || !form.keyword) return toast.error('Title and keyword required');
    write.mutate({
      title: form.title,
      keyword: form.keyword,
      secondaries: form.secondaries.split(',').map((s) => s.trim()).filter(Boolean),
      tone: form.tone,
      words: Number(form.words),
    });
  };

  const handleCopy = async () => {
    if (!result?.article?.content) return;
    const ok = await copyToClipboard(result.article.content);
    toast[ok ? 'success' : 'error'](ok ? 'Copied to clipboard' : 'Copy failed');
  };

  return (
    <div className="grid lg:grid-cols-5 gap-6">
      {/* Form */}
      <div className="lg:col-span-2">
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-5 h-5 text-emerald-500" />
            <h2 className="text-h3 font-semibold text-navy-900">Write an article</h2>
          </div>
          <form onSubmit={submit} className="space-y-4">
            <Input
              label="Article title"
              placeholder="e.g., Best Budget Laptops Under $500 in 2026"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
            <Input
              label="Main keyword"
              placeholder="e.g., best laptop under $500"
              value={form.keyword}
              onChange={(e) => setForm({ ...form, keyword: e.target.value })}
            />
            <Input
              label="Secondary keywords"
              placeholder="Comma separated (optional)"
              value={form.secondaries}
              onChange={(e) => setForm({ ...form, secondaries: e.target.value })}
              hint="e.g., budget laptop, student laptop, cheap laptop"
            />
            <div className="grid grid-cols-2 gap-3">
              <Select
                label="Tone"
                value={form.tone}
                onChange={(e) => setForm({ ...form, tone: e.target.value })}
              >
                <option>Professional</option>
                <option>Casual</option>
                <option>Storytelling</option>
              </Select>
              <Select
                label="Word count"
                value={form.words}
                onChange={(e) => setForm({ ...form, words: e.target.value })}
              >
                <option value={1000}>1000 words</option>
                <option value={1500}>1500 words</option>
                <option value={2000}>2000 words</option>
                <option value={3000}>3000 words</option>
              </Select>
            </div>
            <Button type="submit" variant="primary" className="w-full" loading={write.isPending}>
              Generate article
            </Button>
          </form>
        </Card>
      </div>

      {/* Result */}
      <div className="lg:col-span-3">
        {!result && !write.isPending && (
          <Card className="min-h-[400px] flex items-center justify-center">
            <EmptyState
              icon={<FileText className="w-6 h-6" />}
              title="Ready to write"
              description="Fill the form on the left. AI will generate a full article with meta tags, FAQ, and comparison table."
            />
          </Card>
        )}

        {write.isPending && (
          <Card className="min-h-[400px] flex items-center justify-center">
            <div className="text-center">
              <Spinner size="lg" className="mx-auto" />
              <p className="text-sm text-gray-500 mt-3">Writing your article… ~20s</p>
            </div>
          </Card>
        )}

        {result && !write.isPending && (
          <div className="space-y-4">
            <Card className="p-4">
              <div className="flex flex-wrap items-center gap-2 justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="success">AI: {result.aiScore}</Badge>
                  <Badge variant="info">Human: {result.humanScore}</Badge>
                  <Badge variant="neutral">{result.wordCount} words</Badge>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="ghost" leftIcon={<Copy className="w-3.5 h-3.5" />} onClick={handleCopy}>
                    Copy
                  </Button>
                  {isPro ? (
                    <Button
                      size="sm"
                      variant="pro"
                      leftIcon={<Wand2 className="w-3.5 h-3.5" />}
                      loading={humanize.isPending}
                      onClick={() => humanize.mutate(result.article.id)}
                    >
                      Humanize
                    </Button>
                  ) : (
                    <Button size="sm" variant="pro" onClick={() => triggerUpgrade('pro')}>
                      <Sparkles className="w-3.5 h-3.5" /> Humanize (Pro)
                    </Button>
                  )}
                </div>
              </div>
            </Card>

            <Card className="overflow-hidden">
              <div className="flex border-b border-gray-100">
                {[
                  { key: 'content', label: 'Article' },
                  { key: 'meta', label: 'Meta' },
                ].map((t) => (
                  <button
                    key={t.key}
                    onClick={() => setTab(t.key)}
                    className={`px-4 h-10 text-sm font-medium ${
                      tab === t.key
                        ? 'text-emerald-600 border-b-2 border-emerald-500'
                        : 'text-gray-500 hover:text-navy-900'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <div className="p-6 max-h-[600px] overflow-y-auto">
                {tab === 'content' && (
                  <div className="prose-blog text-sm text-navy-700 leading-relaxed whitespace-pre-wrap">
                    {result.article.content}
                  </div>
                )}
                {tab === 'meta' && (
                  <dl className="space-y-4">
                    <div>
                      <dt className="text-micro text-gray-500 uppercase mb-1">Meta title</dt>
                      <dd className="text-sm text-navy-900">{result.article.meta_title || '—'}</dd>
                    </div>
                    <div>
                      <dt className="text-micro text-gray-500 uppercase mb-1">Meta description</dt>
                      <dd className="text-sm text-navy-700">{result.article.meta_description || '—'}</dd>
                    </div>
                    <div>
                      <dt className="text-micro text-gray-500 uppercase mb-1">Keywords</dt>
                      <dd className="flex flex-wrap gap-1.5 mt-1">
                        {(result.article.keywords || []).map((k) => (
                          <Badge key={k} variant="neutral">{k}</Badge>
                        ))}
                      </dd>
                    </div>
                  </dl>
                )}
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
