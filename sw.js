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
    "url": "webpack-runtime-fbad3289edd50d5653c1.js"
  },
  {
    "url": "styles.7617a69718be6cef954c.css"
  },
  {
    "url": "framework-49078ba86a3c9544f26b.js"
  },
  {
    "url": "app-54aacb9b85b360b409ca.js"
  },
  {
    "url": "offline-plugin-app-shell-fallback/index.html",
    "revision": "da040e35cdbd5458db1e72489bf22b0b"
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
    "revision": "f8d38d6038aaba8ce538df3e83dfe208"
  },
  {
    "url": "component---src-pages-project-mdx-slug-tsx-1b4d1c9455c53ed3b8cf.js"
  },
  {
    "url": "page-data/project/a-la-mode/page-data.json",
    "revision": "029846dcd589060c1a87451879aa6b27"
  },
  {
    "url": "page-data/project/alina-sink/page-data.json",
    "revision": "712c3fc3a7a2771882721377ad6086ea"
  },
  {
    "url": "page-data/project/bm-china/page-data.json",
    "revision": "8ef97f348cb62916c0a66ffc917a6623"
  },
  {
    "url": "page-data/project/bm-japan/page-data.json",
    "revision": "8718383e31725d2848aef7509f777fe7"
  },
  {
    "url": "page-data/project/bousier-toilet/page-data.json",
    "revision": "e8703c1d8bba26fb1f5991b207caf8a1"
  },
  {
    "url": "page-data/project/celeste/page-data.json",
    "revision": "0b80c02c99bcae2a2f3bac77f835cad5"
  },
  {
    "url": "page-data/project/china-travel-books/page-data.json",
    "revision": "0730b738968124e36135347c79de2313"
  },
  {
    "url": "page-data/project/designville/page-data.json",
    "revision": "39be45acad3a6c48a46a7ff1de00fab0"
  },
  {
    "url": "page-data/project/epiphany/page-data.json",
    "revision": "10f5af7d4756e911bce0a8cc71ff4370"
  },
  {
    "url": "page-data/project/infographics/page-data.json",
    "revision": "3cd5c75bf410ab7e806c96ddd55c3468"
  },
  {
    "url": "page-data/project/kirsch/page-data.json",
    "revision": "ba6cbbb8bae316dd75084bfef0e17958"
  },
  {
    "url": "page-data/project/komi/page-data.json",
    "revision": "f5ef1ad90c39aab0d7236e82e864df6a"
  },
  {
    "url": "page-data/project/lollipop/page-data.json",
    "revision": "461d70b7edbd13e347a50d2e6e7fc0a1"
  },
  {
    "url": "page-data/project/lovecity/page-data.json",
    "revision": "4ae821f9ea34ac2a3f86132da75a4b1b"
  },
  {
    "url": "page-data/project/mbd-graphics/page-data.json",
    "revision": "1247aeed96db226b11071fd93b7dc33a"
  },
  {
    "url": "page-data/project/mbd-social-media/page-data.json",
    "revision": "cc38802751c982f316247905fc6c96e0"
  },
  {
    "url": "page-data/project/ms-in-manila/page-data.json",
    "revision": "e20dc0f0aeeb0239823df75c66b82948"
  },
  {
    "url": "page-data/project/nations-kitchen/page-data.json",
    "revision": "9717c776a0566634a3cdb39fdb36c8bf"
  },
  {
    "url": "page-data/project/nautika/page-data.json",
    "revision": "b5e4965b058dd462788c14df6c045326"
  },
  {
    "url": "page-data/project/slim-body-center/page-data.json",
    "revision": "6b491e0f1d43f0b150cc8cdfd0108aaf"
  },
  {
    "url": "page-data/project/the-empathic-generation/page-data.json",
    "revision": "16a572e7ca6b58f6596f9bf55c54e3eb"
  },
  {
    "url": "page-data/project/the-genuine-strap/page-data.json",
    "revision": "24eed026f90eeffe07280f028bfe18c9"
  },
  {
    "url": "page-data/project/winter-menu/page-data.json",
    "revision": "a69a57cbcf9b1cfea9c8aeffaaa271e3"
  },
  {
    "url": "page-data/project/wp-malaysia/page-data.json",
    "revision": "0cc180688fab796b947fb2edefc635dd"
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
  if (!resources || !(await caches.match(`/app-54aacb9b85b360b409ca.js`))) {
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
