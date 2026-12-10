# Atmosphere SDK 1.0.0 — The Collectives

Make this space your own. A dependency-free, brand-adaptive web experience settings library. No galaxy theme is imposed. This package replaces the standalone Appearance prototype with a unified controller; remove the old theme controller before adoption. It is an initial release candidate, not a deployed or browser-certified production release.

## Try it

Open `examples/index.html` from a local static server (recommended: `python -m http.server 8000` from the package root, then `http://localhost:8000/examples/`). The separately supplied standalone HTML embeds all files. Storage may be unavailable on file://; the settings work for the current session in that case. No network requests are required by the SDK itself. The example's external ecosystem link is optional and its logo is a representative drawing, not official artwork.

## Integrate

Copy `dist/` into your product (e.g. `assets/atmosphere/1.0.0/`). Pin a version. Keep the existing product design and map semantic CSS tokens to its surfaces. Declare the same product ID in the HTML and initialization options. Load the bootstrap synchronously before CSS for theme prepaint; use a CSP-approved external script. If a server renders an initial theme, align it with the bootstrap.

```html
<html lang="en" data-at-product="prism">
<head>
  <meta name="theme-color" content="#f5f6f7">
  <script src="assets/atmosphere/1.0.0/atmosphere-bootstrap.js"></script>
  <link rel="stylesheet" href="assets/atmosphere/1.0.0/atmosphere.css">
  <!-- Product styles follow; override tokens as needed. -->
</head>
<body>
  <main class="workspace">
    <article data-at-surface data-at-glass>Workspace card</article>
    <div data-at-float aria-hidden="true">Decorative element</div>
  </main>
  <button data-at-toggle type="button">Change appearance</button>
  <script src="assets/atmosphere/1.0.0/atmosphere.js"></script>
  <script>
    Atmosphere.init({product:'prism', division:'creative',
      features:{physics:false,audio:false},
      defaults:{appearance:'system',background:'original',motion:55}});
  </script>
</body>
</html>
```

Use an external initialization script for strict CSP. The SDK writes style attributes/CSS variables; verify your CSP policy. PWA: include pinned assets in your service worker's precache, and version the cache. No PWA service worker is installed automatically. Native iOS/macOS/Android adapters are not included.

## Brand tokens and host styles

Division keys: `job` #2474ED; `code` #10AD89; `creative` #FFC400; `civic` #CE1126; `parent` and `orbit` #8B51F5. The three-circle logo uses the exact configured accent, while interactive controls use a computed contrast-adjusted shade (`--at-ink`). The concentric symbol is reconstructed from the conversation; replace with approved SVG if geometry differs. Product-specific `accent:'#123456'` is optional. `Atmosphere.setBrand('code')` updates the live theme.

```css
body { background:var(--at-bg); color:var(--at-text); }
.workspace { position:relative; z-index:1; }
:root[data-theme=dark] { /* Override product-specific semantic colors. */ }
```

The background layer is fixed at z-index 0 and pointer-transparent; keep content above it and avoid opaque full-viewport wrappers when using alternate backgrounds. Original/static hide the SDK background layer; use the onChange hook to pause or replace existing host-owned backgrounds. The engine does not automatically convert hardcoded colors or control arbitrary host animations. Keep one theme controller only. The optional quick toggle can use the animated SVG from the playground. Native View Transition snapshots may temporarily freeze live ambient/icon animation; unsupported browsers use semantic color interpolation, not a circular reveal.

Opt-in hooks:

- `data-at-surface`: semantic colors, radius, spacing, type scale and elevation; add `data-at-glass` for blur.
- `data-at-float`: decorative floating motion. `data-at-physics`: bounded visual drop/bounce (not a rigid-body engine). Do not put both on one element or use on essential controls.
- `data-at-reveal`: one-time scroll reveal with blur-to-sharp. Call `Atmosphere.refresh()` after inserting content dynamically.
- `data-at-hover`: opt-in hover movement.
- `data-at-distraction`: optional content hidden in Focus mode. Never mark essential controls.
- `data-at-reading`: opt-in reading width and line-height.
- `data-at-toggle`: optional quick appearance switch.

## API

`Atmosphere.init({product, division, accent, defaults, features, ui, forceFallback, onChange, syncAdapter})` initializes once. `ui:false` disables floating UI for a custom host interface. `destroy()` removes listeners and SDK UI; current theme tokens remain as the host's last appearance. Do not destroy/reinitialize during a running transition. `set(patch, optionalOriginElement)` validates and saves settings; `getPreferences()` returns stored preferences; `getEffective()` returns feature-gated values. `setBrand(division, accent)`, `reset()`, `preset(name)`, `open()`, `close()`, `refresh()`, `restoreAccountPreferences()`, `radius(x,y,w,h)` are available. `atmosphere:change` on document provides `{preferences,effective,resolved,product}`. `onChange` receives the same data. Theme updates are asynchronous when animated.

Feature flags: `appearance`, `backgrounds`, `physics`, `motion`, `surfaces`, `accessibility`, `performance`, `audio`, `presets`. A disabled group is hidden and its values are replaced with safe baseline defaults in effective preferences; stored values remain intact. Appearance is intended to be enabled in all participating products (when disabled it resolves system appearance, not an independent host theme). Keep accessibility and performance enabled. For emergency flows, disable decorative groups, set motion:0, performance:'eco', and avoid adding opt-in effect markers. Product policy should override host-owned decorative effects too.

Settings are stored per product ID and browser origin; old Appearance v1 preferences migrate on first load when the new key is absent. Different GitHub Pages origins cannot share localStorage. For optional Nexus integration, implement authenticated server-backed methods:

```js
syncAdapter: {
  load: async () => /* return preference object from your authenticated API */ null,
  save: async (preferences) => { /* validate and persist for signed-in user */ }
}
```

Call `restoreAccountPreferences()` after login and consent. Saves are serialized; failed remote calls do not prevent local operation. Remote load does not override a more recent local change. No credentials, backend, authentication or automatic Nexus sync are included. Do not send sensitive workspace data: preferences only.

## Feature coverage

Included: light/dark/system, control-centered View Transition reveal, fade fallback, optional quick toggle example, 12 alternate visual background styles plus original/static, background speed/intensity, floating cards, decorative drop and bounce, animation intensity/speed (for SDK-owned effects), scroll reveals/hover, glass/blur/elevation/radius/density/text scale, high contrast/reduced motion/reduced transparency, focus/reading, Eco/adaptive/high settings, audio feedback and generated ambient noise (requires browser audio permission/user gesture), supported-device vibration, named presets, one local custom preset, JSON import/export, product gating, local persistence, optional sync hooks. Eco suspends decorative motion and lightens transitions; Adaptive respects reduced-motion and inactive tabs; it does not benchmark GPU/battery automatically. High allows configured effects, not a guarantee of higher FPS.

Not included: true collision/rigid-body physics, draggable inertia, magnetic/tilt/parallax/cursor systems, arbitrary page-navigation transition orchestration, custom background upload, separate audio volume channels, native adapters, deployed Nexus service, automatic battery/GPU detection, or automatic integration into all host products. Audio uses a shared volume. Advanced effects can be integrated through host hooks. All visual and accessibility behavior requires product-level validation. No official parent logo asset is bundled.

## Validation and deployment checklist

Run `node tests/unit.cjs` for simulated logic; `python tests/browser.py` requires Playwright and Chromium. See `tests/results.txt` for actual results. Test on Chrome, Safari, Firefox, iOS/Android, keyboard, screen readers, rapid switching, reduced motion, first paint, layout, actual contrast, scrolling, audio permissions, memory and frame rate. Verify host theme tokens, focus behavior, floating panel safe areas, content layering and all essential workflows. Publish immutable versioned assets to GitHub/Cloudflare only after these checks; roll out to pilot sites before wider adoption.

## 1.2 motion refinement

The control center uses a stable responsive card height, independently scrollable categories, a sliding navigation highlight and direction-aware 320 ms content transitions. Category scroll positions are retained until the SDK is destroyed. Outgoing visual copies are inert and removed on completion or interruption. The card opens in 440 ms and closes in 300 ms; button, switch and icon feedback uses shared 180–300 ms motion tokens. Background changes crossfade over 520 ms. Gravity uses smooth reversible translation with optional elastic easing; floating amplitude fades in/out where registered custom properties are supported. All durations are nominal at 100% speed. Theme reveal remains 740 ms with View Transition support, and the compatibility fallback interpolates colors. Reduced motion, zero animation intensity and Eco bypass decorative and category motion. Eco uses a 160 ms theme fade unless reduced motion or zero intensity requires an instant update. No new dependencies or preference migration are required. These improvements apply to SDK-owned animations and opt-in host elements, not arbitrary third-party product animations.

Run `python tests/motion.py` for the additional Chromium motion regression suite. Chromium tests use an inline page; physical device, Safari/Firefox rendering, real refresh rate, frame pacing, and browser-origin persistence remain deployment checks.

## 2.0 Adaptive Control Center

The opening view now contains quick appearance selection, a background preview and gallery link, feature-gated gravity/floating/Eco/sound tiles, animation intensity, and All settings. The header also provides direct access to All settings. Advanced settings preserve the existing feature groups and preference schema. Back navigation and directional crossfades remain inside the same anchored, non-modal card. The card uses an anchored scale-and-translate expansion; this is not a literal shared-element morph of the launcher and header logo. The stable panel height is retained to prevent layout jumps; smaller viewports scroll internally. No host website migration is required beyond replacing the three SDK files. Run `node tests/unit.cjs`, `python tests/browser.py`, and `python tests/adaptive.py` for current regression checks. The older 1.2 category-selector UI tests have been superseded by adaptive.py. Safari/Firefox, physical devices, real frame pacing and origin persistence are still deployment checks.
