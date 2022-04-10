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
    "url": "webpack-runtime-7df748a09252ed71b164.js"
  },
  {
    "url": "styles.148cd73e3ddbbf4914c9.css"
  },
  {
    "url": "framework-49078ba86a3c9544f26b.js"
  },
  {
    "url": "app-2b32fd70fc8ee925187e.js"
  },
  {
    "url": "offline-plugin-app-shell-fallback/index.html",
    "revision": "7e9fed8029be543e8d9a4a7fdbf1a05b"
  },
  {
    "url": "component---cache-caches-gatsby-plugin-offline-app-shell-js-a290275a73a258e14833.js"
  },
  {
    "url": "polyfill-d9e1c3113b0360d0eff7.js"
  },
  {
    "url": "890e7da58899369d01433cdf4a4c946644fa47cb-3f5d8d96ce4dc3f16d7c.js"
  },
  {
    "url": "73073bc99da4d556285edb0c5d5cfc1caf505598-94c0817374ce39ccf09a.js"
  },
  {
    "url": "component---src-pages-contact-tsx-a1d546f1f27a7a874bf5.js"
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
    "revision": "c8a63fe2d41b0976c1937359176e84b5"
  },
  {
    "url": "component---src-pages-project-mdx-slug-tsx-a1a60f7a1bf4a402288d.js"
  },
  {
    "url": "page-data/project/a-la-mode/page-data.json",
    "revision": "2c5525c6a0311f746fb52d91dac81868"
  },
  {
    "url": "page-data/project/alina-sink/page-data.json",
    "revision": "cfa2c6d85416d6c3619774386147e017"
  },
  {
    "url": "page-data/project/bm-china/page-data.json",
    "revision": "137722076e825e0e1b7cc5361803aa2a"
  },
  {
    "url": "page-data/project/bm-japan/page-data.json",
    "revision": "26c56323d0bb1af45c0b527421f5d7b1"
  },
  {
    "url": "page-data/project/bousier-toilet/page-data.json",
    "revision": "9be41322f5d08e66124a18b558e3f3ec"
  },
  {
    "url": "page-data/project/celeste/page-data.json",
    "revision": "1e8a5f6845b8c78599353e88d53073c0"
  },
  {
    "url": "page-data/project/china-travel-books/page-data.json",
    "revision": "62b3a0359d6dc65674807ab2f85f4b21"
  },
  {
    "url": "page-data/project/designville/page-data.json",
    "revision": "71a3220217dd8de04bd3bf2635ca6055"
  },
  {
    "url": "page-data/project/epiphany/page-data.json",
    "revision": "6292a7ccbafb80d874c5f632abbfd338"
  },
  {
    "url": "page-data/project/infographics/page-data.json",
    "revision": "ca767e0ae1dd712187a562560a7ae5cd"
  },
  {
    "url": "page-data/project/kirsch/page-data.json",
    "revision": "151eaa03ddcc74394747bcf1811b6863"
  },
  {
    "url": "page-data/project/komi/page-data.json",
    "revision": "656d9ad6dc733975086c83b1ff8b0130"
  },
  {
    "url": "page-data/project/lollipop/page-data.json",
    "revision": "0ab5c4f26ca5f53c2efe808137f1bb84"
  },
  {
    "url": "page-data/project/lovecity/page-data.json",
    "revision": "232782eb6a48e528b4c31747abea43e3"
  },
  {
    "url": "page-data/project/mayari/page-data.json",
    "revision": "69e8d5ed44a49b4bc2a71276e779a8d7"
  },
  {
    "url": "page-data/project/mbd-graphics/page-data.json",
    "revision": "ba651cd41d32009d79ade955a67b5163"
  },
  {
    "url": "page-data/project/mbd-social-media/page-data.json",
    "revision": "5bb33a0c2ed2e20ecef44d2f2d3112f4"
  },
  {
    "url": "page-data/project/ms-in-manila/page-data.json",
    "revision": "f826627d8df94b4a587ed28d5bf3cf1c"
  },
  {
    "url": "page-data/project/nations-kitchen/page-data.json",
    "revision": "c2e743401ed79ec140fb11fae1198dbc"
  },
  {
    "url": "page-data/project/nautika/page-data.json",
    "revision": "6ef8be69cefc2879d31fa572b6b242b7"
  },
  {
    "url": "page-data/project/slim-body-center/page-data.json",
    "revision": "22f37481cdbb32f19050530e89b06d50"
  },
  {
    "url": "page-data/project/the-empathic-generation/page-data.json",
    "revision": "158a649ef06472857abc339df6d0cb6b"
  },
  {
    "url": "page-data/project/the-genuine-strap/page-data.json",
    "revision": "5a42aa21168d1d9da3d50b69a4700019"
  },
  {
    "url": "page-data/project/winter-menu/page-data.json",
    "revision": "703819b349360cce059ce18f330fd0f7"
  },
  {
    "url": "page-data/project/wp-malaysia/page-data.json",
    "revision": "f96bb110f2d7c073b3795ce3a93b2020"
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
  if (!resources || !(await caches.match(`/app-2b32fd70fc8ee925187e.js`))) {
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
