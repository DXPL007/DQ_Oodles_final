const { Op } = require("sequelize");
const { Component } = require("@app/models");

/** AI → DB component name map (apne DB ke actual names) */
const componentNameMap = {
  // page sections
  hero_section: "Hero2",          // tumhare DB sample me Hero2 hai
  about_section: "About",
  services_section: "Services",
  marquee_section: "Marquee",
  categories_section: "Categories",          // agar DB me nahi hai to fallback lagega
  featured_products_section: "FeaturedProducts", // same note
  projects_section: "Projects",
  team_section: "Team",
  testimonials_section: "Testimonials",
  news_section: "News",
  contact_section: "Contact",

  // global
  header: "Hero2",    // AI “header” bhejta hai, DB me Hero2 layout hero use ho raha tha
  footer: "Footer",
};

/** small helpers */
const isObj = (x) => x && typeof x === "object" && !Array.isArray(x);
const ensureStyleWrap = (node) => {
  if (!isObj(node)) return node;
  // text-like nodes usually have { value, style }
  if ("value" in node && !("style" in node)) node.style = {};
  return node;
};

/** deep fill `.style = {}` everywhere a `value` exists */
function fillStyles(obj) {
  if (!isObj(obj)) return obj;
  if ("value" in obj && !("style" in obj)) obj.style = {};
  for (const k of Object.keys(obj)) obj[k] = fillStyles(obj[k]);
  return obj;
}

/** Stats/Features arrays ko FE-friendly shape me lana */
function normalizeStats(stats) {
  if (!Array.isArray(stats)) return [];
  return stats.map((item) => {
    // Accepted inputs: {value:"..", label:".."} OR already wrapped objects
    const v = isObj(item?.value) ? item.value : { value: item?.value ?? "", style: {} };
    const l = isObj(item?.label) ? item.label : { value: item?.label ?? "", style: {} };
    return {
      value: ensureStyleWrap(v),
      label: ensureStyleWrap(l),
    };
  });
}

function normalizeFeatures(features) {
  if (!Array.isArray(features)) return [];
  return features.map((f) => {
    const icon = isObj(f?.icon) ? f.icon : { value: f?.icon ?? "", style: {} };
    const title = isObj(f?.title) ? f.title : { value: f?.title ?? "", style: {} };
    const description = isObj(f?.description) ? f.description : { value: f?.description ?? "", style: {} };
    return {
      icon: ensureStyleWrap(icon),
      title: ensureStyleWrap(title),
      description: ensureStyleWrap(description),
    };
  });
}

/**
 * Element-wise normalizer — name ke base par content shape ko FE ke bundle ke mutabik karta hai
 */
function normalizeElementContent(rawName, content = {}) {
  const name = (rawName || "").toLowerCase();

  // Always ensure header/content_section like text blocks are wrapped
  if (isObj(content.header)) {
    if (!isObj(content.header.label)) content.header.label = { value: content.header.label ?? "", style: {} };
    if (!isObj(content.header.title)) content.header.title = { value: content.header.title ?? "", style: {} };
    if (!isObj(content.header.description)) content.header.description = { value: content.header.description ?? "", style: {} };
    fillStyles(content.header);
  }

  if (isObj(content.content_section)) {
    if (!isObj(content.content_section.title)) content.content_section.title = { value: content.content_section.title ?? "", style: {} };
    if (!isObj(content.content_section.description)) content.content_section.description = { value: content.content_section.description ?? "", style: {} };
    fillStyles(content.content_section);
  }

  // Image nodes: ensure { image: { value, alt:{value,style}, style } } OR { value, alt, style }
  if (isObj(content.image)) {
    if (typeof content.image === "string") {
      content.image = { value: content.image, style: {}, alt: { value: "Image", style: {} } };
    } else {
      if (typeof content.image.alt === "string") content.image.alt = { value: content.image.alt, style: {} };
      if (!("value" in content.image) && content.image.file_path) content.image.value = content.image.file_path;
      fillStyles(content.image);
      if (!content.image.alt) content.image.alt = { value: "Image", style: {} };
    }
  }

  // About-like shapes
  if (["about_section", "about", "aboutus"].some(k => name.includes(k))) {
    if (content.stats) content.stats = normalizeStats(content.stats);
    if (content.features) content.features = normalizeFeatures(content.features);
  }

  // Services cards may have simple string/icon fields; wrap them
  if (name.includes("services")) {
    if (Array.isArray(content.services)) {
      content.services = content.services.map(svc => {
        const title = isObj(svc?.title) ? svc.title : { value: svc?.title ?? "", style: {} };
        const description = isObj(svc?.description) ? svc.description : { value: svc?.description ?? "", style: {} };
        const icon = isObj(svc?.icon) ? svc.icon : { value: svc?.icon ?? "", style: {} };
        const link = isObj(svc?.link) ? svc.link : { url: svc?.link?.url ?? "#", text: svc?.link?.text ?? "Learn More" };
        return {
          ...svc,
          title: ensureStyleWrap(title),
          description: ensureStyleWrap(description),
          icon: ensureStyleWrap(icon),
          link,
        };
      });
    }
  }

  // Projects / News lists
  if (name.includes("projects") && Array.isArray(content.projects)) {
    content.projects = content.projects.map(p => {
      if (isObj(p.image)) {
        if (!("value" in p.image) && p.image.file_path) p.image.value = p.image.file_path;
        if (typeof p.image.alt === "string") p.image.alt = { value: p.image.alt, style: {} };
        fillStyles(p.image);
      }
      return p;
    });
  }
  if (name.includes("news") && Array.isArray(content.articles)) {
    content.articles = content.articles.map(a => {
      if (isObj(a.image)) {
        if (!("value" in a.image) && a.image.file_path) a.image.value = a.image.file_path;
        if (typeof a.image.alt === "string") a.image.alt = { value: a.image.alt, style: {} };
        fillStyles(a.image);
      }
      return a;
    });
  }

  // Testimonials
  if (name.includes("testimonial") && Array.isArray(content.testimonials)) {
    content.testimonials = content.testimonials.map(t => {
      if (isObj(t.image)) {
        if (!("value" in t.image) && t.image.file_path) t.image.value = t.image.file_path;
        if (typeof t.image.alt === "string") t.image.alt = { value: t.image.alt, style: {} };
        fillStyles(t.image);
      }
      return t;
    });
  }

  // Marquee
  if (name.includes("marquee")) {
    if (isObj(content.image)) {
      if (!("value" in content.image) && content.image.file_path) content.image.value = content.image.file_path;
      if (typeof content.image.alt === "string") content.image.alt = { value: content.image.alt, style: {} };
      fillStyles(content.image);
    }
    if (Array.isArray(content.marquee_items)) {
      content.marquee_items = content.marquee_items.map(x =>
        isObj(x) ? ensureStyleWrap(x) : { value: String(x ?? ""), style: {} }
      );
    }
  }

  // Always deep fill styles
  return fillStyles(content);
}

/** DB component finder with flexible variants + mapping + template context */
async function findComponentByFlexibleName(raw, templateId, { transaction } = {}) {
  const wanted = componentNameMap[raw] || raw;
  const variants = Array.from(new Set([
    wanted,
    wanted.toLowerCase(),
    wanted.replace(/[_\s]+/g, ""),
    wanted.replace(/[_\s]+(.)/g, (_, c) => c.toUpperCase()), // camelCase/Pascal
    wanted.replace(/[_\s]+/g, "-"),
    wanted.replace(/[_\s]+/g, "_"),
  ]));

  const or = variants.flatMap(v => ([
    { name: v },
    { name: { [Op.iLike]: v } },
    { name: { [Op.iLike]: `%${v}%` } },
  ]));

  // Add template_id to the where clause
  const whereClause = { 
    [Op.or]: or,
    template_id: templateId 
  };

  const comp = await Component.findOne({ where: whereClause, transaction });
  if (!comp) console.warn(`Component not found for "${raw}" in template "${templateId}". Tried -> ${variants.join(" | ")}`);
  return comp;
}

async function resolveComponentOrFallback(name, templateId, transaction) {
  return (await findComponentByFlexibleName(name, templateId, { transaction }))
      || (await findComponentByFlexibleName("RichText", templateId, { transaction })); // generic fallback if exists
}

async function upsertLayoutPage(projectId, ProjectPage, transaction) {
  let layout = await ProjectPage.findOne({ where: { project_id: projectId, path: "_layout" }, transaction });
  if (!layout) {
    layout = await ProjectPage.create({ name: "Layout", path: "_layout", project_id: projectId }, { transaction });
  }
  return layout;
}

/** Save global header/footer into Layout page (mapped via componentNameMap) */
async function saveGlobalElements(aiResult, projectId, { ProjectPage, ProjectPageComponent, transaction }) {
  if (!Array.isArray(aiResult.global_elements)) return;
  const layout = await upsertLayoutPage(projectId, ProjectPage, transaction);

  for (const [idx, el] of aiResult.global_elements.entries()) {
    const comp = await resolveComponentOrFallback(el.name, projectId, transaction); // Pass projectId here
    if (!comp) continue;

    // normalize + styles
    const safeContent = normalizeElementContent(el.name, JSON.parse(JSON.stringify(el.content || {})));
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
  fillStyles,
  normalizeElementContent,
  findComponentByFlexibleName,
  resolveComponentOrFallback,
  saveGlobalElements,
};
