// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import keystatic from '@keystatic/astro';
import react from '@astrojs/react';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';

// Sitemap lastmod from post frontmatter: max(updatedDate, publishedDate),
// future dates clamped to today. Fully defensive — any read/parse failure
// yields an empty map and the sitemap simply emits without lastmod.
function loadPostDates() {
  const map = new Map();
  try {
    const dir = path.join(process.cwd(), 'src/content/posts');
    const today = new Date().toISOString().slice(0, 10);
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith('.mdx')) continue;
      const text = fs.readFileSync(path.join(dir, file), 'utf8').slice(0, 3000);
      if (/^isDraft:\s*true/m.test(text)) continue;
      const pub = text.match(/^publishedDate:\s*"?([0-9]{4}-[0-9]{2}-[0-9]{2})/m)?.[1];
      const upd = text.match(/^updatedDate:\s*"?([0-9]{4}-[0-9]{2}-[0-9]{2})/m)?.[1];
      const date = [pub, upd].filter(Boolean).sort().pop();
      if (date) map.set(file.replace(/\.mdx$/, ''), date > today ? today : date);
    }
  } catch {
    // No lastmod is better than a broken build.
  }
  return map;
}
const postDates = loadPostDates();

export default defineConfig({
  site: 'https://outfitedits.com',

  // ✅ Clean URLs configuration (bina .html extension ke)
  trailingSlash: 'ignore',

  integrations: [
    react(),
    keystatic(), // HAMESHA on — sirf isi se /keystatic panel kaam karta hai
    sitemap({
      // Search results and the CMS are not public landing pages.
      // N1 + N2 are noindexed (thin/off-topic) — keep them out of the sitemap too.
      // N3 + N4 are noindexed, so keep them out of the sitemap too.
      filter: (page) => !page.includes('/search') && !page.includes('/keystatic') && !page.includes('/posts/7-aesthetic-pencil-cases-that-aren-t-boring/') && !page.includes('/posts/6-ways-to-style-platform-sneakers/') && !page.includes('/posts/12-back-pocket-jean-designs-for-senior-women-s-style/') && !page.includes('/posts/8-heart-tie-dye-shirt-ideas-for-summer-diy-projects/'),
      serialize: (item) => {
        const m = item.url.match(/\/posts\/([^/]+)\/?$/);
        const date = m && postDates.get(m[1]);
        if (date) item.lastmod = date;
        return item;
      },
    }),
  ],

  // 'hybrid' = blog pages build time par static rahenge lekin /keystatic route server se chalega
  output: 'hybrid',

  // Cloudflare adapter setup with image configuration and platformProxy enabled
  adapter: cloudflare({
    imageService: 'passthrough', // ✅ Sharp image error fix
    platformProxy: {
      enabled: true, // ✅ Cloudflare variables (GITHUB_TOKEN) bypass fix
    },
    // ✅ FIX: the auto-generated _routes.json only ever lists "/keystatic/*",
    // which Cloudflare Pages does NOT match against the bare "/keystatic"
    // URL (no trailing slash). That's why the admin panel 404'd. Adding the
    // exact path here forces Cloudflare to also invoke the Function for it.
    routes: {
      extend: {
        // Keystatic injects these routes at build time. Explicitly route both
        // the bare admin URL and all admin/API paths through the SSR function
        // on Cloudflare Pages.
        include: [
          { pattern: '/keystatic' },
          { pattern: '/keystatic/*' },
          { pattern: '/api/keystatic' },
          { pattern: '/api/keystatic/*' },
        ],
      },
    },
  }),

  vite: {
    ssr: {
      // ✅ Node worker bundle crash fix
      external: [
        'node:path',
        'node:fs',
        'node:fs/promises',
        'node:crypto',
        'node:process',
        'node:util'
      ],
    },
    plugins: [
      tailwindcss(),
    ],
  },

  image: {
    domains: ['r2.cloudflarestorage.com'],
  },
});
