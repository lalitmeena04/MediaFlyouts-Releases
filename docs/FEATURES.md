# MediaFlyouts — Features

MediaFlyouts is a Fluent-styled overlay suite for Windows built with
Qt 6 / C++ / QML: media, volume, lock-key, now-playing, peripheral-battery and
charger flyouts, a per-app volume mixer, and taskbar widgets with an audio
visualizer. This document describes the features that ship in the app.

> Anything not listed here is not implemented yet.

## Media flyout

- Appears on media-key or volume-key presses while something is playing, driven
  by the System Media Transport Controls (SMTC).
- Shows album art (rounded), title, artist and an optional media-player name.
- Transport controls: previous, play/pause, next.
- Draggable, interactive seekbar with elapsed / duration, plus an optional
  "interactive" sub-mode; the seekbar can be turned off entirely.
- Optional repeat and shuffle controls (shown when the session supports them).
- Compact layout, centered title/artist, and an "always display" pinned mode
  with a close button that auto-hides once unpinned.

## Volume flyout & per-app mixer

- Replaces the native Windows volume OSD.
- Master volume slider with mute, and a configurable stay duration.
- Follows the default output device and re-binds automatically when the default
  device changes.
- Expandable per-app mixer (chevron) directly inside the flyout, with a live,
  responsive slider and mute per application and the real app icon. Off by
  default — enable it on the Volume flyout page.
- A standalone Volume Mixer window offering the same per-process controls.

## Lock-keys flyout

- Indicators for Caps Lock, Num Lock, Scroll Lock and Insert.
- Per-key enable toggles, a configurable stay duration and a bold-UI option.

## Now Playing flyout

- Shares one window with the media controls. Automatic track changes show Now
  Playing; playback activity brings back the controls. Seek alerts are opt-in.
- Two user-selectable styles: a "now playing" card or a compact "Now Playing:" pill.
- Sizes itself to the track text; configurable stay duration.

## Taskbar widget

- A compact now-playing widget docked next to the system tray.
- Dock to the left or right side, move between monitors, and nudge with an
  offset that can shift either direction. Each monitor's own taskbar is
  measured, so the widget sits flush with the tray on secondary displays too.
- On first run it picks the taskbar edge the shell leaves free — left for a
  center-aligned taskbar, right for a left-aligned one. Your own choice is kept
  afterwards.
- Center alignment, a pause overlay, and marquee scrolling for long titles.
- Backdrop-aware colors. The widgets read the taskbar pixels beside them and
  switch between light and dark text, so they stay readable over a
  transparent taskbar or a live wallpaper that changes color. The widget's
  own pixels are never sampled, so it still shows up in screenshots and
  recordings. Can be turned off.
- Scroll wheel / swipe to switch between multiple simultaneous media sources,
  with source indicator dots and a slide transition.
- Hidden automatically over fullscreen apps.
- Optional integrated playback controls.
- Compact, standard and large size presets for different taskbar space and
  readability needs.
- A keyboard shortcut center for global play/pause, next-track, mute, media
  flyout, individual media/peripheral widget visibility, and focus-mode actions.
- Optional "Pause all" button that pauses every playing source at once. With
  the optional browser extension installed, it also pauses media in every
  audible browser tab. With the follow-up option on, the same button becomes
  "Play all" whenever every source is paused, and resumes them.
- Optional browser extension that supplies a browser tab's website icon when
  its media session has no album art.
- With the extension, playback that is muted in the browser is shown and can
  be controlled too. Browsers give Windows no media session for it, so it
  would otherwise be invisible. It appears as one more switchable source.

### Discord voice controls (Pro)

- Click your own avatar or the channel to mute, deafen or leave the call.
- **Unmute microphone** requests unmute while keeping the current deafen state.
- **Undeafen myself** keeps the current microphone mute state.
- **Unmute & undeafen** clears both in one request. It is enabled only when both
  are on and voice controls are authorized.
- Other participants' menus offer local mute, not your self controls or server
  moderation. Discord-confirmed state is displayed; a warning appears if the
  client does not keep the requested mute/deafen combination.

## Peripheral battery

- Battery level for wireless peripherals, read over several transports:
  - **Bluetooth Classic** via the Hands-Free profile (headsets, mice, keyboards)
  - **Bluetooth LE** via the GATT Battery Service
  - **Google Fast Pair**, which reports each battery of a true-wireless set
    (left / right / case) and whether it is charging
  - **DualSense / DualSense Edge** controllers over raw HID
  - **Razer** wireless devices on their 2.4GHz dongle
  - **Logitech** HID++ devices (Unifying / Lightspeed / Bolt receivers)
  - **Jabra** headsets behind a Jabra Link USB adapter or on their own
    cable, via Jabra's GN protocol (name, level and charging state)
- Wired USB and 2.4 GHz devices are listed when their battery data is exposed
  through a supported HID interface.
- Device type (mouse / keyboard / headset / gamepad) is decoded from the
  Bluetooth Class of Device or the HID usage, not guessed from the name.
- Connect and disconnect are picked up immediately by device watchers rather
  than waiting for the next poll.
- User-defined peripheral names are used across the dashboard, widget and
  flyouts. Hidden devices are omitted from dashboard lists and alerts.

## Peripherals widget

- A compact taskbar widget with a battery ring per selected peripheral.
- Pick which devices appear; hover for the exact level, charging state and the
  per-component breakdown.
- Follows the now-playing widget's monitor, side and offset so the two line up.
- Widget layout: side by side, or a scrollable stack that shares one taskbar
  slot. In stack mode the scroll wheel pages between the media widget and
  separate 2.4 GHz, Bluetooth and wired peripheral pages. All pages share one
  frame sized to the largest widget, with content centered and slide-and-fade
  transitions between pages.
- Optional accent-coloured rings instead of green / amber / red.

## Peripheral flyout

- Announces peripherals as they connect, disconnect, or run low on battery.
- Several devices reported at once appear side by side in one flyout.
- Battery is shown as a bucket (Full / Good / Half / Low / Very low) alongside
  the exact percentage and a ring.
- Low battery warns once when crossing 20%, and again below 10% — it does not
  repeat on every poll, and re-arms only after charging back up.
- Per-event toggles (connect / disconnect / low battery / charging), its own
  position, monitor and duration.
- Charging events can use the dedicated charger flyout.
- Optional tray notification for a low battery, so it isn't missed if the
  flyout is not seen.

## Taskbar visualizer

- Real-time audio spectrum from WASAPI loopback capture with an FFT, mapped to
  log-spaced frequency bands.
- Selectable styles: **Bars**, **Radial**, **Waveform** and **Particles**
  (the particle burst is driven by a bass beat detector).
- Mirrored / centered bars option; colored by the current accent.

## Flyout stacking, animation & placement

- Multiple simultaneously visible flyouts stack above each other and re-flow
  smoothly when one disappears.
- Configurable animation speed and easing style.
- Focus mode suppresses automatic flyouts and hides taskbar widgets until it is
  turned off. Manual media flyout access remains available.
- Reduced motion shortens transitions and stops decorative animation. Its
  initial value follows the Windows animation preference.
- Six on-screen positions plus a "dock above the taskbar widget" option, a
  monitor selector, and clamping so above-widget flyouts stay on screen.

## Theming & accent

- Light / Dark / System theme, with theme-matched (dark) window title bars.
- Selectable accent color: default, match the Windows system accent, or a custom
  color.
- Optional accent tint derived from the current album art.

## Languages

- English, Spanish, Simplified Chinese, Japanese, German, French, Korean,
  Brazilian Portuguese, Hindi, Arabic and Indonesian.
- Follows the Windows display language by default. **Additional Settings →
  Language** (also offered in the first-run wizard) pins a language; the
  whole UI including the tray menu switches at once, no restart needed.

## App filtering

- Blacklist or whitelist mode to control which players may trigger flyouts,
  with a per-player allow check.

## Dashboard (settings)

- Sidebar navigation with scrollable pages and a settings search box.
- Backup and restore of all settings via export / import.
- A status banner names any Windows subsystem (audio, media sessions, lock
  keys, media keys) that did not answer, and the related settings are
  disabled. The tray icon tooltip shows the same summary.

## MediaFlyouts Pro (Microsoft Store build)

- The Store app is free. Five features are **Pro**: the audio visualizer, the
  per-app mixer (flyout expansion and the mixer window), peripheral battery
  (widget, flyout and low-battery notification), Now Playing styles, and the
  media widget options (transport controls, pause/play all, layout, pause
  overlay, title scrolling, adaptive colors).
- New users get a **15-day trial** of everything, anchored to the date the
  Store account acquired the app. When it ends the Pro features switch off
  silently; their toggles stay visible but greyed with a PRO badge, and the
  home page shows an upgrade card. Buying Pro restores every stored choice.
- Everyone who bought the app while it was paid keeps Pro for good.
- The installer and portable builds are not gated.

## Support page (donations)

- A **Support** page in the Dashboard. Donations are voluntary and unlock
  nothing; Microsoft is not the fundraiser or sponsor.
- Every build links to the donation web page.
- Installer and portable builds also show a UPI QR code and ID and the NEFT /
  IMPS bank details, each with a Copy button.

## System tray & single instance

- Tray icon with a dark, Fluent-style context menu (Settings, Show Media
  Flyout, Volume Mixer, Repository, Report a Bug, Open Config Folder, Restart,
  Quit), each with an icon. Restart saves an error report first, then
  relaunches the app; the new process waits for the old one to exit.
- Option to hide the tray icon and to choose the left-click behavior; the
  dashboard opens on double-click when single-click is set to show the flyout.
- Single-instance handling: a second launch exits after signaling the running
  instance, which only surfaces its dashboard if the tray icon is hidden.

## Onboarding & updates
- First-run onboarding wizard. Flyouts and the taskbar widget stay hidden, and
  the native volume OSD is left alone, until you finish it.
- Update checker with an optional automatic check and tray notification.
  Store installs prompt only when Microsoft Store reports the matching package
  update as available.

## System integration

- Launch on startup via the Windows `Run` registry key.
- Fullscreen / exclusive-app detection to suppress flyouts during full-screen
  games and apps.

## Windows APIs used

- **Media:** `GlobalSystemMediaTransportControlsSessionManager` (WinRT SMTC).
- **Volume:** Core Audio — `IMMDeviceEnumerator`, `IAudioEndpointVolume`,
  `IAudioSessionManager2`, `ISimpleAudioVolume`, `IMMNotificationClient`.
- **Keys:** low-level keyboard hook (`WH_KEYBOARD_LL`), `GetKeyState`.
- **Audio capture:** WASAPI loopback (`IAudioCaptureClient`) + a radix-2 FFT.
- **Title bars:** `DwmSetWindowAttribute` (dark frame).
- **Fullscreen detection:** `SHQueryUserNotificationState`.
- **Accent:** WinRT `UISettings` accent color.
- **Startup:** Windows `Run` registry key.
