import {
  Brain, BarChart3, Code2, ShieldCheck, PenTool, Cloud, Smartphone, Database, Briefcase,
  Sparkles, type LucideIcon,
} from 'lucide-react';

const map: Record<string, LucideIcon> = {
  Brain, BarChart3, Code2, ShieldCheck, PenTool, Cloud, Smartphone, Database, Briefcase,
};

export function iconFor(name: string): LucideIcon {
  return map[name] ?? Sparkles;
}
