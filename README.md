# FistCraft Website

Marketing site for **FistCraft**: *Explore • Plan • Learn • Connect • Act*.
Built as an AngularJS 1.8 single-page app with `ui-router` (state-based routing) and `ocLazyLoad`, with no build step.

## Run locally

Templates and JSON are loaded over HTTP, so open the site through a local server, **not** `file://`:

```bash
npx http-server -c-1 -p 8080     # -c-1 disables caching, recommended for development
# or: python3 -m http.server 8080 (keep DevTools → Network → "Disable cache" ticked)
# open http://localhost:8080
```

Lazy-loaded files are requested with `?v=<VERSION>`. During development the version doesn't change, so without disabled caching the browser can keep serving an old copy of a file you just edited.

## Deploy to GitHub Pages

The site is fully static and works under GitHub's subfolder URL (`https://<user>.github.io/<repo>/`):
all paths are relative, states use hash URLs (`#!/about`), so refreshing any page works, and `.nojekyll` tells GitHub to serve the files as-is.

1. Push to `main`.
2. Repository → **Settings → Pages** → Source: **Deploy from a branch** → Branch `main`, folder `/ (root)` → Save.
3. Bump `VERSION` in `app/app.module.js` on every release (GitHub Pages caches files for 10 minutes).

File names are case-sensitive on GitHub Pages (unlike macOS): keep them lowercase.

## Folder structure

Files are grouped **by type**: one folder each for views, controllers, services, constants and styles.

```
index.html                    App shell (≈ index.jsp): vendor libs + app.module.js + app.routes.js only, <main ui-view>
assets/
  css/                        ALL styles: default.css (global), header.css, footer.css, <page>.css
  images/                     Logo (full + small)
app/
  app.module.js               Modules, APP_CONFIG, versioned() helper, layout lazy module
  app.routes.js               $stateProvider states (one per page, each with its own lazy-load resolve) + transition hooks
  views/                      ALL templates: header.html, footer.html, hero-carousel.html, <page>.html
  controllers/                ALL controllers: header, footer, <page>.controller.js
  services/                   ALL services: content.service.js, contact.service.js (lazy-loaded by the states that need them)
  directives/                 ALL directives: hero-carousel.directive.js (fcHeroCarousel, used on Home)
  constants/                  navigation.constants.js (header menu + footer links)
data/                         JSON content (the model layer)
```

A page called `about` is made up of:
`app/views/about.html` + `app/controllers/about.controller.js` + `assets/css/about.css` (+ `data/about.json`).

## Loading strategy

| What | When it loads | How |
|------|---------------|-----|
| AngularJS, ui-router, ocLazyLoad, `app.module.js`, `app.routes.js`, `default.css` | Startup | `index.html` |
| `fistCraft.layout`: navigation constants, header/footer controllers + CSS | Startup, before header/footer render | `oc-lazy-load` directive in `index.html` |
| A state's CSS, services and controller | First time that state is entered | the state's `loadMyCtrl` resolve |
| A state's JSON data | Every time the state is entered (cached by `$http`) | a resolve that waits for `loadMyCtrl` |

ocLazyLoad never loads the same file twice, so states can share files (e.g. `content.service.js`). All app files are requested with `?v=<version>`.

## States

| State | URL | View / controller / CSS | Data resolve | In header menu |
|-------|-----|-------------------------|--------------|----------------|
| `home` | `#!/` | home (+ hero carousel directive) | `slides`, `steps` | ✓ |
| `fist-model` | `#!/fist-model` | fist-model | `steps` | ✓ |
| `career-nucleus` | `#!/career-nucleus` | career-nucleus | | ✓ |
| `about` | `#!/about` | about | `about` | ✓ |
| `contact` | `#!/contact` | contact (+ contact service) | | ✓ (CTA) |
| `problem` | `#!/problem` | problem | `painPoints` | footer only |
| `openfist` | `#!/openfist` | openfist | `features` | footer only |
| `future-scope` | `#!/future-scope` | future-scope | `domains` | footer only |
| `not-found` | `#!/404` (and any unknown URL) | not-found | | |

Link to states with `ui-sref="about"` (or `ui-state="expr"` for dynamic names); `ui-sref-active="active"` highlights the current menu item.

## Conventions

- **Same name across folders.** A page's view, controller and CSS share one name: `views/<name>.html`, `controllers/<name>.controller.js`, `assets/css/<name>.css`. The router derives all three paths from that name.
- **Controllers** use `controllerAs: 'vm'` and explicit `$inject` (the app runs with `ng-strict-di`).
- **Nothing but bootstrap goes in `index.html`.** Page code is lazy-loaded by its state; header/footer code belongs to the `fistCraft.layout` lazy module in `app.module.js`.
- **Each state lists every file it needs** (CSS, services, controller) in its `loadMyCtrl` resolve, in that order.
- **Data resolves must depend on `loadMyCtrl`** and get lazy services through `$injector.get(...)`: ui-router looks up injected services before `loadMyCtrl` finishes, so injecting a lazy-loaded service directly fails with `$injector:unpr`.
- **Page CSS is scoped** under the page's root class (`.page-home`, `.page-about`, …). Global styles (tokens, buttons, cards, grids, `.highlight-banner`, `.check-list`) live in `default.css`.
- **No comments in code**: documentation lives in this README.
- **Releasing:** bump `VERSION` in `app/app.module.js` so browsers fetch fresh files.

## Adding a page

1. Create `app/views/<name>.html` (root element: `<div class="page-view page-<name>">`).
2. Create `app/controllers/<name>.controller.js`.
3. Create `assets/css/<name>.css`.
4. Add a state in `app/app.routes.js` (no `<script>` tag in `index.html`):
   ```js
   .state('<name>', {
     url: '/<name>',
     templateUrl: versioned('app/views/<name>.html'),
     controller: 'XController',
     controllerAs: 'vm',
     data: { title: 'Page Title' },
     resolve: {
       loadMyCtrl: ['$ocLazyLoad', function ($ocLazyLoad) {
         return $ocLazyLoad.load({
           name: 'fistCraftApp',
           serie: true,
           files: [
             'assets/css/<name>.css',
             'app/services/content.service.js',
             'app/controllers/<name>.controller.js'
           ].map(versioned)
         });
       }],
       items: ['loadMyCtrl', '$injector', function (loadMyCtrl, $injector) {
         return $injector.get('ContentService').getItems();
       }]
     }
   })
   ```
5. Optionally add `{ label: '…', state: '<name>' }` to `NAV_ITEMS` / `FOOTER_LINKS` in `app/constants/navigation.constants.js`.

## Home hero carousel

`<fc-hero-carousel slides="vm.slides" interval="3000">` shows the slides from `data/home-slides.json`. Each slide has a `label` (shown on its tab), badge, title + highlighted word, text, up to two action buttons (`state` = ui-router state) and a `visual`:

| `visual.type` | Fields |
|---------------|--------|
| `stairs` | `steps`: labels from lowest to highest |
| `roadmap` | `heading`, `subheading`, `items`: `{ step, label, status }`, where `status` is `done`, `current` or `next` |
| `compare` | `before` / `after`: `{ title, points }` |

It autoplays every 3 seconds, and the line on the active tab fills as the time runs. It pauses on mouse hover, on keyboard focus or with the pause button, and supports tabs, arrows, ←/→ keys and swipe. Autoplay starts off for users who prefer reduced motion; they can press play. Keep slide text under about 18 words so it can be read in time. Edit the JSON to change the content; no code changes needed.

## Open items

- **Career Nucleus:** placeholder content; waiting on the product definition.
- **Contact form:** see "Contact form email" below.

## Contact form email

The contact form posts to [FormSubmit](https://formsubmit.co), which emails each message to the address in `APP_CONFIG.contact.recipient` (`app/app.module.js`). Name, email and message are sent; replying to the email replies to the sender. A hidden `website` field catches spam bots: if it is filled in, the message is dropped.

- **First-time activation:** the first message triggers an "Activate Form" email from FormSubmit to the recipient. Click the link in it; until then messages are not delivered and the form shows an error.
- **Hide the address (recommended):** after activation, FormSubmit emails a random alias string. Put it in `recipient` instead of the email address so the address is not visible in the site's source.
- **Change the recipient:** edit `recipient` and bump `VERSION`; the new address must be activated the same way.
