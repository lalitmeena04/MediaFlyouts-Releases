"use strict";

// Reports the state of this frame's playing media element to the extension.
// Browsers publish no system media session for muted playback, so the
// background script forwards this state to MediaFlyouts while playback is silent.
(() => {
    const api = globalThis.browser || globalThis.chrome;
    const heartbeatMs = 15000;
    const mediaEvents = ["play", "playing", "pause", "ended", "volumechange", "seeked", "ratechange",
                         "durationchange", "emptied"];
    let media = null;
    let actions = "";
    let lastKey = "";
    let pending = false;
    let forcePending = false;
    let heartbeat = null;

    function isPlaying(element) {
        return !element.paused && !element.ended;
    }

    function isSilent(element) {
        return element.muted || element.volume === 0;
    }

    // Smallest image of at least 192 px, else the largest one offered.
    function artworkUrl(metadata) {
        let best = "";
        let bestSize = 0;
        for(const image of (metadata && metadata.artwork) || []) {
            const match = /(\d+)x(\d+)/.exec(String(image.sizes || ""));
            const size = match ? Math.max(Number(match[1]), Number(match[2])) : 0;
            const better = !best || (bestSize < 192 ? size > bestSize : size >= 192 && size < bestSize);
            if(image.src && better) {
                best = String(image.src);
                bestSize = size;
            }
        }
        return best;
    }

    function snapshot() {
        const metadata = navigator.mediaSession ? navigator.mediaSession.metadata : null;
        return {
            type: "mediaflyouts-media",
            playing: isPlaying(media),
            muted: isSilent(media),
            title: metadata ? String(metadata.title || "") : "",
            artist: metadata ? String(metadata.artist || "") : "",
            album: metadata ? String(metadata.album || "") : "",
            artwork: artworkUrl(metadata),
            position: Number.isFinite(media.currentTime) ? media.currentTime : 0,
            duration: Number.isFinite(media.duration) ? media.duration : 0,
            rate: media.playbackRate || 1,
            actions
        };
    }

    function send(message) {
        try {
            const result = api.runtime.sendMessage(message);
            if(result && result.catch)
                result.catch(() => {});
        } catch(error) {
            // The extension was reloaded or removed. This page keeps an orphaned script.
        }
    }

    function report(force) {
        if(!media)
            return;
        const state = snapshot();
        const key = JSON.stringify([state.playing, state.muted, state.title, state.artist, state.album,
                                    state.artwork, state.duration, state.rate, state.actions]);
        if(!force && key === lastKey)
            return;
        lastKey = key;
        send(state);
        // Position drifts and the background script can restart. Refresh while silent playback runs.
        const beat = state.playing && state.muted;
        if(beat && heartbeat === null) {
            heartbeat = setInterval(() => report(true), heartbeatMs);
        } else if(!beat && heartbeat !== null) {
            clearInterval(heartbeat);
            heartbeat = null;
        }
    }

    // Volume sliders raise many events. One report covers a burst.
    function schedule(force) {
        forcePending = forcePending || force;
        if(pending)
            return;
        pending = true;
        setTimeout(() => {
            const forced = forcePending;
            pending = false;
            forcePending = false;
            report(forced);
        }, 50);
    }

    function onMediaEvent(event) {
        const element = event.target;
        if(!(element instanceof HTMLMediaElement))
            return;
        if(element !== media) {
            // One element per frame: the one that plays.
            if(!isPlaying(element))
                return;
            media = element;
        }
        schedule(event.type === "seeked");
    }

    function runPageAction(action) {
        document.dispatchEvent(new CustomEvent("mediaflyouts-run", { detail: action }));
    }

    for(const name of mediaEvents)
        document.addEventListener(name, onMediaEvent, true);

    document.addEventListener("mediaflyouts-actions", event => {
        actions = String(event.detail || "");
        schedule(false);
    });
    document.dispatchEvent(new CustomEvent("mediaflyouts-query"));

    window.addEventListener("pagehide", () => {
        if(media)
            send({ type: "mediaflyouts-media", gone: true });
    });

    api.runtime.onMessage.addListener((message, sender, sendResponse) => {
        if(!message || !media)
            return;
        if(message.type === "mediaflyouts-report") {
            report(true);
            sendResponse(true);
            return;
        }
        if(message.type !== "mediaflyouts-command")
            return;
        switch(message.action) {
        case "play": {
            const started = media.play();
            if(started && started.catch)
                started.catch(() => {});
            break;
        }
        case "pause":
            media.pause();
            break;
        case "seek":
            if(Number.isFinite(message.position))
                media.currentTime = Math.max(0, message.position);
            break;
        case "next":
            runPageAction("nexttrack");
            break;
        case "previous":
            runPageAction("previoustrack");
            break;
        }
    });
})();
