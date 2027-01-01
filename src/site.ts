// public/site/data.js holds every text and figure. The browser loads it as a script, the server reads it here.
import "../public/site/data.js";

type Two = [en: string, id: string];
export type Project = { slug: string; name: string; kind: Two; line: Two; now: [Two, Two]; body: [Two, Two][]; links: [string, string][] };
type Site = {
  paths: string[];
  mail: string;
  projects: Project[];
  ui: Record<string, Two>;
  hero: { say: Two[] };
  work: { h: Two; p: Two };
  more: { h: Two; apps: { name: string; line: Two; src: string }[] };
  about: { name: Two; p: Two[]; paper: Two };
  cv: { role: string; place: string; sum: Two; pdf: Two; exp: [Two, string, Two, Two[]][]; edu: [Two, string, Two]; skills: string };
};

export const S = (globalThis as unknown as { SITE: Site }).SITE;
export const baseURL = "https://aljuhaeda.com";
export const paths = S.paths;
