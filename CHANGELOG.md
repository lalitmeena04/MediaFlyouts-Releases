# Changelog

All notable changes to MediaFlyouts are documented here. This project follows
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [2.3.0] — 2026-11-29

MediaFlyouts 2.3.0 adds release notes to the update dialog and improves
browser-extension setup for corporate accounts.

### Added

- **Release notes in the update dialog.** The update prompt fetches the new
  version's notes and displays them before installation.

### Changed

- **Browser extension storage.** Extension files now use the shared ProgramData
  folder so setup works on accounts that cannot reach the app-data folder.
- **Store listing imports.** The listing generator now creates a separate
  package for each language, keeping each screenshot upload small.

## [2.2.0] — 2026-11-21

MediaFlyouts adds a common monitor choice for all flyouts, a shortcut center,
and bundled setup guides. This release also prepares the Store listing and
localized showcase assets for the next update.

### Added

- **Common flyout monitor.** A **Use common monitor** toggle under shared
  Flyout settings makes all flyouts use the selected display. Turn it off to
  keep the Volume, Peripheral and Charger flyout monitor choices independent.
- **Global shortcut center.** Additional Settings gains configurable system-wide
  shortcuts for play/pause, next track, mute, opening the media flyout,
  toggling the media or peripheral widget, and toggling focus mode. Invalid,
  unsupported or already-used bindings are reported in the settings page.
- **In-app guides.** About now opens the bundled user guide inside the app.
  Taskbar Widget also has a browser-extension setup guide for Chromium-based
  browsers and Firefox.
- **Store marketing screenshots.** `tools/store/make-screenshots.ps1` renders
  eight 2560×1440 posters per language with enlarged flyouts and widgets, a
  backdrop and a headline. The `MediaFlyoutsShowcase` tool
  (`MEDIAFLYOUTS_BUILD_SHOWCASE`, off by default, not shipped) loads the real
  QML views with demo data and the app translations and grabs them
  offscreen. Poster texts for all eleven languages are in
  `tools/store/showcase/captions.json`. `ShowcaseSmokeTest` checks that file
  for every shipped language, renders English and Arabic, and fails on a QML
  warning. Details in `packaging/README.md`.

### Changed

- **Peripheral and Windows helper consolidation.** Battery providers share
  PnP, HID and device-node helpers, and the PlayStation provider uses the
  cached HID inventory. Shared Win32 window, COM and handle helpers reduce
  duplicate platform code. Capability availability setters and source wiring
  now use shared update and binding paths.
- **Support and Store links.** The Microsoft Store consumable-tip flow is
  removed. The Support page now leads only to voluntary donations or direct
  web support, and the app no longer exposes Store tip purchase controls.
- **Store listing for 2.2.0.** `tools/store/make_listing_csv.py` carries the
  2.2.0 release notes in all eleven languages, matching `WHATS_NEW.md`, and
  gives every language nine screenshots: its eight posters and its dashboard
  capture. New `--replace-screenshots` option replaces every screenshot slot;
  `--screenshots-only` does the same and leaves the other text as exported.
  Captions come from `captions.json`.
  The script now checks the Partner Center limits before it writes, and
  stops when one is exceeded or a screenshot file is missing.
  `tools/store/import/` holds the regenerated package (99 images) and the
  dashboard captures are retaken for the Flyouts page.

## [2.1.0] — 2026-11-16

The Dashboard groups the flyout and taskbar widget settings into expandable
cards, **Pause all** follows a browser through its playing tabs, and the
taskbar widget tracks the taskbar's screen edge. The app also gains the
plumbing for an optional browser extension. The extension is not in the
browser stores yet, so its install button stays disabled in this release.

### Added

- **Optional browser artwork extension.** A browser extension can supply the
  website icon when a browser media session has no album art. The extension
  (`browser-extension/`, Chromium and Firefox manifests) talks to
  `MediaFlyoutsBrowserHost.exe` over native messaging; the host forwards to
  `BrowserArtworkBridge` on a per-user local socket. `NowPlaying` uses the
  icon only when `mf::matchesBrowserArtwork` ties the tab title to the
  selected session. `BrowserIntegration` registers the native host and opens
  the store listing from **Taskbar Widget → Browser artwork** and from the
  first-run wizard. The listing comes from `MEDIAFLYOUTS_CHROME_EXTENSION_ID`,
  `MEDIAFLYOUTS_EDGE_EXTENSION_ID` and `MEDIAFLYOUTS_FIREFOX_EXTENSION_URL`.
  They are empty by default and the release workflow does not set them, so
  the button is disabled and reads "The browser extension is not published
  yet." Debug builds offer **Open development extension** instead. Setup in
  `docs/developer/build-guide.md`; data handling in `docs/PRIVACY.md`.
- **Expandable setting cards.** New `SettingSection` control: a card with a
  header, a master switch that works while the card is collapsed, and
  keyboard support (**Tab** to focus, **Space** to toggle).
- **Startup timing.** The log records elapsed milliseconds after each startup
  stage (`startup: ...`).

### Changed

- **One Flyouts page.** The Media Flyout, Volume, Lock Keys, Peripheral
  Flyout and Charger Flyout pages become cards on a single **Flyouts** page.
  Shared fullscreen, swipe and animation settings stay above the cards.
  Search results and Home shortcuts expand the card they point at.
  Capability checks and Pro locks are unchanged.
- **Taskbar Widget page.** Media Widget and Peripheral Widget settings move
  into two cards under the shared placement controls.
- **Less work per frame.** The visualizer reuses its FFT buffers and a cached
  Hann window (`mf::magnitudeSpectrumInPlace`, in-place `mf::frequencyBars`).
  `TaskbarVisualizer` repaints only when the bands change. `NowPlaying`
  signals an artwork change only when the displayed image differs, and
  `WinMediaProvider` skips decoding a thumbnail whose bytes did not change.
- **HID inventory cache.** `enumerateHidCollections` walks the HID devices
  once and filters per vendor. A HID arrival or removal invalidates the
  cache.
- **Error reports** open the issue form of the public `MediaFlyouts-Releases`
  repository.
- The issue sync workflow also runs on `opened` and mirrors issues that carry
  the `public` label.

### Fixed

- **Pause all pauses more browser tabs.** A browser exposes one media session
  per app and promotes the next playing tab after a pause, so one press used
  to stop only the first tab. `WinMediaProvider` now sweeps for up to six
  rounds, 400 ms apart, and pauses sessions the browser promotes under an app
  it already paused (`mf::pauseSweepTargets`). Play or resume cancels the
  sweep. The app also asks the optional extension to pause media in all
  audible tabs; the session pause remains the fallback when the extension is
  absent.
- **Taskbar widget on a moved taskbar** (#33). The widget position assumed a
  bottom taskbar. `mf::detectTaskbarEdge` now finds the edge from the work
  area, or from the taskbar window when it auto-hides, and
  `mf::taskbarWidgetY` centres the widget in a top or bottom taskbar. The
  widgets are horizontal strips, so they hide on a left or right taskbar.
- CI test crashes: the test runner creates a `QApplication`, which widget
  classes such as `QFileIconProvider` need.

## [2.0.0] — 2026-11-05

The Store app becomes free and sells **MediaFlyouts Pro** as a one-time
add-on; accounts that bought the paid app keep Pro for good. Pro licence
holders get a Pro app icon, and the Dashboard's Pro locks now follow the
entitlement correctly.

### Changed

- **Store cutover.** The Microsoft Store listing changes from paid to free in
  this release. The build carries `MEDIAFLYOUTS_STORE_CUTOVER_UTC` and
  `MEDIAFLYOUTS_PRO_ADDON_STORE_ID`, so the entitlement layer shipped in 1.7.0
  is active: accounts whose Store `AcquiredDate` precedes the cutover are
  grandfathered, new installs get a 15-day trial from their acquisition date,
  and the Home card sells the add-on. Installer and portable builds stay
  unlocked. Procedure in `docs/developer/release-guide.md` §7.
- **Acquisition date source.** `StoreLicensing` reads the app's
  `AcquiredDate` from `GetStoreProductForCurrentAppAsync`, because
  `GetUserCollectionAsync` never lists a Desktop Bridge app itself. Verified
  on the Store build. Add-on licence and product lines log at INFO so a Store
  build shows them.
- **App icon** rendered from a new 1254 px master
  (`packaging/assets/MediaFlyouts.png`); the `.ico`, in-app logo and MSIX
  tiles are regenerated.
- `tools/release.ps1` no longer compiles logging out, matching the CI release
  build.

### Added

- **Pro icon.** A licence holder (add-on, grandfathered or the offline cache
  of either; never the always-unlocked installer build or a trial) gets a Pro
  mark in the tray, on window frames and in every `AppLogo`. Two styles ship,
  side bar (default) and corner ribbon, chosen under **Additional Settings →
  Pro icon** (`proIconStyle`). `EntitlementController::licensed` tells a
  licence from the unlocked build; `Controllers/AppIcon.h` holds the style
  table and `tools/generate_icon.ps1 -Variant pro-bar|pro-ribbon` renders
  the assets. MSIX tiles come from the manifest and keep the base mark.
- **Dependent-row locking.** `SettingRow`, `SettingCombo`, `SettingSlider`
  and `PeripheralRow` gain `parentLocked`: controls that only matter while a
  locked Pro feature runs (the peripheral flyout's event toggles, position,
  monitor, duration; the widget's accent, device lists and wired toggle) are
  disabled and dimmed without a badge of their own.
- **Check your license.** The Home upgrade card gains a link for buyers the
  Store has not recognised yet: it calls `entitlement.refresh()`, shows
  progress while `refreshing`, and reports a miss in words. A Pro answer
  hides the card.
- **Add-on Store listing import.** `tools/store/make_addon_listing_csv.py`
  builds the eleven-language Partner Center import for the Pro add-on
  (`tools/store/addon-import/`).
- `tools/install-local-msix.ps1` resolves the certificate path before
  elevating. Release guide documents sideloading a package with the Store
  identity to test licensing before publishing.

### Fixed

- **Store retry.** An indecisive Store answer (licence read, product query
  failed; typical right after logon before the network is up) left the app
  in the 15-day local trial without ever asking the Store again while it kept
  running. A buyer with a long-running session could have lost Pro at day 15
  until a restart. `EntitlementController` now retries after 1, 5, 15 and
  then every 60 minutes until the answer settles the tier.
- **Pro locks froze at startup.** Dashboard rows bound `locked:` to the
  invokable `isUnlocked()`, which has no notify signal; QML evaluated it once
  during the local trial granted until the Store answers, so every Pro toggle
  stayed unlocked after the tier dropped. `EntitlementController` now exposes
  a `locked` map on the `changed` signal and the rows bind to
  `entitlement.locked.<feature>`.
- **Native-script "Pro".** Hindi, Japanese, Korean and Arabic strings used a
  Latin "Pro" inside native-script sentences; each now uses one native form
  throughout (प्रो, プロ版, 프로, برو), matching Chinese (专业版). The PRO
  badge and the product name stay Latin.

## [1.7.0] — 2026-11-02

Eleven languages with a runtime switch, a Support page for donations, and the
entitlement layer for MediaFlyouts Pro (not enabled in this release).

### Added

- **MediaFlyouts Pro entitlement layer.** The Store build can sell a one-time
  **Pro** add-on covering the audio visualizer, the
  per-app mixer, peripheral battery (widget, flyout, low-battery toast), the
  Now Playing styles and the media widget options. New installs get a 15-day
  trial anchored to the Store acquisition date; accounts that bought the app
  while it was paid keep Pro for good. Locked settings stay visible but greyed
  with a **PRO** badge and keep their stored values; a clickable card on the
  Home page starts the purchase. Installer and portable builds are not gated.
  The tier is resolved from the Store answer, a DPAPI-sealed local cache and
  a clock-rollback guard (`Model/Entitlement*`, `Controllers/StoreLicensing`,
  `Controllers/EntitlementController`, `Controllers/ProGate`). Build-time
  variables `MEDIAFLYOUTS_STORE_CUTOVER_UTC`, `MEDIAFLYOUTS_PRO_ADDON_STORE_ID`,
  `MEDIAFLYOUTS_TRIAL_DAYS`; debug builds
  honour `MEDIAFLYOUTS_ENTITLEMENT=free|trial|pro`. See
  `docs/developer/release-guide.md` §7. Gating is off unless a build carries
  a cutover; 1.7.0 does not.
- **Support page.** A new dashboard page for donations: a link to the donation
  web page in every build, a UPI QR code and NEFT details with Copy buttons in
  installer/portable builds. Payee details are stamped at build time
  (`MEDIAFLYOUTS_DONATE_*`). QR codes use Nayuki's qrcodegen (MIT, fetched by
  CMake). Donations unlock nothing.
- **What's new after an update.** The first launch after an update shows a
  short, plain-language note of what changed; **About → What's new** shows
  it again. The text is `WHATS_NEW.md` at the repo root, embedded in the
  binary and reused verbatim for the Store "What's new in this version"
  field. `WhatsNewTest` fails when its `Version` line does not match
  `VERSION.txt`, so it cannot go stale. New setting `lastSeenVersion`.
- **Localization.** The app is now available in English, Spanish, Simplified
  Chinese, Japanese, German, French, Korean, Brazilian Portuguese, Hindi,
  Arabic and Indonesian. It follows the Windows display language by default;
  **Additional Settings → Language** (also in the first-run wizard) pins a
  language and switches the whole UI, including the tray menu, without a
  restart. Translations live in `i18n/*.ts`; see
  `docs/developer/localization.md`.

### Changed

- Building now needs Qt 6.7 or newer (`qt_add_translations` with
  `SOURCE_TARGETS`). CI already uses 6.8.
- `mediaflyouts.ps1 build|package` and `tools/release.ps1` accept
  `-Define NAME=VALUE[,...]` for extra CMake cache entries. The release
  workflow fills the Pro and donation variables from repository variables.

## [1.6.0] — 2026-10-30

Backdrop-aware taskbar widget colors, a restore-defaults option, a new app
icon, and a fix for the unit tests wiping the app's settings.

### Added

- **Backdrop-aware widget colors.** The taskbar widgets now read the taskbar
  pixels beside them and switch between light and dark text, icons and
  accents. This keeps them readable over a transparent taskbar, a light
  taskbar, or a live wallpaper that changes color. The widget's own pixels
  are never sampled, so it still appears in screenshots and recordings.
  **Adapt colors to the taskbar** in the Taskbar widget settings turns it off.
- **Restore default settings.** **Additional Settings** has a
  **Restore default settings…** button. After a confirmation prompt, every
  setting goes back to its factory value. The first-run wizard stays done.

### Fixed

- **Running the unit tests reset the app's settings.** The settings tests
  cleared the user-scope `QSettings` store and relied on `QStandardPaths` test
  mode to redirect it, which Qt ignores for ini files on Windows. Every
  `build -RunTests` or `test` run wiped `%APPDATA%\MediaFlyouts\MediaFlyouts.ini`,
  so the next launch showed the onboarding wizard with defaults. Tests now
  point the store at a scratch folder and a guard test keeps it there.

### Changed

- **Proprietary license.** MediaFlyouts is no longer MIT-licensed. The
  source code is all rights reserved; end users may install and run the
  official binaries. Releases no longer include a source ZIP, and the
  release repository ships the `LICENSE` file next to the README.
- **New app icon.** The "MF" mark replaces the blue music-note tile. It is
  now used everywhere: the exe and installer, the MSIX tiles, the tray icon,
  window frames and taskbar buttons, and the headers of the dashboard,
  onboarding window and update dialog. All sizes are rendered from one master
  PNG by `tools/generate_icon.ps1`.

## [1.5.0] — 2026-10-26

Jabra headset battery support, charging indicators, swipe-to-dismiss flyouts
and a restart-with-report action, plus fixes for stale album art, display
changes and report locations on Store installs.

### Added

- **Restart with a report.** **Restart MediaFlyouts** in the tray menu and
  **Save report and restart** on the About page save an error report (log,
  settings, system facts), then close and reopen the app. The new process
  waits for the old one to exit, so the single-instance guard does not send
  it away. Use it when a flyout or widget looks wrong: the report keeps the
  log of the session that misbehaved.
- **Jabra headsets.** Battery level and charging state for Jabra headsets
  paired to a Jabra Link USB adapter (Link 390 verified) or plugged in by
  their own USB cable, read over Jabra's GN protocol. A headset behind a
  Link adapter is listed under Bluetooth, named after the headset rather
  than the adapter. Wired devices that report a level now show the battery
  ring, which also covers a DualSense on USB.
- **Charging indicator.** A charging device shows a bolt badge on the bottom
  of its battery ring and a light sweeping along the ring, in the taskbar
  widget, the dashboard and the peripheral flyout card.
- **Swipe to dismiss.** Drag any flyout quickly left, right, up or down, with
  the mouse or a finger, to close it. The card follows the pointer, slides
  out along the swipe and fades. A short or slow drag springs back. Works on
  pinned flyouts too; they return on their next event. Switch it off under
  Settings → Flyouts → "Swipe to dismiss".

### Changed

- The privacy policy now covers the new report location (`ProgramData`),
  the restart actions that save a report, and states that "Open new issue"
  puts only the report file name in the URL.
- The release workflow mirrors the published GitHub Release (tag, artifacts,
  notes) from `MediaFlyouts-Releases` back into the main repository, so both
  repos carry the same release files.

### Fixed

- **Stale album art.** Closing every media player left the last cover in the
  flyouts, taskbar widget and dashboard. The media provider now clears its
  cached metadata and publishes a null image when the system reports no
  session.
- **Display changes.** Flyouts and taskbar widgets now re-place themselves
  when a monitor's resolution, scale or work area changes, instead of only
  when a setting changes. Screen events are coalesced so a change triggers
  one relayout. Measured taskbar tray rects are tied to the monitor layout
  they came from and drop on change. A visible widget or pinned flyout no
  longer shrinks after a Windows scale change: the app restores its size
  when Qt misses the native resize. The tray icon is rendered at every shell
  icon size and re-applied after a change, so it stays sharp at any DPI.
  The monitor lists in Settings refresh when displays are added, removed or
  change mode, keep their selection, and show the native resolution.
- **Oversized flyouts after a monitor is unplugged and plugged back in.**
  Windows holds back the DPI change of a hidden window until it is shown.
  When the laptop screen and the external monitor run at different scales,
  a flyout that was last shown on one of them came back on the other at
  1.5x or 2x its size (or shrunk), with the text at the normal size, and the
  wrong size stuck. Window sizes are now ignored while the native window and
  the screen Qt binds it to disagree on DPI, and the size the app asked for
  is put back once they agree.
- **"Show report" opened the wrong folder on Store installs.** Packaged
  (Microsoft Store) apps have their `AppData` writes redirected into the
  package's `LocalCache`, so nothing appeared under `%APPDATA%\MediaFlyouts`
  and Explorer, which runs outside the package, fell back to a default
  folder. Reports are now written to `C:\ProgramData\MediaFlyouts\reports`,
  or the Downloads folder when that is not writable. The tray's **Open
  Config Folder** and the report's "Settings file" line point at the real
  on-disk location in packaged installs. "Show report" opens the reports
  folder when the last report was deleted.

## [1.4.2] — 2026-10-09

In-app updates for installer builds, local error reports, a longer onboarding
flow and much better logging.

### Added

- **In-app update prompt.** A newer release opens a dialog instead of a tray
  notification. Installer builds download the setup inside the app, verify
  its size and SHA-256 digest against the release, and launch it with a UAC
  prompt. Store builds are sent to the Store updates page; portable builds to
  the release page. A release can be skipped (`skippedUpdateVersion`); a manual
  check clears the skip.
- **Error reports.** The About page and the tray's "Report a bug" entry build
  a local bundle (`report.txt` with system facts, `settings.ini`, recent logs)
  under the app data folder, zipped when `tar` is available. The GitHub
  new-issue page opens with a blank template that names the report file;
  system details stay in the report and are never put in the URL.
- **Onboarding** gained a "Peripherals and power" step for the peripheral
  flyout, peripherals widget and charger flyout.
- `Model/InstallSource` detects whether the running copy is a Store, installer
  or portable build so update actions match the channel.
- A privacy policy (`docs/PRIVACY.md`).
- GitHub Actions workflow that mirrors issues to the release repository.

### Changed

- Logging: Qt and QML messages are routed into the rotating log; release
  builds log at INFO; log files are capped at 2 MB × 3. Volume, startup,
  media-key, lock-key, HID and Bluetooth watchers now log their failure
  reasons.
- The dashboard search popup uses the same ellipsis as the sidebar field.

### Fixed

- Downloaded installers are no longer marked verified after a short disk
  write; every write is checked and the file must match both size and digest.
- The installer is launched elevated via `ShellExecuteEx("runas")`. Before,
  `QProcess::startDetached` could not start the all-users setup. The file is
  re-checked (location, name, size, digest) right before launch.
- The download fails cleanly when no temp folder is available instead of
  writing to the working directory.

## [1.4.1] — 2026-10-09

Packaging-only release that moves the MSIX to the Microsoft Store. No
application changes.

### Changed

- The installable MSIX now ships only through the Microsoft Store, which signs
  it with Microsoft's certificate. `MediaFlyouts.cer` is gone, so there is no
  certificate to trust. The `.msix` on the GitHub release is the unsigned
  package submitted to the Store and is not installable directly. The
  installer and portable ZIP are unchanged.
- The release workflow builds the unsigned Store package and attaches it to
  the GitHub release; it is uploaded to Partner Center by hand.

### Fixed

- The MSIX version-injection step rewrote `TargetDeviceFamily MinVersion` as
  well as the package version, so the staged manifest claimed a minimum
  Windows build the Store rejects. Only the `Identity Version` is stamped now.
- `PublisherDisplayName` now matches the Partner Center publisher name.

## [1.4.0] — 2026-10-09

Adds a stacked widget layout and a "Pause all" media control, fixes taskbar
widget placement on secondary monitors and Logitech receiver detection, and
surfaces unavailable Windows subsystems in the dashboard.

### Added

- Widget layout option. Media and peripheral widgets can sit side by side or
  share one taskbar slot as a scrollable stack. In stack mode the scroll wheel
  pages between the media widget and separate 2.4 GHz, Bluetooth and wired
  peripheral pages. Every page uses one frame sized to the largest widget,
  with the content centered.
- Slide-and-fade transitions when switching media sources on the media widget
  and when paging through the widget stack.
- Media widget "Pause all" button that pauses every playing media source at
  once. An optional follow-up turns the same button into "Play all" whenever
  every source is paused, and resumes them. With the follow-up off, the button
  hides while everything is paused but keeps its slot.
- Dashboard status banner and tray tooltip that name any Windows subsystem
  (audio, media sessions, lock keys, media keys) that did not answer, so a
  disabled setting is explained instead of failing silently.

### Changed

- Flyout hover and seekbar drag handling moved to shared `PeekArea` and
  `ScrubArea` components, and animation durations are centralized in
  `Anim.qml`.
- One app-wide monitor map (`MonitorMapper`) now backs taskbar, flyout
  placement and fullscreen detection instead of each resolving monitors on
  its own. Placement math lives in the unit-tested `TaskbarLayout` model.
- Battery providers share one set of device-node helpers for PnP properties
  and Bluetooth address lookups.
- The build script's `-ShowOutput` switch was replaced by `-Quiet`.
- Removed the obsolete `run_app.ps1` and `setup_env.ps1` scripts; use
  `mediaflyouts.ps1` instead.

### Fixed

- Taskbar widgets on a secondary monitor no longer leave the primary tray's
  gap. Each monitor's own taskbar is measured, and on Windows 11 the tray and
  clock are read through UI Automation when the Win32 child window is missing.
- "Play all" now resumes every paused media source. It used to resume only
  the sources that "Pause all" had paused, so a source paused by hand before
  stayed silent.
- Logitech devices on Bolt and Unifying receivers are now detected. HID++
  requests use the long-report collection, all receiver slots are probed at
  once, and the device reports its own name, type and charging state.

## [1.3.0] — 2026-09-10

Adds wired peripheral support and improves peripheral management, charger
alerts, update installation and release distribution.

### Added

- Wired USB and 2.4 GHz peripheral flyouts and taskbar widget entries.
- Dedicated charger flyout support for charging events.
- An in-app action to install an available update.

### Changed

- Peripheral names can be edited, with the custom name used consistently in
  the widget, dashboard and flyouts.
- Hidden peripherals are excluded from dashboard lists and alerts.
- Update checks and release links now use the separate
  `MediaFlyouts-Releases` repository.
- Release automation publishes application files and documentation to the
  release repository.

### Fixed

- Peripheral display logic now handles wired devices and hidden-device state
  more reliably.
- Charging and transient peripheral events are presented through the correct
  flyout behavior.
- Updated the charge-page icon.

## [1.2.0] — 2026-09-06

A major feature release adding wireless peripheral battery monitoring and
flyouts, alongside dashboard, media-session, fullscreen and packaging fixes.

### Added

- Wireless peripheral battery support for Bluetooth Classic, Bluetooth LE,
  Google Fast Pair, DualSense, Razer and Logitech devices.
- A selectable peripherals taskbar widget with battery rings, charging state
  and multi-component device details.
- Peripheral connect, disconnect, charging and low-battery flyouts with
  per-event settings, alert debouncing and optional tray notifications.
- A dedicated peripheral settings page, grouped device lists and improved
  device classification and naming.
- A unified `mediaflyouts.ps1` build/test/run entry point and optional file
  logging for troubleshooting.
- MSIX startup-task support and a release workflow that can reuse a stored
  signing certificate.

### Changed

- The dashboard now has a collapsible, searchable sidebar with refreshed
  icons, page headers and album-art app-wide accent support.
- Shared flyout and dockable-widget window behavior is centralized, keeping
  flyouts above the taskbar and reducing duplicate positioning logic.
- Media sessions are matched by app ID and refreshed through queued hooks for
  more reliable source and playback updates.

### Fixed

- Dashboard startup and onboarding visibility edge cases.
- Flyout and widget visibility after fullscreen apps or games close.
- Taskbar widget visibility over the Start menu and unnecessary audio capture
  while the widget is hidden.
- Fast Pair disconnect detection, Bluetooth naming and transient peripheral
  disconnect alerts.

## [1.1.0] — 2026-08-28

A small follow-up release that fixes first-run behavior and adjusts two
defaults. No changes to existing installs beyond the fixes below.

### Fixed

- Flyouts and the taskbar widget no longer appear while the first-run
  onboarding wizard is still open; they now wait until it is finished.
- The native Windows volume OSD is left alone until onboarding completes, so
  volume changes still show feedback during the wizard.

### Changed

- The per-app volume mixer inside the volume flyout is now off by default and
  can be enabled from the dashboard.
- On first run the taskbar widget is placed on the taskbar edge the shell leaves
  free — left when the taskbar is center-aligned, right when it is
  left-aligned — instead of always docking left. An existing placement is never
  overridden.

## [1.0.0] — 2026-08-27

First public release. A complete media / volume / lock-key overlay for Windows,
written from scratch in Qt 6 / C++ / QML.

### Media flyout

- Media flyout on media / volume keys via the System Media Transport Controls,
  with album art, title, artist and optional player name.
- Previous / play-pause / next transport controls.
- Draggable interactive seekbar with elapsed / duration, plus a seekbar toggle
  and interactive sub-option.
- Repeat and shuffle controls when the session supports them.
- Compact layout, centered text, and an "always display" pinned mode with a
  close button that auto-hides when unpinned.
- Rounded album art.

### Volume flyout & mixer

- Volume flyout that replaces and suppresses the native Windows volume OSD.
- Master volume slider with mute and a configurable duration.
- Follows the default output device and re-binds on device changes.
- Expandable, responsive per-app mixer inside the flyout, with per-app icons.
- Standalone Volume Mixer window with per-process volume / mute.

### Lock-keys flyout

- Caps / Num / Scroll / Insert indicators with per-key toggles, a configurable
  duration and a bold-UI option.

### Now Playing

- Fires on track change; selectable "now playing card" or compact "Now Playing"
  pill style; sizes to its track text; configurable duration.

### Taskbar widget & visualizer

- Now-playing taskbar widget: left/right docking, per-monitor placement,
  adjustable offset, center alignment, pause overlay and scrolling titles.
- Scroll / swipe between multiple media sources; hidden over fullscreen apps and
  kept out of screen captures; optional integrated controls.
- Audio visualizer from WASAPI loopback + FFT with **Bars**, **Radial**,
  **Waveform** and **Particles** (beat-driven) styles and mirrored bars.

### Flyouts, theming & placement

- Simultaneously visible flyouts stack and re-flow smoothly.
- Configurable animation speed and easing.
- Six positions plus "above the taskbar widget", monitor selection and
  on-screen clamping.
- Light / dark / system theme with dark title bars.
- Selectable accent color (default / match-system / custom) and optional accent
  tinted from album art.

### App filtering, dashboard & system

- Blacklist / whitelist app filtering.
- Searchable settings dashboard with scrollable pages and settings
  backup / restore.
- Tray icon with a dark Fluent context menu; hide-tray and left-click behavior
  options; open dashboard on double-click.
- Single-instance handling that surfaces the dashboard on relaunch.
- First-run onboarding wizard.
- Update checker against the GitHub releases API with an optional automatic
  check and tray notification.
- Launch on startup and fullscreen-app suppression.

### Engineering

- Cross-platform domain core (settings, track info, FFT, positioning) with
  GoogleTest + Qt Test suites.
- GitHub Actions CI building and testing both debug and release, running on
  Node 24 action runtimes.

[1.1.0]: https://github.com/lalitmeena04/MediaFlyouts/releases/tag/v1.1.0
[1.0.0]: https://github.com/lalitmeena04/MediaFlyouts/releases/tag/v1.0.0
[1.2.0]: https://github.com/lalitmeena04/MediaFlyouts/releases/tag/v1.2.0
[1.3.0]: https://github.com/lalitmeena04/MediaFlyouts-Releases/releases/tag/v1.3.0
[1.4.0]: https://github.com/lalitmeena04/MediaFlyouts-Releases/releases/tag/v1.4.0
[1.4.1]: https://github.com/lalitmeena04/MediaFlyouts-Releases/releases/tag/v1.4.1
[1.4.2]: https://github.com/lalitmeena04/MediaFlyouts-Releases/releases/tag/v1.4.2
[1.5.0]: https://github.com/lalitmeena04/MediaFlyouts-Releases/releases/tag/v1.5.0
[2.3.0]: https://github.com/lalitmeena04/MediaFlyouts-Releases/releases/tag/v2.3.0
[2.2.0]: https://github.com/lalitmeena04/MediaFlyouts-Releases/releases/tag/v2.2.0
[2.1.0]: https://github.com/lalitmeena04/MediaFlyouts-Releases/releases/tag/v2.1.0
[2.0.0]: https://github.com/lalitmeena04/MediaFlyouts-Releases/releases/tag/v2.0.0
[1.7.0]: https://github.com/lalitmeena04/MediaFlyouts-Releases/releases/tag/v1.7.0
[1.6.0]: https://github.com/lalitmeena04/MediaFlyouts-Releases/releases/tag/v1.6.0
