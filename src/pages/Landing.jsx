import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight, Check, X, Zap, Crown, Star, Sparkles,
  FileText, Search, ShieldCheck, Map, RefreshCw, DollarSign, SpyIcon,
  Menu, X as XIcon, ChevronDown, TrendingUp, Users, Globe,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

// ─── Nav ────────────────────────────────────────────────────
function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-gray-200">
      <div className="container-landing h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-navy-900 flex items-center justify-center">
            <Zap className="w-4 h-4 text-emerald-500 fill-current" />
          </div>
          <span className="font-bold text-navy-900">BlogBooster</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm text-navy-700">
          <a href="#features" className="hover:text-navy-900">Features</a>
          <a href="#pricing" className="hover:text-navy-900">Pricing</a>
          <a href="#faq" className="hover:text-navy-900">FAQ</a>
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <Link to="/login">
            <Button variant="ghost" size="sm">Log in</Button>
          </Link>
          <Link to="/signup">
            <Button variant="primary" size="sm">
              Start Free <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
        </div>

        <button
          className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          onClick={() => setOpen(!open)}
        >
          {open ? <XIcon className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-gray-200 bg-white p-4 space-y-2">
          <a href="#features" className="block py-2 text-sm">Features</a>
          <a href="#pricing" className="block py-2 text-sm">Pricing</a>
          <a href="#faq" className="block py-2 text-sm">FAQ</a>
          <div className="pt-2 flex gap-2">
            <Link to="/login" className="flex-1">
              <Button variant="secondary" className="w-full">Log in</Button>
            </Link>
            <Link to="/signup" className="flex-1">
              <Button variant="primary" className="w-full">Start Free</Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

// ─── Hero ───────────────────────────────────────────────────
function Hero() {
  return (
    <section className="pt-20 pb-24 lg:pt-28 lg:pb-32 bg-white">
      <div className="container-landing grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Badge variant="success" className="mb-5">
            <Sparkles className="w-3 h-3" /> Built for new bloggers
          </Badge>
          <h1 className="text-display lg:text-hero font-bold text-navy-900 text-balance">
            Turn Your New Blog Into an <span className="text-emerald-500">Earning Machine</span> — In 6 Months
          </h1>
          <p className="mt-5 text-lg text-navy-700 max-w-lg text-balance">
            BlogBooster is the AI launch system that gets your blog AdSense-approved,
            ranking on Google, and earning from affiliate + email — without guesswork,
            without $99/month tools.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/signup">
              <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Start Free — No Card Required
              </Button>
            </Link>
            <a href="#how">
              <Button variant="secondary" size="lg">See how it works</Button>
            </a>
          </div>
          <p className="mt-4 text-xs text-gray-500">
            3 free credits included. No credit card. Cancel anytime.
          </p>
        </motion.div>

        {/* Screenshot mock */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-emerald-500/5 rounded-2xl blur-2xl" />
          <div className="relative card overflow-hidden shadow-lg">
            {/* Top bar */}
            <div className="h-10 bg-navy-900 flex items-center gap-1.5 px-4">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span className="ml-3 text-xs text-gray-300">blogbooster.app/dashboard</span>
            </div>
            {/* Body */}
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-micro text-gray-500 uppercase">AdSense Readiness</p>
                  <p className="text-h1 font-bold text-emerald-500 tnum">94/100</p>
                </div>
                <Badge variant="success">Excellent</Badge>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: 'Articles', value: '18', tone: 'emerald' },
                  { label: 'Keywords', value: '42', tone: 'navy' },
                  { label: 'Tasks', value: '12/30', tone: 'amber' },
                ].map((s) => (
                  <div key={s.label} className="rounded-lg border border-gray-200 p-3">
                    <p className="text-micro text-gray-500 uppercase">{s.label}</p>
                    <p className="text-h3 font-bold text-navy-900 tnum mt-1">{s.value}</p>
                  </div>
                ))}
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full w-[72%] bg-emerald-500" />
              </div>
              <p className="text-xs text-gray-500">Roadmap progress — Month 3 of 6</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Trust strip ────────────────────────────────────────────
function TrustStrip() {
  return (
    <section className="py-8 border-y border-gray-200 bg-gray-50">
      <div className="container-landing flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
        <span className="flex items-center gap-2"><Globe className="w-4 h-4" /> USA</span>
        <span className="w-1 h-1 rounded-full bg-gray-300" />
        <span>UK</span>
        <span className="w-1 h-1 rounded-full bg-gray-300" />
        <span>UAE</span>
        <span className="w-1 h-1 rounded-full bg-gray-300" />
        <span>Canada</span>
        <span className="w-1 h-1 rounded-full bg-gray-300" />
        <span>Australia</span>
        <span className="w-1 h-1 rounded-full bg-gray-300" />
        <span className="font-medium text-navy-700">Built for bloggers worldwide</span>
      </div>
    </section>
  );
}

// ─── How it works ───────────────────────────────────────────
function HowItWorks() {
  const steps = [
    { icon: Search, title: 'Scan Your Blog', desc: 'Paste your blog URL. BlogBooster scans it for AdSense readiness, SEO issues, and ranking opportunities in under 60 seconds.' },
    { icon: Map, title: 'Follow Your 6-Month Roadmap', desc: 'Get a personalized, month-by-month plan. Every task tells you exactly what to do, why it matters, and when to do it.' },
    { icon: TrendingUp, title: 'Write, Rank & Earn', desc: 'Generate citation-ready articles, steal weak keywords from competitors, and unlock AdSense + affiliate + email income — all from one dashboard.' },
  ];
  return (
    <section id="how" className="py-24 bg-white">
      <div className="container-landing">
        <div className="text-center mb-14">
          <h2 className="text-h1 font-bold text-navy-900">From Zero to Earning in 3 Simple Steps</h2>
          <p className="mt-3 text-navy-700 max-w-xl mx-auto">
            No SEO knowledge required. Follow the system, do the tasks, watch the progress.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
              className="card card-pad"
            >
              <div className="w-11 h-11 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                <s.icon className="w-5 h-5" />
              </div>
              <p className="text-micro text-gray-400 uppercase mb-1">Step {i + 1}</p>
              <h3 className="text-h3 font-semibold text-navy-900 mb-2">{s.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 7 Tools grid ───────────────────────────────────────────
function ToolsGrid() {
  const tools = [
    { icon: ShieldCheck, name: 'AdSense Readiness Scanner', desc: 'Score 0-100 with AI-powered fixes for every failing check.' },
    { icon: FileText, name: 'AEO Article Writer', desc: 'Answer-first, citation-ready articles with FAQ schema built in.' },
    { icon: Sparkles, name: 'Humanizer', desc: 'Make AI drafts sound natural — add contractions, personal tone.' },
    { icon: Search, name: 'Keyword Finder', desc: 'Low-competition, long-tail keywords a new blog can actually rank for.' },
    { icon: Crown, name: 'Competitor Spy Pro', desc: 'Find weak keywords, content gaps, and monetization gaps in competitors.', pro: true },
    { icon: Map, name: '6-Month Roadmap', desc: 'Personalized plan — month-by-month tasks with progress tracking.' },
    { icon: RefreshCw, name: 'Traffic & Repurpose Engine', desc: 'Repurpose every article into Pinterest pins, threads, newsletters.' },
    { icon: DollarSign, name: 'Monetization Matchmaker', desc: 'Traffic-based plan: AdSense, affiliate, or digital products — with steps.' },
  ];
  return (
    <section id="features" className="py-24 bg-gray-50">
      <div className="container-landing">
        <div className="text-center mb-14">
          <h2 className="text-h1 font-bold text-navy-900">Everything a New Blogger Needs</h2>
          <p className="mt-3 text-navy-700 max-w-xl mx-auto">
            Seven tools. One dashboard. All built for the blogger who is starting from zero.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tools.map((t) => (
            <div key={t.name} className="card card-pad card-hover relative">
              {t.pro && (
                <Badge variant="pro" className="absolute top-3 right-3" showStar>Pro</Badge>
              )}
              <div className="w-10 h-10 rounded-lg bg-navy-900 text-emerald-500 flex items-center justify-center mb-3">
                <t.icon className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-semibold text-navy-900 mb-1">{t.name}</h3>
              <p className="text-xs text-gray-600 leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Comparison table ───────────────────────────────────────
function Comparison() {
  const rows = [
    ['Price', '$19/mo', '$99/mo', '$139/mo'],
    ['Built for new bloggers', 'yes', 'no', 'no'],
    ['AdSense readiness scanner', 'yes', 'no', 'no'],
    ['6-month earning roadmap', 'yes', 'no', 'no'],
    ['AEO article writer', 'yes', 'no', 'no'],
    ['Humanizer included', 'yes', 'no', 'no'],
    ['Monetization matchmaker', 'yes', 'no', 'no'],
    ['Learning curve', 'Minutes', 'Weeks', 'Weeks'],
  ];
  const cell = (v) => {
    if (v === 'yes') return <Check className="w-4 h-4 text-emerald-500 mx-auto" />;
    if (v === 'no') return <X className="w-4 h-4 text-gray-300 mx-auto" />;
    return <span className="text-sm text-navy-700 font-medium tnum">{v}</span>;
  };
  return (
    <section className="py-24 bg-white">
      <div className="container-landing max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-h1 font-bold text-navy-900">Why Pay $99 for a Tool That Wasn't Built for You?</h2>
        </div>
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="h-14 px-4 text-left text-xs uppercase text-gray-600 font-medium">Feature</th>
                <th className="h-14 px-4 text-center bg-emerald-50">
                  <div className="flex flex-col items-center">
                    <span className="font-bold text-emerald-700">BlogBooster</span>
                    <span className="text-xs text-emerald-600 font-semibold tnum">$19/mo</span>
                  </div>
                </th>
                <th className="h-14 px-4 text-center">
                  <div className="flex flex-col items-center">
                    <span className="font-semibold text-navy-700">Ahrefs</span>
                    <span className="text-xs text-gray-500 tnum">$99/mo</span>
                  </div>
                </th>
                <th className="h-14 px-4 text-center">
                  <div className="flex flex-col items-center">
                    <span className="font-semibold text-navy-700">Semrush</span>
                    <span className="text-xs text-gray-500 tnum">$139/mo</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className="border-t border-gray-100">
                  <td className="h-12 px-4 text-sm text-navy-700">{row[0]}</td>
                  <td className="h-12 px-4 text-center bg-emerald-50/50">{cell(row[1])}</td>
                  <td className="h-12 px-4 text-center">{cell(row[2])}</td>
                  <td className="h-12 px-4 text-center">{cell(row[3])}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="text-center mt-8">
          <Link to="/signup">
            <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
              Try BlogBooster Free
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ───────────────────────────────────────────
function Testimonials() {
  const items = [
    { name: 'Sarah M.', country: 'USA', role: 'Food Blogger', quote: "I was rejected by AdSense twice. BlogBooster's scanner showed me exactly what was missing. Third attempt — approved in 9 days." },
    { name: 'Ahmed K.', country: 'UAE', role: 'Tech Blogger', quote: "The Competitor Spy feature showed me 12 keywords my rival was ranking for with weak pages. I rewrote them all. Three now sit in Google's top 10." },
    { name: 'Priya R.', country: 'India', role: 'Travel Blogger', quote: "As a beginner, I didn't know where to start. The 6-month roadmap told me exactly what to do each week. No more guesswork." },
    { name: 'James T.', country: 'UK', role: 'Finance Blogger', quote: "I was paying $99 for Ahrefs and barely using it. BlogBooster gives me the same keyword data plus a writer and a plan — for $19." },
    { name: 'Fatima S.', country: 'Pakistan', role: 'Lifestyle Blogger', quote: "The Humanizer made my AI drafts sound like me. My readers can't tell the difference, and Google hasn't penalized a single post." },
    { name: 'Liam O.', country: 'Australia', role: 'Outdoor Blogger', quote: "Month 6 on the roadmap: AdSense approved, 25 articles live, first $60 earned. The system works if you follow it." },
  ];
  return (
    <section className="py-24 bg-gray-50">
      <div className="container-landing">
        <div className="text-center mb-14">
          <h2 className="text-h1 font-bold text-navy-900">Bloggers Who Took Action</h2>
          <p className="mt-3 text-navy-700">
            Real people. Real workflows. Results not typical — your results depend on your effort.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((t) => (
            <div key={t.name} className="card card-pad">
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 text-amber-500 fill-current" />
                ))}
              </div>
              <p className="text-sm text-navy-700 leading-relaxed">"{t.quote}"</p>
              <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-navy-900 text-emerald-500 flex items-center justify-center text-xs font-semibold">
                  {t.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="text-xs font-semibold text-navy-900">{t.name} · {t.country}</p>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-gray-500 mt-8 max-w-2xl mx-auto">
          <em>Results shown are individual experiences. Blogging income depends on niche, effort, and consistency. BlogBooster does not guarantee earnings.</em>
        </p>
      </div>
    </section>
  );
}

// ─── Pricing ────────────────────────────────────────────────
function Pricing() {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      cta: 'Start Free',
      variant: 'secondary',
      features: [
        '3 total credits (one-time)',
        '1 blog project',
        '1 AdSense scan',
        '3 articles (watermarked)',
        '5 keywords per day',
        'View-only roadmap',
      ],
      excluded: ['Competitor Spy Pro', 'Humanizer', 'Unlimited credits'],
    },
    {
      name: 'Pro',
      price: '$19',
      period: '/month',
      cta: 'Upgrade to Pro',
      variant: 'primary',
      highlight: true,
      badge: 'MOST POPULAR',
      features: [
        'Unlimited* AI tools',
        '5 blog projects',
        'Unlimited AdSense scans + AI fixes',
        'Unlimited articles — no watermark',
        'Humanizer unlocked',
        'Competitor Spy Pro',
        'Full roadmap tracking',
        'AI Mentor chat',
        'Priority AI',
      ],
      excluded: [],
    },
    {
      name: 'Yearly',
      price: '$190',
      period: '/year',
      cta: 'Save $38 — Best Value',
      variant: 'pro',
      badge: 'BEST VALUE',
      badgeVariant: 'pro',
      highlight: true,
      yearly: true,
      features: [
        'Everything in Pro Monthly',
        '2 months FREE (save $38)',
        'Priority support',
        'Early access to new features',
      ],
      excluded: [],
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="container-landing">
        <div className="text-center mb-14">
          <h2 className="text-h1 font-bold text-navy-900">Simple Pricing. Real Value.</h2>
          <p className="mt-3 text-navy-700 max-w-xl mx-auto">
            Start free. Upgrade when you see results. Cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {plans.map((p) => (
            <div
              key={p.name}
              className={cn(
                'card card-pad relative',
                p.highlight && p.yearly
                  ? 'border-amber-300 shadow-md ring-1 ring-amber-200'
                  : p.highlight
                  ? 'border-emerald-300 shadow-md ring-1 ring-emerald-200'
                  : ''
              )}
            >
              {p.badge && (
                <Badge
                  variant={p.badgeVariant || 'success'}
                  className="absolute -top-3 left-1/2 -translate-x-1/2"
                  showStar={p.badgeVariant === 'pro'}
                >
                  {p.badge}
                </Badge>
              )}

              <div className="text-center pb-5 mb-5 border-b border-gray-100">
                <h3 className="text-h3 font-semibold text-navy-900">{p.name}</h3>
                <div className="mt-2 flex items-baseline justify-center gap-0.5">
                  <span className="text-display font-bold text-navy-900 tnum">{p.price}</span>
                  <span className="text-sm text-gray-500">{p.period}</span>
                </div>
              </div>

              <ul className="space-y-2.5 mb-6">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-navy-700">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
                {p.excluded.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-gray-400">
                    <X className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <Link to="/signup">
                <Button variant={p.variant} className="w-full">
                  {p.cta}
                </Button>
              </Link>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-gray-500 mt-8 max-w-2xl mx-auto">
          *Fair use policy applies. Automated bulk requests and commercial resale of outputs may
          be throttled to preserve service quality for all users.
          <Link to="/legal/terms" className="text-emerald-600 hover:underline ml-1">
            See Terms
          </Link>
        </p>
      </div>
    </section>
  );
}

// ─── FAQ ────────────────────────────────────────────────────
function FAQ() {
  const [open, setOpen] = useState(0);
  const qs = [
    { q: 'Is BlogBooster good for complete beginners?', a: 'Yes. The 6-month roadmap tells you exactly what to do each week — no SEO knowledge required. Every tool has plain-English guidance.' },
    { q: 'Will Google penalize my blog for using AI content?', a: "Google ranks helpful content, not 'AI-free' content. BlogBooster writes structured, citation-ready articles and includes a Humanizer to keep your voice natural. Always review before publishing." },
    { q: 'Can I cancel anytime?', a: 'Yes. Cancel from your dashboard in one click. You keep access until the end of your billing period.' },
    { q: 'Do you offer refunds?', a: 'Yes — 14-day refund policy on your first Pro purchase, no questions asked.' },
    { q: 'What happens after my 3 free credits run out?', a: "You'll see an upgrade prompt. Nothing is charged automatically." },
    { q: 'Do I need to install anything?', a: 'No. BlogBooster is 100% web-based. Works on desktop, tablet, and mobile.' },
    { q: 'Is my data safe?', a: 'Yes. We use Supabase (SOC 2 compliant) for authentication and storage. Your data is never sold or shared.' },
    { q: 'Can I use BlogBooster for multiple blogs?', a: 'Pro users can manage up to 5 blog projects. Free users get 1.' },
  ];
  return (
    <section id="faq" className="py-24 bg-gray-50">
      <div className="container-landing max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-h1 font-bold text-navy-900">Frequently Asked Questions</h2>
        </div>
        <div className="space-y-2">
          {qs.map((item, i) => (
            <div key={i} className="card overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="w-full flex items-center justify-between gap-4 p-5 text-left"
              >
                <span className="text-sm font-medium text-navy-900">{item.q}</span>
                <ChevronDown
                  className={cn(
                    'w-4 h-4 text-gray-400 shrink-0 transition-transform',
                    open === i && 'rotate-180'
                  )}
                />
              </button>
              {open === i && (
                <div className="px-5 pb-5 -mt-1 text-sm text-gray-600 leading-relaxed">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Final CTA ──────────────────────────────────────────────
function FinalCTA() {
  return (
    <section className="py-24 bg-navy-900">
      <div className="container-landing text-center">
        <h2 className="text-display font-bold text-white text-balance">
          Your Blog Deserves a Real Plan.
        </h2>
        <p className="mt-4 text-lg text-gray-300 max-w-xl mx-auto">
          Stop guessing. Start earning. BlogBooster gives you the tools, the data, and the
          roadmap — for $19/month.
        </p>
        <div className="mt-8 flex flex-wrap gap-3 justify-center">
          <Link to="/signup">
            <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
              Start Free — No Card Required
            </Button>
          </Link>
          <a href="#pricing">
            <Button variant="secondary" size="lg">See Pricing</Button>
          </a>
        </div>
        <p className="mt-4 text-xs text-gray-400">
          3 free credits. No card. Cancel anytime.
        </p>
      </div>
    </section>
  );
}

// ─── Footer ─────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="bg-navy-950 text-gray-400 py-12">
      <div className="container-landing">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center">
                <Zap className="w-4 h-4 text-navy-900 fill-current" />
              </div>
              <span className="font-bold text-white">BlogBooster</span>
            </Link>
            <p className="text-xs leading-relaxed">
              The $19/month AI system that gets new blogs AdSense-approved, ranking, and earning in 6 months.
            </p>
          </div>
          <div>
            <p className="text-micro uppercase text-gray-500 mb-3">Product</p>
            <ul className="space-y-2 text-sm">
              <li><a href="#features" className="hover:text-white">Features</a></li>
              <li><a href="#pricing" className="hover:text-white">Pricing</a></li>
              <li><a href="#how" className="hover:text-white">How It Works</a></li>
            </ul>
          </div>
          <div>
            <p className="text-micro uppercase text-gray-500 mb-3">Legal</p>
            <ul className="space-y-2 text-sm">
              <li><Link to="/legal/privacy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link to="/legal/terms" className="hover:text-white">Terms of Service</Link></li>
              <li><Link to="/legal/refund" className="hover:text-white">Refund Policy</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-micro uppercase text-gray-500 mb-3">Ready?</p>
            <Link to="/signup">
              <Button variant="primary" size="sm" className="w-full">
                Start Free <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-navy-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs">© {new Date().getFullYear()} BlogBooster. Built for bloggers who are done guessing.</p>
          <p className="text-xs">Made for USA · UK · UAE · Canada · Australia</p>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ───────────────────────────────────────────────────
export default function Landing() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <TrustStrip />
      <HowItWorks />
      <ToolsGrid />
      <Comparison />
      <Testimonials />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}
