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
    "url": "webpack-runtime-c00e703d09df72a183f2.js"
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
    "revision": "8be43813a28bf59c2a036f81a14aec39"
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
    "revision": "ab6ec28ca7aa652826aed3941d6da6d6"
  },
  {
    "url": "component---src-pages-project-mdx-slug-tsx-ada5fce872d8e1ce5448.js"
  },
  {
    "url": "page-data/project/a-la-mode/page-data.json",
    "revision": "06fd353ae3f6b55f391fa5fd6a9215fc"
  },
  {
    "url": "page-data/project/alina-sink/page-data.json",
    "revision": "f726701ae0a0a919769ba55b94a7374e"
  },
  {
    "url": "page-data/project/bm-china/page-data.json",
    "revision": "1847a0d5f516ff6eb9283c3a700cb857"
  },
  {
    "url": "page-data/project/bm-japan/page-data.json",
    "revision": "a776bd73c5e99d160c996eda8468eccd"
  },
  {
    "url": "page-data/project/bousier-toilet/page-data.json",
    "revision": "be562400547439521e9a762808582cee"
  },
  {
    "url": "page-data/project/celeste/page-data.json",
    "revision": "e6f1c6d98801396ec0565c4c0b069d14"
  },
  {
    "url": "page-data/project/china-travel-books/page-data.json",
    "revision": "3181dac8b893e89de62a6a04102d160b"
  },
  {
    "url": "page-data/project/designville/page-data.json",
    "revision": "833a2886247d86aacfc9d2435db95aed"
  },
  {
    "url": "page-data/project/epiphany/page-data.json",
    "revision": "ca8eabfbe83a3adb6de66d16c0f2ae19"
  },
  {
    "url": "page-data/project/houser/page-data.json",
    "revision": "7e8646a201e8021eea4ae9139e20ced6"
  },
  {
    "url": "page-data/project/infographics/page-data.json",
    "revision": "f0e5421342646ff89d5fd96e72a369ab"
  },
  {
    "url": "page-data/project/kirsch/page-data.json",
    "revision": "2c20415dddb3c774997dd7d9b964d374"
  },
  {
    "url": "page-data/project/komi/page-data.json",
    "revision": "662f256142f4dc82eb61a89d3f16b890"
  },
  {
    "url": "page-data/project/lollipop/page-data.json",
    "revision": "566c8fa3763f1098003b1b72dda24e50"
  },
  {
    "url": "page-data/project/lovecity/page-data.json",
    "revision": "531301c1a592d9f17d6b448a961413f0"
  },
  {
    "url": "page-data/project/mayari/page-data.json",
    "revision": "184be8a5d6f93927bc296adb2eeb91da"
  },
  {
    "url": "page-data/project/mbd-graphics/page-data.json",
    "revision": "3ff62928e39c89aa8816b4996f96451a"
  },
  {
    "url": "page-data/project/mbd-social-media/page-data.json",
    "revision": "69ccb488f110eaf406c716a1f79d3fad"
  },
  {
    "url": "page-data/project/ms-in-manila/page-data.json",
    "revision": "f4e80714f70705e46d9e6b68cd8c1a3e"
  },
  {
    "url": "page-data/project/nations-kitchen/page-data.json",
    "revision": "b4468ba83be2da61903d3eb3da0a977c"
  },
  {
    "url": "page-data/project/nautika/page-data.json",
    "revision": "c391c8f04229f59e744df065f6928f02"
  },
  {
    "url": "page-data/project/pill-bug/page-data.json",
    "revision": "95207a2fd7e5e2ca7c3af081553ed61b"
  },
  {
    "url": "page-data/project/slim-body-center/page-data.json",
    "revision": "52c69bab0ecf87e6a710221a0881a165"
  },
  {
    "url": "page-data/project/the-empathic-generation/page-data.json",
    "revision": "36e3ac8db69dab10e02e8b26a9119063"
  },
  {
    "url": "page-data/project/the-genuine-strap/page-data.json",
    "revision": "1054ac4f2670f6907db00eefa46e1d61"
  },
  {
    "url": "page-data/project/winter-menu/page-data.json",
    "revision": "124da8996be2a3ff06a07be3957c5875"
  },
  {
    "url": "page-data/project/wp-malaysia/page-data.json",
    "revision": "c04ace47752464dc725f917cafd5afc6"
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
