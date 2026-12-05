import personalDetails from "@/config/personalDetails.json";
import educationDetails from "@/config/educationDetails.json";
import experienceDetails from "@/config/experienceDetails.json";
import skillsDetails from "@/config/skillsDetails.json";
import servicesDetails from "@/config/servicesDetails.json";
import certificationDetails from "@/config/certificationDetails.json";
import contactDetails from "@/config/contactDetails.json";
import siteDetails from "@/config/siteDetails.json";
import projectDetails from "@/config/projectDetails.json";
import presentationDetails from "@/config/presentationDetails.json";
import processDetails from "@/config/processDetails.json";
import footerDetails from "@/config/footerDetails.json";

type Social = { label: string; url: string; icon: string };
type Education = {
  id: string;
  institution: string;
  qualification: string;
  location: string;
  startDate: string;
  endDate: string | null;
};
type Experience = {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string | null;
  summary: string;
  highlights: string[];
  technologies: string[];
};
type Service = {
  id: string;
  icon: string;
  title: string;
  description: string;
  deliverables: string[];
};
type Certification = {
  id: string;
  title: string;
  issuer: string;
  url: string | null;
  issuedDate?: string | null;
};
export type SkillCategory = {
  id: string;
  label: string;
  icon: string;
  headline: string;
  description: string;
  technologies: string[];
  example: string;
  sceneTitle: string;
  sceneSubtitle: string;
  context?: string;
  evidenceLinks?: { label: string; href: string }[];
};
export type Project = {
  id: string;
  slug: string;
  title: string;
  category: string;
  kind: string;
  featured: boolean;
  visual: string;
  image: string | null;
  imageAlt: string | null;
  preview?: {
    detailTitle: string;
    detailDescription: string;
    detailAlt: string;
    detailPosition: string;
  };
  description: string;
  role: string;
  technologies: string[];
  links: { label: string; url: string }[];
  overview: string;
  challenge: string;
  contributions: string[];
  decisions: { title: string; description: string }[];
  outcome: string;
  note: string;
  order?: number;
  visible?: boolean;
  startDate?: string | null;
  endDate?: string | null;
  team?: string | null;
  ownership?: string;
  resultSummary?: string;
  metrics?: { value: string; label: string; context?: string }[];
  evidence?: { label: string; url: string }[];
  media?: {
    kind: "image" | "video";
    src: string;
    alt: string;
    caption: string;
  }[];
  architecture?: { label: string; detail: string }[];
};
type Personal = Omit<typeof personalDetails, "socials" | "opportunities"> & {
  socials: Social[];
  opportunities: {
    availability: string | null;
    workArrangements: string[];
    timezone: string;
    contactPreference: string | null;
  };
};
export const personal: Personal = personalDetails;
export const education: Education[] = educationDetails.items;
export const experience: Experience[] = experienceDetails.items;
export const skills: SkillCategory[] = skillsDetails.categories;
export const supportingSkills = skillsDetails.supportingGroups;
export const services: Service[] = servicesDetails.items;
export const certifications: Certification[] = certificationDetails.items;
type Contact = Omit<typeof contactDetails, "options"> & {
  options: {
    id: string;
    label: string;
    eyebrow: string;
    description: string;
    subject: string;
    body: string;
  }[];
};
type Site = Omit<typeof siteDetails, "navigation"> & {
  navigation: { label: string; href: string }[];
};
type Presentation = {
  hero: typeof presentationDetails.hero;
  learning: {
    eyebrow: string;
    title: string;
    caption: string;
    features: { icon: string; label: string; detail: string }[];
    workspace: typeof presentationDetails.learning.workspace;
  };
  workflow: {
    eyebrow: string;
    title: string;
    caption: string;
    canvasLabel: string;
    eventLabel: string;
    eventName: string;
    stepLabel: string;
    steps: { label: string; icon: string; description: string }[];
    scenarios: {
      id: string;
      label: string;
      steps: { label: string; icon: string; description: string }[];
    }[];
  };
  imagePreview: typeof presentationDetails.imagePreview;
};
export const contact: Contact = contactDetails;
export const site: Site = siteDetails;
export const footer = footerDetails;
export const projects: Project[] = (projectDetails.items as Project[])
  .filter((project) => project.visible !== false)
  .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
export const presentation: Presentation = presentationDetails;
export const process: Omit<typeof processDetails, "items"> & {
  items: {
    id: string;
    label: string;
    icon: string;
    headline: string;
    description: string;
    deliverables: string[];
    diagram: string[];
    example?: { text: string; href: string; label: string };
  }[];
} = processDetails;

export function dateLabel(value: string | null) {
  if (!value) return "Present";
  return new Intl.DateTimeFormat("en", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}-01T00:00:00Z`));
}

export function emailLink(subject?: string, body?: string) {
  const query: string[] = [];
  if (subject) query.push(`subject=${encodeURIComponent(subject)}`);
  if (body) query.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${personal.email}${query.length ? `?${query.join("&")}` : ""}`;
}
