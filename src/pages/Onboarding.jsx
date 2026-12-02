import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, ArrowRight, Globe2, Sparkles, Target,
  Link2, BookOpen, Check, Zap, TrendingUp, Users,
  Utensils, Plane, Cpu, HeartPulse, DollarSign, GraduationCap,
  Briefcase, Dumbbell, Palette, Home,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '@/context/AuthContext';
import { api, endpoints } from '@/lib/api';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/Button';
import { Input, Select } from '@/components/ui/Input';
import { Spinner } from '@/components/ui/Spinner';

// ─── Data ───────────────────────────────────────────────────
const NICHES = [
  { id: 'food',          label: 'Food & Recipes',    icon: Utensils },
  { id: 'travel',        label: 'Travel',            icon: Plane },
  { id: 'tech',          label: 'Tech & Gadgets',    icon: Cpu },
  { id: 'health',        label: 'Health & Fitness',  icon: HeartPulse },
  { id: 'finance',       label: 'Personal Finance',  icon: DollarSign },
  { id: 'education',     label: 'Education',         icon: GraduationCap },
  { id: 'business',      label: 'Business',          icon: Briefcase },
  { id: 'fitness',       label: 'Fitness & Sports',  icon: Dumbbell },
  { id: 'lifestyle',     label: 'Lifestyle & Home',  icon: Home },
  { id: 'design',        label: 'Art & Design',      icon: Palette },
];

const COUNTRIES = [
  { code: 'US', label: 'United States', flag: '🇺🇸' },
  { code: 'GB', label: 'United Kingdom', flag: '🇬🇧' },
  { code: 'AE', label: 'United Arab Emirates', flag: '🇦🇪' },
  { code: 'CA', label: 'Canada', flag: '🇨🇦' },
  { code: 'AU', label: 'Australia', flag: '🇦🇺' },
  { code: 'PK', label: 'Pakistan', flag: '🇵🇰' },
  { code: 'IN', label: 'India', flag: '🇮🇳' },
  { code: 'OTHER', label: 'Other', flag: '🌍' },
];

const BLOG_AGES = [
  { value: '0-3', label: 'Less than 3 months', desc: 'Brand new — perfect starting point' },
  { value: '3-6', label: '3–6 months', desc: 'Finding its feet' },
  { value: '6-12', label: '6–12 months', desc: 'Gaining traction' },
  { value: '12+', label: 'Over a year', desc: 'Established but stuck' },
];

const TRAFFIC_LEVELS = [
  { value: 0, label: 'No traffic yet', desc: 'Just launched' },
  { value: 100, label: 'Under 100 / month', desc: 'Early days' },
  { value: 1000, label: '100–1,000 / month', desc: 'First visitors' },
  { value: 5000, label: '1,000–5,000 / month', desc: 'Growing' },
  { value: 20000, label: '5,000+ / month', desc: 'Scaling up' },
];

const GOALS = [
  { value: 10000, label: '10K monthly visitors', icon: Users, desc: 'First milestone' },
  { value: 50000, label: '50K monthly visitors', icon: TrendingUp, desc: 'Monetization-ready' },
  { value: 100000, label: '100K+ monthly visitors', icon: Zap, desc: 'Full-time income' },
];

// ─── Progress bar ───────────────────────────────────────────
function WizardProgress({ step, total }) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium text-gray-500">
          Step {step} of {total}
        </span>
        <span className="text-xs font-medium text-emerald-600 tnum">
          {Math.round((step / total) * 100)}%
        </span>
      </div>
      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-emerald-500"
          initial={false}
          animate={{ width: `${(step / total) * 100}%` }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

// ─── Selection card ─────────────────────────────────────────
function SelectionCard({ selected, onClick, icon: Icon, title, desc, flag }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'w-full text-left p-4 rounded-xl border transition-all duration-150 group',
        selected
          ? 'border-emerald-500 bg-emerald-50/40 ring-3 ring-emerald-500/10'
          : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
      )}
    >
      <div className="flex items-start gap-3">
        {Icon && (
          <div
            className={cn(
              'w-9 h-9 rounded-lg flex items-center justify-center shrink-0',
              selected
                ? 'bg-emerald-500 text-white'
                : 'bg-gray-100 text-gray-600 group-hover:bg-gray-200'
            )}
          >
            <Icon className="w-4 h-4" />
          </div>
        )}
        {flag && (
          <span className="text-2xl leading-none shrink-0">{flag}</span>
        )}
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-navy-900">{title}</p>
          {desc && <p className="text-xs text-gray-500 mt-0.5">{desc}</p>}
        </div>
        {selected && (
          <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center shrink-0 mt-0.5">
            <Check className="w-3 h-3 text-white" strokeWidth={3} />
          </div>
        )}
      </div>
    </button>
  );
}

// ─── Step components ────────────────────────────────────────
function StepProject({ data, update }) {
  return (
    <div className="space-y-5">
      <Input
        label="Blog / project name"
        placeholder="e.g., Dubai Diaries, TechUnder500, SimpleKitchen"
        value={data.projectName}
        onChange={(e) => update({ projectName: e.target.value })}
        leftIcon={<BookOpen className="w-4 h-4" />}
        autoFocus
      />
      <Input
        label="Website URL (optional)"
        placeholder="https://yourblog.com"
        value={data.websiteUrl}
        onChange={(e) => update({ websiteUrl: e.target.value })}
        leftIcon={<Link2 className="w-4 h-4" />}
        hint="Leave blank if you haven't launched yet."
      />
    </div>
  );
}

function StepNiche({ data, update }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {NICHES.map((n) => (
        <SelectionCard
          key={n.id}
          icon={n.icon}
          title={n.label}
          selected={data.niche === n.id}
          onClick={() => update({ niche: n.id })}
        />
      ))}
    </div>
  );
}

function StepCountry({ data, update }) {
  return (
    <div className="space-y-6">
      <div>
        <label className="label">Where is your audience?</label>
        <div className="grid grid-cols-2 gap-2">
          {COUNTRIES.map((c) => (
            <SelectionCard
              key={c.code}
              flag={c.flag}
              title={c.label}
              selected={data.country === c.code}
              onClick={() => update({ country: c.code })}
            />
          ))}
        </div>
      </div>

      <div>
        <label className="label">How old is your blog?</label>
        <div className="grid grid-cols-1 gap-2">
          {BLOG_AGES.map((a) => (
            <SelectionCard
              key={a.value}
              title={a.label}
              desc={a.desc}
              selected={data.blogAge === a.value}
              onClick={() => update({ blogAge: a.value })}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function StepGoals({ data, update }) {
  return (
    <div className="space-y-6">
      <div>
        <label className="label">Current monthly traffic</label>
        <div className="grid grid-cols-1 gap-2">
          {TRAFFIC_LEVELS.map((t) => (
            <SelectionCard
              key={t.value}
              title={t.label}
              desc={t.desc}
              selected={data.currentTraffic === t.value}
              onClick={() => update({ currentTraffic: t.value })}
            />
          ))}
        </div>
      </div>

      <div>
        <label className="label">Your 6-month goal</label>
        <div className="grid grid-cols-1 gap-2">
          {GOALS.map((g) => (
            <SelectionCard
              key={g.value}
              icon={g.icon}
              title={g.label}
              desc={g.desc}
              selected={data.targetTraffic === g.value}
              onClick={() => update({ targetTraffic: g.value })}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Main ───────────────────────────────────────────────────
export default function Onboarding() {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const [step, setStep] = useState(1);
  const [checking, setChecking] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [data, setData] = useState({
    projectName: '',
    websiteUrl: '',
    niche: '',
    country: 'US',
    blogAge: '0-3',
    currentTraffic: 0,
    targetTraffic: 50000,
  });

  const update = (patch) => setData((d) => ({ ...d, ...patch }));

  // ─── Redirect if already onboarded ───────────────────────
  useEffect(() => {
    if (authLoading || !user) return;
    (async () => {
      try {
        const { data: res } = await endpoints.getProfile();
        if (res?.profile?.onboardingCompleted) {
          navigate('/dashboard', { replace: true });
        }
      } catch {
        // continue to onboarding
      } finally {
        setChecking(false);
      }
    })();
  }, [user, authLoading, navigate]);

  // ─── Validation per step ─────────────────────────────────
  const canContinue = () => {
    if (step === 1) return data.projectName.trim().length >= 2;
    if (step === 2) return !!data.niche;
    if (step === 3) return !!data.country && !!data.blogAge;
    if (step === 4) return data.currentTraffic != null && !!data.targetTraffic;
    return true;
  };

  const handleNext = () => {
    if (!canContinue()) {
      const messages = {
        1: 'Please enter your blog name',
        2: 'Please pick a niche',
        3: 'Please pick a country and blog age',
        4: 'Please pick your current traffic and goal',
      };
      return toast.error(messages[step]);
    }
    if (step < 4) setStep(step + 1);
    else handleSubmit();
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      await endpoints.onboarding({
        projectName: data.projectName.trim(),
        websiteUrl: data.websiteUrl.trim(),
        niche: data.niche,
        country: data.country,
        blogAge: data.blogAge,
        currentTraffic: data.currentTraffic,
        targetTraffic: data.targetTraffic,
      });
      toast.success('Your blog workspace is ready!');
      navigate('/dashboard', { replace: true });
    } catch (err) {
      toast.error(err.message || 'Could not save your project');
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading || checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Spinner size="lg" />
      </div>
    );
  }

  const STEP_INFO = {
    1: { title: 'Tell us about your blog', subtitle: 'What are we working on?' },
    2: { title: 'Pick your niche', subtitle: "We'll match your roadmap to this space." },
    3: { title: 'Where and how old?', subtitle: 'Helps us tailor advice to your market.' },
    4: { title: 'Set your goals', subtitle: 'The destination is what drives the roadmap.' },
  };

  const current = STEP_INFO[step];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-xl mx-auto">
        {/* Brand */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-8 h-8 rounded-lg bg-navy-900 flex items-center justify-center">
            <Zap className="w-4 h-4 text-emerald-500 fill-current" />
          </div>
          <span className="font-bold text-navy-900">BlogBooster</span>
        </div>

        {/* Card */}
        <div className="card card-pad shadow-md">
          <WizardProgress step={step} total={4} />

          <div className="mb-6">
            <h1 className="text-h2 font-bold text-navy-900">{current.title}</h1>
            <p className="mt-1 text-sm text-gray-500">{current.subtitle}</p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.2 }}
            >
              {step === 1 && <StepProject data={data} update={update} />}
              {step === 2 && <StepNiche data={data} update={update} />}
              {step === 3 && <StepCountry data={data} update={update} />}
              {step === 4 && <StepGoals data={data} update={update} />}
            </motion.div>
          </AnimatePresence>

          {/* Actions */}
          <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between gap-3">
            {step > 1 ? (
              <Button
                variant="ghost"
                onClick={handleBack}
                leftIcon={<ArrowLeft className="w-4 h-4" />}
                disabled={submitting}
              >
                Back
              </Button>
            ) : (
              <span />
            )}

            <Button
              variant="primary"
              onClick={handleNext}
              loading={submitting}
              disabled={!canContinue()}
              rightIcon={
                !submitting && step < 4 ? (
                  <ArrowRight className="w-4 h-4" />
                ) : (
                  !submitting && <Sparkles className="w-4 h-4" />
                )
              }
            >
              {step < 4 ? 'Continue' : 'Launch my workspace'}
            </Button>
          </div>
        </div>

        {/* Footer hint */}
        <p className="text-center text-xs text-gray-500 mt-6">
          You can change these anytime in Settings.
        </p>
      </div>
    </div>
  );
}
