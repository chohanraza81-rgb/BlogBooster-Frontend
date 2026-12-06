// Axios client — auto-attaches JWT from Supabase session
import axios from 'axios';
import { supabase } from './supabase';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

if (!API_BASE && import.meta.env.PROD) {
  console.warn('[api] VITE_API_BASE_URL not set — using same-origin /api');
}

export const api = axios.create({
  baseURL: `${API_BASE}/api`,
  timeout: 120000, // long-running AI calls
  headers: { 'Content-Type': 'application/json' },
});

// ─── Attach JWT to every request ────────────────────────────
api.interceptors.request.use(async (config) => {
  const { data: { session } } = await supabase.auth.getSession();
  if (session?.access_token) {
    config.headers.Authorization = `Bearer ${session.access_token}`;
  }
  return config;
});

// ─── Normalize errors ───────────────────────────────────────
api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const status = error.response?.status;
    const data = error.response?.data || {};
    const code = data.code;

    // Token expired → try refresh once, then retry
    if (status === 401 && !error.config.__retried) {
      error.config.__retried = true;
      const { error: refreshErr } = await supabase.auth.refreshSession();
      if (!refreshErr) return api(error.config);
      // Refresh failed → sign out + redirect
      await supabase.auth.signOut();
      if (!window.location.pathname.startsWith('/login')) {
        window.location.href = '/login';
      }
    }

    // Attach structured error for callers
    const normalized = {
      status,
      code,
      message: data.error || error.message || 'Request failed',
      data,
    };

    // Special codes callers handle
    if (code === 'OUT_OF_CREDITS' || code === 'PRO_REQUIRED' || code === 'RATE_LIMITED') {
      // Dispatch custom event for global modal handlers
      window.dispatchEvent(new CustomEvent('app:error', { detail: normalized }));
    }

    return Promise.reject(normalized);
  }
);

// ─── Typed API helpers ──────────────────────────────────────
export const endpoints = {
  // Dashboard
  dashboard: () => api.get('/dashboard/stats'),

  // User
  getProfile: () => api.get('/user/profile'),
  onboarding: (payload) => api.post('/user/onboarding', payload),
  getProjects: () => api.get('/user/projects'),
  deleteAccount: () => api.delete('/user/account'),

  // AdSense
  adsenseScan: (payload) => api.post('/adsense/scan', payload),
  adsenseHistory: () => api.get('/adsense/history'),

  // Article
  writeArticle: (payload) => api.post('/article/write', payload),
  humanizeArticle: (id) => api.post(`/article/${id}/humanize`),
  listArticles: () => api.get('/article/list'),
  deleteArticle: (id) => api.delete(`/article/${id}`),

  // Keywords
  findKeywords: (payload) => api.post('/keywords/find', payload),
  keywordsHistory: () => api.get('/keywords/history'),

  // Competitor
  analyzeCompetitor: (payload) => api.post('/competitor/analyze', payload),
  competitorHistory: () => api.get('/competitor/history'),

  // Roadmap
  generateRoadmap: (payload) => api.post('/roadmap/generate', payload),
  getRoadmap: (projectId) => api.get(`/roadmap/${projectId}`),
  toggleTask: (taskId, isCompleted) =>
    api.patch(`/roadmap/${taskId}`, { isCompleted }),

  // Repurpose
  repurpose: (payload) => api.post('/repurpose/generate', payload),
  repurposeHistory: () => api.get('/repurpose/history'),
  
  // Pinterest
generatePinterest: (payload) => api.post('/pinterest/generate', payload),
pinterestHistory: () => api.get('/pinterest/history'),
getPinterestKit: (id) => api.get(`/pinterest/${id}`),
deletePinterestKit: (id) => api.delete(`/pinterest/${id}`),

  // Monetization
  monetization: (payload) => api.post('/monetization/generate', payload),
  monetizationHistory: () => api.get('/monetization/history'),

  // Chat mentor (Phase 3E)
  chat: (payload) => api.post('/chat', payload),
};
