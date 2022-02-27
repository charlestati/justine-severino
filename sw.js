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
    "url": "webpack-runtime-7f0a68ebccfec23c2644.js"
  },
  {
    "url": "styles.696b3ac10c48e41b9479.css"
  },
  {
    "url": "framework-49078ba86a3c9544f26b.js"
  },
  {
    "url": "app-bb9cec993e84dd8cd9ea.js"
  },
  {
    "url": "offline-plugin-app-shell-fallback/index.html",
    "revision": "b00b51231ff311f344fe67afae4f4438"
  },
  {
    "url": "component---cache-caches-gatsby-plugin-offline-app-shell-js-a290275a73a258e14833.js"
  },
  {
    "url": "polyfill-d9e1c3113b0360d0eff7.js"
  },
  {
    "url": "890e7da58899369d01433cdf4a4c946644fa47cb-0f2a8068a5a7a361663c.js"
  },
  {
    "url": "73073bc99da4d556285edb0c5d5cfc1caf505598-94c0817374ce39ccf09a.js"
  },
  {
    "url": "component---src-pages-contact-tsx-92af3b47b8c5f87ebfb4.js"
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
    "revision": "d0ac8e0d7f1752b05706824c833ecc7d"
  },
  {
    "url": "component---src-pages-project-mdx-slug-tsx-ee681081c67a571c16e3.js"
  },
  {
    "url": "page-data/project/a-la-mode/page-data.json",
    "revision": "58a66e12785c802494a3d028ad784a53"
  },
  {
    "url": "page-data/project/alina-sink/page-data.json",
    "revision": "ecb44f04fb0fcfc8434ccfab020cc8ee"
  },
  {
    "url": "page-data/project/bm-china/page-data.json",
    "revision": "60da9a2f5942bc0bbc55916d0cd1bd43"
  },
  {
    "url": "page-data/project/bm-japan/page-data.json",
    "revision": "af5217891ea814c8b57be7efbc79b4ac"
  },
  {
    "url": "page-data/project/bousier-toilet/page-data.json",
    "revision": "7e7c9c3c78b1c638289f053de4ba701b"
  },
  {
    "url": "page-data/project/celeste/page-data.json",
    "revision": "dcf9d544fae2dffc4d15e8dd17e0ec87"
  },
  {
    "url": "page-data/project/china-travel-books/page-data.json",
    "revision": "bd002e45d3781ff6408710f5c78135bd"
  },
  {
    "url": "page-data/project/designville/page-data.json",
    "revision": "a40c1fe21cc11da23212429574aa6147"
  },
  {
    "url": "page-data/project/epiphany/page-data.json",
    "revision": "08d578df4c338b255118535c1fa68657"
  },
  {
    "url": "page-data/project/infographics/page-data.json",
    "revision": "6d5d4557d0b3a14017d44cc33a7683a3"
  },
  {
    "url": "page-data/project/kirsch/page-data.json",
    "revision": "c1cceb14bf9e69251b1c6ff381754089"
  },
  {
    "url": "page-data/project/komi/page-data.json",
    "revision": "798fa23c1ab3467cf9972b62f50bee9d"
  },
  {
    "url": "page-data/project/lollipop/page-data.json",
    "revision": "7d07c1602198788be7d7712745625d98"
  },
  {
    "url": "page-data/project/lovecity/page-data.json",
    "revision": "28126254f7bba92193c6398eff22ad4c"
  },
  {
    "url": "page-data/project/mbd-graphics/page-data.json",
    "revision": "4c8d7ec1fd36c273167eea68051477d4"
  },
  {
    "url": "page-data/project/mbd-social-media/page-data.json",
    "revision": "0c2fe86ad973ae89bd6208d50537ad95"
  },
  {
    "url": "page-data/project/ms-in-manila/page-data.json",
    "revision": "c42c6376e4a4ae23f03f708c5e2bf463"
  },
  {
    "url": "page-data/project/nations-kitchen/page-data.json",
    "revision": "d366088c6340609455493b0ca25778a8"
  },
  {
    "url": "page-data/project/nautika/page-data.json",
    "revision": "4a286c2a33679feccdf237ced974a3a3"
  },
  {
    "url": "page-data/project/slim-body-center/page-data.json",
    "revision": "e136439d1cc913e52186d176525e03bc"
  },
  {
    "url": "page-data/project/the-empathic-generation/page-data.json",
    "revision": "2e429553dc87adf496ac9ca43f230221"
  },
  {
    "url": "page-data/project/the-genuine-strap/page-data.json",
    "revision": "3edf6f8295cd495a773863915333f429"
  },
  {
    "url": "page-data/project/winter-menu/page-data.json",
    "revision": "012e89eb448442b246233aa466b13fb0"
  },
  {
    "url": "page-data/project/wp-malaysia/page-data.json",
    "revision": "5435478fe7740319c224a59e993e660a"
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
  if (!resources || !(await caches.match(`/app-bb9cec993e84dd8cd9ea.js`))) {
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
