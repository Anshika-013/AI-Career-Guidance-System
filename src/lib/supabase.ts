import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

if (!supabaseUrl || !supabaseAnonKey) {
  // eslint-disable-next-line no-console
  console.warn('Supabase env vars missing — set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: { persistSession: false },
});

// ---- Types ----

export type CareerDimensions = {
  analytical: number;
  creative: number;
  social: number;
  technical: number;
  business: number;
};

export interface Career {
  id: string;
  title: string;
  category: string;
  description: string;
  description_long: string;
  icon: string;
  avg_salary: string;
  demand: string;
  tags: string[];
  key_skills: string[];
  technologies: string[];
  weight: CareerDimensions;
  created_at?: string;
}

export interface Roadmap {
  id: string;
  career_id: string;
  title: string;
  phase: number;
  duration: string;
  focus: string;
  topics: string[];
  resources: string[];
  milestone: string;
  created_at?: string;
}

export interface Assessment {
  id: string;
  name: string;
  level: string;
  answers: Record<string, number[] | number | string>;
  scores: CareerDimensions;
  recommended_careers: { career_id: string; score: number; title: string }[];
  passcode_hash: string;
  created_at: string;
}

export type DimensionKey = keyof CareerDimensions;
