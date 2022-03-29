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
    "revision": "bbf8b231f2d586c77131a91e314eb975"
  },
  {
    "url": "page-data/project/alina-sink/page-data.json",
    "revision": "d96c28fc439ef79155b4511c9f9e3dc7"
  },
  {
    "url": "page-data/project/bm-china/page-data.json",
    "revision": "ffcda5180b049e1578b8dfe8a1001614"
  },
  {
    "url": "page-data/project/bm-japan/page-data.json",
    "revision": "f46d1fe09f9fbfdf800c9a4bdbb71161"
  },
  {
    "url": "page-data/project/bousier-toilet/page-data.json",
    "revision": "210d276cf1f9daaa953092c7360bbe8a"
  },
  {
    "url": "page-data/project/celeste/page-data.json",
    "revision": "9130e09e58d945363315253736e098c8"
  },
  {
    "url": "page-data/project/china-travel-books/page-data.json",
    "revision": "d8cf97201595193a32bd2da2e80fd1ad"
  },
  {
    "url": "page-data/project/designville/page-data.json",
    "revision": "70e04a8291fe0599d527938237c68303"
  },
  {
    "url": "page-data/project/epiphany/page-data.json",
    "revision": "8766a53312f07131fce901899bcbbfcd"
  },
  {
    "url": "page-data/project/infographics/page-data.json",
    "revision": "b157023c81159dd04ac087719b54a3ae"
  },
  {
    "url": "page-data/project/kirsch/page-data.json",
    "revision": "b72acd5898d38d0da3c213903fc5a06f"
  },
  {
    "url": "page-data/project/komi/page-data.json",
    "revision": "19f17183029d187c0b6d1943d9f652cc"
  },
  {
    "url": "page-data/project/lollipop/page-data.json",
    "revision": "4b0eba4fd80febf443df23a8cef34833"
  },
  {
    "url": "page-data/project/lovecity/page-data.json",
    "revision": "54d142959215acf0c9d36996d7675ba6"
  },
  {
    "url": "page-data/project/mayari/page-data.json",
    "revision": "bb250ab06dca15c8bdf4f47df66d6b38"
  },
  {
    "url": "page-data/project/mbd-graphics/page-data.json",
    "revision": "f747f8102082d4fe533e12fb27344388"
  },
  {
    "url": "page-data/project/mbd-social-media/page-data.json",
    "revision": "74f19dcfa76ff82eeabdd35ca63b5698"
  },
  {
    "url": "page-data/project/ms-in-manila/page-data.json",
    "revision": "cf3897b920574594401fb5c797f6a3d1"
  },
  {
    "url": "page-data/project/nations-kitchen/page-data.json",
    "revision": "0214a5fc0a0f1538ea119ab8934f1976"
  },
  {
    "url": "page-data/project/nautika/page-data.json",
    "revision": "d6124af9fd6ba74536a776205f93379e"
  },
  {
    "url": "page-data/project/slim-body-center/page-data.json",
    "revision": "e17de1f5625a961f75522f8623797d18"
  },
  {
    "url": "page-data/project/the-empathic-generation/page-data.json",
    "revision": "c95a846c6b4a67a0a63c52a363f19657"
  },
  {
    "url": "page-data/project/the-genuine-strap/page-data.json",
    "revision": "168695c1cc973b035198f067b8e9b612"
  },
  {
    "url": "page-data/project/winter-menu/page-data.json",
    "revision": "8c0c7ec263f0673e644467fb0361a7cd"
  },
  {
    "url": "page-data/project/wp-malaysia/page-data.json",
    "revision": "3ca7b2300994bb47235712e1918caa6d"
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
