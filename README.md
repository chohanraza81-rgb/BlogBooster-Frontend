# BlogBooster — The 6-Month Blog Launch System

> The $19/month AI system that gets new blogs **AdSense-approved**, **ranking on Google**, and **earning from affiliate + email** — in 6 months.

**Live stack:** React (Netlify) → Express (Railway) → Supabase (DB + Auth) → Gemini Flash (AI) → DataForSEO (SEO data) → Lemon Squeezy (payments)

---

## 📋 Prerequisites

Before you start, create accounts on:

| Service | Purpose | Free Tier? | Notes |
|---|---|---|---|
| [Supabase](https://supabase.com) | Database + Auth + Storage | ✅ 500MB | Sign up with GitHub |
| [Google AI Studio](https://aistudio.google.com) | Gemini API key | ✅ Rate-limited | Use paid tier for production |
| [DataForSEO](https://dataforseo.com) | Keyword + SERP data | ❌ $50 min deposit (pay-as-you-go) | NOT a subscription |
| [Lemon Squeezy](https://lemonsqueezy.com) | Payments + subscriptions | ✅ | 2% + $0.50/txn |
| [Resend](https://resend.com) | Transactional email | ✅ 3,000/mo | Verify sender domain |
| [Railway](https://railway.app) | Backend hosting | ✅ $5 credit/mo | Or upgrade to $5/mo plan |
| [Netlify](https://netlify.com) | Frontend hosting | ✅ 100GB/mo | Free forever for small sites |

**Total monthly cost at launch:** ~$5-10 (Railway) + DataForSEO usage.

---

## 🗄️ Step 1: Supabase Setup (15 min)

### 1.1 Create project
1. Go to https://app.supabase.com → **New Project**
2. Name: `blogbooster-prod`
3. Region: closest to your users (e.g., `us-east-1` for USA, `eu-central-1` for UK/UAE)
4. Generate strong DB password → **save it**

### 1.2 Run schema
1. Open **SQL Editor** in left sidebar
2. Copy everything from `supabase/schema.sql`
3. Paste → **Run** (or ⌘+Enter)
4. Verify: should see `Success. No rows returned` at bottom
5. Go to **Table Editor** → you should see 14 tables

### 1.3 Get API keys
1. Go to **Project Settings → API**
2. Copy these 3 values (you'll need them later):
