import { useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import {
  ImageIcon, Sparkles, Copy, Download, ExternalLink,
  Pin, Clock, Tag, AlertCircle, RefreshCw,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { endpoints } from '@/lib/api';
import { copyToClipboard, formatRelative } from '@/lib/utils';
import Button from '@/components/Button';
import { Input } from '@/components/Input';
import { Card } from '@/components/Card';
import Badge from '@/components/Badge';
import { Spinner } from '@/components/Spinner';
import { EmptyState } from '@/components/EmptyState';

export default function PinterestKit() {
  const [form, setForm] = useState({
    articleTitle: '',
    articleUrl: '',
    niche: 'general',
    isAffiliate: false,
  });
  const [kit, setKit] = useState(null);
  const [activeTab, setActiveTab] = useState('images');

  const { data: history } = useQuery({
    queryKey: ['pinterest-history'],
    queryFn: async () => (await endpoints.pinterestHistory()).data.history,
  });

  const generate = useMutation({
    mutationFn: async (payload) => (await endpoints.generatePinterest(payload)).data,
    onSuccess: (data) => {
      setKit(data.kit);
      toast.success('Pinterest kit ready!');
    },
    onError: (e) => toast.error(e.message),
  });

  const submit = (e) => {
    e.preventDefault();
    if (form.articleTitle.trim().length < 5) {
      return toast.error('Article title required (min 5 chars)');
    }
    generate.mutate({
      articleTitle: form.articleTitle.trim(),
      articleUrl: form.articleUrl.trim(),
      niche: form.niche,
      isAffiliate: form.isAffiliate,
    });
  };

  const copy = async (text, label) => {
    const ok = await copyToClipboard(text);
    toast[ok ? 'success' : 'error'](ok ? `${label} copied` : 'Copy failed');
  };

  const copyAll = async () => {
    if (!kit) return;
    const text = `📌 PIN TITLE\n${kit.pin_titles[0]}\n\n📝 DESCRIPTION\n${kit.description}\n\n📋 BOARDS\n${kit.boards.join(', ')}\n\n⏰ BEST TIME\n${kit.best_time}${kit.affiliate_disclosure ? `\n\n⚠️ DISCLOSURE\n${kit.affiliate_disclosure}` : ''}`;
    await copy(text, 'Full kit');
  };

  const downloadImage = async (url, idx) => {
    try {
      const res = await fetch(url);
      const blob = await res.blob();
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `pinterest-pin-${idx + 1}.png`;
      a.click();
      URL.revokeObjectURL(a.href);
    } catch {
      toast.error('Download failed');
    }
  };

  const TABS = [
    { key: 'images', label: 'Images', icon: ImageIcon },
    { key: 'copy', label: 'Copy & Post', icon: Copy },
  ];

  return (
    <div className="grid lg:grid-cols-5 gap-6">
      {/* Form */}
      <div className="lg:col-span-2 space-y-4">
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Pin className="w-5 h-5 text-red-500" />
            <h2 className="text-h3 font-semibold text-navy-900">Pinterest Kit</h2>
            <Badge variant="pro" showStar>Premium</Badge>
          </div>
          <p className="text-sm text-gray-500 mb-4">
            Article se Pinterest-ready images + copy generate karein.
          </p>
          <form onSubmit={submit} className="space-y-4">
            <Input
              label="Article title"
              placeholder="e.g., Best Budget Laptops Under $500 in 2026"
              value={form.articleTitle}
              onChange={(e) => setForm({ ...form, articleTitle: e.target.value })}
              required
            />
            <Input
              label="Article URL (optional)"
              placeholder="https://yourblog.com/article"
              value={form.articleUrl}
              onChange={(e) => setForm({ ...form, articleUrl: e.target.value })}
            />
            <Input
              label="Niche"
              placeholder="e.g., tech, food, travel"
              value={form.niche}
              onChange={(e) => setForm({ ...form, niche: e.target.value })}
            />
            <label className="flex items-start gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isAffiliate}
                onChange={(e) => setForm({ ...form, isAffiliate: e.target.checked })}
                className="w-4 h-4 mt-0.5 rounded border-gray-300 text-emerald-500 focus:ring-emerald-500"
              />
              <span className="text-sm text-navy-700">
                Ye affiliate content hai
                <span className="block text-xs text-gray-500">
                  Description mein #ad #affiliate auto-add hoga
                </span>
              </span>
            </label>
            <Button
              type="submit"
              variant="primary"
              className="w-full"
              loading={generate.isPending}
              leftIcon={<Sparkles className="w-4 h-4" />}
            >
              {generate.isPending ? 'Generating kit… (~60s)' : 'Generate Pinterest Kit'}
            </Button>
          </form>
          <p className="text-xs text-gray-500 mt-3">
            3 credits · 3 images · ~60 seconds
          </p>
        </Card>

        {history && history.length > 0 && (
          <Card className="p-4">
            <p className="text-micro uppercase text-gray-500 mb-2">Recent kits</p>
            <ul className="space-y-1.5">
              {history.slice(0, 5).map((h) => (
                <li
                  key={h.id}
                  className="flex items-center justify-between text-sm p-1.5 rounded-lg hover:bg-gray-50 cursor-pointer"
                  onClick={() => endpoints.getPinterestKit(h.id).then(r => setKit(r.data.kit))}
                >
                  <span className="truncate text-navy-700">{h.article_title}</span>
                  <span className="text-xs text-gray-400">{formatRelative(h.created_at)}</span>
                </li>
              ))}
            </ul>
          </Card>
        )}
      </div>

      {/* Result */}
      <div className="lg:col-span-3">
        {!kit && !generate.isPending && (
          <Card className="h-full min-h-[400px] flex items-center justify-center">
            <EmptyState
              icon={<Pin className="w-6 h-6" />}
              title="Pinterest-ready in seconds"
              description="Article title daalein. Hum 3 Pinterest images + optimized title, description, boards, aur best posting time generate karenge."
            />
          </Card>
        )}

        {generate.isPending && (
          <Card className="h-full min-h-[400px] flex items-center justify-center">
            <div className="text-center">
              <Spinner size="lg" className="mx-auto" />
              <p className="text-sm text-gray-500 mt-3">Generating 3 Pinterest images… ~60s</p>
              <p className="text-xs text-gray-400 mt-1">Imagen 3.0 se images ban rahi hain</p>
            </div>
          </Card>
        )}

        {kit && !generate.isPending && (
          <div className="space-y-4">
            {/* Header */}
            <Card className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-navy-900 truncate">{kit.article_title}</p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {kit.image_urls?.length || 0} images · {kit.status}
                  </p>
                </div>
                <Button size="sm" variant="primary" onClick={copyAll} leftIcon={<Copy className="w-3.5 h-3.5" />}>
                  Copy all
                </Button>
              </div>
            </Card>

            {/* Tabs */}
            <Card className="overflow-hidden">
              <div className="flex border-b border-gray-100">
                {TABS.map((t) => (
                  <button
                    key={t.key}
                    onClick={() => setActiveTab(t.key)}
                    className={`flex-1 h-11 flex items-center justify-center gap-2 text-sm font-medium ${
                      activeTab === t.key
                        ? 'text-emerald-600 border-b-2 border-emerald-500'
                        : 'text-gray-500 hover:text-navy-900'
                    }`}
                  >
                    <t.icon className="w-4 h-4" />
                    {t.label}
                  </button>
                ))}
              </div>

              {activeTab === 'images' && (
                <div className="p-4 grid sm:grid-cols-2 gap-3">
                  {(kit.image_urls || []).map((url, i) => (
                    <div key={i} className="group relative rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
                      <div className="aspect-[2/3]">
                        <img src={url} alt={`Pin ${i + 1}`} className="w-full h-full object-cover" />
                      </div>
                      <div className="absolute inset-0 bg-navy-900/0 group-hover:bg-navy-900/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <button
                          onClick={() => downloadImage(url, i)}
                          className="p-2 rounded-full bg-white text-navy-900 shadow-lg"
                          title="Download"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-white/90 text-xs font-medium tnum">
                        {i + 1}
                      </span>
                    </div>
                  ))}
                  {(!kit.image_urls || kit.image_urls.length === 0) && (
                    <div className="col-span-2 py-8 text-center text-sm text-gray-500">
                      Images generate nahi ho payi. Retry karein.
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'copy' && (
                <div className="p-6 space-y-5">
                  {/* Titles */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Tag className="w-3.5 h-3.5 text-emerald-500" />
                      <p className="text-micro uppercase text-gray-500">Pin titles</p>
                    </div>
                    <div className="space-y-1.5">
                      {kit.pin_titles.map((t, i) => (
                        <button
                          key={i}
                          onClick={() => copy(t, `Title ${i + 1}`)}
                          className="w-full text-left p-2.5 rounded-lg border border-gray-200 hover:border-emerald-300 hover:bg-emerald-50/30 text-sm text-navy-900"
                        >
                          {t}
                          <span className="float-right text-xs text-gray-400">{t.length}/100</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-micro uppercase text-gray-500">Description</span>
                      </div>
                      <button
                        onClick={() => copy(kit.description, 'Description')}
                        className="text-xs text-emerald-600 hover:underline"
                      >
                        Copy
                      </button>
                    </div>
                    <div className="p-3 rounded-lg bg-gray-50 border border-gray-200 text-sm text-navy-700 whitespace-pre-wrap">
                      {kit.description}
                      {kit.affiliate_disclosure && (
                        <p className="mt-2 pt-2 border-t border-gray-200 text-xs text-amber-700">
                          ⚠️ {kit.affiliate_disclosure}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Boards */}
                  <div>
                    <p className="text-micro uppercase text-gray-500 mb-2">Suggested boards</p>
                    <div className="flex flex-wrap gap-1.5">
                      {kit.boards.map((b, i) => (
                        <button
                          key={i}
                          onClick={() => copy(b, 'Board name')}
                          className="px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 hover:bg-emerald-100"
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Best time */}
                  {kit.best_time && (
                    <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-50 border border-amber-200">
                      <Clock className="w-4 h-4 text-amber-600 mt-0.5" />
                      <div>
                        <p className="text-xs font-medium text-amber-900">Best time to post</p>
                        <p className="text-sm text-amber-800">{kit.best_time}</p>
                      </div>
                    </div>
                  )}

                  {/* How to post */}
                  <div className="flex items-start gap-2 p-3 rounded-lg bg-blue-50 border border-blue-200">
                    <AlertCircle className="w-4 h-4 text-blue-600 mt-0.5" />
                    <div className="text-xs text-blue-900">
                      <p className="font-medium">Kaise post karein:</p>
                      <ol className="mt-1 list-decimal list-inside space-y-0.5">
                        <li>Image download karein (Images tab)</li>
                        <li>Pinterest pe jayein → Create Pin</li>
                        <li>Image upload karein</li>
                        <li>Title + Description paste karein</li>
                        <li>Board select karein</li>
                        <li>Article URL add karein</li>
                        <li>Publish!</li>
                      </ol>
                    </div>
                  </div>

                  <Button variant="primary" className="w-full" onClick={copyAll}>
                    <Copy className="w-4 h-4" /> Copy entire kit
                  </Button>
                </div>
              )}
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
