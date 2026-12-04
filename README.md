# Release channels

This branch contains movable release pointers for packages archived in
`melt-js/melt-releases`.

Layout:

```
index.json                         # every channel
versions.json                      # version rows keyed by <package>@<version>
audit.jsonl                        # append-only set log
<group>/<env>/hel-meta.json        # HEL metadata for the pointed version
<group>/<env>/pointer.json         # version, source, who/when/why
```

Read a channel from:

```
https://cdn.jsdelivr.net/gh/melt-js/melt-releases@channels/<group>/<env>/hel-meta.json
```

Write a channel from `hel-components`:

```
pnpm release:channel set \
  --group comps-art \
  --env prod \
  --package @melt-js/comps-art \
  --version 2026.12.1 \
  --meta https://cdn.jsdelivr.net/gh/melt-js/melt-releases@2026-12/@melt-js/comps-art@2026.12.1/hel_dist/hel-meta.json \
  --by <name> \
  --reason <reason>
```

Then commit and push this branch. Do not hand-edit `hel-meta.json` or
`pointer.json`; the script validates package name, version, `src_map`, and
`sub_app_version`, rejects same-version byte changes, and appends an audit row.

`versions.json` is the release ledger, keyed by `<package>@<version>` and
written by `scripts/release-registry.mjs`. `immutable=true` means the URL is
version-pinned (for example unpkg); `immutable=false` records a mutable SFTP or
GitHub directory and must not be used as a channel pointer target.
