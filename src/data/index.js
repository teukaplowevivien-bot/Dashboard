// ── Portfolio ──────────────────────────────────────────────────────────────
export const projects = [
  {
    id: 1,
    title: "Maison Lune",
    subtitle: "Brand Identity & Visual System",
    category: "Branding",
    year: "2026",
    status: "Delivered",
    tags: ["Logo", "Typography", "Color System"],
    description: "Complete visual identity for a luxury Parisian fragrance house. Rooted in moon phases and organic forms.",
    accentColor: "#C9A96E",
  },
  {
    id: 2,
    title: "Revue Forma",
    subtitle: "Editorial Design & Layout",
    category: "Print",
    year: "2025",
    status: "In Progress",
    tags: ["Editorial", "Grid", "InDesign"],
    description: "Bi-annual cultural magazine exploring intersections of design, architecture and contemporary art.",
    accentColor: "#6A8FAF",
  },
  {
    id: 3,
    title: "Arc Gallery",
    subtitle: "Exhibition Identity",
    category: "Exhibition",
    year: "2025",
    status: "In Progress",
    tags: ["Spatial", "Signage", "Motion"],
    description: "Identity and wayfinding system for a contemporary art gallery across three spaces in Lyon.",
    accentColor: "#6AAF88",
  },
  {
    id: 4,
    title: "Fonderie Noire",
    subtitle: "Type Specimen & Microsite",
    category: "Typography",
    year: "2024",
    status: "Delivered",
    tags: ["Typeface", "Web", "Motion"],
    description: "Specimen microsite showcasing a bespoke grotesque typeface for an independent French foundry.",
    accentColor: "#AF6A6A",
  },
  {
    id: 5,
    title: "Studio Vide",
    subtitle: "Motion Design System",
    category: "Motion",
    year: "2024",
    status: "Draft",
    tags: ["After Effects", "Principles", "Storyboard"],
    description: "Motion language guidelines and animated component library for a Berlin-based architecture studio.",
    accentColor: "#9E6AAF",
  },
  {
    id: 6,
    title: "Nocturne",
    subtitle: "App Interface & Icon Set",
    category: "Digital",
    year: "2024",
    status: "Delivered",
    tags: ["UI/UX", "Figma", "Icons"],
    description: "Dark-mode-first music discovery app interface with a custom icon set of 120 glyphs.",
    accentColor: "#C9A96E",
  },
];

export const categories = ["All", "Branding", "Print", "Exhibition", "Typography", "Motion", "Digital"];

// ── Finance ────────────────────────────────────────────────────────────────
export const invoices = [
  { id: "INV-2026-012", client: "Maison Lune",   amount: 4800, status: "Paid",    date: "2026-03-01", due: "2026-03-15" },
  { id: "INV-2026-011", client: "Revue Forma",   amount: 2200, status: "Pending", date: "2026-02-20", due: "2026-03-20" },
  { id: "INV-2026-010", client: "Arc Gallery",   amount: 3600, status: "Pending", date: "2026-02-15", due: "2026-03-10" },
  { id: "INV-2026-009", client: "Fonderie Noire",amount: 1800, status: "Paid",    date: "2026-01-28", due: "2026-02-28" },
  { id: "INV-2026-008", client: "Nocturne",      amount: 5200, status: "Paid",    date: "2026-01-10", due: "2026-02-10" },
  { id: "INV-2025-041", client: "Studio Vide",   amount: 2900, status: "Overdue", date: "2025-12-01", due: "2026-01-01" },
  { id: "INV-2025-040", client: "Maison Lune",   amount: 1600, status: "Paid",    date: "2025-11-15", due: "2025-12-15" },
  { id: "INV-2025-039", client: "Arc Gallery",   amount: 2400, status: "Paid",    date: "2025-11-01", due: "2025-12-01" },
];

export const monthlyRevenue = [
  { month: "Sep",  revenue: 3200, expenses: 800 },
  { month: "Oct",  revenue: 5100, expenses: 1200 },
  { month: "Nov",  revenue: 4000, expenses: 950 },
  { month: "Dec",  revenue: 4600, expenses: 700 },
  { month: "Jan",  revenue: 7000, expenses: 1400 },
  { month: "Feb",  revenue: 6600, expenses: 1100 },
  { month: "Mar",  revenue: 8200, expenses: 1600 },
];

export const expenses = [
  { label: "Software & Tools",  amount: 420, color: "#C9A96E" },
  { label: "Equipment",         amount: 380, color: "#6A8FAF" },
  { label: "Coworking",         amount: 290, color: "#6AAF88" },
  { label: "Marketing",         amount: 180, color: "#AF6A6A" },
  { label: "Misc",              amount: 130, color: "#9E6AAF" },
];
