# Distilling Theology

The website for [distillingtheology.com](https://distillingtheology.com). Justin VanRiper and Blake Cortright host a podcast on Christian theology and distilled spirits. This app replaces the WordPress site. The domain stays on SiteGround. Episodes play from the Buzzsprout feed. Videos come from the YouTube channel. Copy, links, and Instagram pictures are edited in `content/site.json` or, once a password is set, at `/studio`.

## Run locally

```bash
npm install
npm run dev
```

Open http://127.0.0.1:4321.

## What you can change without touching the layout

`content/site.json` holds the banner, tagline, about copy, host bios, outbound links, the YouTube channel id, and Instagram pictures. Episodes and YouTube videos update from their feeds about once an hour. They are not copied into the repo.

`/studio` is locked until `STUDIO_PASSWORD` is set to at least 10 characters. See `.env.example`. On SiteGround, add that variable under the Node.js project's environment variables. A save there writes `content/site.json` on that server. A later Git deploy replaces the file, so keep lasting copy in the repo.

Instagram does not offer a public picture feed. Paste picture links in the studio, upload a JPEG, PNG, or WebP, or set `INSTAGRAM_ACCESS_TOKEN` to an Instagram Login token. With the token, the carousel follows the Graph API and falls back to the pictures in `content/site.json`.

## Put it on SiteGround and keep the URL

The domain already points at SiteGround. Do not change nameservers.

SiteGround runs this as a Node.js project, which is included on GrowBig, GoGeek, and Cloud. The StartUp plan does not include Node.js projects. WordPress on StartUp cannot host this app. Move the site to a plan that includes Node.js, or ask SiteGround to confirm the plan, before taking WordPress down.

1. In SiteGround, export a full backup of the current WordPress site and download it. Keep that backup.
2. Client Area → Websites → Node.js Projects → New Project.
3. Import the Git repository for this project, or upload a zip of the source (not `node_modules` or `.next`). Framework preset: Next.js. Node 22 if it is offered. Build command: `npm run build`. That build uses webpack, because SiteGround blocks the helper process Turbopack starts while compiling CSS. Start command: `npm start`. The start script listens on SiteGround's `PORT`.
4. Add environment variables: `STUDIO_PASSWORD`, and `INSTAGRAM_ACCESS_TOKEN` only if you have one.
5. Open the temporary domain SiteGround gives the project. Play an episode, open a YouTube video, and sign in to `/studio`.
6. When that looks right, point `distillingtheology.com` at the Node.js project from the Client Area. SiteGround keeps the free SSL certificate on the domain. In the Node.js project's Site Tools, open Security and turn on HTTPS Enforce for `distillingtheology.com` and `www`. The public URL does not change. The studio cookie is marked secure only when the request arrives as HTTPS. Open the site as `https://distillingtheology.com`. A browser labels a plain `http://` visit Not Secure.
7. After the domain serves this app, remove the WordPress installation so `wp-login` and `xmlrpc.php` are gone. Do that only after the backup is in hand and the new site is answering on the real domain.

Email on the domain can stay. It is separate from the website files.

## Security notes

The studio cookie is httpOnly, same-site, and signed with the password. Login attempts are limited. Show notes from the feed are stripped down to text formatting and links. Audio is accepted only from Buzzsprout. Uploads are limited to JPEG, PNG, and WebP under 4 MB, checked by file signature. Set a long `STUDIO_PASSWORD` before the site is public. Turn on SiteGround's SSL and keep the account's two-factor authentication on.
