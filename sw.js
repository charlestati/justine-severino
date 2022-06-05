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
    "revision": "dad900e73be274ab1dea4a7bf6e3a258"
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
    "revision": "8026ff0230b7a58d5bff28bfdedbab50"
  },
  {
    "url": "component---src-pages-project-mdx-slug-tsx-ada5fce872d8e1ce5448.js"
  },
  {
    "url": "page-data/project/a-la-mode/page-data.json",
    "revision": "1321496c743d9e2dff9acd90cfeca9b2"
  },
  {
    "url": "page-data/project/alina-sink/page-data.json",
    "revision": "170755b2dc0be738d837e6ee3928f0b7"
  },
  {
    "url": "page-data/project/bm-china/page-data.json",
    "revision": "eb85f4d675869a2a76929b888f468910"
  },
  {
    "url": "page-data/project/bm-japan/page-data.json",
    "revision": "3f1708f3d2001c24f58897e872c7f658"
  },
  {
    "url": "page-data/project/bousier-toilet/page-data.json",
    "revision": "bc6572eafe68d1be7b16abae7fe54dda"
  },
  {
    "url": "page-data/project/celeste/page-data.json",
    "revision": "0c9eb7df34a1f24e7bfb49c9429351b0"
  },
  {
    "url": "page-data/project/china-travel-books/page-data.json",
    "revision": "805a2c87c964ba2cfaa0fb11f18b00f1"
  },
  {
    "url": "page-data/project/designville/page-data.json",
    "revision": "07ab27e9335356abaec9747b9c2c85a9"
  },
  {
    "url": "page-data/project/epiphany/page-data.json",
    "revision": "4272afd1cf4906c43864c431d8e8b785"
  },
  {
    "url": "page-data/project/houser/page-data.json",
    "revision": "fcd1556959fd64ba076e92c017ed2e15"
  },
  {
    "url": "page-data/project/infographics/page-data.json",
    "revision": "3bc2c6a24df3514a621b94574e207048"
  },
  {
    "url": "page-data/project/kirsch/page-data.json",
    "revision": "31961dbafe0e6dd779e57699607255f3"
  },
  {
    "url": "page-data/project/komi/page-data.json",
    "revision": "e253fb0ddb8c20d78b5913854ab0041c"
  },
  {
    "url": "page-data/project/lollipop/page-data.json",
    "revision": "a5b0c8a181ce4be9b8d4724020c9eeac"
  },
  {
    "url": "page-data/project/lovecity/page-data.json",
    "revision": "6b40a629d50374c18c70a6d3d8b14534"
  },
  {
    "url": "page-data/project/mayari/page-data.json",
    "revision": "dc21f7fd70e5e9eb7838893144a2589b"
  },
  {
    "url": "page-data/project/mbd-graphics/page-data.json",
    "revision": "c1a7f857defa403508e963d3b334e46a"
  },
  {
    "url": "page-data/project/mbd-social-media/page-data.json",
    "revision": "54591bd51eb33169deb5b07dbd7d3fd3"
  },
  {
    "url": "page-data/project/ms-in-manila/page-data.json",
    "revision": "d97977fcb297204999ac11426974d351"
  },
  {
    "url": "page-data/project/nations-kitchen/page-data.json",
    "revision": "11c67f96edd83dc396603fd7ac8dd8a6"
  },
  {
    "url": "page-data/project/nautika/page-data.json",
    "revision": "37b0325038a516e3106b5e16d1d9d193"
  },
  {
    "url": "page-data/project/slim-body-center/page-data.json",
    "revision": "ae5992722d29bf37633c9fb936c9a928"
  },
  {
    "url": "page-data/project/the-empathic-generation/page-data.json",
    "revision": "a55673287c4fe073b99e2177d7b830fb"
  },
  {
    "url": "page-data/project/the-genuine-strap/page-data.json",
    "revision": "5262faf5f10539e8b653ebfd87a0617a"
  },
  {
    "url": "page-data/project/winter-menu/page-data.json",
    "revision": "1943c258131b7f16439785f1db4038b5"
  },
  {
    "url": "page-data/project/wp-malaysia/page-data.json",
    "revision": "b77f0974d5c0f9ce36479f3249354f34"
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
