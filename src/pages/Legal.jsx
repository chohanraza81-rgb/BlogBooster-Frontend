import { Link, useParams } from 'react-router-dom';
import { Zap, ArrowLeft } from 'lucide-react';

const CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    body: [
      { h: 'Information We Collect', p: 'We collect your email, name (optional), and the projects you create inside BlogBooster. Authentication is handled by Supabase (SOC 2 compliant). We do not store payment card details — Lemon Squeezy handles all billing.' },
      { h: 'How We Use Your Data', p: 'Your project data (URLs, articles, keywords) is used solely to deliver BlogBooster features. We never sell your data. AI generations are processed via Google Gemini with data-privacy guarantees (paid tier).' },
      { h: 'Third-Party Services', p: 'Supabase (database + auth), Google Gemini (AI), DataForSEO (SEO data), Lemon Squeezy (payments), Resend (email). Each has its own privacy policy.' },
      { h: 'Data Retention', p: 'Your data lives as long as your account does. You can delete your account from Settings → Danger Zone. Deletion is immediate and permanent.' },
      { h: 'Your Rights', p: 'You have the right to access, export, correct, or delete your data at any time. Contact support@blogbooster.app for data requests.' },
      { h: 'Cookies', p: 'We use only essential cookies for authentication. No tracking pixels, no ad cookies.' },
    ],
  },
  terms: {
    title: 'Terms of Service',
    body: [
      { h: 'Acceptance of Terms', p: 'By using BlogBooster, you agree to these Terms. If you do not agree, do not use the service.' },
      { h: 'Account Responsibilities', p: 'You are responsible for maintaining the confidentiality of your login credentials and for all activity under your account.' },
      { h: 'Fair Use Policy', p: 'Pro plans are described as "unlimited" for normal blog workflows. Automated bulk requests, scraping, API resale, or commercial redistribution of outputs may be throttled (silent delays) to preserve service quality for all users. This is not a termination of your plan — it is a quality safeguard.' },
      { h: 'AI Content Disclaimer', p: 'BlogBooster uses Google Gemini to generate content. AI-generated content may contain inaccuracies ("hallucinations"). You are responsible for reviewing and fact-checking all output before publishing. We do not guarantee search rankings, traffic, or income.' },
      { h: 'No Earnings Guarantee', p: 'Any mention of "AdSense approval", "6 months", "earning", or similar is descriptive of typical user workflows, not a guarantee. Results depend on your niche, effort, and consistency.' },
      { h: 'Refunds', p: 'First Pro purchase is eligible for a 14-day refund, no questions asked. See Refund Policy.' },
      { h: 'Changes to Service', p: 'We may modify or discontinue features with reasonable notice. Pricing changes apply to new subscriptions only.' },
      { h: 'Limitation of Liability', p: 'BlogBooster is provided "as is". We are not liable for indirect, consequential, or incidental damages arising from your use of the service.' },
    ],
  },
  refund: {
    title: 'Refund Policy',
    body: [
      { h: '14-Day Money-Back Guarantee', p: 'Your first Pro Monthly or Pro Yearly purchase is eligible for a full refund within 14 days of the original charge. No questions asked.' },
      { h: 'How to Request', p: 'Email support@blogbooster.app with your order number (from Lemon Squeezy). We process refunds within 2 business days.' },
      { h: 'Renewals', p: 'Renewal charges are not automatically refundable. You can cancel anytime to prevent the next charge.' },
      { h: 'Abuse Policy', p: 'Refunds are limited to one per customer. Repeated signup + refund cycles may result in account termination.' },
    ],
  },
};

export default function Legal() {
  const { type } = useParams();
  const doc = CONTENT[type] || CONTENT.privacy;

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-gray-200">
        <div className="container-landing h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-navy-900 flex items-center justify-center">
              <Zap className="w-4 h-4 text-emerald-500 fill-current" />
            </div>
            <span className="font-bold text-navy-900">BlogBooster</span>
          </Link>
          <Link to="/" className="text-sm text-gray-500 hover:text-navy-900 flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </Link>
        </div>
      </header>

      <main className="container-landing max-w-3xl py-16">
        <h1 className="text-display font-bold text-navy-900">{doc.title}</h1>
        <p className="mt-2 text-sm text-gray-500">Last updated: December 2026</p>

        <div className="mt-10 space-y-8">
          {doc.body.map((s, i) => (
            <section key={i}>
              <h2 className="text-h3 font-semibold text-navy-900 mb-2">{s.h}</h2>
              <p className="text-sm text-navy-700 leading-relaxed">{s.p}</p>
            </section>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            Questions? Email <a className="text-emerald-600 hover:underline" href="mailto:support@blogbooster.app">support@blogbooster.app</a>
          </p>
        </div>
      </main>
    </div>
  );
}
