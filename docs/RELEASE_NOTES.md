# MediaFlyouts Release Notes

## Version 2.5.0 — Discord voice and clearer browser media (December 2026)

MediaFlyouts 2.5.0 adds a Discord voice widget to the taskbar and makes browser
media easier to identify. It also updates browser connection setup for Store
installs.

### Discord voice widget

- **See your channel.** Under **Taskbar Widget → Discord Widget**, connect the
  Discord desktop app to show your active voice channel and participants.
  Avatars show speaking, mute and deafen states. The widget is a Pro feature.
- **Optional voice controls.** Enable voice controls to mute or deafen yourself,
  leave the channel, or mute another participant for yourself. Without this
  permission, the widget remains read-only.
- Place the Discord widget beside the other widgets or use **Stack** to share
  one taskbar slot. It can also work while the media widget is off.

### Browser media

- With the updated browser extension, the media widget can show a website name
  instead of only the browser name.
- Store installs register the browser connection where browsers can find it.
  After updating, run **Install browser extension** again for each browser.

### Downloads

See the [Releases page](https://github.com/lalitmeena04/MediaFlyouts-Releases/releases):
`MediaFlyouts-2.5.0-setup.exe`, `MediaFlyouts-2.5.0-win64.zip`, and the
unsigned Store package `MediaFlyouts-2.5.0.msix`. Install the signed MSIX from
the Microsoft Store.

## Version 2.4.0 — One media flyout and muted browser playback (December 2026)

MediaFlyouts 2.4.0 merges Now Playing and the media controls into one flyout
that morphs between the two, and gives you more say over what makes it appear.
With the browser extension, playback that is muted in the browser now shows up
and can be controlled.

### Media flyout

- **One flyout.** Now Playing and the media controls share one window. When a
  track changes on its own, it shows Now Playing in your chosen card or
  compact pill style. Play, pause or a manual skip turns it into the controls,
  and back again on the next automatic track change.
- **Animated switch.** The card reshapes, the cover glides into place and the
  controls fade in. With **Reduce motion** on, the switch is instant.
- **New triggers.** Under **Flyouts → Media Flyout**, **Show controls on
  play, pause or skip** (on by default) and **Show controls after seeking**
  (off by default) decide what brings up the controls. Seeking no longer
  shows the flyout unless you turn it on.
- With **Always display** on, the pinned controls stay visible across track
  changes.

### Browser extension

- **Muted playback.** Browsers do not tell Windows about playback that is
  muted, so it used to be invisible. With the extension it now appears with
  its title, artist and cover. Play/pause and the seekbar work on it; next
  and previous work on sites that offer them to media keys.
- Muted playback is one more source in the source switcher, and is shown by
  itself when nothing else is playing. After you unmute, the browser's normal
  media session takes over.
- **Update the extension.** This needs version 1.2.0 of the extension. In
  Chrome, Edge or Brave, open **Settings → Taskbar Widget**, click **Install
  browser extension** again and reload the extension on the browser's
  extensions page. In Firefox, update the add-on from its listing page; it
  now needs Firefox 128 or later.

### Updates

- Store installs now offer an update only after the Microsoft Store reports
  that the new package is available, so the prompt no longer appears before
  the Store can deliver it.

### Fixed

- The last played track could stay on screen after its player app was closed.
  The widget and flyout now clear when the player goes away.

### Downloads

See the [Releases page](https://github.com/lalitmeena04/MediaFlyouts-Releases/releases):
`MediaFlyouts-2.4.0-setup.exe`, `MediaFlyouts-2.4.0-win64.zip`, and the
unsigned Store package `MediaFlyouts-2.4.0.msix`. Install the signed MSIX from
the Microsoft Store.

## Version 2.3.0 — Clearer updates and easier extension setup (November 2026)

MediaFlyouts 2.3.0 shows the new version's release notes in the update dialog
and improves browser-extension setup for accounts that cannot access the
app-data folder.

### Updates

- The update dialog fetches and displays the new version's release notes, so
  you can review what's changed before installing it.

### Browser extension setup

- Extension files now use the shared ProgramData folder. This lets setup work
  on corporate accounts where the app-data folder is not reachable.

### Downloads

See the [Releases page](https://github.com/lalitmeena04/MediaFlyouts-Releases/releases):
`MediaFlyouts-2.3.0-setup.exe`, `MediaFlyouts-2.3.0-win64.zip`, and the
unsigned Store package `MediaFlyouts-2.3.0.msix`. Install the signed MSIX from
the Microsoft Store.

## Version 2.2.0 — Common flyout display and more control (November 2026)

MediaFlyouts 2.2.0 adds a common display choice for every flyout and a
shortcut center for system-wide actions. It also adds bundled setup guides
for users and contributors.

### Flyouts

- **Common monitor override.** Enable **Use common monitor** under shared
  Flyout settings to show every flyout on the selected display. Turn it off
  to keep individual Volume, Peripheral and Charger flyout monitor choices.

### Shortcuts and guides

- Additional Settings now offers configurable shortcuts for playback, mute,
  opening a flyout, toggling widgets and toggling focus mode.
- About opens the bundled user guide. Taskbar Widget settings include setup
  guidance for the optional browser extension.

### Downloads

See the [Releases page](https://github.com/lalitmeena04/MediaFlyouts-Releases/releases):
`MediaFlyouts-2.2.0-setup.exe`, `MediaFlyouts-2.2.0-win64.zip`, and the
unsigned Store package `MediaFlyouts-2.2.0.msix`. Install the signed MSIX from
the Microsoft Store.

## Version 2.1.0 — Tidier settings and a smarter Pause all (November 2026)

Version 2.1.0 tidies the settings: every flyout now lives on one **Flyouts**
page, each in its own expandable card. **Pause all** now follows a browser
through its playing tabs, and the taskbar widget follows the taskbar when it
is not at the bottom of the screen.

### Dashboard

- **One Flyouts page.** The Media, Volume, Lock Keys, Peripheral and Charger
  flyouts each get an expandable card. The on/off switch sits in the card
  header and works while the card is collapsed; click the title or the
  chevron to see the rest. Fullscreen, swipe and animation settings that all
  flyouts share stay at the top.
- **Taskbar Widget page.** The **Media Widget** and **Peripheral Widget**
  settings are grouped into two cards under the shared placement controls.
- Search results and the Home shortcuts open the right card for you.
- Cards work from the keyboard: **Tab** to a header, **Space** to expand or
  collapse it.
- Your settings are unchanged. Only their place in the Dashboard moved.

### Taskbar widget

- **Pause all reaches more browser tabs.** A browser shows Windows only one
  playing tab at a time, so **Pause all** used to stop just that one. The app
  now keeps pausing as the browser hands over the next tab.
- **The widget follows the taskbar.** With the taskbar at the top of the
  screen, the widget sits inside it. On a left or right taskbar the widgets
  hide, because a horizontal widget does not fit there; they come back when
  the taskbar returns to the top or bottom.
- The audio visualizer does less work, most of all while nothing is playing.

### Browser artwork (coming soon)

- The **Taskbar Widget** page and the first-run wizard show a new **Browser
  artwork** option. It belongs to an optional browser extension for Chrome,
  Edge, Firefox and Brave that supplies the website's icon when a tab has no
  album art, and lets **Pause all** pause media in every audible tab.
- The extension is not in the browser stores yet. Until it is, **Install
  browser extension** stays disabled and nothing about your browser changes.
- The [Privacy Policy](PRIVACY.md) describes what the extension will read.

### Fixed

- The taskbar widget stayed where a bottom taskbar would be after the taskbar
  moved to another edge. It now follows the taskbar.

### Other

- Error reports now open the issue form of the MediaFlyouts-Releases
  repository, where the app's downloads live.

### Downloads

See the [Releases page](https://github.com/lalitmeena04/MediaFlyouts-Releases/releases):
`MediaFlyouts-2.1.0-setup.exe`, `MediaFlyouts-2.1.0-win64.zip`, and the
unsigned Store package `MediaFlyouts-2.1.0.msix`. Install the signed MSIX from
the Microsoft Store.

## Version 2.0.0 — Free on the Store, with MediaFlyouts Pro (November 2026)

MediaFlyouts is now free on the Microsoft Store. Everything you had is still
there: the five most advanced features become **MediaFlyouts Pro**, a one-time
purchase, and every new install gets 15 days of all of them to try. If you
bought MediaFlyouts while it was a paid app, you already own Pro — nothing
changes for you, and thank you.

### If you bought the paid app

- Your Microsoft account keeps every feature for good, on every PC you sign
  in to. No code to enter, nothing to do. The app recognises your purchase the
  first time it reaches the Store; after that it works offline too.
- If the Home page shows a trial card instead (for example because the app
  started before your network was up), click **Already bought MediaFlyouts?
  Check your license** on that card. The app also re-checks on its own.

### MediaFlyouts Pro

- **What is Pro:** the audio visualizer, the per-app volume mixer (in the
  flyout and the standalone window), peripheral battery (widget, flyout and
  low-battery notification), Now Playing styles, and the media widget options
  (transport controls, pause/play all, layout, pause overlay, title scrolling,
  adaptive colors). Everything else stays free.
- **Trial:** 15 days of Pro from the day your account acquired the app. When
  it ends the Pro features switch off quietly; their toggles stay visible but
  greyed with a **PRO** badge, your choices are kept, and the Home page shows
  a card with the price in your currency. Getting Pro restores everything as
  it was.
- **Price:** a one-time purchase through the Microsoft Store (₹199 in India,
  the matching tier elsewhere). No subscription.
- **Pro icon:** Pro users see a Pro mark in the tray, on window frames and in
  the dashboard. Choose between a side bar and a corner ribbon under
  **Additional Settings → Pro icon**.

### Dashboard

- A greyed Pro toggle now also disables the controls that depend on it (for
  example the peripheral flyout's event toggles and position), so a page
  reads at a glance.
- Pro locks update the moment your tier changes, including right after a
  purchase. No restart needed.
- Hindi, Japanese, Korean and Arabic now write "Pro" in their own script.

### Installer and portable builds

- Not affected. They stay fully unlocked, as before.

### Downloads

See the [Releases page](https://github.com/lalitmeena04/MediaFlyouts-Releases/releases):
`MediaFlyouts-2.0.0-setup.exe`, `MediaFlyouts-2.0.0-win64.zip`, and the
unsigned Store package `MediaFlyouts-2.0.0.msix`. Install the signed MSIX from
the Microsoft Store.

## Version 1.7.0 — Eleven languages and a Support page (November 2026)

Version 1.7.0 speaks your language: the whole app, including the tray menu,
is now available in eleven languages and switches without a restart. A new
**Support** page in the dashboard is the place to say thanks, and after each
update the app now tells you what changed.

### Languages

- English, Spanish, Simplified Chinese, Japanese, German, French, Korean,
  Brazilian Portuguese, Hindi, Arabic and Indonesian. The app follows your
  Windows display language by default. Pick a different one under
  **Additional Settings → Language** (also offered in the first-run wizard);
  every window, flyout and the tray menu switch at once.

### Support page

- The dashboard has a new **Support** page. Every build links to the
  donation page. The installer and portable builds also show a UPI QR code
  and bank transfer details with Copy buttons. Donations are voluntary and
  unlock nothing; Microsoft is not the fundraiser or sponsor.

### What's new after an update

- The first launch after an update shows a short note of what changed. Find
  it again any time under **About → What's new**.

### Downloads

See the [Releases page](https://github.com/lalitmeena04/MediaFlyouts-Releases/releases):
`MediaFlyouts-1.7.0-setup.exe`, `MediaFlyouts-1.7.0-win64.zip`, and the
unsigned Store package `MediaFlyouts-1.7.0.msix`. Install the signed MSIX from
the Microsoft Store.

## Version 1.6.0 — Backdrop-aware widgets and a new look (October 2026)

Version 1.6.0 makes the taskbar widgets readable on any taskbar color, adds a
one-click way to restore default settings, ships a new app icon, and moves the
project to a proprietary license. It also fixes a bug where running the unit
tests wiped the app's settings.

### Taskbar widgets

- Widgets now sample the taskbar pixels beside them and switch between light
  and dark text, icons and accents. They stay readable over a transparent
  taskbar, a light taskbar or a live wallpaper that changes color. The widget's
  own pixels are never sampled, so it still appears in screenshots and
  recordings. Turn it off with **Adapt colors to the taskbar** in the Taskbar
  widget settings.

### Settings

- **Additional Settings** has a **Restore default settings…** button. After a
  confirmation prompt, every setting returns to its factory value. The
  first-run wizard stays done.

### Look and licensing

- A new "MF" app icon replaces the blue music-note tile. It is used for the
  exe, installer, MSIX tiles, tray icon, window frames, taskbar buttons and
  the headers of the dashboard, onboarding window and update dialog.
- MediaFlyouts is now proprietary, all rights reserved. End users may install
  and run the official binaries. The `LICENSE` file ships next to the README
  in the releases repository.

### Fixed

- Running the unit tests reset the app's settings. The tests now use a scratch
  settings folder and a guard test keeps it there.

### Downloads

See the [Releases page](https://github.com/lalitmeena04/MediaFlyouts-Releases/releases):
`MediaFlyouts-1.6.0-setup.exe`, `MediaFlyouts-1.6.0-win64.zip`, and the
unsigned Store package `MediaFlyouts-1.6.0.msix`. Install the signed MSIX from
the Microsoft Store. Releases no longer include a source ZIP.

## Version 1.5.0 — Jabra support and flyout improvements (October 2026)

Version 1.5.0 adds battery support for Jabra headsets, clearer charging
feedback and a quick way to dismiss flyouts. It also improves restart
diagnostics and fixes display-change and report-location issues.

### Peripherals

- Shows battery level and charging state for Jabra headsets connected through
  a Jabra Link USB adapter or directly by USB. A headset behind a Link adapter
  appears under its own name, not the adapter name.
- Adds a charging badge and animated battery ring to the taskbar widget,
  dashboard and peripheral flyout. Wired devices that report a battery level
  also show a ring.

### Flyouts and diagnostics

- Dismiss any flyout with a quick mouse or touch swipe in any direction. A
  short or slow drag returns the flyout to its original position. Pinned
  flyouts return on their next event, and swipe dismissal can be turned off in
  Settings.
- Save an error report and restart from the tray menu or About page. The app
  waits for the old process to exit before reopening, so the report preserves
  the session that had the problem.

### Display and reliability

- Repositions flyouts and taskbar widgets when monitor resolution, scale or
  work area changes. Window sizes and tray icons now recover more reliably
  when monitors are unplugged, reconnected or use different display scales.
- Refreshes monitor choices in Settings when displays are added, removed or
  reconfigured.
- Clears old album art when no media session remains.
- Saves reports outside the Microsoft Store package's redirected data folder
  when possible, and opens the actual report and configuration folders.

### Release automation

- Mirrors the published GitHub release, including its tag, artifacts and
  notes, from the releases repository back to the main repository.

### Downloads

See the [Releases page](https://github.com/lalitmeena04/MediaFlyouts-Releases/releases):
`MediaFlyouts-1.5.0-setup.exe`, `MediaFlyouts-1.5.0-win64.zip`,
and the unsigned Store package
`MediaFlyouts-1.5.0.msix`. Install the signed MSIX from the Microsoft Store.

## Version 1.4.2 — In-app updates and error reports (October 2026)

Version 1.4.2 adds an in-app update dialog that downloads, verifies and runs
the installer for you, local error reports for bug filing, a new onboarding
step for peripherals, and much more detailed logs.

### Updates

- A newer release now opens an **update dialog** instead of a tray toast. You
  can install, skip this version, or open the release page.
- **Installer builds** download the new setup inside the app, check its size
  and SHA-256 against the GitHub release, and start it with the usual Windows
  permission prompt. Your settings are kept.
- **Store builds** are sent to the Microsoft Store updates page. **Portable**
  copies are sent to the release page to grab the new ZIP.

### Report a problem

- The About page and the tray's "Report a bug" entry create a **local error
  report**: system facts, your settings and the recent logs, zipped into the
  app data folder. The last three reports are kept.
- "Open new issue" opens GitHub with a blank template that names the report
  file. Nothing about your PC is placed in the URL; you attach the report
  yourself and can inspect it first.

### Onboarding and logging

- First-run setup has a new **Peripherals and power** step covering the
  peripheral flyout, the peripherals widget and the charger flyout.
- Logs now include Qt/QML messages and the reasons when audio, startup,
  media-key, lock-key, HID or Bluetooth setup fails, which makes error reports
  far more useful.

### Privacy

- A [privacy policy](PRIVACY.md) now documents what the app reads locally and
  confirms it sends nothing to the developer.

### Downloads

See the [Releases page](https://github.com/lalitmeena04/MediaFlyouts-Releases/releases):
`MediaFlyouts-1.4.2-setup.exe`, `MediaFlyouts-1.4.2-win64.zip`,
and the unsigned Store package
`MediaFlyouts-1.4.2.msix`. Install the signed MSIX from the Microsoft Store.

## Version 1.4.1 — Microsoft Store release (October 2026)

Version 1.4.1 is a packaging-only release. The app is identical to 1.4.0.

### Packaging

- The installable MSIX now ships through the **Microsoft Store**, signed by
  Microsoft, so no certificate has to be trusted. The `.msix` on the GitHub
  release is the unsigned package submitted to the Store, published so the
  Store build can be matched to a release; it does not install directly.
- Fixes the MSIX manifest so the Store accepts it: the version stamp no longer
  overwrites the minimum Windows build, and the display names match the
  Partner Center account and reserved app name.

### Downloads

See the [Releases page](https://github.com/lalitmeena04/MediaFlyouts-Releases/releases):
`MediaFlyouts-1.4.1-setup.exe`, `MediaFlyouts-1.4.1-win64.zip`,
and the unsigned Store package
`MediaFlyouts-1.4.1.msix`. Install the signed MSIX from the Microsoft Store.

## Version 1.4.0 — Widget stack, Pause all and multi-monitor fixes (October 2026)

Version 1.4.0 adds a stacked taskbar widget layout and a "Pause all" media
control, fixes widget placement on secondary monitors and Logitech receiver
detection, and explains unavailable Windows subsystems in the dashboard.

### Taskbar widgets

- Adds a **Widget layout** option on the Media Widget page: keep the media and
  peripheral widgets side by side, or stack them in one taskbar slot and scroll
  between the media page and separate 2.4 GHz, Bluetooth and wired pages.
  Stacked pages share one frame sized to the largest widget.
- Adds slide-and-fade transitions when switching media sources and when paging
  through the widget stack.
- Adds a **Pause all** button to the media widget that pauses every playing
  source. An optional follow-up turns it into **Play all** once everything is
  paused.
- Fixes the gap widgets left on a secondary monitor. Each monitor's own
  taskbar is now measured, including the Windows 11 tray and clock that have
  no Win32 window.

### Peripherals

- Detects Logitech devices on Bolt and Unifying receivers. All receiver slots
  are probed and the device reports its own name, type and charging state.

### Dashboard

- Shows a status banner, and a matching tray tooltip, when Windows did not
  provide a subsystem (audio, media sessions, lock keys or media keys), so a
  disabled setting is explained.

### Engineering

- One app-wide monitor map backs taskbar, flyout placement and fullscreen
  detection; placement math is unit-tested in `TaskbarLayout`.
- Shared `PeekArea` / `ScrubArea` flyout components and centralized animation
  durations.
- Shared device-node helpers for the PnP-based battery providers.
- Build script: `-ShowOutput` replaced by `-Quiet`; obsolete `run_app.ps1` and
  `setup_env.ps1` removed.

### Downloads

See the [Releases page](https://github.com/lalitmeena04/MediaFlyouts-Releases/releases):
`MediaFlyouts-1.4.0-setup.exe`, `MediaFlyouts-1.4.0.msix` (+ `MediaFlyouts.cer`),
and `MediaFlyouts-1.4.0-win64.zip`.

## Version 1.3.0 — Wired peripheral and update improvements (September 2026)

Version 1.3.0 extends peripheral monitoring to wired devices and improves
device naming, charging alerts, update installation and release distribution.

### Peripheral support

- Adds wired USB and 2.4 GHz peripheral entries to the taskbar widget and
  peripheral flyouts.
- Adds a dedicated charger flyout for charging events.
- Allows peripheral names to be edited and uses those names throughout the
  dashboard, widget and flyouts.
- Excludes hidden peripherals from dashboard lists and alerts.

### Updates and release distribution

- Adds an in-app action to install an available update.
- Points update checks and release links at the separate
  `MediaFlyouts-Releases` repository.
- Publishes release files and documentation to the release repository.

### Polish

- Updates the charge-page icon.

### Downloads

See the [Releases page](https://github.com/lalitmeena04/MediaFlyouts-Releases/releases):
`MediaFlyouts-1.3.0-setup.exe`, `MediaFlyouts-1.3.0.msix` (+ `MediaFlyouts.cer`),
and `MediaFlyouts-1.3.0-win64.zip`.

## Version 1.2.0 — Peripheral battery and dashboard improvements (September 2026)

Version 1.2.0 adds a complete wireless peripheral battery experience and
improves the dashboard, media integration, fullscreen behavior and release
packaging.

### Peripheral battery monitoring

- Reads battery levels from Bluetooth Classic, Bluetooth LE, Google Fast Pair,
  DualSense / DualSense Edge, Razer and Logitech wireless devices.
- Shows selected devices in a taskbar widget with battery rings, charging state
  and per-component details for earbuds and other multi-battery devices.
- Announces connect, disconnect, charging and low-battery events in a dedicated
  peripheral flyout, with event toggles, alert debouncing and optional tray
  notifications.
- Adds device classification, grouped connection types, faster change detection
  and a dedicated peripheral settings page.

### Dashboard and visual polish

- Adds a collapsible, searchable dashboard sidebar with refreshed icons and page
  headers.
- Adds an option to apply album-art accent colors across the whole app.
- Keeps flyouts above the taskbar and improves widget behavior over the Start
  menu.

### Reliability and packaging

- Fixes dashboard startup, onboarding visibility and flyout/widget recovery
  after fullscreen apps close.
- Matches media sessions by app ID and refreshes media state more reliably.
- Gates audio capture while the taskbar widget is hidden.
- Adds optional file logging, MSIX startup-task support and a unified
  `mediaflyouts.ps1` build/test/run workflow.
- Improves MSIX signing so releases can use a persistent certificate.

### Downloads

See the [Releases page](https://github.com/lalitmeena04/MediaFlyouts/releases):
`MediaFlyouts-1.2.0-setup.exe`, `MediaFlyouts-1.2.0.msix` (+ `MediaFlyouts.cer`),
and `MediaFlyouts-1.2.0-win64.zip`.

## Version 1.1.0 — First-run polish (August 2026)

A small follow-up to 1.0.0 that cleans up the first-run experience and adjusts
two defaults. Existing installs keep their current settings.

### 🐣 First-run fixes

- Flyouts and the taskbar widget stayed hidden until the onboarding wizard is
  finished — previously they could pop up over the wizard while you were still
  choosing your settings.
- The native Windows volume OSD is no longer suppressed during onboarding, so
  volume changes still show feedback before our own flyout takes over.
- On first run the taskbar widget now docks to the taskbar edge the shell leaves
  free: **left** when your taskbar is center-aligned, **right** when it is
  left-aligned. Previously it always started on the left, which could sit under
  a center-aligned taskbar's buttons. If you have already positioned the widget,
  your choice is kept.

### ⚙️ Changed defaults

- The per-app mixer inside the volume flyout now starts **disabled**. Turn it
  back on from the dashboard under Volume flyout.

### Known limitations

- **English only** — no localization yet.
- **No window acrylic/mica backdrop** — flyouts use solid, theme-matched surfaces.
- The MSIX is signed with a self-signed certificate; installing it requires
  trusting that certificate (see the [Installation Guide](user/installation.md)).

### Downloads

See the [Releases page](https://github.com/lalitmeena04/MediaFlyouts/releases):
`MediaFlyouts-1.1.0-setup.exe`, `MediaFlyouts-1.1.0.msix` (+ `MediaFlyouts.cer`),
and `MediaFlyouts-1.1.0-win64.zip`.

## Version 1.0.0 — Initial Release (August 2026)

The first public release of MediaFlyouts — a complete media, volume and
lock-key overlay for Windows, written from scratch in Qt 6 / C++ / QML.

### 🎵 Media flyout

- Appears on media-key / volume-key presses while something is playing, driven
  by the System Media Transport Controls (SMTC).
- Album art (rounded), title, artist and an optional media-player name.
- Transport controls: previous, play/pause, next.
- Draggable, interactive seekbar with elapsed / duration (with an optional
  interactive sub-mode; can be turned off).
- Repeat and shuffle controls when the session supports them.
- Compact layout, centered title/artist, and an "always display" pinned mode
  with a close button that auto-hides when unpinned.

### 🔊 Volume flyout & per-app mixer

- Replaces and suppresses the native Windows volume OSD.
- Master volume slider with mute and a configurable duration.
- Follows the default output device and re-binds when it changes.
- Expandable, responsive per-app mixer inside the flyout, with real app icons.
- A standalone Volume Mixer window with the same per-process controls.

### 🔒 Lock-keys flyout

- Caps / Num / Scroll / Insert indicators with per-key toggles, a configurable
  duration and a bold-UI option.

### ⏭️ Now Playing

- Fires on track change; selectable "now playing card" or compact "Now Playing" pill
  style; sizes to its track text.

### 📊 Taskbar widget & visualizer

- Now-playing taskbar widget: left/right docking, per-monitor placement,
  adjustable offset, center alignment, pause overlay and scrolling titles.
- Scroll / swipe between multiple media sources; hidden over fullscreen apps and
  kept out of screen captures; optional integrated controls.
- Audio visualizer from WASAPI loopback + FFT, with **Bars**, **Radial**,
  **Waveform** and **Particles** (beat-driven) styles.

### 🎨 Theming, placement & animation

- Light / dark / system theme with dark title bars.
- Selectable accent color (default / match-system / custom) and an optional
  accent tinted from album art.
- Simultaneously visible flyouts stack and re-flow smoothly.
- Six on-screen positions plus "above the taskbar widget", monitor selection and
  on-screen clamping; configurable animation speed and easing.

### 🧰 App filtering, dashboard & system

- Blacklist / whitelist app filtering.
- Searchable settings dashboard with scrollable pages and settings
  backup / restore.
- Tray icon with a dark Fluent context menu; hide-tray and left-click options.
- Single-instance handling that surfaces the dashboard on relaunch.
- First-run onboarding wizard.
- Update checker against the GitHub releases API with optional auto-check.
- Launch on startup and fullscreen-app suppression.

### 🏗️ Engineering

- Cross-platform domain core (settings, track info, FFT, positioning) with
  GoogleTest + Qt Test suites (7 CTest targets).
- GitHub Actions CI building and testing both debug and release.
- Release pipeline producing an installer, an MSIX, a portable ZIP and a source
  ZIP.

### Known limitations

- **English only** — no localization yet.
- **No window acrylic/mica backdrop** — flyouts use solid, theme-matched surfaces.
- The MSIX is signed with a self-signed certificate; installing it requires
  trusting that certificate (see the [Installation Guide](user/installation.md)).

### Downloads

See the [Releases page](https://github.com/lalitmeena04/MediaFlyouts/releases):
`MediaFlyouts-1.0.0-setup.exe`, `MediaFlyouts-1.0.0.msix` (+ `MediaFlyouts.cer`),
and `MediaFlyouts-1.0.0-win64.zip`.
