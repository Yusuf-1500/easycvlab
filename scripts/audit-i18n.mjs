import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const MSG_DIR = path.resolve('src/i18n/messages');
const ORIGIN = 'https://www.easycvlab.com';

const errors = [];
const warnings = [];

// 1. Validate message JSON schema parity and character encoding
const en = JSON.parse(fs.readFileSync(path.join(MSG_DIR, 'en.json'), 'utf8'));

function compareShape(ref, target, p, loc) {
  if (Array.isArray(ref)) {
    if (!Array.isArray(target)) {
      errors.push(`[SCHEMA] ${loc} ${p} dizi olmali`);
      return;
    }
    if (ref.length !== target.length) {
      errors.push(`[SCHEMA] ${loc} ${p} uzunluk farkli: ${target.length} vs ${ref.length}`);
      return;
    }
    ref.forEach((item, idx) => compareShape(item, target[idx], `${p}[${idx}]`, loc));
    return;
  }
  if (ref && typeof ref === 'object') {
    if (!target || typeof target !== 'object' || Array.isArray(target)) {
      errors.push(`[SCHEMA] ${loc} ${p} nesne olmali`);
      return;
    }
    for (const k of Object.keys(ref)) {
      if (!(k in target)) errors.push(`[EKSIK KEY] ${loc} ${p}.${k}`);
      else compareShape(ref[k], target[k], `${p}.${k}`, loc);
    }
    for (const k of Object.keys(target)) {
      if (!(k in ref)) warnings.push(`[FAZLA KEY] ${loc} ${p}.${k}`);
    }
    return;
  }
  if (typeof target !== typeof ref || (typeof target === 'string' && !target.trim())) {
    errors.push(`[BOS/TIP HATASI] ${loc} ${p}`);
  }
}

const scriptRules = {
  tr: /[\u011f\u015f\u0131\u0130\u00f6\u00fc\u00e7\u011e\u015e\u00d6\u00dc\u00c7]/,
  es: /[\u00e1\u00e9\u00ed\u00f3\u00fa\u00f1\u00bf\u00a1]/i,
  de: /[\u00e4\u00f6\u00fc\u00df]/i,
  fr: /[\u00e9\u00e8\u00ea\u00e0\u00e7\u00f4\u00ee]/i,
  pt: /[\u00e3\u00f5\u00e7\u00e9\u00ea\u00e1\u00ed\u00f3\u00fa]/i,
  it: /[\u00e0\u00e8\u00e9\u00ec\u00f2\u00f9]/i,
  pl: /[\u0105\u0107\u0119\u0142\u0144\u00f3\u015b\u017a\u017c]/i,
  ru: /[\u0400-\u04FF]/,
  ar: /[\u0600-\u06FF]/,
  ja: /[\u3040-\u30FF\u4E00-\u9FFF]/,
};

const jsonFiles = fs.readdirSync(MSG_DIR).filter((f) => f.endsWith('.json')).sort();
const activeLocales = [];

for (const f of jsonFiles) {
  const code = f.replace(/\.json$/, '');
  const raw = fs.readFileSync(path.join(MSG_DIR, f), 'utf8');
  if (raw.includes('\uFFFD')) errors.push(`[U+FFFD] src/i18n/messages/${f}`);
  if (/\u00C3[\u0080-\u00BF]|\u00E2\u0080|\u00C2[\u00A0-\u00BF]/.test(raw)) {
    errors.push(`[MOJIBAKE] src/i18n/messages/${f}`);
  }
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (e) {
    errors.push(`[JSON BOZUK] ${f}: ${e.message}`);
    continue;
  }
  if (code !== 'en') compareShape(en, parsed, 'root', code);
  if (parsed.meta?.code !== code) errors.push(`[META CODE] ${f} meta.code=${parsed.meta?.code}`);
  if (code === 'ar' && parsed.meta?.dir !== 'rtl') errors.push('[RTL] ar.json meta.dir rtl olmali');
  if (scriptRules[code] && !scriptRules[code].test(raw)) {
    errors.push(`[KARAKTER KONTROL] ${f} beklenen dil karakterlerini icermiyor`);
  }
  activeLocales.push(code);
}

// 2. Scan dist HTML for hreflang reciprocity, canonical, lang/dir, and JSON-LD
if (!fs.existsSync(DIST)) {
  errors.push('[DIST YOK] Once npm run build calistirin.');
} else {
  const walk = (d) =>
    fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
      const p = path.join(d, e.name);
      return e.isDirectory() ? walk(p) : [p];
    });

  const htmlFiles = walk(DIST).filter(
    (f) => f.endsWith('.html') && !/404\.html$|yandex_.*\.html$/i.test(path.basename(f))
  );

  const pageInfo = new Map();
  const getAttr = (tag, name) => {
    const m = tag.match(new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i'));
    return m ? (m[1] ?? m[2]) : null;
  };

  for (const f of htmlFiles) {
    const rel = path.relative(DIST, f).split(path.sep).join('/');
    const route = rel === 'index.html' ? '/' : '/' + rel.replace(/index\.html$/, '');
    const url = `${ORIGIN}${route}`;
    const html = fs.readFileSync(f, 'utf8');
    const htmlTag = html.match(/<html\b[^>]*>/i)?.[0] ?? '';
    const lang = getAttr(htmlTag, 'lang');
    const dir = getAttr(htmlTag, 'dir');
    const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? '';
    const links = head.match(/<link\b[^>]*>/gi) ?? [];
    let canonical = null;
    const alternates = [];
    const seenCodes = new Set();

    for (const tag of links) {
      const relAttr = (getAttr(tag, 'rel') ?? '').toLowerCase();
      if (relAttr === 'canonical') canonical = getAttr(tag, 'href');
      if (relAttr === 'alternate' && getAttr(tag, 'hreflang')) {
        const hl = getAttr(tag, 'hreflang');
        const href = getAttr(tag, 'href');
        if (seenCodes.has(hl)) errors.push(`[DUPLICATE HREFLANG] ${route}: ${hl}`);
        seenCodes.add(hl);
        alternates.push({ hreflang: hl, href });
      }
    }

    if (html.includes('\uFFFD')) errors.push(`[HTML U+FFFD] ${route}`);
    if (route === '/ar/' && dir !== 'rtl') errors.push('[HTML RTL EKSIK] /ar/');
    if (route !== '/ar/' && lang === 'ar') errors.push(`[YANLIS AR LANG] ${route}`);

    // Verify JSON-LD parses cleanly
    const ldRx = /<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;
    let m;
    while ((m = ldRx.exec(html)) !== null) {
      try {
        JSON.parse(m[1]);
      } catch (e) {
        errors.push(`[JSON-LD] ${route}: ${e.message}`);
      }
    }

    pageInfo.set(url, { route, lang, dir, canonical, alternates });
  }

  // Reciprocity, self, x-default
  let hreflangPageCount = 0;
  for (const [url, info] of pageInfo.entries()) {
    if (info.alternates.length === 0) continue;
    hreflangPageCount++;

    const selfAlt = info.alternates.find((a) => a.hreflang === info.lang);
    if (!selfAlt || selfAlt.href !== info.canonical) {
      errors.push(`[SELF HREFLANG HATASI] ${info.route} canonical=${info.canonical}`);
    }

    const xDef = info.alternates.find((a) => a.hreflang === 'x-default');
    if (!xDef) {
      errors.push(`[X-DEFAULT EKSIK] ${info.route}`);
    } else if (!pageInfo.has(xDef.href)) {
      errors.push(`[X-DEFAULT KIRIK] ${info.route} -> ${xDef.href}`);
    }

    for (const alt of info.alternates) {
      if (alt.hreflang === 'x-default') continue;
      const target = pageInfo.get(alt.href);
      if (!target) {
        errors.push(`[HREFLANG 404] ${info.route} -> ${alt.hreflang}: ${alt.href}`);
        continue;
      }
      if (target.lang !== alt.hreflang) {
        errors.push(`[HREFLANG LANG UYUSMAZLIK] ${info.route} -> ${alt.href} (html lang=${target.lang})`);
      }
      const back = target.alternates.find((b) => b.hreflang === info.lang && b.href === url);
      if (!back) {
        errors.push(`[NO RETURN TAG] ${info.route} -> ${alt.hreflang} (${alt.href})`);
      }
    }
  }

  console.log('=== EASYCVLAB I18N & HREFLANG AUDIT ===');
  console.log(`Aktif dil sayisi       : ${activeLocales.length} (${activeLocales.join(', ')})`);
  console.log(`Taranan HTML sayfa     : ${pageInfo.size}`);
  console.log(`Hreflang iceren sayfa  : ${hreflangPageCount}`);
  console.log(`HATA                   : ${errors.length}`);
  console.log(`UYARI                  : ${warnings.length}`);
}

if (warnings.length) {
  console.log('\n--- UYARILAR ---');
  warnings.forEach((w) => console.log('  ' + w));
}
if (errors.length) {
  console.log('\n--- HATALAR ---');
  errors.forEach((e) => console.log('  ' + e));
  process.exitCode = 1;
} else {
  console.log('\nMUKEMMEL: Tum diller, karakterler ve hreflang eslesmeleri %100 hatasiz!');
}