"use strict";

const browserApi = globalThis.browser || globalThis.chrome;
const hostName = "com.mediaflyouts.browser_artwork";
const maxIconBytes = 80 * 1024;
const maxArtworkBytes = 2 * 1024 * 1024;
const artworkSize = 256;
// App versions before the muted-playback fallback reject messages above 128 KiB.
const maxMessageChars = 120000;
async function detectBrowser() {
    if(/Firefox\//.test(navigator.userAgent))
        return "firefox";
    if(/Edg\//.test(navigator.userAgent))
        return "msedge";
    if(navigator.brave && await navigator.brave.isBrave())
        return "brave";
    return "chrome";
}
const browserName = detectBrowser();
let port = null;
let generation = 0;
const imageCache = new Map();
let lastAudibleTabId = null;
// The frame whose playback is silent: muted in the page or in a muted tab.
// The browser publishes no system media session for it, so MediaFlyouts gets it from here.
let silentMedia = null;

function connectHost() {
    if(port)
        return;
    try {
        const connection = browserApi.runtime.connectNative(hostName);
        port = connection;
        connection.onMessage.addListener(message => {
            if(message && message.command === "pauseAudibleTabs")
                void pauseAudibleTabs();
            else if(message && message.command === "media")
                void runMediaCommand(message);
        });
        connection.onDisconnect.addListener(() => {
            if(port === connection)
                port = null;
        });
    } catch(error) {
        console.warn("MediaFlyouts native host is unavailable", error);
    }
}

async function pauseAudibleTabs() {
    try {
        const tabs = await browserApi.tabs.query({ audible: true });
        await Promise.all(tabs.filter(tab => Number.isInteger(tab.id)).map(async tab => {
            try {
                await browserApi.scripting.executeScript({
                    target: { tabId: tab.id, allFrames: true },
                    func: () => {
                        document.querySelectorAll("audio, video").forEach(media => media.pause());
                    }
                });
            } catch(error) {
                console.warn("MediaFlyouts could not pause media in a browser tab", error);
            }
        }));
    } catch(error) {
        console.warn("MediaFlyouts could not find audible browser tabs to pause", error);
    }
}

function cacheImage(key, data) {
    imageCache.delete(key);
    imageCache.set(key, data);
    while(imageCache.size > 4)
        imageCache.delete(imageCache.keys().next().value);
    return data;
}

function getSiteHost(tab) {
    if(!tab || typeof tab.url !== "string")
        return "";
    try {
        const url = new URL(tab.url);
        if(url.protocol !== "http:" && url.protocol !== "https:")
            return "";
        return url.hostname.replace(/^www\./i, "").slice(0, 253);
    } catch(error) {
        console.warn("MediaFlyouts could not read the browser tab host", error);
        return "";
    }
}

function toBase64(bytes) {
    let binary = "";
    for(let offset = 0; offset < bytes.length; offset += 8192)
        binary += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
    return btoa(binary);
}

// Null when the download fails or exceeds the limit.
async function fetchBytes(url, limit) {
    const response = await fetch(url, { credentials: "omit", redirect: "error", signal: AbortSignal.timeout(5000) });
    if(!response.ok || !response.body)
        return null;
    const reader = response.body.getReader();
    const chunks = [];
    let total = 0;
    while(true) {
        const result = await reader.read();
        if(result.done)
            break;
        total += result.value.length;
        if(total > limit) {
            await reader.cancel();
            return null;
        }
        chunks.push(result.value);
    }
    const bytes = new Uint8Array(total);
    let offset = 0;
    for(const chunk of chunks) {
        bytes.set(chunk, offset);
        offset += chunk.length;
    }
    return bytes;
}

async function loadIcon(url) {
    if(!url || !/^(https?:|data:)/i.test(url))
        return "";
    if(imageCache.has(url))
        return imageCache.get(url);
    try {
        const bytes = await fetchBytes(url, maxIconBytes);
        return bytes ? cacheImage(url, toBase64(bytes)) : "";
    } catch(error) {
        console.warn("MediaFlyouts could not read the tab icon", error);
        return "";
    }
}

// Sites offer cover art in any size. Scale it down so the message stays small
// and inside the app's image size limit.
async function loadArtwork(url) {
    if(!url || !/^https?:/i.test(url))
        return "";
    const key = "artwork:" + url;
    if(imageCache.has(key))
        return imageCache.get(key);
    try {
        const bytes = await fetchBytes(url, maxArtworkBytes);
        if(!bytes)
            return "";
        const bitmap = await createImageBitmap(new Blob([bytes]));
        const scale = Math.min(1, artworkSize / Math.max(bitmap.width, bitmap.height));
        const canvas = new OffscreenCanvas(Math.max(1, Math.round(bitmap.width * scale)),
                                           Math.max(1, Math.round(bitmap.height * scale)));
        canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
        bitmap.close();
        const encoded = await canvas.convertToBlob({ type: "image/jpeg", quality: 0.85 });
        return cacheImage(key, toBase64(new Uint8Array(await encoded.arrayBuffer())));
    } catch(error) {
        console.warn("MediaFlyouts could not read the media artwork", error);
        return "";
    }
}

function sameFrame(tabId, frameId) {
    return silentMedia !== null && silentMedia.tabId === tabId && silentMedia.frameId === frameId;
}

// A probe reported its frame's media state.
function noteMedia(message, sender) {
    const tabId = sender.tab.id;
    const frameId = sender.frameId || 0;
    const mine = sameFrame(tabId, frameId);
    const silent = Boolean(message.muted) || Boolean(sender.tab.mutedInfo && sender.tab.mutedInfo.muted);
    if(message.gone || (message.playing && !silent)) {
        // Audible playback gets a system media session from the browser itself.
        if(!mine)
            return;
        silentMedia = null;
    } else if(message.playing || mine) {
        // Paused silent media stays, so it can be resumed from MediaFlyouts.
        silentMedia = { tabId, frameId, tabTitle: sender.tab.title || "", state: message, seenAt: Date.now() };
    } else {
        return;
    }
    updateArtwork();
}

function finite(value, fallback = 0) {
    const number = Number(value);
    return Number.isFinite(number) && number >= 0 ? number : fallback;
}

async function describeMedia() {
    const source = silentMedia;
    if(!source)
        return null;
    const state = source.state;
    const actions = String(state.actions || "").split(",");
    return {
        playing: Boolean(state.playing),
        title: String(state.title || source.tabTitle).slice(0, 2048),
        artist: String(state.artist || "").slice(0, 1024),
        album: String(state.album || "").slice(0, 1024),
        position: finite(state.position),
        duration: finite(state.duration),
        rate: finite(state.rate, 1) || 1,
        sampledAt: source.seenAt,
        canNext: actions.includes("nexttrack"),
        canPrevious: actions.includes("previoustrack"),
        art: await loadArtwork(state.artwork)
    };
}

// Asks the frame to report again. Drops it when it no longer answers.
async function checkSilentMedia() {
    const source = silentMedia;
    if(!source)
        return;
    let alive = false;
    try {
        alive = Boolean(await browserApi.tabs.sendMessage(source.tabId, { type: "mediaflyouts-report" },
                                                         { frameId: source.frameId }));
    } catch(error) {
        // The document is gone.
    }
    if(!alive && silentMedia === source) {
        silentMedia = null;
        updateArtwork();
    }
}

async function runMediaCommand(message) {
    const source = silentMedia;
    const action = String(message.action || "");
    if(!source || !["play", "pause", "next", "previous", "seek"].includes(action))
        return;
    try {
        await browserApi.tabs.sendMessage(source.tabId,
                                          { type: "mediaflyouts-command", action, position: finite(message.position) },
                                          { frameId: source.frameId });
    } catch(error) {
        console.warn("MediaFlyouts could not control the muted media", error);
    }
}

async function updateArtwork() {
    const request = ++generation;
    try {
        const tabs = await browserApi.tabs.query({ audible: true });
        if(request !== generation)
            return;
        let tab = null;
        if(tabs.length === 1) {
            tab = tabs[0];
            lastAudibleTabId = tab.id;
        } else if(tabs.length === 0) {
            if(lastAudibleTabId !== null) {
                try {
                    tab = await browserApi.tabs.get(lastAudibleTabId);
                } catch(error) {
                    lastAudibleTabId = null;
                }
            }
            if(!tab) {
                const activeTabs = await browserApi.tabs.query({ active: true, lastFocusedWindow: true });
                if(activeTabs.length === 1)
                    tab = activeTabs[0];
            }
        } else {
            lastAudibleTabId = null;
        }
        const icon = tab ? await loadIcon(tab.favIconUrl) : "";
        const media = await describeMedia();
        const browser = await browserName;
        if(request !== generation)
            return;
        connectHost();
        if(port) {
            const message = { browser, title: tab ? (tab.title || "").slice(0, 2048) : "",
                              siteHost: getSiteHost(tab), audibleCount: tabs.length, icon };
            if(media) {
                message.media = media;
                if(JSON.stringify(message).length > maxMessageChars)
                    media.art = "";
            }
            port.postMessage(message);
        }
    } catch(error) {
        console.warn("MediaFlyouts could not update browser artwork", error);
    }
}

browserApi.runtime.onMessage.addListener((message, sender) => {
    if(message && message.type === "mediaflyouts-media" && sender && sender.tab)
        noteMedia(message, sender);
});
browserApi.tabs.onUpdated.addListener((tabId, changeInfo) => {
    if(changeInfo && changeInfo.mutedInfo) {
        // Tab mute changes whether playback is silent. Every frame reports again.
        browserApi.tabs.sendMessage(tabId, { type: "mediaflyouts-report" }).catch(() => {});
    } else if(silentMedia && silentMedia.tabId === tabId) {
        void checkSilentMedia();
    }
    updateArtwork();
});
browserApi.tabs.onRemoved.addListener(tabId => {
    if(tabId === lastAudibleTabId)
        lastAudibleTabId = null;
    if(silentMedia && silentMedia.tabId === tabId)
        silentMedia = null;
    updateArtwork();
});
browserApi.tabs.onCreated.addListener(updateArtwork);
browserApi.tabs.onActivated.addListener(updateArtwork);
browserApi.alarms.onAlarm.addListener(alarm => {
    if(alarm.name !== "mediaflyouts-refresh")
        return;
    void checkSilentMedia();
    updateArtwork();
});
browserApi.alarms.create("mediaflyouts-refresh", { periodInMinutes: 0.5 });
updateArtwork();