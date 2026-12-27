
const kathyAudio = new Audio("maltigi.mp3");

const kathyImages = [
    "9C300379-5B14-4ADA-9F65-B73523FCFA82.jpg",
    "KATHY HAS BREACHED.PNG",
    "SKIBIDI CLOWN KATHY.gif",
    "bighead kathy.png",
    "bookworm kathy.png",
    "evil bookworm skin kathy.PNG",
    "ghostly kathy.PNG",
    "goodafternoonkathy.png",
    "kathy ark survival evolved.png",
    "kathy backound.png",
    "kathy boss.png",
    "kathy cardboard cutout.png",
    "kathy emote.PNG",
    "kathy final form 2 (2).png",
    "kathy final form 2 ..png",
    "kathy final form 2.2.png",
    "kathy final form 2.png",
    "kathy final form.PNG",
    "kathy freaky couch.png",
    "kathy freakymoto (2).png",
    "kathy freakymoto.png",
    "kathy youtube thumbnail.png",
    "kathybodypillow.PNG",
    "kathykumshot.png",
    "kathyreraction.PNG",
    "kathyshiony (1).gif",
    "kathyshiony.gif",
    "kathyshirt .png",
    "kathyshirt png.png",
    "kathyshirtnoback.png",
    "kathysquished.jpg",
    "skibidi kathy.png",
    "the 3rd secret kathy.jpg",
    "weir kathy bald - Copy.png",
    "weir kathy bald.png"
];

const kathyVideos = [
    "emo_kathy_song.mp4",
    "kathyseashantyvideo (1).mp4",
    "kathyseashantyvideo.mp4",
    "kathyshiony (2).mp4",
    "kathyshiony.mp4",
    "kathyshirtnoback (2).mp4",
    "kathyshirtnoback.mp4",
    "kathysquirtybutton (2).mp4",
    "kathysquirtybutton.mp4",
    "kathysquishybutton (2).mp4",
    "kathysquishybutton (3).mp4",
    "kathysquishybutton (4).mp4",
    "kathysquishybutton.mp4",
    "skibidi kathy (2).mp4",
    "skibidi kathy xbox music (2).mp4",
    "skibidi kathy xbox music.mp4",
    "skibidi kathy.mp4",
    "thats a little version of kathy alan.mp4"
];

const kathyMedia = [
    ...kathyImages.map((file) => ({ type: "image", file })),
    ...kathyVideos.map((file) => ({ type: "video", file }))
];

const kathyEffects = [
    "normal",
    "dvd",
    "dance",
    "tinySwarm",
    "scamper",
    "rgb",
    "fling",
    "peek",
    "spinZoom",
    "quake",
    "rain",
    "ghost",
    "wide",
    "orbit"
];

let lastKathyIndex = -1;
let lastEffectIndex = -1;
let activeQuakeCount = 0;
let topZIndex = 20;

function pickRandomKathyMedia() {
    let index;
    do {
        index = Math.floor(Math.random() * kathyMedia.length);
    } while (index === lastKathyIndex && kathyMedia.length > 1);
    lastKathyIndex = index;
    const item = kathyMedia[index];
    return {
        type: item.type,
        src: `Kathy/${encodeURIComponent(item.file)}`
    };
}

function pickRandomKathyEffect() {
    let index;
    do {
        index = Math.floor(Math.random() * kathyEffects.length);
    } while (index === lastEffectIndex && kathyEffects.length > 1);
    lastEffectIndex = index;
    return kathyEffects[index];
}

function createKathySprite(effectsLayer, src, className) {
    const img = document.createElement("img");
    img.src = src;
    img.alt = "";
    img.draggable = false;
    img.className = className ? `kathy-sprite ${className}` : "kathy-sprite";
    effectsLayer.appendChild(img);
    return img;
}

function spawnKathyVideo(videosLayer, src) {
    const card = document.createElement("div");
    card.className = "kathy-video-card";

    const cardWidth = Math.min(300, Math.floor(window.innerWidth * 0.85));
    const estimatedHeight = Math.min(260, Math.floor(window.innerHeight * 0.55));
    const margin = 16;
    const maxX = Math.max(margin, window.innerWidth - cardWidth - margin);
    const maxY = Math.max(margin, window.innerHeight - estimatedHeight - margin);
    const left = margin + Math.random() * Math.max(0, maxX - margin);
    const top = margin + Math.random() * Math.max(0, maxY - margin);
    const tilt = ((Math.random() - 0.5) * 8).toFixed(1);

    card.style.left = `${left.toFixed(0)}px`;
    card.style.top = `${top.toFixed(0)}px`;
    card.style.setProperty("--tilt", `${tilt}deg`);
    card.style.zIndex = String(++topZIndex);

    const video = document.createElement("video");
    video.src = src;
    video.controls = true;
    video.playsInline = true;

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "kathy-video-close";
    closeBtn.setAttribute("aria-label", "Close video");
    closeBtn.textContent = "×";

    let removed = false;
    const removeCard = () => {
        if (removed) return;
        removed = true;
        video.pause();
        video.removeAttribute("src");
        video.load();
        card.remove();
    };

    closeBtn.addEventListener("click", removeCard);
    card.addEventListener("pointerdown", () => {
        card.style.zIndex = String(++topZIndex);
    });
    video.addEventListener("ended", removeCard);

    card.appendChild(closeBtn);
    card.appendChild(video);
    videosLayer.appendChild(card);

    video.play().catch((err) => {
        console.warn("Could not play video:", src, err);
    });
}

function runWhenSpriteReady(img, callback) {
    let done = false;
    const finish = () => {
        if (done) return;
        done = true;
        img.onload = null;
        callback();
    };

    img.onload = finish;
    if (img.complete && img.naturalWidth > 0) {
        finish();
    }
}

function runCssEffect(effectsLayer, src, className, options = {}) {
    const img = createKathySprite(effectsLayer, src, className);
    if (options.left) img.style.left = options.left;
    if (options.top) img.style.top = options.top;
    if (options.bottom) img.style.bottom = options.bottom;

    img.addEventListener("animationend", (e) => {
        // Ignore the infinite RGB loop animationend (and only remove on the movement animation)
        if (e.animationName === "kathyRgb") return;
        img.remove();
        if (options.onDone) options.onDone();
    });
    return img;
}

function runDvdEffect(effectsLayer, src) {
    const img = createKathySprite(effectsLayer, src, "dvd");

    runWhenSpriteReady(img, () => {
        const rect = img.getBoundingClientRect();
        const width = rect.width || 220;
        const height = rect.height || 220;

        let x = Math.random() * Math.max(0, window.innerWidth - width);
        let y = Math.random() * Math.max(0, window.innerHeight - height);
        let vx = (Math.random() < 0.5 ? -1 : 1) * (250 + Math.random() * 80);
        let vy = (Math.random() < 0.5 ? -1 : 1) * (210 + Math.random() * 80);
        let lastTime = performance.now();
        let active = true;
        let rafId = null;

        const pickTint = () => {
            const hue = Math.floor(Math.random() * 360);
            img.style.filter = `saturate(2.2) hue-rotate(${hue}deg) drop-shadow(0 0 12px hsla(${hue}, 100%, 60%, 0.8))`;
        };

        img.style.transform = `translate3d(${x}px, ${y}px, 0)`;

        const step = (now) => {
            if (!active) return;
            const dt = Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;

            const currentRect = img.getBoundingClientRect();
            const maxX = Math.max(0, window.innerWidth - (currentRect.width || width));
            const maxY = Math.max(0, window.innerHeight - (currentRect.height || height));

            x += vx * dt;
            y += vy * dt;

            let bounced = false;
            if (x <= 0) {
                x = 0;
                vx = Math.abs(vx);
                bounced = true;
            } else if (x >= maxX) {
                x = maxX;
                vx = -Math.abs(vx);
                bounced = true;
            }

            if (y <= 0) {
                y = 0;
                vy = Math.abs(vy);
                bounced = true;
            } else if (y >= maxY) {
                y = maxY;
                vy = -Math.abs(vy);
                bounced = true;
            }

            if (bounced) pickTint();

            img.style.transform = `translate3d(${x}px, ${y}px, 0)`;
            rafId = requestAnimationFrame(step);
        };

        rafId = requestAnimationFrame(step);

        setTimeout(() => {
            active = false;
            if (rafId !== null) cancelAnimationFrame(rafId);
            img.remove();
        }, 7000);
    });
}

function runTinySwarmEffect(effectsLayer, src) {
    const group = document.createElement("div");
    effectsLayer.appendChild(group);

    const count = 14;
    let maxEndMs = 0;

    for (let i = 0; i < count; i++) {
        const img = document.createElement("img");
        img.src = src;
        img.alt = "";
        img.className = "tiny-kathy";
        img.draggable = false;

        const size = 55 + Math.random() * 45;
        const leftPercent = 4 + Math.random() * 88;
        const jumpPx = -(130 + Math.random() * 230);
        const driftPx = (Math.random() - 0.5) * 140;
        const spinDeg = (Math.random() < 0.5 ? -1 : 1) * (10 + Math.random() * 20);
        const durMs = 1100 + Math.random() * 700;
        const delayMs = Math.random() * 650;

        img.style.width = `${size.toFixed(0)}px`;
        img.style.left = `${leftPercent.toFixed(1)}vw`;
        img.style.setProperty("--jump", `${jumpPx.toFixed(0)}px`);
        img.style.setProperty("--drift", `${driftPx.toFixed(0)}px`);
        img.style.setProperty("--spin", `${spinDeg.toFixed(0)}deg`);
        img.style.setProperty("--dur", `${(durMs / 1000).toFixed(2)}s`);
        img.style.setProperty("--delay", `${(delayMs / 1000).toFixed(2)}s`);

        maxEndMs = Math.max(maxEndMs, durMs + delayMs);
        group.appendChild(img);
    }

    setTimeout(() => {
        group.remove();
    }, maxEndMs + 150);
}

function runFlingEffect(effectsLayer, src) {
    const img = createKathySprite(effectsLayer, src, "fling");
    img.style.zIndex = String(++topZIndex);

    runWhenSpriteReady(img, () => {
        const rect = img.getBoundingClientRect();
        const initW = rect.width || 220;
        const initH = rect.height || 220;

        let x = Math.max(0, (window.innerWidth - initW) / 2 + (Math.random() - 0.5) * 220);
        let y = Math.max(0, window.innerHeight - initH - 40 - Math.random() * 140);
        let vx = 0;
        let vy = 0;
        let angle = 0;
        let angularVelocity = 0;
        let dragging = false;
        let activePointerId = null;
        let offsetX = 0;
        let offsetY = 0;
        let samples = [];
        let lastTime = performance.now();

        const render = () => {
            img.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${angle}deg)`;
        };

        const getBounds = () => {
            const currentRect = img.getBoundingClientRect();
            const w = img.offsetWidth || currentRect.width || initW;
            const h = img.offsetHeight || currentRect.height || initH;
            return {
                maxX: Math.max(0, window.innerWidth - w),
                maxY: Math.max(0, window.innerHeight - h)
            };
        };

        const clampPos = () => {
            const { maxX, maxY } = getBounds();
            x = Math.min(Math.max(0, x), maxX);
            y = Math.min(Math.max(0, y), maxY);
        };

        const onPointerDown = (e) => {
            e.preventDefault();
            dragging = true;
            activePointerId = e.pointerId;
            img.style.zIndex = String(++topZIndex);
            img.classList.add("dragging");
            if (img.setPointerCapture) {
                try {
                    img.setPointerCapture(e.pointerId);
                } catch (_) {
                    // Ignore if pointer capture isn't available
                }
            }
            offsetX = e.clientX - x;
            offsetY = e.clientY - y;
            vx = 0;
            vy = 0;
            angularVelocity = 0;
            samples = [{ t: performance.now(), x: e.clientX, y: e.clientY }];
        };

        const onPointerMove = (e) => {
            if (!dragging || e.pointerId !== activePointerId) return;
            x = e.clientX - offsetX;
            y = e.clientY - offsetY;
            clampPos();
            render();

            const now = performance.now();
            samples.push({ t: now, x: e.clientX, y: e.clientY });
            while (samples.length > 2 && now - samples[0].t > 120) {
                samples.shift();
            }
        };

        const endDrag = (e) => {
            if (!dragging || (activePointerId !== null && e.pointerId !== activePointerId)) return;
            dragging = false;
            img.classList.remove("dragging");

            const now = performance.now();
            samples.push({ t: now, x: e.clientX, y: e.clientY });
            while (samples.length > 2 && now - samples[0].t > 120) {
                samples.shift();
            }

            if (samples.length >= 2) {
                const first = samples[0];
                const last = samples[samples.length - 1];
                const dtSec = (last.t - first.t) / 1000;
                if (dtSec > 0.005) {
                    const maxSpeed = 2600;
                    vx = Math.max(-maxSpeed, Math.min(maxSpeed, (last.x - first.x) / dtSec));
                    vy = Math.max(-maxSpeed, Math.min(maxSpeed, (last.y - first.y) / dtSec));
                    angularVelocity = vx * 0.12;
                }
            }
            activePointerId = null;
        };

        img.addEventListener("pointerdown", onPointerDown);
        window.addEventListener("pointermove", onPointerMove);
        window.addEventListener("pointerup", endDrag);
        window.addEventListener("pointercancel", endDrag);

        clampPos();
        render();

        const step = (now) => {
            if (!img.isConnected) {
                window.removeEventListener("pointermove", onPointerMove);
                window.removeEventListener("pointerup", endDrag);
                window.removeEventListener("pointercancel", endDrag);
                return;
            }
            const dt = Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;

            if (!dragging) {
                const { maxX, maxY } = getBounds();
                x += vx * dt;
                y += vy * dt;

                if (x <= 0) {
                    x = 0;
                    vx = Math.abs(vx) * 0.85;
                    angularVelocity = vy * 0.08;
                } else if (x >= maxX) {
                    x = maxX;
                    vx = -Math.abs(vx) * 0.85;
                    angularVelocity = -vy * 0.08;
                }

                if (y <= 0) {
                    y = 0;
                    vy = Math.abs(vy) * 0.85;
                    angularVelocity = -vx * 0.08;
                } else if (y >= maxY) {
                    y = maxY;
                    vy = -Math.abs(vy) * 0.85;
                    angularVelocity = vx * 0.08;
                }

                const drag = Math.pow(0.32, dt);
                vx *= drag;
                vy *= drag;
                angularVelocity *= Math.pow(0.28, dt);

                if (Math.abs(vx) < 2) vx = 0;
                if (Math.abs(vy) < 2) vy = 0;
                if (Math.abs(angularVelocity) < 0.5) angularVelocity = 0;

                angle += angularVelocity * dt;
                render();
            }

            requestAnimationFrame(step);
        };

        requestAnimationFrame(step);
    });
}

let kathyCount = 0;
try {
    const savedCount = parseInt(localStorage.getItem("kathyClickCount"), 10);
    if (!Number.isNaN(savedCount) && savedCount >= 0) {
        kathyCount = savedCount;
    }
} catch (_) {
    // Ignore storage errors (e.g. restricted file:// contexts)
}

function updateKathyCounterUI(shouldBump) {
    const countEl = document.getElementById("kathy-count");
    const counterEl = document.getElementById("kathy-counter");
    if (countEl) {
        countEl.textContent = kathyCount;
    }
    if (shouldBump && counterEl) {
        counterEl.classList.remove("bump");
        void counterEl.offsetWidth;
        counterEl.classList.add("bump");
    }
}

document.addEventListener("DOMContentLoaded", () => {
    updateKathyCounterUI(false);
});

function runRainEffect(effectsLayer, src) {
    const group = document.createElement("div");
    effectsLayer.appendChild(group);

    const count = 20;
    let maxEndMs = 0;

    for (let i = 0; i < count; i++) {
        const img = document.createElement("img");
        img.src = src;
        img.alt = "";
        img.className = "rain-kathy";
        img.draggable = false;

        const size = 50 + Math.random() * 75;
        const leftPercent = Math.random() * 94;
        const spinDeg = (Math.random() < 0.5 ? -1 : 1) * (180 + Math.random() * 540);
        const durMs = 1700 + Math.random() * 1400;
        const delayMs = Math.random() * 1200;

        img.style.width = `${size.toFixed(0)}px`;
        img.style.left = `${leftPercent.toFixed(1)}vw`;
        img.style.setProperty("--spin", `${spinDeg.toFixed(0)}deg`);
        img.style.setProperty("--dur", `${(durMs / 1000).toFixed(2)}s`);
        img.style.setProperty("--delay", `${(delayMs / 1000).toFixed(2)}s`);

        maxEndMs = Math.max(maxEndMs, durMs + delayMs);
        group.appendChild(img);
    }

    setTimeout(() => {
        group.remove();
    }, maxEndMs + 150);
}

function runQuakeEffect(effectsLayer, src) {
    activeQuakeCount += 1;
    document.body.classList.add("kathy-quake");
    runCssEffect(effectsLayer, src, "quake", {
        left: `${(20 + Math.random() * 60).toFixed(1)}vw`,
        onDone: () => {
            activeQuakeCount = Math.max(0, activeQuakeCount - 1);
            if (activeQuakeCount === 0) {
                document.body.classList.remove("kathy-quake");
            }
        }
    });
}

function sayHello() {
    kathyCount += 1;
    try {
        localStorage.setItem("kathyClickCount", String(kathyCount));
    } catch (_) {
        // Ignore storage errors
    }
    updateKathyCounterUI(true);

    const videosLayer = document.getElementById("kathy-videos");
    const effectsLayer = document.getElementById("kathy-effects");
    const media = pickRandomKathyMedia();

    if (media.type === "video") {
        spawnKathyVideo(videosLayer, media.src);
        return;
    }

    kathyAudio.currentTime = 0;
    kathyAudio.play().catch((err) => {
        console.warn("Could not play maltigi.mp3:", err);
    });

    const effect = pickRandomKathyEffect();
    const randomLeft = `${(18 + Math.random() * 64).toFixed(1)}vw`;

    switch (effect) {
        case "dvd":
            runDvdEffect(effectsLayer, media.src);
            break;
        case "dance":
            runCssEffect(effectsLayer, media.src, "dance", { left: randomLeft });
            break;
        case "tinySwarm":
            runTinySwarmEffect(effectsLayer, media.src);
            break;
        case "scamper":
            runCssEffect(
                effectsLayer,
                media.src,
                Math.random() < 0.5 ? "scamper-right" : "scamper-left",
                { bottom: `${(Math.random() * 28).toFixed(0)}vh` }
            );
            break;
        case "rgb":
            runCssEffect(effectsLayer, media.src, "rgb", { left: randomLeft });
            break;
        case "fling":
            runFlingEffect(effectsLayer, media.src);
            break;
        case "peek":
            runCssEffect(
                effectsLayer,
                media.src,
                Math.random() < 0.5 ? "peek-left" : "peek-right",
                { top: `${(15 + Math.random() * 55).toFixed(0)}%` }
            );
            break;
        case "spinZoom":
            runCssEffect(effectsLayer, media.src, "spin-zoom");
            break;
        case "quake":
            runQuakeEffect(effectsLayer, media.src);
            break;
        case "rain":
            runRainEffect(effectsLayer, media.src);
            break;
        case "ghost":
            runCssEffect(effectsLayer, media.src, "ghost", { left: randomLeft });
            break;
        case "wide":
            runCssEffect(effectsLayer, media.src, "wide", { left: randomLeft });
            break;
        case "orbit":
            runCssEffect(effectsLayer, media.src, "orbit");
            break;
        default:
            runCssEffect(effectsLayer, media.src, "animate", { left: randomLeft });
            break;
    }
}

document.addEventListener("keydown", (e) => {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key.toLowerCase() !== "k") return;

    const target = e.target;
    if (
        target &&
        (target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.tagName === "SELECT" ||
            target.isContentEditable)
    ) {
        return;
    }

    const kathyButton = document.getElementById("kathy-button");
    if (kathyButton) {
        kathyButton.classList.add("pressed");
        setTimeout(() => kathyButton.classList.remove("pressed"), 120);
    }

    sayHello();
});

