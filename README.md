# RafayShhh Portfolio

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Frafayshhh%2Fportfolio-website)

[RafayShhh](https://rafayshhh.site) is my portfolio of Flutter apps, Minecraft mods and software projects. The site uses the Next.js App Router, TypeScript and Tailwind CSS.

## Update the portfolio

| Content | Source |
| --- | --- |
| Public case studies and stable routes | [Editorial catalog](src/data/work.ts) |
| Public repository facts | [Generated snapshot](src/data/public.json) from [GitHub sync](scripts/sync.mjs) |
| Field guides | [Reviewed JSON](content/blog) and [reading layout](src/lib/posts.ts) |
| Work history and links | [Experience](src/data/experience.ts) and [socials](src/data/socials.ts) |

Keep existing IDs stable when editing a listing. After adding an entry, open its card and refresh the detail page directly to verify the URL. Check any new images in [public](public) at mobile and desktop widths.

## Run locally

```sh
git clone https://github.com/rafayshhh/portfolio-website.git
cd portfolio-website
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Use [.env.example](.env.example) as a template for `.env.local`. Set `NEXT_PUBLIC_SITE_URL` for the target deployment. The [contact route](src/app/api/contact/route.ts) reads `RESEND_API_KEY`, `RESEND_FROM_EMAIL` and `CONTACT_RECEIVER_EMAIL` on the server. Keep local credentials out of Git.

## Production preview

Stop the development server before starting the preview. Check the homepage, one listing in each category, and the contact page.

```sh
npm run build
npm start
```

## Maintain the catalog

Run `node scripts/sync.mjs` with Node 24 or later. The public endpoint needs no personal token. The scheduled workflow runs every six hours on the default branch after merge. A manual run uses Actions → Public catalog. Check the run result and review visibility and release changes before using the snapshot. Failed requests leave the previous snapshot in place. A removed repository must also trigger a review of any independently maintained editorial copy and artwork.

For a new case study, add the stable numeric ID, permanent route, display name, stage, platform and two short descriptions to the catalog. Use an ID with no source match for independently approved presentations. Check image rights and public availability. Keep contact credentials, unpublished builds and private project data out of the catalog. Test both the directory link and a direct refresh.

## Write and check a field guide

Use an existing record as a schema reference. Give each guide a stable slug, actual publication date, original worked example, clear table headings, descriptive diagram labels and links to primary evidence. Check the product slug in work.ts. Keep drafts out of the public repository. Recheck sources and instructions on revision and preserve the original publication date. Inspect the generated /art/slug image, feed, sitemap, breadcrumb and product return links.

```sh
node scripts/releases.mjs
node scripts/sync-test.mjs
node scripts/guides.mjs --release
npm run lint
npx tsc --noEmit
npm run build
npm start
# In another shell with the site running
node scripts/check-site.mjs
```

The 40-guide minimum applies to release checks. During editing, run `node scripts/guides.mjs` to validate existing entries. Use the default canonical origin for production and keep previews out of search results through Vercel preview protection.

## Artwork

The switch, tunnel, track and minerals are procedural Three.js geometry in src/studio/mine.mjs. Inter comes from Fontsource under the OFL. To regenerate the transparent 1100-pixel WebP posters, install Playwright locally without changing the lockfile, install Chromium and run `node scripts/posters.mjs`. The two digits identify dark mode and illumination respectively. Compare all four renders against the live model before committing. The four edition sheets in public/editions are resized WebP copies of the author's original minecraft-resource-packs Publication/Gallery panels. Preserve the source artwork terms and credits. The chess line is a constructed web example.

## Reporting

Use GA4 for conversion reporting. Configure NEXT_PUBLIC_GA4_ID only with the owner's measurement ID. Disable automatic outbound and history tracking in the stream to avoid duplicates. Analytics starts only after consent on production. Use a fresh browser with analytics declined first and check that no tracking requests leave the page. Allow measurement and inspect DebugView or network events. Confirm one page view per navigation and no values from text fields. Check Vercel Analytics and Speed Insights independently.

| Event | Expected action |
| --- | --- |
| demo_used | First demo interaction on the page |
| guide_product_click | Follow the guide’s product action |
| build_selected | Choose a valid loader for the current game |
| release_click | Open a release or binary |
| store_click | Open Google Play |
| project_outbound | Visit a source or product destination |
| contact_success | Server accepts contact |

Register article, product, game, loader, kind, store and destination as event-scoped dimensions. Compare two consecutive complete 28-day periods by device and landing page. In Search Console compare impressions, clicks and CTR. For guide conversion divide unique guide sessions reaching the product by all eligible guide sessions. For destination conversion divide product sessions reaching a verified destination by eligible product sessions. A click cannot establish an install. Review the Google and Bing verification keys in .env.example and submit the canonical sitemap only after launch and ownership confirmation.

## Deployment

Inspect the branch preview and its Git SHA before merging. Keep the previous production deployment available in Vercel. For a faulty launch, use the project’s Deployments view to roll back to the last verified production deployment, verify the public domain and prepare a corrective commit before deploying again.

## Reuse

This project is open-source, but please refrain from directly cloning the design/identity. Feel free to use the code as inspiration for your own projects!
