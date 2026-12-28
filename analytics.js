(() => {
    if (!["https://kingship.info", "https://www.kingship.info"].includes(location.origin)) return;
    if (navigator.doNotTrack === "1" || navigator.globalPrivacyControl) return;

    const tracker = document.createElement("script");
    tracker.src = "https://analytics.kingship.info/tracker.js";
    tracker.referrerPolicy = "no-referrer";
    document.head.append(tracker);

    document.querySelector(".enquiry-form").addEventListener("submit", () => {
        window.kingshipTrack?.("enquiry_attempt");
    });
})();
