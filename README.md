# wyatt-poole.github.io

GitHub Pages host for the SideStoreBridge iOS app (repo `wyatt-poole/SideStoreBridge`).

- `.well-known/apple-app-site-association`: tells iOS that `/ssb/*` links on this domain open SideStoreBridge.
  Lists both bundle IDs: SideStore adds `.N228KQ7JL6` to the end by default.
- `.nojekyll`: without it, Pages drops folders that start with a dot (`.well-known`).
- `ssb/install/`, `ssb/source/`: fallback pages, only seen if the app didn't catch the link.
