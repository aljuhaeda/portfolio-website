import { S, baseURL, paths } from "@/site";

export const dynamic = "force-static";
export const generateStaticParams = () => paths.map((p) => ({ path: p ? p.split("/") : [] }));

const NAME = "Zul Iflah Al Juhaeda";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const p = (s: string) => `<p>${esc(s)}</p>`;
const h = (s: string) => `<h2>${esc(s)}</h2>`;
const a = (href: string, s: string) => `<a href="${href}">${esc(s)}</a>`;

// What each page says without its scripts: for search engines, link previews and browsers too old to draw the street.
function page(path: string): { title: string; about: string; img?: string; text: string } {
  const project = S.projects.find((x) => path === `work/${x.slug}`);
  if (project)
    return {
      title: project.name,
      about: `${project.kind[0]}. ${project.line[0]}`,
      img: `share-${project.slug}`,
      text: p(`${project.kind[0]}. ${project.line[0]}`) + project.body.map(([head, body]) => h(head[0]) + p(body[0])).join("") + h("Now") + p(project.now[1][0]) + project.links.map(([k, u]) => `<p>${a(u, S.ui[k][0])}</p>`).join(""),
    };
  const list = `<ul>${S.projects.map((x) => `<li>${a(`/work/${x.slug}`, x.name)}: ${esc(x.kind[0])}</li>`).join("")}</ul>`;
  if (path === "work") return { title: "Work", about: S.work.p[0], text: p(S.work.p[0]) + list + h(S.more.h[0]) + S.more.apps.map((x) => `<p>${a(x.src, x.name)}: ${esc(x.line[0])}</p>`).join("") };
  if (path === "about") return { title: S.about.name[0], about: S.about.p[0][0], text: S.about.p.map((x) => p(x[0])).join("") + p(S.about.paper[0]) };
  if (path === "cv") {
    const { role, place, sum, exp, edu, skills } = S.cv;
    return { title: "CV", about: sum[0], text: p(`${role}. ${place}`) + p(sum[0]) + h("Experience") + exp.map((e) => p(`${e[0][0]}, ${e[1]}, ${e[2][0]}. ${e[3].map((x) => x[0]).join(" ")}`)).join("") + h("Education") + p(`${edu[0][0]}. ${edu[1]}, ${edu[2][0]}`) + h("Skills") + p(skills) };
  }
  if (path === "") return { title: "", about: "Data analyst and junior ML in Bogor, the rain city. The signs say one number, the puddles say another. Walk the street and check.", text: S.hero.say.map((x) => p(x[0])).join("") + list };
  return { title: "404", about: "No such place.", text: `<p>No such place. ${a("/", "Back to the street")}</p>` };
}

export async function GET(_: Request, { params }: { params: Promise<{ path?: string[] }> }) {
  const path = ((await params).path ?? []).join("/");
  const found = paths.includes(path);
  const { title, about, img = "share", text } = page(path);
  const full = title ? `${title}, ${NAME}` : `${NAME}, data analyst and junior ML`;
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(full)}</title>
<meta name="description" content="${esc(about)}">${found ? `<link rel="canonical" href="${baseURL}/${path}">` : '<meta name="robots" content="noindex">'}
<meta property="og:type" content="website"><meta property="og:site_name" content="${NAME}"><meta property="og:title" content="${esc(full)}"><meta property="og:description" content="${esc(about)}"><meta property="og:url" content="${baseURL}/${found ? path : ""}"><meta property="og:image" content="${baseURL}/img/${img}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="32x32"><link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="preload" href="/site/fonts/dela.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/site/fonts/familjen.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/site/fonts/fonts.css"><link rel="stylesheet" href="/site/site.css"></head><body>
<a class="skiplink" href="#app" id="skip"></a>
<header id="top"><nav class="tag" id="nav"></nav><div class="tag tools"><button id="wx" hidden></button><button id="snd" aria-pressed="false"></button></div></header>
<main id="app" tabindex="-1"><!-- Replaced at once by site.js. Shown after four seconds if the scripts cannot run. -->
<div class="plain"><h1>${esc(title || NAME)}</h1>${text}<p>${a("/", "Home")}, ${a("/work", "Work")}, ${a("/about", "About")}, ${a(`mailto:${S.mail}`, "Email")}, ${a(S.cv.pdf[0], "CV (PDF)")}, ${a("https://linkedin.com/in/aljuhaeda", "LinkedIn")}, ${a("https://github.com/aljuhaeda", "GitHub")}</p></div></main><div id="wipe" aria-hidden="true"></div>
${["data", "umbrella", "art", "street", "life", "hero", "site"].map((s) => `<script src="/site/${s}.js"></script>`).join("")}</body></html>`;
  return new Response(html, { status: found ? 200 : 404, headers: { "content-type": "text/html; charset=utf-8" } });
}
