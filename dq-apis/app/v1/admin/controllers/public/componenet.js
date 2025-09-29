const { Op } = require("sequelize");
const { Component } = require("@app/models");

/** ----------------- helpers ----------------- **/
const isTextObj = (x) => x && typeof x === "object" && "value" in x && typeof x.value !== "object";
const toTextObj = (x) => isTextObj(x) ? x : { value: x == null ? "" : String(x), style: {} };

function ensureImageObj(img) {
  if (!img || typeof img !== "object") return { value: String(img || ""), style: {}, alt: { value: "Image", style: {} } };
  const value = img.value || img.file_path || img.url || "";
  const alt = isTextObj(img.alt) ? img.alt : { value: (img.alt || img.keyword || "Image"), style: {} };
  return { ...img, value, style: img.style || {}, alt };
}

/** ----------------- component normalizers ----------------- **/
function normalizeAbout(data = {}) {
  const out = { ...data };
  out.header = out.header || {};
  out.header.label = toTextObj(out.header.label);
  out.header.title = toTextObj(out.header.title);
  out.header.description = toTextObj(out.header.description);

  out.image = ensureImageObj(out.image);

  out.content_section = out.content_section || {};
  out.content_section.title = toTextObj(out.content_section.title);
  out.content_section.description = toTextObj(out.content_section.description);

  out.stats = Array.isArray(out.stats)
    ? out.stats.map(s => ({
        value: toTextObj(s?.value ?? s?.number ?? s?.stat ?? ""),
        label: toTextObj(s?.label ?? s?.name ?? ""),
      }))
    : [];

  out.features = Array.isArray(out.features)
    ? out.features.map(f => ({
        icon: toTextObj(f?.icon ?? ""),
        title: toTextObj(f?.title ?? ""),
        description: toTextObj(f?.description ?? ""),
      }))
    : [];

  return out;
}

function normalizeServices(data = {}) {
  const out = { ...data };
  out.header = out.header || {};
  out.header.label = toTextObj(out.header.label);
  out.header.title = toTextObj(out.header.title);
  out.header.description = toTextObj(out.header.description);

  out.services = Array.isArray(out.services)
    ? out.services.map(s => ({
        icon: toTextObj(s?.icon ?? ""),
        title: toTextObj(s?.title ?? ""),
        description: toTextObj(s?.description ?? ""),
        color: s?.color, iconColor: s?.iconColor, hoverColor: s?.hoverColor,
        link: s?.link || null,
      }))
    : [];

  return out;
}

function normalizeProjects(data = {}) {
  const out = { ...data };
  out.header = out.header || {};
  out.header.badge = toTextObj(out.header.badge);
  out.header.title = toTextObj(out.header.title);
  out.header.description = toTextObj(out.header.description);
  out.cta = out.cta ? { text: toTextObj(out.cta.text).value, url: out.cta.url || "#" } : null;

  out.projects = Array.isArray(out.projects)
    ? out.projects.map(p => ({
        title: toTextObj(p?.title ?? ""),
        category: toTextObj(p?.category ?? ""),
        location: toTextObj(p?.location ?? ""),
        image: ensureImageObj(p?.image),
        stats: {
          capacity: toTextObj(p?.stats?.capacity ?? ""),
          impact: toTextObj(p?.stats?.impact ?? ""),
        },
        url: p?.url || "#",
      }))
    : [];

  return out;
}

function normalizeTeam(data = {}) {
  const out = { ...data };
  out.header = out.header || {};
  out.header.label = toTextObj(out.header.label);
  out.header.title = toTextObj(out.header.title);
  out.header.description = toTextObj(out.header.description);

  const src = Array.isArray(out.team_members) ? out.team_members :
              (Array.isArray(out.teamMembers) ? out.teamMembers : []);
  out.teamMembers = src.map(m => ({
    name: toTextObj(m?.name ?? ""),
    role: toTextObj(m?.role ?? ""),
    bio: toTextObj(m?.bio ?? ""),
    image: ensureImageObj(m?.image),
    social: m?.social || {},
  }));
  delete out.team_members;

  return out;
}

function normalizeTestimonials(data = {}) {
  const out = { ...data };
  out.header = out.header || {};
  out.header.label = toTextObj(out.header.label);
  out.header.title = toTextObj(out.header.title);
  out.header.description = toTextObj(out.header.description);

  out.testimonials = Array.isArray(out.testimonials)
    ? out.testimonials.map(t => ({
        id: t?.id,
        rating: t?.rating,
        name: toTextObj(t?.name ?? ""),
        position: toTextObj(t?.position ?? ""),
        quote: toTextObj(t?.quote ?? ""),
        image: ensureImageObj(t?.image),
      }))
    : [];

  return out;
}

function normalizeNews(data = {}) {
  const out = { ...data };
  out.header = out.header || {};
  out.header.badge = toTextObj(out.header.badge);
  out.header.title = toTextObj(out.header.title);
  out.header.description = toTextObj(out.header.description);

  out.articles = Array.isArray(out.articles)
    ? out.articles.map(a => ({
        title: toTextObj(a?.title ?? ""),
        excerpt: toTextObj(a?.excerpt ?? ""),
        author: toTextObj(a?.author ?? ""),
        category: toTextObj(a?.category ?? ""),
        date: a?.date || "",
        url: a?.url || "#",
        image: ensureImageObj(a?.image),
      }))
    : [];

  out.cta = out.cta ? { text: toTextObj(out.cta.text).value, url: out.cta.url || "#" } : null;
  return out;
}

function normalizeHero2(data = {}) {
  const out = { ...data };

  if (out.badge) out.badge = { text: toTextObj(out.badge.text || out.badge).value };
  if (out.title) out.title = {
    main: toTextObj(out.title.main || out.title).value,
    highlight: toTextObj(out.title.highlight || "").value,
  };
  if (out.description) out.description = toTextObj(out.description);
  if (Array.isArray(out.ctas)) out.ctas = out.ctas.map(c => ({ text: toTextObj(c.text).value, url: c.url }));

  if (out.hero_image) {
    out.hero_image.image = ensureImageObj(out.hero_image.image);
    if (out.hero_image.overlay) {
      const o = out.hero_image.overlay;
      out.hero_image.overlay = {
        title: toTextObj(o.title || "").value,
        price: toTextObj(o.price || "").value,
        cta: o.cta ? { text: toTextObj(o.cta.text || "").value, url: o.cta.url || "#" } : null,
      };
    }
  }

  if (Array.isArray(out.customer_avatars)) {
    out.customer_avatars = out.customer_avatars.map(a => ({ image: ensureImageObj(a?.image) }));
  }

  return out;
}

function normalizeMarquee(data = {}) {
  const out = { ...data };
  out.image = ensureImageObj(out.image);
  if (Array.isArray(out.marquee_items)) out.marquee_items = out.marquee_items.map(m => toTextObj(m).value);
  if (out.animation && typeof out.animation === "object") {
    out.animation.speed = String(out.animation.speed ?? "");
    out.animation.parallax_factor = String(out.animation.parallax_factor ?? "");
  }
  return out;
}

function normalizeFooter(data = {}) {
  const out = { ...data };
  // Mostly passthrough; just wrap big text blobs if needed
  if (out.company_info) {
    out.company_info.name = toTextObj(out.company_info.name).value;
    out.company_info.description = toTextObj(out.company_info.description).value;
  }
  if (out.copyright) {
    out.copyright.text = toTextObj(out.copyright.text).value;
    if (out.copyright.signature) {
      out.copyright.signature.text = toTextObj(out.copyright.signature.text).value;
    }
  }
  return out;
}

/** ----------------- router ----------------- **/
function genericNormalize(data = {}) {
  // very light fallback: ensure images + common text keys
  const out = { ...data };
  if (out.image) out.image = ensureImageObj(out.image);
  const wrapKeys = ["label","title","description","name","position","excerpt","author","category"];
  for (const k of wrapKeys) if (k in out) out[k] = toTextObj(out[k]);
  return out;
}

function normalizeElementContent(name, content) {
  const n = (name || "").toLowerCase();
  if (n.includes("about")) return normalizeAbout(content || {});
  if (n.includes("service")) return normalizeServices(content || {});
  if (n.includes("project")) return normalizeProjects(content || {});
  if (n.includes("team")) return normalizeTeam(content || {});
  if (n.includes("testimonial")) return normalizeTestimonials(content || {});
  if (n.includes("news")) return normalizeNews(content || {});
  if (n.includes("hero")) return normalizeHero2(content || {});
  if (n.includes("marquee")) return normalizeMarquee(content || {});
  if (n.includes("footer")) return normalizeFooter(content || {});
  return genericNormalize(content || {});
}

/** ----------------- lookup funcs (tumhare paas pehle se) ----------------- **/
const componentNameMap = {
  hero_section: "Hero",
  about_section: "About",
  services_section: "Services",
  marquee_section: "Marquee",
  categories_section: "Categories",
  featured_products_section: "FeaturedProducts",
  projects_section: "Projects",
  team_section: "Team",
  testimonials_section: "Testimonials",
  news_section: "News",
  contact_section: "Contact",
  header: "Header",
  footer: "Footer",
};

async function findComponentByFlexibleName(raw, { transaction } = {}) {
  const wanted = componentNameMap[raw] || raw;
  const variants = Array.from(new Set([
    wanted,
    wanted.toLowerCase(),
    wanted.replace(/[_\s]+/g, ""),
    wanted.replace(/[_\s]+(.)/g, (_, c) => c.toUpperCase()),
    wanted.replace(/[_\s]+/g, "-"),
    wanted.replace(/[_\s]+/g, "_"),
  ]));

  const or = variants.flatMap(v => ([
    { name: v },
    { name: { [Op.iLike]: v } },
    { name: { [Op.iLike]: `%${v}%` } },
  ]));

  const comp = await Component.findOne({ where: { [Op.or]: or }, transaction });
  if (!comp) console.warn(`Component not found for "${raw}". Tried -> ${variants.join(" | ")}`);
  return comp;
}

async function resolveComponentOrFallback(name, transaction) {
  return (await findComponentByFlexibleName(name, { transaction }))
      || (await findComponentByFlexibleName("RichText", { transaction }));
}

async function upsertLayoutPage(projectId, ProjectPage, transaction) {
  let layout = await ProjectPage.findOne({ where: { project_id: projectId, path: "_layout" }, transaction });
  if (!layout) {
    layout = await ProjectPage.create({ name: "Layout", path: "_layout", project_id: projectId }, { transaction });
  }
  return layout;
}

async function saveGlobalElements(aiResult, projectId, { ProjectPage, ProjectPageComponent, transaction }) {
  if (!Array.isArray(aiResult.global_elements)) return;
  const layout = await upsertLayoutPage(projectId, ProjectPage, transaction);

  for (const [idx, el] of aiResult.global_elements.entries()) {
    const comp = await findComponentByFlexibleName(el.name, { transaction });
    if (!comp) continue;
    const safeContent = normalizeElementContent(el.name, el.content || {});
    await ProjectPageComponent.create({
      project_page_id: layout.id,
      component_id: comp.id,
      order_index: idx,
      data: safeContent,
      properties: { styles: el.styles || [] },
      ai_instructions: null,
    }, { transaction });
  }
}

module.exports = {
  componentNameMap,
  findComponentByFlexibleName,
  resolveComponentOrFallback,
  saveGlobalElements,
  normalizeElementContent,         // << export
  // helpers (optional export for testing)
  toTextObj, ensureImageObj
};
