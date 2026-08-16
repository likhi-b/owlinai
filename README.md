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
  data/site.ts         ALL copy — motto, services, enquiry topics, contact address, endpoint
  components/          Nav · Hero · Services · Enquiry · Footer
  index.css            design tokens (@theme) + the component classes below
```

Component classes in `index.css` carry the theme, so sections stay mostly structural:

| Class          | What it does |
| -------------- | ------------ |
| `.grain`       | fixed letterpress noise overlay (applied once, on the app root) |
| `.label`       | letterspaced ochre mono label |
| `.leader`      | dotted table-of-contents leader, used in the services index |
| `.index-link`  | underline that grows from the left |
| `.blank`       | inline form field that grows with its content, inside the enquiry sentence |
| `.ruled-sheet` | textarea ruled like notebook paper |

**Edit content in `src/data/site.ts`** — the sections read from it, so copy changes rarely
require touching components.

## Things you'll want to change

- **`site.email` in `src/data/site.ts`** (`owlinaisupport@gmail.com`) is shown to visitors when a
  submission fails, so it must be a real, monitored mailbox.
- **Enquiry form delivery** — already wired to Formspree; see *Wiring the enquiry form* below.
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

### GitHub Pages (already set up)

`.github/workflows/deploy.yml` builds and publishes on every push to `main`. It needs the
repository switched on once:

**Settings → Pages → Build and deployment → Source: _GitHub Actions_**

The site then serves at `https://likhi-b.github.io/owlinai/`. Pushes deploy automatically;
you can also trigger a run by hand from the Actions tab (*Deploy to GitHub Pages* →
*Run workflow*).

Because Pages serves from the `/owlinai/` subpath rather than a domain root, the workflow
builds with `GITHUB_PAGES=true`, which switches Vite's `base` to `/owlinai/`. Every other
host keeps `/`, so the same repo deploys correctly to Vercel, Netlify or Cloudflare with no
change. Anything you add from `public/` must be referenced through the `asset()` helper in
`src/data/site.ts` — a bare `/file.png` string in JSX is not rewritten by Vite and will 404
on Pages.

## Wiring the enquiry form to a real inbox

**This is already wired up — no configuration needed to deploy.** The form POSTs to Formspree
form `xljrwykj`, set as `formEndpoint` in `src/data/site.ts`.

### How it works

A hand-rolled AJAX submission rather than `@formspree/react`. The library's `useForm` and
`ValidationError` would replace the validation and status handling this form already has, and
`ValidationError` renders per-field blocks that do not fit the fill-in-the-blank sentence
layout. So the form:

1. validates locally first, and does not send until the fields pass;
2. `POST`s JSON with `Accept: application/json`, which is what makes Formspree answer with
   JSON instead of redirecting to its own thank-you page;
3. sends `_subject` (notification subject line) and `_replyto` (so *Reply* in your inbox goes
   to the enquirer) alongside `name`, `email`, `topic` and `message`;
4. surfaces Formspree's own error text when it rejects a submission, and falls back to
   "please email owlinaisupport@gmail.com instead" on any network or server failure;
5. clears the fields on success only — a failed submission keeps what the visitor typed.

### Changing where enquiries go

Set `VITE_FORM_ENDPOINT` to override the baked-in endpoint (a staging form, or a different
provider). Locally, copy `.env.example` to `.env.local`; in production, add it in your host's
dashboard. **Vite inlines env vars at build time, so a change only takes effect after a
rebuild.** Web3Forms, Getform, Basin or your own `/api/enquiry` route all work unchanged,
since they accept the same JSON POST.

> ⚠️ `VITE_`-prefixed variables are **compiled into the public JavaScript bundle** and are
> readable by anyone. Only ever put public endpoint URLs there — never an API secret. (A
> Formspree form ID is public by design; it appears in the page source of every site using it.)

### Before sharing the site

Send one real test enquiry and confirm it arrives at `owlinaisupport@gmail.com`. Formspree's free
tier also requires you to confirm the form's email address before it will deliver anything,
and allows 50 submissions/month.

## A note on claims

The site deliberately carries **no personal details and no performance metrics** — no founder
name, no prior-employer attribution, no phone or address. If you add project figures back
later, attribute them to where the work was actually done. Unattributed metrics on a company
site read as that company's own client record, which is a different and stronger claim.
