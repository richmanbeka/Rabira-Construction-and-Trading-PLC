import { mkdir, readFile, writeFile } from "node:fs/promises";
import { rename } from "node:fs/promises";
import path from "node:path";
import { DEFAULT_SITE_CONTENT, type SiteContent } from "@/data/site-content-default";

const contentPath = path.join(process.cwd(), "data", "site-content.json");

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isString(value: unknown): value is string {
  return typeof value === "string" && value.length <= 20_000;
}

function isStringList(value: unknown): value is string[] {
  return Array.isArray(value) && value.length <= 100 && value.every(isString);
}

function hasTextFields(value: unknown, fields: string[]) {
  return isRecord(value) && fields.every((field) => isString(value[field]));
}

export function isSiteContent(value: unknown): value is SiteContent {
  if (!isRecord(value) || !isString(value.brandName) || !isString(value.brandImage)) return false;
  if (!hasTextFields(value.navigation, ["home", "about", "construction", "trading", "projects", "contact", "quote", "admin"])) return false;
  if (!hasTextFields(value.seo, ["title", "description"])) return false;
  if (!hasTextFields(value.footer, ["quickLinks", "contactHeading", "locationHeading", "mapCaption", "privacy", "terms", "copyrightYear", "rights"])) return false;
  if (!hasTextFields(value.form, ["button", "eyebrow", "title", "intro", "closeLabel", "honeypot", "name", "email", "phone", "codeTitle", "phonePlaceholder", "phoneTitle", "details", "send", "pending", "success", "error", "networkError"])) return false;
  if (!hasTextFields(value.hero, ["eyebrow", "title", "lead", "primaryButton", "secondaryButton", "image"])) return false;
  if (!hasTextFields(value.about, ["eyebrow", "title"]) || !isRecord(value.about)) return false;
  if (!isStringList(value.about.paragraphs) || !Array.isArray(value.about.metrics)) return false;
  const team = value.team;
  if (!isRecord(team)) return false;
  if (!["heading", "name", "role", "description", "areasHeading"].every((key) => isString(team[key])) || !isStringList(team.areas)) return false;
  if (!hasTextFields(value.vision, ["heading", "text"]) || !hasTextFields(value.values, ["heading", "text"])) return false;
  if (!hasTextFields(value.mission, ["heading"]) || !isRecord(value.mission) || !isStringList(value.mission.items)) return false;
  if (!hasTextFields(value.construction, ["eyebrow", "title", "lead", "learnMore", "howItWorks"])) return false;
  if (!hasTextFields(value.trading, ["eyebrow", "title"])) return false;
  if (!hasTextFields(value.contact, ["eyebrow", "title", "callLabel", "email", "address"]) || !isRecord(value.contact) || !isStringList(value.contact.phones)) return false;
  if (!Array.isArray(value.stats) || value.stats.length > 12 || !value.stats.every((item) => hasTextFields(item, ["value", "label"]))) return false;
  if (!Array.isArray(value.about.metrics) || value.about.metrics.length > 20 || !value.about.metrics.every((item) => hasTextFields(item, ["value", "label"]))) return false;
  if (!Array.isArray(value.services) || value.services.length > 30 || !value.services.every((item) => hasTextFields(item, ["title", "icon", "image", "description"]) && isRecord(item) && isStringList(item.steps))) return false;
  if (!Array.isArray(value.sectors) || value.sectors.length > 30 || !value.sectors.every((item) => hasTextFields(item, ["name"]) && isRecord(item) && isStringList(item.items))) return false;
  const portfolio = value.portfolio;
  if (!isRecord(portfolio)) return false;
  if (!["eyebrow", "title"].every((key) => isString(portfolio[key])) || !Array.isArray(portfolio.projects)) return false;
  if (portfolio.projects.length > 100 || !portfolio.projects.every((item) => hasTextFields(item, ["title", "category", "period", "image", "imageAlt"]) && isRecord(item) && isStringList(item.details))) return false;
  const socials = value.socials;
  if (!isRecord(socials)) return false;
  if (!["linkedin", "whatsapp", "x", "youtube", "tiktok"].every((key) => isString(socials[key]))) return false;
  return true;
}

export async function getSiteContent(): Promise<SiteContent> {
  try {
    const stored = JSON.parse(await readFile(contentPath, "utf8")) as unknown;
    return isSiteContent(stored) ? stored : DEFAULT_SITE_CONTENT;
  } catch {
    return DEFAULT_SITE_CONTENT;
  }
}

export async function saveSiteContent(content: SiteContent) {
  const directory = path.dirname(contentPath);
  const temporaryPath = `${contentPath}.${process.pid}.tmp`;
  await mkdir(directory, { recursive: true });
  await writeFile(temporaryPath, `${JSON.stringify(content, null, 2)}\n`, "utf8");
  await rename(temporaryPath, contentPath);
}
