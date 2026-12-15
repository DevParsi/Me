# DevParsi Site

Bilingual (Persian/English) personal portfolio site. Runs on Cloudflare Workers with an optional admin panel.

## Deploy

[![Deploy to Cloudflare Workers](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/DevParsi/Me)

## Local development

```bash
npm install
npm run dev
```

## Admin panel

Visit `/admin/` on your deployed site. Log in with the `ADMIN_USERNAME` and `ADMIN_PASSWORD` secrets (both are prompted during deploy).

To enable saving content changes, create a KV namespace and bind it as `CONTENT`:

```bash
npx wrangler kv namespace create CONTENT
```

Then uncomment the `[[kv_namespaces]]` block in `wrangler.toml`, paste the namespace id, and redeploy.

Set secrets:

```bash
npx wrangler secret put ADMIN_USERNAME
npx wrangler secret put ADMIN_PASSWORD
```

## Content

Site content is stored in Cloudflare KV (when configured) and editable from the admin panel. The footer is fixed.

## License

MIT
