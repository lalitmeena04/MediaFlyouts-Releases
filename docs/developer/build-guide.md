# Build Guide

This guide covers building MediaFlyouts and producing the release artifacts.

## Build the app

```powershell
# release build with the Qt runtime staged into bin\
.\mediaflyouts.ps1 build -Config release -Clean

# or with CMake presets directly
cmake --preset msvc-release -D "CMAKE_PREFIX_PATH=<Qt>/msvc2022_64"
cmake --build --preset msvc-release
& "<Qt>/msvc2022_64/bin/windeployqt.exe" --release --qmldir Views bin\MediaFlyouts.exe
```

The version comes from the top-level [`VERSION.txt`](../../VERSION.txt), which
CMake reads and injects into the app as `MEDIAFLYOUTS_VERSION`.

### Version numbering

`VERSION.txt` holds the plain base version (e.g. `1.4.1`). How CMake stamps it
depends on the build:

- **Release** builds ship the plain version: `1.4.1`.
- **Dev** builds (any non-Release config, or when a build number is passed
  explicitly) get a traceable `-<build number>` suffix. The number defaults to
  the git commit count and short hash, e.g. `1.4.1-157.d28b008`.

The suffix is compared away by the update checker, so a dev build is never
flagged as out of date against the plain release. Override the number with
`-DMEDIAFLYOUTS_BUILD_NUMBER=<n>` on the CMake command line, or
`.\mediaflyouts.ps1 build -BuildNumber <n>`.

### File logging

File logging is on by default. The compile-time level follows the build type:
`DEBUG` for Debug builds, `INFO` for Release (so `TRC_DEBUG` lines compile
out of shipped binaries). Override or disable it when needed:

```powershell
.\mediaflyouts.ps1 build -NoLogging
# or with CMake directly
cmake --preset msvc-release -D "MEDIAFLYOUTS_ENABLE_LOGGING=OFF"
cmake --preset msvc-release -D "MEDIAFLYOUTS_LOG_LEVEL=DEBUG"
```

Logs are written under `%LOCALAPPDATA%\MediaFlyouts\MediaFlyouts\logs\`, with
rotating 2 MB files and up to three retained files (`mf::kLogFileMaxBytes`,
`mf::kLogFilesKept`). Identical lines repeated within 5 s collapse into one
"Skipped N duplicates" line. Warnings flush at once; other levels every 2 s.
Qt and QML messages (`qWarning`, `console.warn`, binding loops) are routed
into the same file with a `[qt]` prefix. The logger also writes to the MSVC
debugger output when available.

`ErrorReporter` (About page → **Create error report**) copies these logs plus
`settings.ini` and a `report.txt` system summary into
`C:\ProgramData\MediaFlyouts\reports\` (falling back to
`Downloads\MediaFlyouts\reports\`, then the app data folder), zips it with the
built-in `tar.exe`, and keeps the three newest reports. The report does not go
under `AppData` because packaged (Store) builds have `AppData` writes
redirected into `%LOCALAPPDATA%\Packages\<family>\LocalCache`, where Explorer
cannot be pointed at it.

### Pro add-on constants

The Store paywall (see
[dev-notes/PRO-PAYWALL-PLAN.md](../../dev-notes/PRO-PAYWALL-PLAN.md)) is
configured at build time. All four are CMake cache variables and default to
"off":

| Variable | Meaning |
|---|---|
| `MEDIAFLYOUTS_STORE_CUTOVER_UTC` | ISO-8601 UTC instant when the Store app went free. **Empty = gating off, everything unlocked.** |
| `MEDIAFLYOUTS_PRO_ADDON_STORE_ID` | Store ID of the "MediaFlyouts Pro" durable add-on. Empty = no purchase button. |
| `MEDIAFLYOUTS_TRIAL_DAYS` | Trial length (default `15`). |

```powershell
cmake --preset msvc-release -D "MEDIAFLYOUTS_STORE_CUTOVER_UTC=2026-12-04T12:00:00Z" `
    -D "MEDIAFLYOUTS_PRO_ADDON_STORE_ID=9NXXXXXXXXXX"
```

The configure step prints `MediaFlyouts Pro gating: ...` so a release build
without a cutover is visible in the log. A bad cutover string also reads as
"off"; the app logs `pro config: ...` at startup. Debug builds accept
`MEDIAFLYOUTS_ENTITLEMENT=free|trial|pro` in the environment to test the
gated UI without a Store. The run script exposes this with `-Entitlement`:

```powershell
.\mediaflyouts.ps1 build -Config debug
# Store user with no Pro license and an expired trial: all Pro features locked.
.\mediaflyouts.ps1 run -InstallSource store -Entitlement free
# Other UI states:
.\mediaflyouts.ps1 run -InstallSource store -Entitlement trial
.\mediaflyouts.ps1 run -InstallSource store -Entitlement pro
# Return to normal detection (no entitlement or install-source override).
.\mediaflyouts.ps1 run
```

Simulation enables the Store paywall UI even when the debug build has no
cutover configured. `free` reports zero trial days; `trial` simulates an active
trial. Overrides take precedence over cached licenses and Store answers but
are never written to the entitlement cache. The script restores its caller's
environment after launching, including if launch fails. Settings are still
your normal settings; the override does not rewrite feature preferences.
The run command does not rebuild: use a debug executable, not an installed
release binary. Release builds ignore entitlement overrides and log a warning.
Simulating the install source does not give an unpackaged app a real Store
package identity or working in-app purchases. Close other installed copies
before testing; the script only stops the executable it is about to launch.

Debug builds also honour
`MEDIAFLYOUTS_SETTINGS_DIR=<folder>` to run on a scratch settings folder
(the app then reads `<folder>\MediaFlyouts\MediaFlyouts.ini`); the Store
screenshot script uses it.

### Discord voice-channel widget

The optional voice-channel widget connects to Discord desktop over its local
RPC pipe. Builds leave the feature unavailable unless a Discord application
client ID is configured. Enable **Public Client** on the application's OAuth2
page and register an OAuth redirect URI. This allows PKCE authorization without
an embedded client secret. Set both CMake cache variables before building:

| Variable | Meaning |
|---|---|
| `MEDIAFLYOUTS_DISCORD_CLIENT_ID` | Discord application client ID |
| `MEDIAFLYOUTS_DISCORD_REDIRECT_URI` | OAuth redirect URI registered with the application (defaults to `http://127.0.0.1`) |

```powershell
.\mediaflyouts.ps1 build -Config release -Define @(
    "MEDIAFLYOUTS_DISCORD_CLIENT_ID=<client-id>",
    "MEDIAFLYOUTS_DISCORD_REDIRECT_URI=http://127.0.0.1"
)
```

Discord may restrict RPC authorization to approved applications and their
testers. Users also need Discord desktop open and must authorize the `rpc` and
`rpc.voice.read` scopes. The app checks the scopes returned by `AUTHENTICATE` and
requests consent again when an existing authorization lacks voice-event access.
It does not request `voice`, `identify`, `guilds`, `guilds.members.read`, or DM
access: participant information comes from the selected channel's local RPC
response, and the widget does not join calls or capture audio.
**Enable voice controls** explicitly requests the optional `rpc.voice.write`
scope. Without that grant, viewing still works. Controls use `SET_VOICE_SETTINGS`
for self-mute and self-deafen, `SET_USER_VOICE_SETTINGS` for local participant mute, and
`SELECT_VOICE_CHANNEL` with a null channel ID to leave. No control is sent as
part of authorization. Replies and events confirm state; timed-out writes are
not automatically retried. Unmute sends `mute: false` plus the current `deaf`
value; undeafen sends `deaf: false` plus the current `mute` value. The combined
action sends both false and requires both states to be on. Responses are checked
against the requested fields; if Discord couples the states anyway, the app
shows the actual result and reports the mismatch instead of retrying writes.
Participant local mute is distinct from their
self/server mute. Server-role moderation would need a separate server-installed
bot/backend with permission enforcement (`MUTE_MEMBERS` and `DEAFEN_MEMBERS`);
it is not exposed by these RPC commands.
Permission upgrades open a fresh IPC session before `AUTHORIZE`. If an upgrade
is rejected, another fresh session authenticates the saved read-only token.
Expired grants are refreshed on reconnect as well as startup. Token requests
have a 15-second transfer timeout. Transient refresh failures retain the saved
grant and retry with delays from 5 seconds up to 5 minutes; only an OAuth
`invalid_grant` response clears it.
If Discord rejects an access token, the app attempts one refresh before
requiring a manual reconnect. It keeps the grant if the refreshed token is also
rejected.
Authentication failures expose a **Reconnect** action instead of a channel-data
error.
The Discord Widget card is gated by the existing Pro taskbar-widget
options entitlement. The app stores OAuth tokens in Windows Credential Manager
and reads voice-channel participants over local RPC. A separate taskbar window
shows their avatars and speaking rings, independently of the media widget.
In Stack layout it participates in `WidgetStack`, sharing the same frame and
page transitions as media and peripheral pages.
The voice menu uses a dedicated window so it also works on Qt 6.7.
Channel-scoped voice-state and speaking subscriptions are replaced when the
selected channel changes. Avatars load from Discord's CDN; no audio is captured.
The participant model owns the live member list. Join/leave events insert or
remove individual rows; speaking events update only the affected row and role.
See the [privacy policy](../PRIVACY.md).

### Browser integration extension

The build stages a native messaging host and unpacked extension packages under
`bin\browser-extensions`. In a debug build, **Open development extension**
registers the native host for the current Windows user and opens the package
folder for any supported browser. The copied extension is stored under
`%ProgramData%\MediaFlyouts\browser-extensions`; the installer grants users
write access to this folder.

In release builds, when no Chromium store listing is configured, **Install
browser extension** registers the native host, opens the browser's extensions
page, and opens the bundled Chromium package folder. Enable Developer mode,
select **Load unpacked**, and choose the copied folder in
`%ProgramData%\MediaFlyouts\browser-extensions\chromium`. This is a manual installation;
Chrome does not permit ordinary apps to silently install unpacked extensions.
Keep the app in the same folder so the browser can find the extension and
native host.

For Firefox development, use `about:debugging` → **This Firefox** → **Load
Temporary Add-on**, then select `manifest.json`. Firefox removes temporary
add-ons when it closes.

Each native host exits when its browser connection closes or MediaFlyouts is
unavailable or disconnects. It does not keep retrying while the app is closed.
The extension reconnects on tab events or its 30-second refresh after the app
starts again.

The extension sends the title and favicon bytes of a single audible tab over
native messaging. Its Chromium and Firefox packages also include the generated
MediaFlyouts app icon. When no tab is audible, it reports the last identified
tab, or the active tab if none has been identified. A matching paused session keeps
its favicon. Multiple profiles, multiple audible tabs, missing icons, and titles
that do not match the Windows media session leave the normal placeholder in
place. Installed Chromium web apps are supported only when they expose a
matching browser session and tab.

Browsers publish no system media session for muted playback (muted element,
zero volume, or muted tab), so the extension reports it instead. Two content
scripts run in every http/https frame at `document_start`. `media-probe.js`
(isolated world) listens for media element events and reports the playing
element's state and the page's `navigator.mediaSession` metadata to the
background script. `media-hooks.js` (page world) records the handlers the page
passes to `mediaSession.setActionHandler`, because they cannot be read back.
The background script keeps one silent source and adds it to the artwork
message as a `media` object: `playing`, `title`, `artist`, `album`,
`position`, `duration`, `rate`, `sampledAt`, `canNext`, `canPrevious` (sent
for information; the app does not use them yet) and `art` (cover scaled to 256 px,
JPEG, base64). A message without `media` means there is none. App versions
before this feature ignore the field; the cover is left out when the message
would pass their 128 KiB limit. The app answers with
`{"command":"media","action":"play|pause|next|previous|seek","position":s}`,
which the extension forwards to the reporting frame. Next and previous call
the recorded page handlers; play, pause and seek act on the element. Media
elements that are not in the document are not detected. The page-world script
needs Firefox 128 or later.

When MediaFlyouts sends a **Pause all** command over the same connection, the
extension finds all audible tabs and runs `pause()` on their audio and video
elements concurrently. This uses the extension's `scripting` permission and
the existing site access. Pages that play sound without audio or video elements
may not be controllable this way.

Firefox uses its AMO listing URL, configured by default. Chrome, Edge, and
Brave use their official store listings when their IDs are configured. Those
store install actions register the published extension through the browser's
external-install registry key, then open its official store page. The browser
asks the user to confirm; restart it to detect the external registration. If
registry access is denied, the store page still opens for a normal user-approved
install. When no Chromium listing is configured, the dashboard and onboarding
route **Install browser extension** to the manual unpacked setup described
above.

The Chromium manifest's `key` keeps the unpacked extension ID stable for native
messaging. If you publish it to a store, configure that store's actual ID.
Set these CMake cache variables before building:

| Variable | Meaning |
|---|---|
| `MEDIAFLYOUTS_CHROME_EXTENSION_ID` | Chrome Web Store extension ID |
| `MEDIAFLYOUTS_EDGE_EXTENSION_ID` | Microsoft Edge Add-ons extension ID |
| `MEDIAFLYOUTS_FIREFOX_EXTENSION_URL` | HTTPS listing URL on addons.mozilla.org (defaults to the MediaFlyouts listing) |

The dashboard registers the host and opens the appropriate listing; the user
must confirm installation in the browser. Empty Chromium IDs route the install
action to manual setup. Validate native host registration separately for MSIX
installations. The Store package uses the restricted `unvirtualizedResources`
capability so browsers can read native-host registry entries. On Windows 11 it
excludes only those entries from registry virtualization; on Windows 10 all
HKCU writes are unvirtualized. These entries persist after uninstall. The
manifest path points to the host-visible package cache. Store approval and an
installed MSIX browser-connection test are required before release. After an
update, run the browser setup again to refresh the registration.

### Donation details

The **Support** page shows payee details that are stamped at build time, so
the source tree never carries them. All are optional CMake cache variables;
only the page URL has a default.

| Variable | Meaning |
|---|---|
| `MEDIAFLYOUTS_DONATE_URL` | Donation web page (default: the GitHub Pages `/donate/` page of MediaFlyouts-Releases). http(s) only. |
| `MEDIAFLYOUTS_DONATE_UPI_ID` | UPI VPA such as `name@bank`. Shown as a QR and text in installer/portable builds. |
| `MEDIAFLYOUTS_DONATE_PAYEE_NAME` | Payee name as UPI apps display it. |
| `MEDIAFLYOUTS_DONATE_BANK_NAME`, `…_BANK_ACCOUNT`, `…_BANK_IFSC`, `…_BANK_HOLDER` | NEFT / IMPS details. Account and IFSC are both required for the block to show. |

The Store build never shows UPI or bank details in-app (Store policy
§10.8.2); it shows the configured donation page link.

## Release artifacts

The GitHub release consists of three artifacts (see the
[Installation Guide](../user/installation.md) for what each is). No source
archive is published; the source is proprietary (see [LICENSE](../../LICENSE)).

| Artifact | Built from |
|----------|------------|
| `MediaFlyouts-<ver>-setup.exe` | Inno Setup — [`packaging/MediaFlyouts.iss`](../../packaging/MediaFlyouts.iss) |
| `MediaFlyouts-<ver>-win64.zip` | the deployed `bin/` folder |
| `MediaFlyouts-<ver>.msix` | [`packaging/msix/AppxManifest.xml`](../../packaging/msix/AppxManifest.xml) via [`tools/stage-msix.ps1`](../../tools/stage-msix.ps1) — **unsigned**, the file uploaded to the Microsoft Store |

The MSIX is not installable from the release; the Store signs it and users
install the signed copy from the Store listing.

### Automated (CI)
Push a `v*.*.*` tag to run
[`.github/workflows/release.yml`](../../.github/workflows/release.yml), which
builds, tests, packages the three artifacts and publishes a GitHub Release in
the `MediaFlyouts-Releases` repo. Once that Release exists, the same tag,
artifacts and notes are mirrored as a GitHub Release in this repo, so both
repos carry identical files. The MSIX is then uploaded to Partner Center
by hand. The MSIX step is skipped until the `STORE_IDENTITY_*` variables
described in
[`packaging/README.md`](../../packaging/README.md#microsoft-store-submission) exist.

Before tagging, make sure both of these are on `main`:

- [`VERSION.txt`](../../VERSION.txt) matches the tag — the workflow fails the
  release if they disagree.
- [`docs/RELEASE_NOTES.md`](../RELEASE_NOTES.md) has a `## Version <ver>` section
  — its body becomes the GitHub Release description, and a missing section fails
  the release rather than publishing an empty one.

The full step-by-step checklist (version bump, notes, tagging, post-release
checks) is in the [Release Guide](release-guide.md).

### MSIX startup task and Store signing

The MSIX manifest declares `MediaFlyoutsStartupTask`, so packaged installs can
launch at Windows sign-in through the platform startup-task API. Installer and
portable builds use the Windows `Run` registry key instead. The Settings toggle
selects the appropriate mechanism automatically.

The Store signs the MSIX with Microsoft's certificate, so the repo holds no
signing material and users never trust a `.cer`. [`tools/stage-msix.ps1`](../../tools/stage-msix.ps1)
stamps the version and the Store identity (`Identity Name` / `Publisher`) that
Partner Center reserved; the repo manifest carries placeholders.

### Local
Produce every artifact into a clean `release/` folder with one script — it does a
clean release build, deploys Qt, and builds the source/portable/installer plus
the unsigned Store MSIX:

```powershell
.\tools\release.ps1            # all artifacts
.\tools\release.ps1 -StoreIdentityName <name> -StoreIdentityPublisher 'CN=<GUID>'
.\tools\release.ps1 -SkipBuild # reuse the current bin\
.\tools\release.ps1 -DevBuild  # dev (pre-release) versioned build
```

`-DevBuild` stamps a `<base>-<git commit count>.<short sha>` version into the
binary and every artifact name (e.g. `MediaFlyouts-1.4.1-157.d28b008-setup.exe`).
The MSIX and installer keep a strictly numeric version (`<base>.<count>`, e.g.
`1.4.1.157`) since Windows packaging requires it.

Missing optional tools (Inno Setup, Windows SDK `makeappx`) are reported and
skipped rather than failing the run.

To run the steps by hand instead, after a release build:

```powershell
$ver = (Get-Content VERSION.txt -Raw).Trim()
New-Item -ItemType Directory -Force release | Out-Null

# portable
Compress-Archive bin\* "release/MediaFlyouts-$ver-win64.zip"

# installer (needs Inno Setup 6)
& "$env:LOCALAPPDATA\Programs\Inno Setup 6\ISCC.exe" "/O$(Resolve-Path release)" packaging\MediaFlyouts.iss
```

For the MSIX (packaging + signing) and the icon assets, see
[`packaging/README.md`](../../packaging/README.md) and
[`tools/generate_icon.ps1`](../../tools/generate_icon.ps1).

## Icons

The master logo is `packaging/assets/MediaFlyouts.png`.
[`tools/generate_icon.ps1`](../../tools/generate_icon.ps1) renders the app icon
(`packaging/assets/MediaFlyouts.ico`, embedded via
[`packaging/MediaFlyouts.rc`](../../packaging/MediaFlyouts.rc) and compiled in
as `:/icons/MediaFlyouts.ico` for the tray and windows), the in-app logo
(`icon-256.png`) and the MSIX tile logos from it. `-Variant pro-bar` and
`-Variant pro-ribbon` render the Pro marks a licence holder can pick; see
[packaging/README.md](../../packaging/README.md#icon-assets).
