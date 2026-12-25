# EasyCVLab UI/UX & AdSense-Safe Design System

## 1. Visual Tokens
- Page Background: slate-50 (#F8FAFC)
- Card Surface: white (#FFFFFF) with border-slate-200, rounded-xl, shadow-xs
- Primary Text: slate-900 (#0F172A) headings, slate-700 (#334155) body
- Primary Action: blue-600 (#2563EB), hover blue-700 (#1D4ED8)
- Semantic Badges:
  - Safe / Local / Pass: emerald-700 on emerald-50 (ring-emerald-200)
  - Caution / Optional / Medium Risk: amber-700 on amber-50 (ring-amber-200)
  - Avoid / High Risk / Error: rose-700 on rose-50 (ring-rose-200)

## 2. Typography & Layout Rules
- Editorial reading width: max-w-3xl (68-72 characters per line)
- Interactive tool workspace width: max-w-6xl (2-column desktop: left inputs, right live output)
- Touch targets: minimum 44px height on buttons and form inputs
- Zero external slow fonts: system-ui / crisp sans stack + ui-monospace for resume/code previews

## 3. Standard 5-Layer Tool Page Template (ToolLayout.astro)
1. Compact Header: Breadcrumb + H1 + 1-line summary + green "Runs Locally in Browser" badge
2. Above-the-Fold Workspace: Live real-time output where possible, mandatory "Load Sample" button, top-right Copy/Download/Reset bar with 1.2s "Copied!" confirmation
3. At-a-Glance Summary Strip: 3-4 visual KPI cards or score bar above detailed findings
4. Contextual Next-Step Workflow Bar: 2-3 logical next tools/guides (e.g., Country Guide -> PDF ATS Check -> Dossier Merger)
5. Deep SEO Content Zone: 400-700 word practical guide, formula transparency, and collapsible FAQ block

## 4. Navigation & Discovery
- Max 5 top-level nav links: Tools | Countries | Examples | Guides | About
- Global Ctrl+K Search powered by Pagefind (static, $0, 50ms client-side search across all tools and guides)
- Sticky desktop Table of Contents (TOC) on long guides

## 5. AdSense Placement & Core Web Vitals Policy
- Always reserve fixed height in AdSlot.astro (min-h-[100px] / min-h-[250px]) to guarantee CLS = 0
- Allowed zones:
  - Tool pages: Below workspace (above guide text) and mid-guide between sections
  - Guide pages: Below 30-second summary box, every 2-3 sections, and sticky desktop sidebar below TOC
- Forbidden zones:
  - Never adjacent to Upload, Analyze, Copy, or Download buttons (accidental click violation risk)
  - Never covering interactive drag-and-drop Kanban cards or modals