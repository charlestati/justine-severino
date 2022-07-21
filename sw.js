/**
 * Welcome to your Workbox-powered service worker!
 *
 * You'll need to register this file in your web app and you should
 * disable HTTP caching for this file too.
 * See https://goo.gl/nhQhGp
 *
 * The rest of the code is auto-generated. Please don't update this file
 * directly; instead, make changes to your Workbox build configuration
 * and re-run your build process.
 * See https://goo.gl/2aRDsh
 */

importScripts("workbox-v4.3.1/workbox-sw.js");
workbox.setConfig({modulePathPrefix: "workbox-v4.3.1"});

workbox.core.setCacheNameDetails({prefix: "gatsby-plugin-offline"});

workbox.core.skipWaiting();

workbox.core.clientsClaim();

/**
 * The workboxSW.precacheAndRoute() method efficiently caches and responds to
 * requests for URLs in the manifest.
 * See https://goo.gl/S9QRab
 */
self.__precacheManifest = [
  {
    "url": "webpack-runtime-a49db7ff2fa4a0f4ea7e.js"
  },
  {
    "url": "styles.8e3afb04aa8ecf5252c6.css"
  },
  {
    "url": "framework-49078ba86a3c9544f26b.js"
  },
  {
    "url": "app-dd2d81250b3e5e59ab60.js"
  },
  {
    "url": "offline-plugin-app-shell-fallback/index.html",
    "revision": "e7cf1b0e1b254ac469d3ef244b264c2f"
  },
  {
    "url": "component---cache-caches-gatsby-plugin-offline-app-shell-js-a290275a73a258e14833.js"
  },
  {
    "url": "polyfill-d9e1c3113b0360d0eff7.js"
  },
  {
    "url": "890e7da58899369d01433cdf4a4c946644fa47cb-ff2bd0e3fb2dfe1a5c7e.js"
  },
  {
    "url": "73073bc99da4d556285edb0c5d5cfc1caf505598-289c0d7ed10d11bbf8c0.js"
  },
  {
    "url": "component---src-pages-contact-tsx-234f0d8aa0164b007f98.js"
  },
  {
    "url": "page-data/contact/page-data.json",
    "revision": "6a76d4d3697d2aee62a05abe31d77cf7"
  },
  {
    "url": "page-data/sq/d/34107559.json",
    "revision": "2d2c1d1c245b4f604a37af1ccc4fe717"
  },
  {
    "url": "page-data/sq/d/3649515864.json",
    "revision": "710501593e16bd0722a36918bbc083fd"
  },
  {
    "url": "page-data/app-data.json",
    "revision": "e2e29eb88a7f3e7cd9dd923afa0d350c"
  },
  {
    "url": "component---src-pages-project-mdx-slug-tsx-ada5fce872d8e1ce5448.js"
  },
  {
    "url": "page-data/project/a-la-mode/page-data.json",
    "revision": "1c4a57f21aba65bcc0de3f841c4105c8"
  },
  {
    "url": "page-data/project/alina-sink/page-data.json",
    "revision": "8cac87d59be8cee5ecb60f9d891d7116"
  },
  {
    "url": "page-data/project/bm-china/page-data.json",
    "revision": "a74ebdedb7a681499d71265925f6f4ce"
  },
  {
    "url": "page-data/project/bm-japan/page-data.json",
    "revision": "de8d38707c0ebe7a237ffbd7ebee8a62"
  },
  {
    "url": "page-data/project/bousier-toilet/page-data.json",
    "revision": "05532ccd56ab9a86396570f7ffc6e5db"
  },
  {
    "url": "page-data/project/celeste/page-data.json",
    "revision": "7db118e09b7cc72a2ce41246607bac05"
  },
  {
    "url": "page-data/project/china-travel-books/page-data.json",
    "revision": "d50942bcdb67563f02fb458986b21347"
  },
  {
    "url": "page-data/project/designville/page-data.json",
    "revision": "71c9bccbcd8e1f5d251efc25beadacb2"
  },
  {
    "url": "page-data/project/epiphany/page-data.json",
    "revision": "38923a537dfa51dd2fcc8f47ac403034"
  },
  {
    "url": "page-data/project/houser/page-data.json",
    "revision": "e2832927a6fca1a018f2b6446f3c1046"
  },
  {
    "url": "page-data/project/infographics/page-data.json",
    "revision": "600d56b95331d0f11079e95f68000cb8"
  },
  {
    "url": "page-data/project/kirsch/page-data.json",
    "revision": "599d737f1bed458a98e485886e9a28cf"
  },
  {
    "url": "page-data/project/komi/page-data.json",
    "revision": "830acbac87774ba86cbea3ed96422a54"
  },
  {
    "url": "page-data/project/lollipop/page-data.json",
    "revision": "0ba4bbc9b5b331dc48424f38fd44f250"
  },
  {
    "url": "page-data/project/lovecity/page-data.json",
    "revision": "a048da2f69bca754120366c9feba352d"
  },
  {
    "url": "page-data/project/mayari/page-data.json",
    "revision": "c8eb63d937faff982a740eacd0e07083"
  },
  {
    "url": "page-data/project/mbd-graphics/page-data.json",
    "revision": "f6c51deffb3fdf8e396adea3d0ef3f88"
  },
  {
    "url": "page-data/project/mbd-social-media/page-data.json",
    "revision": "532d7e6cb642e4f45399b1e9522dc953"
  },
  {
    "url": "page-data/project/ms-in-manila/page-data.json",
    "revision": "b62d252e994066d14835ecebe1aa8cd4"
  },
  {
    "url": "page-data/project/nations-kitchen/page-data.json",
    "revision": "e6a7076a0f972c500d2470c1fe391789"
  },
  {
    "url": "page-data/project/nautika/page-data.json",
    "revision": "592b683b238dca2027a8d639457b841d"
  },
  {
    "url": "page-data/project/pill-bug/page-data.json",
    "revision": "e3baaa413e2b1dbc74155ac0e4ff6fe1"
  },
  {
    "url": "page-data/project/slim-body-center/page-data.json",
    "revision": "90c3aa46db511d5260cf06a9b1fa89e1"
  },
  {
    "url": "page-data/project/the-empathic-generation/page-data.json",
    "revision": "4fc954397e224b1ab871edbd733d21ba"
  },
  {
    "url": "page-data/project/the-genuine-strap/page-data.json",
    "revision": "c2d234b985d44c67ee78ab131380e1ca"
  },
  {
    "url": "page-data/project/winter-menu/page-data.json",
    "revision": "66855d465dffe2c77bad5516babb8f8f"
  },
  {
    "url": "page-data/project/wp-malaysia/page-data.json",
    "revision": "a8c9518c62b3f95d03c5cebf7721673a"
  },
  {
    "url": "manifest.webmanifest",
    "revision": "c5f7e7172c2682f80fa50eb9940c299f"
  }
].concat(self.__precacheManifest || []);
workbox.precaching.precacheAndRoute(self.__precacheManifest, {});

workbox.routing.registerRoute(/(\.js$|\.css$|static\/)/, new workbox.strategies.CacheFirst(), 'GET');
workbox.routing.registerRoute(/^https?:.*\/page-data\/.*\.json/, new workbox.strategies.StaleWhileRevalidate(), 'GET');
workbox.routing.registerRoute(/^https?:.*\.(png|jpg|jpeg|webp|avif|svg|gif|tiff|js|woff|woff2|json|css)$/, new workbox.strategies.StaleWhileRevalidate(), 'GET');
workbox.routing.registerRoute(/^https?:\/\/fonts\.googleapis\.com\/css/, new workbox.strategies.StaleWhileRevalidate(), 'GET');

/* global importScripts, workbox, idbKeyval */
importScripts(`idb-keyval-3.2.0-iife.min.js`)

const { NavigationRoute } = workbox.routing

let lastNavigationRequest = null
let offlineShellEnabled = true

// prefer standard object syntax to support more browsers
const MessageAPI = {
  setPathResources: (event, { path, resources }) => {
    event.waitUntil(idbKeyval.set(`resources:${path}`, resources))
  },

  clearPathResources: event => {
    event.waitUntil(idbKeyval.clear())

    // We detected compilation hash mismatch
    // we should clear runtime cache as data
    // files might be out of sync and we should
    // do fresh fetches for them
    event.waitUntil(
      caches.keys().then(function (keyList) {
        return Promise.all(
          keyList.map(function (key) {
            if (key && key.includes(`runtime`)) {
              return caches.delete(key)
            }

            return Promise.resolve()
          })
        )
      })
    )
  },

  enableOfflineShell: () => {
    offlineShellEnabled = true
  },

  disableOfflineShell: () => {
    offlineShellEnabled = false
  },
}

self.addEventListener(`message`, event => {
  const { gatsbyApi: api } = event.data
  if (api) MessageAPI[api](event, event.data)
})

function handleAPIRequest({ event }) {
  const { pathname } = new URL(event.request.url)

  const params = pathname.match(/:(.+)/)[1]
  const data = {}

  if (params.includes(`=`)) {
    params.split(`&`).forEach(param => {
      const [key, val] = param.split(`=`)
      data[key] = val
    })
  } else {
    data.api = params
  }

  if (MessageAPI[data.api] !== undefined) {
    MessageAPI[data.api]()
  }

  if (!data.redirect) {
    return new Response()
  }

  return new Response(null, {
    status: 302,
    headers: {
      Location: lastNavigationRequest,
    },
  })
}

const navigationRoute = new NavigationRoute(async ({ event }) => {
  // handle API requests separately to normal navigation requests, so do this
  // check first
  if (event.request.url.match(/\/.gatsby-plugin-offline:.+/)) {
    return handleAPIRequest({ event })
  }

  if (!offlineShellEnabled) {
    return await fetch(event.request)
  }

  lastNavigationRequest = event.request.url

  let { pathname } = new URL(event.request.url)
  pathname = pathname.replace(new RegExp(`^`), ``)

  // Check for resources + the app bundle
  // The latter may not exist if the SW is updating to a new version
  const resources = await idbKeyval.get(`resources:${pathname}`)
  if (!resources || !(await caches.match(`/app-dd2d81250b3e5e59ab60.js`))) {
    return await fetch(event.request)
  }

  for (const resource of resources) {
    // As soon as we detect a failed resource, fetch the entire page from
    // network - that way we won't risk being in an inconsistent state with
    // some parts of the page failing.
    if (!(await caches.match(resource))) {
      return await fetch(event.request)
    }
  }

  const offlineShell = `/offline-plugin-app-shell-fallback/index.html`
  const offlineShellWithKey = workbox.precaching.getCacheKeyForURL(offlineShell)
  return await caches.match(offlineShellWithKey)
})

workbox.routing.registerRoute(navigationRoute)

// this route is used when performing a non-navigation request (e.g. fetch)
workbox.routing.registerRoute(/\/.gatsby-plugin-offline:.+/, handleAPIRequest)
