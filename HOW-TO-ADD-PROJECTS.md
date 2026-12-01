# Nuvox website — how to update it

Open `index.html` in a browser to preview. Everything you will normally change lives in two files:

| File | What it controls |
|---|---|
| `js/config.js` | Email, contact form, WhatsApp, Calendly, location, social links, sample projects on/off |
| `js/projects.js` | Your portfolio projects (cards + case study pages) |

You never need to touch `main.js`, `style.css` or `logo-dots.js` for normal updates.

---

## 1. Add a real project (about 10 minutes)

**Step 1 — prepare the files.** Make a folder named after the project, lowercase with hyphens:

```
assets/work/orbit-coffee/
    cover.webp      ← card + hero image, portrait 4:5 (e.g. 1600×2000)
    01.webp         ← gallery images, any shape
    02.webp
    03.mp4          ← short muted video loops work great (under 8 MB)
```

Image tips:
- Use **WebP or JPG**, about **1600–2400 px** wide, under **400 KB** each. Free converter: https://squoosh.app
- Show the work in context: mockups on phones, packaging, signage, screens.
- 6–10 gallery items per project is the sweet spot.

**Step 2 — add the entry.** Open `js/projects.js`, copy the template at the top of the file into the list (below the samples), remove the `//` and fill it in. Separate entries with a comma.

Minimum required fields: `slug`, `client`, `industry`, `services`, `year`, `summary`.
Everything else (challenge, approach, deliverables, results, gallery, quote, link) is optional: sections you leave out are simply not shown.

**Step 3 — check it.** Refresh `index.html`, click your card, check the page, then use **Copy link** to grab its direct link (`…/#work/orbit-coffee`).

### Field notes
- `type`: use `'Client'` for paid work. Use `'Concept'` or `'Self-initiated'` for spec work. Non-client work shows a small label, which is honest and respected by agencies.
- `services`: the filter buttons above the grid are built from these, so keep names consistent (e.g. always `'UI/UX'`, not sometimes `'UX'`).
- `results`: **real numbers only.** If you have none, leave `results` out.
- `gallery` items: `{ src: '...', alt: '...' }` for images, `{ video: '...', poster: '...' }` for video. Add `wide: true` to make an item full width, `caption: '...'` for a line of text under it.

## 2. Remove the sample projects

When you have at least 3 real projects, open `js/config.js` and set:

```js
showPlaceholders: false
```

**Do this before you share the site with any company.** You can also delete the `sample(...)` lines in `projects.js`.

## 3. Turn on the contact form (free)

1. Sign up at https://formspree.io with your business email.
2. Create a new form, copy its endpoint (looks like `https://formspree.io/f/abcdwxyz`).
3. Paste it into `formEndpoint` in `js/config.js`.
4. Upload the site, send yourself a test enquiry, and confirm it in your Formspree inbox (they ask once).

Until `formEndpoint` is filled in, the form opens the visitor's email app with the message pre-written.

## 4. Fill in your details in `js/config.js`
- `whatsapp`: digits only with country code, e.g. `'923001234567'`
- `calendly`: your booking link
- `location`: e.g. `'Lahore, Pakistan — working worldwide'`
- `socials`: full URLs; empty ones are hidden automatically

## 5. Before going live
- [ ] At least 3–4 real or clearly labelled concept projects
- [ ] `showPlaceholders: false`
- [ ] `formEndpoint` set and tested
- [ ] Social links filled in (or left empty so they hide)
- [ ] Create `assets/og-image.jpg` (1200×630) — the preview image when your link is shared on LinkedIn/WhatsApp
- [ ] Replace `https://nuvoxagency.com/` in the `<head>` of `index.html` with your real domain if different
- [ ] Update the email in `privacy.html` and the JSON block in `index.html` if you change it
- [ ] Test on your phone

## 6. Publish (free)
1. Go to https://app.netlify.com/drop
2. Drag the whole `nuvox-site` folder onto the page — it is live in seconds.
3. In Netlify, connect your own domain (Domain settings → Add domain).

To update later, drag the folder again (or connect a GitHub repo for automatic deploys).

## Direct links you can send
| Page | Link |
|---|---|
| Home | `yourdomain.com` |
| Portfolio | `yourdomain.com/#portfolio` |
| One case study | `yourdomain.com/#work/<slug>` |
| Services / About / FAQs / Contact | `#services`, `#about`, `#faqs`, `#contact` |
