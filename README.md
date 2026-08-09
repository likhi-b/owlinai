# owlin ai — website

Marketing site for owlin ai. *Insight. Intelligence. Impact.*

Three sections, nothing else: **motto → services → enquiry form**.

## Design direction — "field guide"

The site is set like a naturalist's plate book: warm paper stock, deep ink, ruled columns,
roman-numeral plates, dotted leaders and specimen frames. Deliberate constraints:

- **no gradients, no glassmorphism, no drop shadows** — depth comes from rules and paper tone
- colour is rationed: ochre `#b0602a` for annotation, the logo's violet `#5b34d6` for
  interactive text only
- a fixed SVG grain overlay (`.grain`) gives the page its letterpress tooth
- motion is restrained — rules ink themselves in, text lifts a few pixels, nothing floats

## Stack

| Layer      | Choice |
| ---------- | ------ |
| Framework  | React 19 + TypeScript |
| Build      | Vite 7 |
| Styling    | Tailwind CSS v4 (CSS-first `@theme` tokens, no config file) |
| Motion     | Framer Motion 12 |
| Icons      | lucide-react (hairline weight, 1.25–1.3) |
| Fonts      | Fraunces (display serif), IBM Plex Sans (body), IBM Plex Mono (labels) |

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production bundle into dist/
npm run preview  # serve the production build locally
```

## Structure

```
public/
  owl-mark.png         owl symbol, transparent background
  owl-mark-light.png   brightened variant used on dark surfaces
  owlin-logo.png       full lockup, transparent background
brand/
  owlin-logo-original.jpg   original supplied artwork
src/
  data/site.ts         ALL copy — motto, services, enquiry topics, contact address
  components/          Nav · Hero · Services · Enquiry · Footer
  components/ui/       Reveal, Rule, SectionHeading
  index.css            design tokens (@theme) + the component classes below
```

Component classes in `index.css` carry the theme, so sections stay mostly structural:

| Class          | What it does |
| -------------- | ------------ |
| `.grain`       | fixed letterpress noise overlay (applied once, on the app root) |
| `.plate`       | hairline box with a second rule outside it — a print plate |
| `.label`       | letterspaced ochre mono label |
| `.caption`     | italic Fraunces figure caption |
| `.leader`      | dotted table-of-contents leader between a term and its value |
| `.index-link`  | underline that grows from the left |
| `.ruled-field` | form input as a ruled line rather than a box |

**Edit content in `src/data/site.ts`** — the sections read from it, so copy changes rarely
require touching components.

## Things you'll want to change

- **`site.email` in `src/data/site.ts`** is where enquiries go (`owlinai@gmail.com`). The form
  composes a `mailto:` to it, so that mailbox has to actually exist and be monitored.
- **Enquiry form delivery** — set `VITE_FORM_ENDPOINT`; see *Wiring the enquiry form* below.
- **Colours** — paper, ink, rule, ochre and violet all live in the `@theme` block at the top of
  `src/index.css`. Changing `--color-paper` and `--color-ink` re-tones the whole site.

## Deploying

`npm run build` emits a plain static site into `dist/`, so any host works. Since the repo is
already on GitHub, the least-effort route is to connect it and let every push deploy itself.

### Vercel or Netlify (recommended — auto-deploys on push)

1. Sign in at [vercel.com](https://vercel.com) or [netlify.com](https://netlify.com) **with
   GitHub**.
2. *Add new project* → import `likhi-b/owlinai`.
3. Both auto-detect Vite. Confirm the settings are:

   | Setting | Value |
   | --- | --- |
   | Build command | `npm run build` |
   | Output / publish directory | `dist` |
   | Install command | `npm install` |

4. Add the `VITE_FORM_ENDPOINT` environment variable (see below) if you have one.
5. Deploy. Every later `git push` to `main` rebuilds automatically.

A custom domain is added in the same dashboard — point your registrar's DNS at the host and
they issue the HTTPS certificate for you.

### Cloudflare Pages

Same flow: *Workers & Pages* → *Create* → *Pages* → connect the repo, build command
`npm run build`, output directory `dist`.

### GitHub Pages

Works, but needs one extra step because the site is served from a subpath. Add
`base: "/owlinai/"` to `vite.config.ts`, then publish `dist/` via a workflow or the
`gh-pages` branch. Prefer one of the options above unless you specifically want Pages.

## Wiring the enquiry form to a real inbox

Out of the box the form composes a `mailto:` — it opens the visitor's mail client, which many
people don't have configured, so enquiries get lost. To receive submissions properly, point it
at a form service.

**The site reads one variable, `VITE_FORM_ENDPOINT`,** and POSTs JSON
(`{ name, email, topic, message, _subject }`) to it. Any service that accepts a JSON POST
works — there is no lock-in and no code change needed.

1. Create a form at [Formspree](https://formspree.io) (free tier: 50 submissions/month) and
   set its notification address to `owlinai@gmail.com`. It gives you an endpoint like
   `https://formspree.io/f/xabcdefg`.
2. **Local dev** — copy `.env.example` to `.env.local` and fill it in:

   ```bash
   VITE_FORM_ENDPOINT=https://formspree.io/f/xabcdefg
   ```

3. **Production** — add the same variable in your host's dashboard (Vercel: *Settings →
   Environment Variables*; Netlify: *Site configuration → Environment variables*), then
   redeploy. Vite inlines env vars at build time, so **a change only takes effect after a
   rebuild.**
4. Send a test enquiry and confirm it arrives.

Equivalents that need no code change: Web3Forms (also wants an `access_key` field in the body),
Getform, Basin, or your own `/api/enquiry` route.

> ⚠️ `VITE_`-prefixed variables are **compiled into the public JavaScript bundle** and are
> readable by anyone. Only ever put public endpoint URLs there — never an API secret. If you
> need a secret, put it in a serverless function and POST to that instead.

If `VITE_FORM_ENDPOINT` is unset the form still works, falling back to `mailto:`, so the site
is never a dead end.

## A note on claims

The site deliberately carries **no personal details and no performance metrics** — no founder
name, no prior-employer attribution, no phone or address. If you add project figures back
later, attribute them to where the work was actually done. Unattributed metrics on a company
site read as that company's own client record, which is a different and stronger claim.
