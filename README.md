# RafayShhh Portfolio

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Frafayshhh%2Fportfolio-website)

[RafayShhh](https://rafayshhh.site) is my portfolio of Flutter apps, Minecraft mods and software projects. The site uses the Next.js App Router, TypeScript and Tailwind CSS.

## Update the portfolio

| Content | Source |
| --- | --- |
| Apps and software | [Apps](src/data/apps.ts) and [projects](src/data/projects.ts) |
| Minecraft mods | [Mod listings](src/data/mods.ts) |
| Work history and links | [Experience](src/data/experience.ts) and [socials](src/data/socials.ts) |
| Shared data shapes | [Type definitions](src/data/types.ts) |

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

## Reuse

This project is open-source, but please refrain from directly cloning the design/identity. Feel free to use the code as inspiration for your own projects!
