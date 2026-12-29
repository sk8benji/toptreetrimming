// Service pillar pages (keyword research 2026-12-29). Content in pillars.json.
import pillarsJson from './pillars.json';
export interface Pillar {
  slug: string; name: string; title: string; meta: string; img: string; alt: string; badge: string;
  intro: string; sections: [string, string][]; faqs: [string, string][]; guides: [string, string][];
}
export const PILLARS = pillarsJson as unknown as Pillar[];
export const getPillar = (slug: string) => PILLARS.find((p) => p.slug === slug);
