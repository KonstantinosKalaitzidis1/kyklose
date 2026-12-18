# Kyklose: corporate editions

One game, many editions. The rules live in `engine.js` and are the same for everyone. An edition is a folder with a logo and a `config.json`.

| What | Address |
|---|---|
| Public game | `https://konstantinoskalaitzidis1.github.io/kyklose/` |
| Corporate edition | `…/kyklose/?brand=demo` |
| Inside a website | `…/kyklose/?brand=demo&embed=true` |
| Force a language | add `&lang=el` or `&lang=en` |
| Sample host page | `…/kyklose/preview.html` (or `preview.html?brand=client1`, which takes that edition's logo, colours and texts) |
| Second example | `…/kyklose/?brand=airline`, a fictional airline |

## Add a client

1. Copy `brands/demo` to `brands/client1`. Use lowercase letters, digits and hyphens only.
2. Replace `logo.svg` and `background.svg` with the client's files (SVG, PNG, JPG or WebP).
3. Edit `config.json`.
4. Commit and push to `main`. The edition is live in one or two minutes at `?brand=client1`.

When you replace a picture later, give the new file a new name. Browsers keep the old one for a while.

If the folder is missing or `config.json` is not valid JSON, the public game opens instead and the browser console says why.

## config.json

Every field is optional. Any text can be a plain string or `{ "el": "…", "en": "…" }`.

| Field | Meaning |
|---|---|
| `name` | Company name |
| `lang` | `el` or `en` |
| `title` | Game title |
| `logo`, `backgroundImage` | File names inside the same folder |
| `colors.primary` | Buttons |
| `colors.secondary` | Top bar and page surround |
| `colors.background` | Playing area |
| `colors.target` | The smiling balls |
| `colors.x2`, `colors.x3`, `colors.x10` | Multiplier balls |
| `art.target` | Optional pictures for the smiling balls: up to 8 file names, handed out in turn. The face is drawn on top |
| `art.x2`, `art.x3`, `art.x10` | Optional picture under the number. Keep the middle plain |
| `message` | Promotional line after each round |
| `website` | Company link after each round (`https` only) |
| `challenge.title`, `challenge.description`, `challenge.prize` | Challenge card on the start screen |
| `challenge.start`, `challenge.end` | Dates as `2026-12-31`; the end day is included |
| `challenge.weekly` | `true` shows the current Monday to Sunday |
| `challenge.terms` | Terms link (`https` only) |
| `challenge.contact` | Contact or redemption link (`https` or `mailto:`) |

Colours are written as `#rrggbb`. To run without a challenge, delete the `challenge` block.

### What branding cannot change

- Rules, speeds, sizes, ball positions and points.
- The black balls. They stay black with a yellow ×, so danger looks the same in every edition.
- Readability. A colour that is too light or too dark is adjusted until balls, line and text stand out. A white background, for example, becomes light grey.
- The background image is faded automatically, just enough for balls and line to stand out. Calm images in mid-light tones show best.
- Ball pictures are cut to the same circle as every other ball, with a rim in the ball colour.

## Put the game in a website

```html
<iframe id="kyklose-game"
  src="https://konstantinoskalaitzidis1.github.io/kyklose/?brand=demo&amp;embed=true"
  title="Παιχνίδι" loading="lazy"
  sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
  style="display:block;width:100%;max-width:480px;height:auto;aspect-ratio:4/7;max-height:90vh;margin:0 auto;border:0;border-radius:16px"></iframe>
```

This is enough on its own. For an exact height, add this after it:

```html
<script>
addEventListener('message', function (e) {
  var f = document.getElementById('kyklose-game');
  if (!f || e.source !== f.contentWindow || e.origin !== 'https://konstantinoskalaitzidis1.github.io') return;
  if (!e.data || e.data.type !== 'kyklose:size' || !(e.data.height > 0)) return;
  f.style.aspectRatio = 'auto';
  f.style.height = e.data.height + 'px';
});
</script>
```

The message holds only a height. With `sandbox` without `allow-same-origin` the game still plays, but it cannot keep a record and the exact-height script will not run, because the origin is hidden.

### Notes for the website administrator

- If the site sends a Content-Security-Policy, allow `frame-src https://konstantinoskalaitzidis1.github.io`.
- Leave some page visible beside or below the frame on phones. A finger on the board draws; it does not scroll the page.
- The embedded edition hides the profile, friend ranking and sharing.
- Some browsers separate or clear storage inside frames, so a visitor's record may not persist or match the full-page game.
- The game sets no cookies and sends no scores anywhere. GitHub, as host, sees visitors' IP addresses; mention this in the client's privacy notice if needed.

## Hosting limits

- GitHub Pages cannot set response headers, so the game can be framed by any site and cannot be limited to a client's domain.
- The repository is public. Client names, logos, dates and prizes are visible as soon as they are pushed, before the campaign starts.
- GitHub Pages is not meant to host a commercial service and has a soft limit of 100 GB of traffic a month. Use it for demos. Move paid campaigns to commercial static hosting: the files work as they are, but change `HOME` in `players.js` and the addresses above.
- A shared `?brand=` link shows the public game's title and text in chat previews, because those are fixed in the page.

## Challenges are a demonstration

Any edition with a `challenge` shows "Demo: scores are not verified and no prizes are awarded." This cannot be switched off in the configuration. Scores are produced and kept on the visitor's device and can be altered. A real prize competition needs server-side score checking, protection against cheating, and legal terms.
