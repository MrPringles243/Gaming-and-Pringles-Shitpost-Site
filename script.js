
const kathyAudio = new Audio("maltigi.mp3");

// Every kathy file and how many clicks on the kathy button it takes to unlock it.
// unlock: 0 means it is available right away. Change a number to make that kathy
// unlock sooner or later, or delete its line to take it off the site.
const kathyFiles = [
    { type: "image", file: "9C300379-5B14-4ADA-9F65-B73523FCFA82.jpg", unlock: 0 },
    { type: "video", file: "emo_kathy_song.mp4", unlock: 0 },
    { type: "image", file: "KATHY HAS BREACHED.PNG", unlock: 0 },
    { type: "video", file: "kathyseashantyvideo (1).mp4", unlock: 0 },
    { type: "image", file: "SKIBIDI CLOWN KATHY.gif", unlock: 0 },
    { type: "video", file: "kathyseashantyvideo.mp4", unlock: 0 },
    { type: "image", file: "bighead kathy.png", unlock: 0 },
    { type: "image", file: "bookworm kathy.png", unlock: 0 },
    { type: "video", file: "kathyshiony.mp4", unlock: 0 },
    { type: "image", file: "evil bookworm skin kathy.PNG", unlock: 0 },
    { type: "video", file: "kathyshirtnoback (2).mp4", unlock: 0 },
    { type: "image", file: "ghostly kathy.PNG", unlock: 0 },
    { type: "video", file: "kathyshirtnoback.mp4", unlock: 0 },
    { type: "image", file: "goodafternoonkathy.png", unlock: 0 },
    { type: "video", file: "kathysquirtybutton.mp4", unlock: 5 },
    { type: "image", file: "kathy ark survival evolved.png", unlock: 10 },
    { type: "image", file: "kathy backound.png", unlock: 15 },
    { type: "video", file: "kathysquishybutton.mp4", unlock: 20 },
    { type: "image", file: "kathy boss.png", unlock: 25 },
    { type: "image", file: "kathy cardboard cutout.png", unlock: 30 },
    { type: "image", file: "kathy emote.PNG", unlock: 35 },
    { type: "video", file: "skibidi kathy xbox music.mp4", unlock: 40 },
    { type: "video", file: "skibidi kathy.mp4", unlock: 45 },
    { type: "video", file: "thats a little version of kathy alan.mp4", unlock: 50 },
    { type: "image", file: "kathy final form 2.2.png", unlock: 55 },
    { type: "image", file: "kathy final form 2.png", unlock: 60 },
    { type: "image", file: "kathy final form.PNG", unlock: 65 },
    { type: "image", file: "kathy freaky couch.png", unlock: 70 },
    { type: "image", file: "kathy freakymoto (2).png", unlock: 75 },
    { type: "image", file: "kathy freakymoto.png", unlock: 75 },
    { type: "image", file: "kathy youtube thumbnail.png", unlock: 80 },
    { type: "image", file: "kathybodypillow.PNG", unlock: 85 },
    { type: "image", file: "kathykumshot.png", unlock: 90 },
    { type: "image", file: "kathyreraction.PNG", unlock: 95 },
    { type: "image", file: "kathyshirt .png", unlock: 100 },
    { type: "image", file: "kathyshirt png.png", unlock: 105 },
    { type: "image", file: "kathyshirtnoback.png", unlock: 110 },
    { type: "image", file: "kathysquished.jpg", unlock: 0 },
    { type: "image", file: "maltigi.png", unlock: 115 },
    { type: "image", file: "shutterstocksnail.png", unlock: 120 },
    { type: "image", file: "skibidi kathy.png", unlock: 125 },
    { type: "image", file: "the 3rd secret kathy.jpg", unlock: 135 },
    { type: "image", file: "weir kathy bald - Copy.png", unlock: 140 },
    { type: "image", file: "weir kathy bald.png", unlock: 140 },
    { type: "image", file: "0C5apture.PNG", unlock: 150 },
    { type: "video", file: "0e9395c672be4667a6553404fc45dc8a.mov", unlock: 155 },
    { type: "image", file: "1070087967294631976-d911cd4b-17ad-4559-8acc-df516a5e3eee-336768.5.png", unlock: 165 },
    { type: "video", file: "1723150688129.mp4", unlock: 175 },
    { type: "video", file: "1c12de01d8c54fb094c47171373a3d56.mov", unlock: 180 },
    { type: "image", file: "1TI2C_GFeA87PHAeRoiK3A_r.png", unlock: 190 },
    { type: "video", file: "4nQOUUzDoS.mp4", unlock: 200 },
    { type: "image", file: "5000.jpg", unlock: 205 },
    { type: "video", file: "7RlbaioOVt.mp4", unlock: 215 },
    { type: "video", file: "8650738c167b486abfee4678fada7ae6.mov", unlock: 225 },
    { type: "video", file: "9c9b186006924ec98500e2f65c43e5aa.mov", unlock: 235 },
    { type: "image", file: "areyouascammer.png", unlock: 245 },
    { type: "video", file: "asmongold_reacts_to_9-11.mp4", unlock: 255 },
    { type: "image", file: "baldykathy.png", unlock: 265 },
    { type: "image", file: "baldykathy2.png", unlock: 270 },
    { type: "image", file: "banner.png", unlock: 280 },
    { type: "image", file: "blahj.PNG", unlock: 290 },
    { type: "image", file: "brrrskibididomdomdomd.png", unlock: 300 },
    { type: "image", file: "candie_shock.PNG", unlock: 310 },
    { type: "video", file: "candiecore.mp4", unlock: 320 },
    { type: "video", file: "canigetthecupcakeflavoredpoptart.mp4", unlock: 335 },
    { type: "video", file: "cathycore.mp4", unlock: 345 },
    { type: "image", file: "cumming_or_drumming.PNG", unlock: 355 },
    { type: "video", file: "cupcake_flavored_poptarts.mp4", unlock: 335 },
    { type: "video", file: "dance.mp4", unlock: 365 },
    { type: "image", file: "daniel.png", unlock: 375 },
    { type: "image", file: "domdomdomyesuyes.png", unlock: 385 },
    { type: "video", file: "e3ffb0cd3947443faf0025fd8f046a77.mov", unlock: 395 },
    { type: "image", file: "e9c70ca7-f12e-4c67-8d01-40b77528251c.png", unlock: 410 },
    { type: "image", file: "eatsleepdollargeneralrepeat.png", unlock: 420 },
    { type: "video", file: "eb0ec7e12fd6447d89f3da98dad59278.mov", unlock: 430 },
    { type: "video", file: "EzF7JVzb6W.mp4", unlock: 440 },
    { type: "video", file: "filtered-5AC9F11C-BCCE-4920-8BC5-F89B73C6780F.mp4", unlock: 455 },
    { type: "video", file: "filtered-711F8EE8-1EAD-4059-831A-7007CD84A1CD.mov", unlock: 465 },
    { type: "image", file: "gerg.PNG", unlock: 475 },
    { type: "video", file: "gymnastics.mp4", unlock: 490 },
    { type: "image", file: "hawl_tuahj.PNG", unlock: 500 },
    { type: "image", file: "herestheplan.png", unlock: 510 },
    { type: "video", file: "hESU7SmVVe.mp4", unlock: 525 },
    { type: "image", file: "image-19.png", unlock: 280 },
    { type: "image", file: "image.png", unlock: 535 },
    { type: "image", file: "imasnake.png", unlock: 550 },
    { type: "image", file: "imasnaketranndparent.png", unlock: 550 },
    { type: "image", file: "IMG_1521.png", unlock: 560 },
    { type: "image", file: "IMG_1522.png", unlock: 575 },
    { type: "image", file: "IMG_1536.png", unlock: 585 },
    { type: "image", file: "IMG_2010.png", unlock: 600 },
    { type: "image", file: "IMG_2293.png", unlock: 610 },
    { type: "image", file: "IMG_4076.png", unlock: 625 },
    { type: "image", file: "IMG_4121.png", unlock: 635 },
    { type: "image", file: "IMG_4122.png", unlock: 650 },
    { type: "image", file: "IMG_4331.jpg", unlock: 665 },
    { type: "image", file: "IMG_4364.jpg", unlock: 675 },
    { type: "image", file: "IMG_4366.jpg", unlock: 690 },
    { type: "image", file: "IMG_4486.jpg", unlock: 700 },
    { type: "image", file: "IMG_5266.png", unlock: 715 },
    { type: "image", file: "IMG_5267.png", unlock: 730 },
    { type: "image", file: "IMG_5802.png", unlock: 745 },
    { type: "image", file: "IMG_6766.png", unlock: 755 },
    { type: "image", file: "IMG_8668.webp", unlock: 770 },
    { type: "image", file: "IMG_8669.webp", unlock: 785 },
    { type: "image", file: "IMG_8670.webp", unlock: 800 },
    { type: "image", file: "IMG_8671.webp", unlock: 810 },
    { type: "image", file: "IMG_8672.webp", unlock: 825 },
    { type: "image", file: "IMG_8673.webp", unlock: 840 },
    { type: "image", file: "IMG_8674.webp", unlock: 855 },
    { type: "image", file: "IpE3ETn3s24dVvtcbVmJ1w_r.png", unlock: 870 },
    { type: "video", file: "ips-4DBCBDBC-78F0-4E1F-BC22-7F0AE097F972.mov", unlock: 880 },
    { type: "image", file: "IRLkathyreaction.jpg", unlock: 895 },
    { type: "image", file: "iseeyoupooping.png", unlock: 910 },
    { type: "video", file: "IUgsFUJC9T.mp4", unlock: 925 },
    { type: "image", file: "kathy_freakymoto.png", unlock: 940 },
    { type: "video", file: "kathyargueswithjordan.mp4", unlock: 955 },
    { type: "video", file: "kathyloudcream.mp4", unlock: 970 },
    { type: "video", file: "KGovtSuHjR.mp4", unlock: 985 },
    { type: "video", file: "l2OVQyLZk1.mp4", unlock: 1000 },
    { type: "image", file: "likewithfartcloudandhsit.png", unlock: 1015 },
    { type: "image", file: "lowres.png", unlock: 1030 },
    { type: "image", file: "mathew_bennet_mugshot.webp", unlock: 1045 },
    { type: "video", file: "Mimic_1713944403355_watermark.mp4", unlock: 1060 },
    { type: "image", file: "photo-anime-1713582689998.png", unlock: 1075 },
    { type: "image", file: "piss_alley_explained.png", unlock: 1090 },
    { type: "image", file: "piss_maggot_dill_sack_menu.png", unlock: 1105 },
    { type: "image", file: "PIwjo7CY7Qzglhw4aWQsQA_r.png", unlock: 1120 },
    { type: "image", file: "poopyweir.png", unlock: 1140 },
    { type: "video", file: "putafingerdown.mp4", unlock: 1155 },
    { type: "image", file: "QWCQWEFDQEFWLKN.png", unlock: 1170 },
    { type: "image", file: "rearea.png", unlock: 1185 },
    { type: "image", file: "redeyes.png", unlock: 1200 },
    { type: "video", file: "robthatgirl.mp4", unlock: 1215 },
    { type: "image", file: "Screenshot from 2026-12-27 06-50-50.png", unlock: 1235 },
    { type: "image", file: "Screenshot_20240425_161605_Gallery.jpg", unlock: 1250 },
    { type: "image", file: "Screenshot_20240723_073655_Gmail.jpg", unlock: 1265 },
    { type: "image", file: "Screenshot_20240823_051430_YouTube.jpg", unlock: 1280 },
    { type: "image", file: "sdfsdre4rf.gif", unlock: 1300 },
    { type: "image", file: "she_is_fucked_beyond_repair.png", unlock: 1315 },
    { type: "image", file: "shes_gonna_find_out.PNG", unlock: 1330 },
    { type: "image", file: "skibido.png", unlock: 550 },
    { type: "video", file: "Snapchat-1073482116.mp4", unlock: 1350 },
    { type: "video", file: "Snapchat-441813905.mp4", unlock: 1365 },
    { type: "video", file: "Snapchat-8841959.mp4", unlock: 1380 },
    { type: "video", file: "Snapinsta.app_video_An_xELCzXNUmcPTF4FQZUvxneNaX-Rn_Ke_F21GNfybC75IkMwEZ_cOfMwpDELyTzMEFSKsl9n_MuLWAO1dfAS0.mov", unlock: 1400 },
    { type: "video", file: "srGkg3JHqU.mp4", unlock: 1415 },
    { type: "video", file: "tmRerPljZL.mp4", unlock: 1430 },
    { type: "image", file: "top.png", unlock: 1450 },
    { type: "image", file: "weir_kathy_bald.png", unlock: 1465 },
    { type: "video", file: "yAPOHDVH9i.mp4", unlock: 1480 },
    { type: "image", file: "ydYuFK9ig0LAAAAAElFTkSuQmCC.png", unlock: 1500 },
    { type: "video", file: "youre_my_sunshnine.mp4", unlock: 1515 },
    { type: "video", file: "zjWbUdYjXT.mp4", unlock: 1535 }
];

function isKathyUnlocked(item) {
    return kathyCount >= item.unlock;
}

function kathyFileSrc(item) {
    return `Kathy/${encodeURIComponent(item.file)}`;
}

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
    "orbit",
    "flail",
    "stare",
    "dying",
    "explode",
    "teleport",
    "whirlpool",
    "bounce",
    "glitch",
    "tpose"
];

let lastKathyFile = null;
let lastEffectIndex = -1;
let activeQuakeCount = 0;
let topZIndex = 20;

// Only picks from kathys that are unlocked, so locked ones can never show up
function pickRandomKathyMedia() {
    let pool = kathyFiles.filter(isKathyUnlocked);
    if (pool.length === 0) {
        pool = kathyFiles;
    }
    let item;
    do {
        item = pool[Math.floor(Math.random() * pool.length)];
    } while (pool.length > 1 && item.file === lastKathyFile);
    lastKathyFile = item.file;
    return {
        type: item.type,
        src: kathyFileSrc(item),
        item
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

// --- kathy collection: one tile per kathy file, locked or unlocked ---

const kathyTileImages = new Map();
let kathyTiles = [];

function buildKathyCollection() {
    const grid = document.getElementById("kathy-grid");
    if (!grid) return;

    kathyTiles = kathyFiles.map((item) => {
        const tile = document.createElement("button");
        tile.type = "button";
        tile.addEventListener("click", () => {
            if (!isKathyUnlocked(item)) return;
            releaseKathy({ type: item.type, src: kathyFileSrc(item), item });
        });
        grid.appendChild(tile);
        return tile;
    });
}

function renderKathyTile(tile, item) {
    if (!tile) return;
    const unlocked = isKathyUnlocked(item);
    tile.className = `kathy-tile ${unlocked ? "unlocked" : "locked"} ${item.type}`;

    if (!unlocked) {
        // Locked: the image is never attached, so it stays hidden until it is unlocked
        tile.title = `${item.file} (unlocks at ${item.unlock} clicks)`;
        const lock = document.createElement("span");
        lock.className = "kathy-lock";
        lock.textContent = "🔒";
        const need = document.createElement("span");
        need.className = "kathy-need";
        need.textContent = String(item.unlock);
        tile.replaceChildren(lock, need);
        return;
    }

    tile.title = `${item.file} (unlocked)`;
    if (item.type === "video") {
        const play = document.createElement("span");
        play.className = "kathy-play";
        play.textContent = "▶";
        tile.replaceChildren(play);
        return;
    }

    // Keep one <img> per file around so re-rendering a tile doesn't reload it
    if (!kathyTileImages.has(item.file)) {
        const img = document.createElement("img");
        img.src = kathyFileSrc(item);
        img.alt = "";
        img.draggable = false;
        img.loading = "lazy";
        kathyTileImages.set(item.file, img);
    }
    tile.replaceChildren(kathyTileImages.get(item.file));
}

// Pass changedItems to only re-render those tiles, or nothing to re-render all of them
function refreshKathyCollection(changedItems) {
    if (kathyTiles.length === 0) {
        buildKathyCollection();
    }
    if (changedItems) {
        changedItems.forEach((item) => {
            renderKathyTile(kathyTiles[kathyFiles.indexOf(item)], item);
        });
    } else {
        kathyTiles.forEach((tile, i) => renderKathyTile(tile, kathyFiles[i]));
    }

    const unlockedCount = kathyFiles.filter(isKathyUnlocked).length;
    const countEl = document.getElementById("kathy-collection-count");
    if (countEl) {
        countEl.textContent = `${unlockedCount} / ${kathyFiles.length}`;
    }

    // Tell the player how far away the next locked kathy is
    let next = null;
    for (const item of kathyFiles) {
        if (item.unlock > kathyCount && (next === null || item.unlock < next.unlock)) {
            next = item;
        }
    }
    const hintEl = document.getElementById("kathy-next-unlock");
    if (hintEl) {
        if (next) {
            const remaining = next.unlock - kathyCount;
            hintEl.textContent = `next kathy unlocks in ${remaining} click${remaining === 1 ? "" : "s"}`;
        } else {
            hintEl.textContent = "every single kathy is unlocked!!!";
        }
    }
}

// Pops up a message for each kathy whose click threshold was just reached
function announceKathyUnlocks(items) {
    const layer = document.getElementById("kathy-unlock-toasts");
    if (!layer) return;

    items.forEach((item, i) => {
        const delay = i * 350;
        const toast = document.createElement("div");
        toast.className = "kathy-unlock-toast";
        toast.textContent = `new kathy unlocked: ${item.file}`;
        setTimeout(() => layer.appendChild(toast), delay);
        setTimeout(() => toast.remove(), delay + 4000);
    });
}

function resetKathyClicks() {
    if (!window.confirm("reset your click count to 0 and lock every kathy again?")) return;
    kathyCount = 0;
    try {
        localStorage.setItem("kathyClickCount", String(kathyCount));
    } catch (_) {
        // Ignore storage errors
    }
    updateKathyCounterUI(false);
    refreshKathyCollection();
}

document.addEventListener("DOMContentLoaded", () => {
    updateKathyCounterUI(false);
    refreshKathyCollection();

    const resetBtn = document.getElementById("kathy-reset");
    if (resetBtn) {
        resetBtn.addEventListener("click", resetKathyClicks);
    }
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

// Effects that make their own sound with the synth instead of playing maltigi.mp3
const kathyOwnSoundEffects = new Set(["flail", "stare", "dying", "explode", "teleport", "whirlpool"]);

// --- sounds the browser makes up on the spot (no sound files needed) ---

let kathySynth = null;

// Browsers only let sound start after a click or a key press, so call this from inside one
function getKathySynth() {
    if (!kathySynth) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        kathySynth = new AudioCtx();
    }
    if (kathySynth.state === "suspended") {
        kathySynth.resume().catch(() => {
            // Ignore the browser refusing to start sound
        });
    }
    return kathySynth;
}

function kathySynthWorks() {
    try {
        return getKathySynth() !== null;
    } catch (_) {
        return false;
    }
}

// Sound is only a bonus, so if it fails the kathy still shows up like normal
function withKathySynth(makeSound) {
    try {
        const ctx = getKathySynth();
        if (ctx) makeSound(ctx, ctx.currentTime);
    } catch (_) {
        // Ignore sound errors
    }
}

function kathyStatic(ctx, seconds) {
    const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * seconds), ctx.sampleRate);
    const samples = buffer.getChannelData(0);
    for (let i = 0; i < samples.length; i++) {
        samples[i] = Math.random() * 2 - 1;
    }
    return buffer;
}

// the crunch that makes the scream sound rough instead of clean
function kathyGritCurve(amount) {
    const samples = 256;
    const curve = new Float32Array(samples);
    for (let i = 0; i < samples; i++) {
        const x = (i * 2) / samples - 1;
        curve[i] = ((3 + amount) * x * 20 * (Math.PI / 180)) / (Math.PI + amount * Math.abs(x));
    }
    return curve;
}

function playKathyScream() {
    withKathySynth((ctx, t) => {
        const voice = ctx.createOscillator();
        voice.type = "sawtooth";
        voice.frequency.setValueAtTime(480, t);
        voice.frequency.linearRampToValueAtTime(920, t + 0.15);
        voice.frequency.setValueAtTime(920, t + 1.1);
        voice.frequency.linearRampToValueAtTime(380, t + 1.7);

        // a fast wobble makes it a yell instead of a steady beep
        const wobble = ctx.createOscillator();
        wobble.frequency.setValueAtTime(13, t);
        wobble.frequency.linearRampToValueAtTime(9, t + 1.7);
        const wobbleAmount = ctx.createGain();
        wobbleAmount.gain.value = 45;
        wobble.connect(wobbleAmount);
        wobbleAmount.connect(voice.frequency);

        const grit = ctx.createWaveShaper();
        grit.curve = kathyGritCurve(30);
        const throat = ctx.createBiquadFilter();
        throat.type = "bandpass";
        throat.frequency.value = 1500;
        throat.Q.value = 0.6;
        const volume = ctx.createGain();
        volume.gain.setValueAtTime(0, t);
        volume.gain.linearRampToValueAtTime(1.1, t + 0.05);
        volume.gain.setValueAtTime(1.1, t + 1.25);
        volume.gain.linearRampToValueAtTime(0, t + 1.7);

        voice.connect(grit);
        grit.connect(throat);
        throat.connect(volume);
        volume.connect(ctx.destination);
        voice.start(t);
        voice.stop(t + 1.7);
        wobble.start(t);
        wobble.stop(t + 1.7);
    });
}

function playKathyDrone(durationSec) {
    withKathySynth((ctx, t) => {
        const volume = ctx.createGain();
        volume.gain.setValueAtTime(0, t);
        volume.gain.linearRampToValueAtTime(0.26, t + 1.3);
        volume.gain.setValueAtTime(0.26, t + durationSec - 0.6);
        volume.gain.linearRampToValueAtTime(0, t + durationSec);
        volume.connect(ctx.destination);

        // two low notes a hair apart so they throb against each other, plus a quieter
        // octave up so you can still hear it on small speakers
        [46, 46.7, 92, 93.4].forEach((hz, i) => {
            const hum = ctx.createOscillator();
            hum.type = "sine";
            hum.frequency.value = hz;
            const humVolume = ctx.createGain();
            humVolume.gain.value = i < 2 ? 1 : 0.35;
            hum.connect(humVolume);
            humVolume.connect(volume);
            hum.start(t);
            hum.stop(t + durationSec);
        });

        // a faint high ring that gets louder the closer she gets
        const ring = ctx.createOscillator();
        ring.type = "sine";
        ring.frequency.value = 2600;
        const ringVolume = ctx.createGain();
        ringVolume.gain.setValueAtTime(0, t);
        ringVolume.gain.linearRampToValueAtTime(0.03, t + durationSec * 0.78);
        ringVolume.gain.linearRampToValueAtTime(0, t + durationSec);
        ring.connect(ringVolume);
        ringVolume.connect(ctx.destination);
        ring.start(t);
        ring.stop(t + durationSec);
    });
}

function playKathySadTrombone() {
    withKathySynth((ctx, t) => {
        const horn = ctx.createBiquadFilter();
        horn.type = "lowpass";
        horn.frequency.value = 1100;
        const volume = ctx.createGain();
        volume.gain.value = 0.5;
        horn.connect(volume);
        volume.connect(ctx.destination);

        // wah wah wah waaah: each note droops below where it started, the last one hangs on
        const notes = [
            [0, 0.45, 233, 214],
            [0.55, 0.45, 208, 191],
            [1.1, 1.5, 185, 158]
        ];
        notes.forEach(([startSec, lengthSec, fromHz, toHz]) => {
            const start = t + startSec;
            const end = start + lengthSec;
            const note = ctx.createOscillator();
            note.type = "sawtooth";
            note.frequency.setValueAtTime(fromHz, start);
            note.frequency.setValueAtTime(fromHz, start + lengthSec * 0.3);
            note.frequency.linearRampToValueAtTime(toHz, end);
            const fade = ctx.createGain();
            fade.gain.setValueAtTime(0, start);
            fade.gain.linearRampToValueAtTime(0.8, start + 0.05);
            fade.gain.setValueAtTime(0.8, end - 0.12);
            fade.gain.linearRampToValueAtTime(0, end);
            note.connect(fade);
            fade.connect(horn);
            note.start(start);
            note.stop(end);
        });
    });
}

function playKathyBoom(delaySec) {
    withKathySynth((ctx, t) => {
        const at = t + delaySec;

        const rumble = ctx.createBufferSource();
        rumble.buffer = kathyStatic(ctx, 1.2);
        const rumbleFilter = ctx.createBiquadFilter();
        rumbleFilter.type = "lowpass";
        rumbleFilter.frequency.setValueAtTime(1200, at);
        rumbleFilter.frequency.exponentialRampToValueAtTime(150, at + 1);
        const rumbleVolume = ctx.createGain();
        rumbleVolume.gain.setValueAtTime(0.6, at);
        rumbleVolume.gain.exponentialRampToValueAtTime(0.03, at + 1.1);
        rumbleVolume.gain.linearRampToValueAtTime(0, at + 1.2);
        rumble.connect(rumbleFilter);
        rumbleFilter.connect(rumbleVolume);
        rumbleVolume.connect(ctx.destination);

        const thump = ctx.createOscillator();
        thump.frequency.setValueAtTime(110, at);
        thump.frequency.exponentialRampToValueAtTime(32, at + 0.45);
        const thumpVolume = ctx.createGain();
        thumpVolume.gain.setValueAtTime(0.55, at);
        thumpVolume.gain.exponentialRampToValueAtTime(0.001, at + 0.5);
        thump.connect(thumpVolume);
        thumpVolume.connect(ctx.destination);

        rumble.start(at);
        thump.start(at);
        thump.stop(at + 0.5);
    });
}

function playKathyZap(delaySec = 0) {
    withKathySynth((ctx, t) => {
        const at = t + delaySec;
        const zap = ctx.createOscillator();
        zap.type = "square";
        zap.frequency.setValueAtTime(400 + Math.random() * 500, at);
        zap.frequency.exponentialRampToValueAtTime(1800 + Math.random() * 1200, at + 0.06);
        zap.frequency.exponentialRampToValueAtTime(300, at + 0.12);
        const volume = ctx.createGain();
        volume.gain.setValueAtTime(0.25, at);
        volume.gain.exponentialRampToValueAtTime(0.001, at + 0.14);
        zap.connect(volume);
        volume.connect(ctx.destination);
        zap.start(at);
        zap.stop(at + 0.14);
    });
}

function playKathyWhoosh(durationSec) {
    withKathySynth((ctx, t) => {
        const wind = ctx.createBufferSource();
        wind.buffer = kathyStatic(ctx, durationSec);
        const windFilter = ctx.createBiquadFilter();
        windFilter.type = "bandpass";
        windFilter.Q.value = 1.2;
        windFilter.frequency.setValueAtTime(160, t);
        windFilter.frequency.exponentialRampToValueAtTime(900, t + durationSec * 0.5);
        windFilter.frequency.exponentialRampToValueAtTime(3200, t + durationSec * 0.9);
        const volume = ctx.createGain();
        volume.gain.setValueAtTime(0.06, t);
        volume.gain.exponentialRampToValueAtTime(0.6, t + durationSec * 0.7);
        volume.gain.linearRampToValueAtTime(0, t + durationSec);
        wind.connect(windFilter);
        windFilter.connect(volume);
        volume.connect(ctx.destination);
        wind.start(t);
    });
}

// --- the effects themselves ---

function runFlailEffect(effectsLayer, src) {
    playKathyScream();
    runCssEffect(effectsLayer, src, "flail");
}

function runStareEffect(effectsLayer, src) {
    playKathyDrone(4.6);
    document.body.classList.add("kathy-stare");

    const img = createKathySprite(effectsLayer, src, "stare");

    // she leans toward the pointer the whole time, like she is following it
    const followPointer = (e) => {
        img.style.setProperty("--look-x", `${((e.clientX / window.innerWidth - 0.5) * 50).toFixed(0)}px`);
        img.style.setProperty("--look-y", `${((e.clientY / window.innerHeight - 0.5) * 30).toFixed(0)}px`);
    };
    window.addEventListener("pointermove", followPointer);

    let done = false;
    const finish = () => {
        if (done) return;
        done = true;
        window.removeEventListener("pointermove", followPointer);
        document.body.classList.remove("kathy-stare");
        img.remove();
    };
    img.addEventListener("animationend", finish);
    // safety net in case the animation end event never shows up
    setTimeout(finish, 6000);
}

function runDyingEffect(effectsLayer, src) {
    playKathySadTrombone();
    const body = runCssEffect(effectsLayer, src, "dying");
    // her ghost floats up out of the body right after it hits the floor
    runCssEffect(effectsLayer, src, "dying-ghost");

    // spinning around her feet swings her off to one side and leaves her half under the
    // floor, so give the animation the two distances it needs to land her centred on it
    runWhenSpriteReady(body, () => {
        body.style.setProperty("--lie", `${(body.offsetWidth / 2).toFixed(0)}px`);
        body.style.setProperty("--slide", `${(body.offsetHeight / 2).toFixed(0)}px`);
    });
}

function runExplodeEffect(effectsLayer, src) {
    playKathyBoom(1.25);
    const img = createKathySprite(effectsLayer, src, "inflate");

    // blows up the instant she is done puffing up
    img.addEventListener("animationend", () => {
        const rect = img.getBoundingClientRect();
        img.remove();
        if (rect.width < 4 || rect.height < 4) return;

        const flash = document.createElement("div");
        flash.className = "kathy-flash";
        effectsLayer.appendChild(flash);
        flash.addEventListener("animationend", () => flash.remove());

        shakeKathyScreen(0.45);
        spawnKathyShards(effectsLayer, src, rect);
    });
}

function shakeKathyScreen(seconds) {
    activeQuakeCount += 1;
    document.body.classList.add("kathy-quake");
    setTimeout(() => {
        activeQuakeCount = Math.max(0, activeQuakeCount - 1);
        if (activeQuakeCount === 0) {
            document.body.classList.remove("kathy-quake");
        }
    }, seconds * 1000);
}

// cuts the kathy into a grid and throws every piece in a different direction
function spawnKathyShards(effectsLayer, src, rect) {
    const group = document.createElement("div");
    const grid = 4;
    const pieceW = rect.width / grid;
    const pieceH = rect.height / grid;

    for (let row = 0; row < grid; row++) {
        for (let col = 0; col < grid; col++) {
            const shard = document.createElement("div");
            shard.className = "kathy-shard";
            shard.style.left = `${rect.left + col * pieceW}px`;
            shard.style.top = `${rect.top + row * pieceH}px`;
            shard.style.width = `${pieceW}px`;
            shard.style.height = `${pieceH}px`;
            shard.style.backgroundImage = `url("${src}")`;
            shard.style.backgroundSize = `${rect.width}px ${rect.height}px`;
            shard.style.backgroundPosition = `${-col * pieceW}px ${-row * pieceH}px`;

            // pieces get thrown away from the middle, and a little bit upward
            shard.style.setProperty("--dx", `${((col + 0.5 - grid / 2) * (80 + Math.random() * 80)).toFixed(0)}px`);
            shard.style.setProperty("--dy", `${((row + 0.5 - grid / 2) * (80 + Math.random() * 80) - 140).toFixed(0)}px`);
            shard.style.setProperty("--spin", `${((Math.random() - 0.5) * 720).toFixed(0)}deg`);
            group.appendChild(shard);
        }
    }

    effectsLayer.appendChild(group);
    setTimeout(() => group.remove(), 1500);
}

function runTeleportEffect(effectsLayer, src) {
    const img = createKathySprite(effectsLayer, src, "teleport");
    img.style.width = `${(150 + Math.random() * 150).toFixed(0)}px`;
    const hops = 6 + Math.floor(Math.random() * 3);
    let hop = 0;

    const jump = () => {
        if (hop >= hops) {
            img.remove();
            return;
        }
        hop += 1;

        // leave a fading copy behind where she just was
        if (hop > 1) {
            const ghost = img.cloneNode(false);
            ghost.classList.remove("hopping");
            ghost.classList.add("teleport-ghost");
            effectsLayer.appendChild(ghost);
            ghost.addEventListener("animationend", () => ghost.remove());
        }

        img.style.setProperty("--tilt", `${((Math.random() - 0.5) * 60).toFixed(0)}deg`);
        img.style.left = `${(Math.random() * Math.max(0, window.innerWidth - img.offsetWidth)).toFixed(0)}px`;
        img.style.top = `${(Math.random() * Math.max(0, window.innerHeight - img.offsetHeight)).toFixed(0)}px`;
        playKathyZap();

        // take the animation off and back on so it starts over in the new spot
        img.classList.remove("hopping");
        void img.offsetWidth;
        img.classList.add("hopping");
    };

    runWhenSpriteReady(img, () => {
        img.addEventListener("animationend", jump);
        jump();
    });

    // safety net in case the picture never loads
    setTimeout(() => img.remove(), 8000);
}

function runWhirlpoolEffect(effectsLayer, src) {
    playKathyWhoosh(3);
    const group = document.createElement("div");
    effectsLayer.appendChild(group);

    const count = 12;
    for (let i = 0; i < count; i++) {
        // the first one sits over the drain, the rest start further out and get pulled in
        const reach = i === 0 ? 0 : 140 + Math.random() * Math.min(340, window.innerWidth * 0.36);

        const arm = document.createElement("div");
        arm.className = "kathy-whirl-arm";
        arm.style.setProperty("--start-turn", `${(i / count) * 360}deg`);
        arm.style.setProperty("--turns", `${i === 0 ? 720 : 1080}deg`);
        arm.style.setProperty("--turn-dur", `${(2.6 + Math.random() * 0.5).toFixed(2)}s`);

        const img = document.createElement("img");
        img.src = src;
        img.alt = "";
        img.draggable = false;
        img.className = i === 0 ? "kathy-whirl-kathy drain" : "kathy-whirl-kathy";
        img.style.width = `${(i === 0 ? 260 : 60 + Math.random() * 90).toFixed(0)}px`;
        img.style.setProperty("--reach", `${reach.toFixed(0)}px`);
        img.style.setProperty("--pull-dur", `${(i === 0 ? 3 : 2.3 + Math.random() * 0.6).toFixed(2)}s`);

        arm.appendChild(img);
        group.appendChild(arm);
    }

    setTimeout(() => group.remove(), 3400);
}

function runGlitchEffect(effectsLayer, src) {
    // three copies of the same kathy stacked up: the picture, a slice that keeps
    // tearing sideways, and an inverted flash that blinks in and out
    runCssEffect(effectsLayer, src, "glitch");
    runCssEffect(effectsLayer, src, "glitch-slice");
    runCssEffect(effectsLayer, src, "glitch-flash");
}

// Makes one kathy show up on the page (a random effect for images, a popup for videos)
function releaseKathy(media) {
    const videosLayer = document.getElementById("kathy-videos");
    const effectsLayer = document.getElementById("kathy-effects");

    if (media.type === "video") {
        spawnKathyVideo(videosLayer, media.src);
        return;
    }

    const effect = pickRandomKathyEffect();

    // some effects make their own sound, the rest get maltigi.mp3
    const ownSound = kathyOwnSoundEffects.has(effect) && kathySynthWorks();
    if (!ownSound) {
        kathyAudio.currentTime = 0;
        kathyAudio.play().catch((err) => {
            console.warn("Could not play maltigi.mp3:", err);
        });
    }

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
        case "flail":
            runFlailEffect(effectsLayer, media.src);
            break;
        case "stare":
            runStareEffect(effectsLayer, media.src);
            break;
        case "dying":
            runDyingEffect(effectsLayer, media.src);
            break;
        case "explode":
            runExplodeEffect(effectsLayer, media.src);
            break;
        case "teleport":
            runTeleportEffect(effectsLayer, media.src);
            break;
        case "whirlpool":
            runWhirlpoolEffect(effectsLayer, media.src);
            break;
        case "bounce":
            runCssEffect(effectsLayer, media.src, "bounce");
            break;
        case "glitch":
            runGlitchEffect(effectsLayer, media.src);
            break;
        case "tpose":
            runCssEffect(effectsLayer, media.src, "tpose");
            break;
        default:
            runCssEffect(effectsLayer, media.src, "animate", { left: randomLeft });
            break;
    }
}

function sayHello() {
    const previousCount = kathyCount;
    kathyCount += 1;
    try {
        localStorage.setItem("kathyClickCount", String(kathyCount));
    } catch (_) {
        // Ignore storage errors
    }
    updateKathyCounterUI(true);

    // Any kathy whose threshold was just reached gets unlocked by this click
    const newlyUnlocked = kathyFiles.filter(
        (item) => item.unlock > previousCount && item.unlock <= kathyCount
    );
    refreshKathyCollection(newlyUnlocked);
    announceKathyUnlocks(newlyUnlocked);

    // Picks only from unlocked kathys, so a brand new one can show up right away
    releaseKathy(pickRandomKathyMedia());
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

function showKathyInstaPopup() {
    const popup = document.getElementById("kathy-insta-popup");
    const closeBtn = document.getElementById("kathy-insta-close");
    if (!popup) return;

    popup.hidden = false;
    void popup.offsetWidth;
    popup.classList.add("show");

    const popupAudio = new Audio("maltigi.mp3");
    popupAudio.play().catch((err) => {
        console.warn("Could not autoplay popup maltigi.mp3:", err);
    });

    setTimeout(() => {
        if (!popup.hidden) {
            popup.classList.add("show-link");
        }
    }, 800);

    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
            popupAudio.pause();
            popup.hidden = true;
            popup.classList.remove("show", "show-link");
        }, { once: true });
    }
}

setTimeout(showKathyInstaPopup, 30000);

