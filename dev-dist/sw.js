/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-54d0af47'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();

  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "011 section-21-11-STARTER--[koudaizy.com]/index.html",
    "revision": "8bfd2e185900bb953be3dd22be6bdfd2"
  }, {
    "url": "011 section-21-11-STARTER--[koudaizy.com]/src/assets/base.css",
    "revision": "3132ceb6976245b0f7fdb2220b320cab"
  }, {
    "url": "011 section-21-11-STARTER--[koudaizy.com]/src/assets/main.css",
    "revision": "5ddc04c4e2561af864c8ef0b1082c19e"
  }, {
    "url": "011 section-21-11-STARTER--[koudaizy.com]/src/main.js",
    "revision": "c5f48c02beabce501538a73f89d6ff7b"
  }, {
    "url": "011 section-21-11-STARTER--[koudaizy.com]/src/router/index.js",
    "revision": "0243ce9af46e46d265bac9d073bda774"
  }, {
    "url": "011 section-21-11-STARTER--[koudaizy.com]/src/stores/counter.js",
    "revision": "6f4f68a90e292430ff1ae043f44912cc"
  }, {
    "url": "011 section-21-11-STARTER--[koudaizy.com]/vite.config.js",
    "revision": "900f3a83737a4893144bca9da56f4ba1"
  }, {
    "url": "registerSW.js",
    "revision": "45c386425cfd92fb1bfeb9cd473a7d0d"
  }, {
    "url": "index.html",
    "revision": "0.kn2ler9gl0g"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html"), {
    allowlist: [/^\/$/]
  }));

}));
