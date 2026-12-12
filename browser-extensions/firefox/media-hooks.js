"use strict";

// Runs in the page's own script world. A page cannot be asked which media
// session handlers it registered, so this records them as they are set.
// MediaFlyouts calls them for next and previous when the browser publishes no
// system media session, which is the case while playback is muted.
(() => {
    const session = navigator.mediaSession;
    if(!session || typeof session.setActionHandler !== "function")
        return;

    const handlers = new Map();
    const setActionHandler = session.setActionHandler;
    const announce = () => {
        document.dispatchEvent(new CustomEvent("mediaflyouts-actions", { detail: [...handlers.keys()].join(",") }));
    };

    session.setActionHandler = function(action, handler) {
        const result = setActionHandler.call(this, action, handler);
        if(typeof handler === "function")
            handlers.set(String(action), handler);
        else
            handlers.delete(String(action));
        announce();
        return result;
    };

    // Setting metadata raises no event. Announce it so a track change is seen at once.
    const metadata = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(session), "metadata");
    if(metadata && metadata.get && metadata.set) {
        Object.defineProperty(session, "metadata", {
            configurable: true,
            enumerable: true,
            get() {
                return metadata.get.call(this);
            },
            set(value) {
                metadata.set.call(this, value);
                announce();
            }
        });
    }

    document.addEventListener("mediaflyouts-run", event => {
        const action = String(event.detail);
        const handler = handlers.get(action);
        if(!handler)
            return;
        try {
            handler({ action });
        } catch(error) {
            console.warn("MediaFlyouts could not run the page's media action", action, error);
        }
    });
    document.addEventListener("mediaflyouts-query", announce);
})();
