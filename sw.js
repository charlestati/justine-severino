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
    "url": "webpack-runtime-98c6fdcf66e8a202d829.js"
  },
  {
    "url": "styles.8e3afb04aa8ecf5252c6.css"
  },
  {
    "url": "framework-49078ba86a3c9544f26b.js"
  },
  {
    "url": "app-cebf1ad3a5377a1f2eac.js"
  },
  {
    "url": "offline-plugin-app-shell-fallback/index.html",
    "revision": "d971b2160ff40b865d8271bee48882dd"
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
    "url": "73073bc99da4d556285edb0c5d5cfc1caf505598-94c0817374ce39ccf09a.js"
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
    "revision": "1eb3f1ce4e4dad0192137b5fce6890ce"
  },
  {
    "url": "component---src-pages-project-mdx-slug-tsx-ada5fce872d8e1ce5448.js"
  },
  {
    "url": "page-data/project/a-la-mode/page-data.json",
    "revision": "6ada342815239c524dc7710e090cb616"
  },
  {
    "url": "page-data/project/alina-sink/page-data.json",
    "revision": "b2570c1c6a7d14eb159c4f47f9685e34"
  },
  {
    "url": "page-data/project/bm-china/page-data.json",
    "revision": "8a950e960f79bb3a9890644267bd6228"
  },
  {
    "url": "page-data/project/bm-japan/page-data.json",
    "revision": "4bb23a377ec7888e615b632cd8b9d9ce"
  },
  {
    "url": "page-data/project/bousier-toilet/page-data.json",
    "revision": "e1823424993be13a86136612b84ef4e0"
  },
  {
    "url": "page-data/project/celeste/page-data.json",
    "revision": "169fdf41b48140b4cbc50ea0813d7509"
  },
  {
    "url": "page-data/project/china-travel-books/page-data.json",
    "revision": "982776a3ea73023544ff9d097002f4b2"
  },
  {
    "url": "page-data/project/designville/page-data.json",
    "revision": "4d342bcdb17b9469044dfe90045d9f39"
  },
  {
    "url": "page-data/project/epiphany/page-data.json",
    "revision": "d6f2a6c2024b2a51e84a2d56c100b891"
  },
  {
    "url": "page-data/project/houser/page-data.json",
    "revision": "1be03aef2bb6724ab2f60de8936344e4"
  },
  {
    "url": "page-data/project/infographics/page-data.json",
    "revision": "1ca7257cb2bdff2cd0da2bac97266efe"
  },
  {
    "url": "page-data/project/kirsch/page-data.json",
    "revision": "65e427be372f01be991e55defb0bfa98"
  },
  {
    "url": "page-data/project/komi/page-data.json",
    "revision": "3e608513667209262065a517e39bbef6"
  },
  {
    "url": "page-data/project/lollipop/page-data.json",
    "revision": "18cbfe82454ed29bf7c6888f87de8f7c"
  },
  {
    "url": "page-data/project/lovecity/page-data.json",
    "revision": "1ba2eb79a6712bccd41a5697b92d106c"
  },
  {
    "url": "page-data/project/mayari/page-data.json",
    "revision": "36bb1b0b0ea3c03e6c8008b9b5b4e00b"
  },
  {
    "url": "page-data/project/mbd-graphics/page-data.json",
    "revision": "32b8fcbd0a188beadf6de4d0f75f96d1"
  },
  {
    "url": "page-data/project/mbd-social-media/page-data.json",
    "revision": "ee57664dd61ed06397f74dbf3c386328"
  },
  {
    "url": "page-data/project/ms-in-manila/page-data.json",
    "revision": "600f84aa6d7e8bd39862fbbb0217aee0"
  },
  {
    "url": "page-data/project/nations-kitchen/page-data.json",
    "revision": "6011db819ac619cbd8be65e9ecfe7312"
  },
  {
    "url": "page-data/project/nautika/page-data.json",
    "revision": "b71f407f0382b568fbc6b2373f16939f"
  },
  {
    "url": "page-data/project/slim-body-center/page-data.json",
    "revision": "51b378203fc4c3258c9e2ada2e40ae57"
  },
  {
    "url": "page-data/project/the-empathic-generation/page-data.json",
    "revision": "4ac188a3315f852a5ab6abf6dff05875"
  },
  {
    "url": "page-data/project/the-genuine-strap/page-data.json",
    "revision": "aa930f8c7642cb15b35ff8e648a6eeea"
  },
  {
    "url": "page-data/project/winter-menu/page-data.json",
    "revision": "dd2b921fa10da43fbbde0b7d95b48cc0"
  },
  {
    "url": "page-data/project/wp-malaysia/page-data.json",
    "revision": "e8dfa8c35d9aea3b75e7e74bbb586012"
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
  if (!resources || !(await caches.match(`/app-cebf1ad3a5377a1f2eac.js`))) {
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
