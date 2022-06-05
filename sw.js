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
    "revision": "2168f4f6806622e13a0da55121819fb7"
  },
  {
    "url": "page-data/project/alina-sink/page-data.json",
    "revision": "30c738cb6bdbbec610ff20d99939d2b1"
  },
  {
    "url": "page-data/project/bm-china/page-data.json",
    "revision": "4db802904aa5290eb54fd6589be069ce"
  },
  {
    "url": "page-data/project/bm-japan/page-data.json",
    "revision": "5130748c8db61a6a0627e69cb6f37a77"
  },
  {
    "url": "page-data/project/bousier-toilet/page-data.json",
    "revision": "e9cd0d95b9772d8b56c8dd74f94c60ad"
  },
  {
    "url": "page-data/project/celeste/page-data.json",
    "revision": "533abef8511c6fe056c36905c41ef822"
  },
  {
    "url": "page-data/project/china-travel-books/page-data.json",
    "revision": "bd6fa20bfe900b6efe2b5723f1494ed6"
  },
  {
    "url": "page-data/project/designville/page-data.json",
    "revision": "b554f41d2306c92c22495ae3c20e72ec"
  },
  {
    "url": "page-data/project/epiphany/page-data.json",
    "revision": "64600eb985ad3d891a873b2b7988d0ea"
  },
  {
    "url": "page-data/project/houser/page-data.json",
    "revision": "cb065ff8fe20a61366317d3be68446f2"
  },
  {
    "url": "page-data/project/infographics/page-data.json",
    "revision": "3d161b37488f2265e8e73512982b98b1"
  },
  {
    "url": "page-data/project/kirsch/page-data.json",
    "revision": "51643b1a13a10d62b9d47b8cb5f58bbe"
  },
  {
    "url": "page-data/project/komi/page-data.json",
    "revision": "5e1ca835b40d35c358e7384138127b3f"
  },
  {
    "url": "page-data/project/lollipop/page-data.json",
    "revision": "843c897ccdbc50bd450912f89732dc9d"
  },
  {
    "url": "page-data/project/lovecity/page-data.json",
    "revision": "0a2414f0f4813c42c9945d7683da121e"
  },
  {
    "url": "page-data/project/mayari/page-data.json",
    "revision": "f51ecbf73dde5480a7e9e7bfacccf6e8"
  },
  {
    "url": "page-data/project/mbd-graphics/page-data.json",
    "revision": "4517338ea21af1038c03f4ef9d5d87a4"
  },
  {
    "url": "page-data/project/mbd-social-media/page-data.json",
    "revision": "51add4158dcf29e60c6c17db06aa68ca"
  },
  {
    "url": "page-data/project/ms-in-manila/page-data.json",
    "revision": "75509cafc1b27779d082c33cf41a36e8"
  },
  {
    "url": "page-data/project/nations-kitchen/page-data.json",
    "revision": "4763663c45b53d369cca30097b59d77a"
  },
  {
    "url": "page-data/project/nautika/page-data.json",
    "revision": "8fd6f8f40dba4a8027bd7c49a95882e2"
  },
  {
    "url": "page-data/project/slim-body-center/page-data.json",
    "revision": "af6c951630d0e793ba6c2818cbee752b"
  },
  {
    "url": "page-data/project/the-empathic-generation/page-data.json",
    "revision": "4e0f512c921089f4f620f785d8e30343"
  },
  {
    "url": "page-data/project/the-genuine-strap/page-data.json",
    "revision": "8767acec7e8a7b7ccc064b1b1c1a829a"
  },
  {
    "url": "page-data/project/winter-menu/page-data.json",
    "revision": "fa558b69f04887df0e0732e37630ac9f"
  },
  {
    "url": "page-data/project/wp-malaysia/page-data.json",
    "revision": "c14ff02b53596b95bdd12c9bbedb84da"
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
