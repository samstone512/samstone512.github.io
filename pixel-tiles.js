/* =========================================================================
   PIXEL-ART ANIMATED TILES FOR "NOW" CARDS
   ========================================================================= */
(function () {
    const pxLerp = (a, b, t) => a + (b - a) * t;

    function fitTile(cv) {
        const r = cv.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        cv.width = Math.max(1, Math.floor(r.width * dpr));
        cv.height = Math.max(1, Math.floor(r.height * dpr));
        const x = cv.getContext('2d');
        x.setTransform(dpr, 0, 0, dpr, 0, 0);
        cv._w = r.width;
        cv._h = r.height;
        return x;
    }

    function drawSprite(x, rows, ox, oy, ps, palette) {
        for (let r = 0; r < rows.length; r++) {
            const row = rows[r];
            for (let c = 0; c < row.length; c++) {
                const ch = row[c];
                if (ch === '.' || ch === ' ') continue;
                x.fillStyle = palette[ch] || '#888';
                x.fillRect(Math.round(ox + c * ps), Math.round(oy + r * ps), ps, ps);
            }
        }
    }

    // 1. Camera / Cinema Rig (Card 1: AI & Media)
    const SPR_CAM = [
        ".....RRRR.....",
        "..BBBBBBBBBB..",
        ".BBLLLLLLLLBB.",
        ".BLLLLWWLLLLB.",
        ".BLLLLWWLLLLB.",
        ".BBLLLLLLLLBB.",
        "..BBBBBBBBBB..",
        ".....TTTT.....",
        "....TT..TT....",
        "...TT....TT..."
    ];
    const PAL_CAM = {
        R: '#ef4444',
        B: '#64748b',
        L: '#334155',
        W: '#38bdf8',
        T: '#94a3b8'
    };

    function cameraTile(cv) {
        let x = fitTile(cv);
        return () => {
            if (cv.clientWidth && Math.abs(cv.clientWidth - cv._w) > 1) x = fitTile(cv);
            const w = cv._w, h = cv._h;
            x.clearRect(0, 0, w, h);
            const t = performance.now();
            const ps = Math.max(4, Math.min(6, Math.round(Math.min(w, h) / 34)));
            const sw = 14 * ps, sh = 10 * ps;
            const ox = w - sw - 16;
            const oy = Math.round(h - sh - 14 + Math.sin(t * 0.003) * 2);

            const recBlink = Math.floor(t / 550) % 2 === 0;
            drawSprite(x, SPR_CAM, ox, oy, ps, {
                ...PAL_CAM,
                R: recBlink ? '#ef4444' : '#7f1d1d'
            });
        };
    }

    // 2. Podcast Mic + Soundwaves (Card 2: Media)
    function podcastTile(cv) {
        let x = fitTile(cv);
        return () => {
            if (cv.clientWidth && Math.abs(cv.clientWidth - cv._w) > 1) x = fitTile(cv);
            const w = cv._w, h = cv._h;
            x.clearRect(0, 0, w, h);
            const t = performance.now();
            const ps = Math.max(4, Math.min(6, Math.round(Math.min(w, h) / 34)));
            const cx = w - ps * 7 - 16;
            const cy = h - ps * 6 - 14;

            // Mic capsule
            x.fillStyle = '#cbd5e1';
            x.fillRect(cx - ps * 1.5, cy - ps * 3, ps * 3, ps * 4.5);
            x.fillStyle = '#f59e0b';
            x.fillRect(cx - ps * 1.5, cy - ps * 3, ps * 3, ps);
            // Stand
            x.strokeStyle = '#94a3b8';
            x.lineWidth = Math.max(2, ps * 0.45);
            x.beginPath();
            x.arc(cx, cy, ps * 2.5, 0.15 * Math.PI, 0.85 * Math.PI);
            x.stroke();
            x.fillStyle = '#94a3b8';
            x.fillRect(cx - ps * 0.4, cy + ps * 2.4, ps * 0.8, ps * 1.6);
            x.fillRect(cx - ps * 1.6, cy + ps * 4, ps * 3.2, ps * 0.7);

            // Animated sound bars
            for (let i = 0; i < 3; i++) {
                const wave = 0.4 + 0.6 * Math.abs(Math.sin(t * 0.005 + i * 1.1));
                const bh = Math.round(ps * 3.5 * wave);
                x.fillStyle = i % 2 === 0 ? '#38bdf8' : '#f59e0b';
                x.fillRect(Math.round(cx - ps * (4.2 + i * 1.3)), Math.round(cy - bh / 2), Math.max(2, ps * 0.55), bh);
            }
        };
    }

    // 3. Flickering Chinese Lantern (Card 3: HSK 1 & Duolingo)
    const SPR_LANTERN = [
        "....YYYY....",
        "...RRRRRR...",
        "..RRRRRRRR..",
        ".RRYYRRYYRR.",
        ".RRRRRRRRRR.",
        ".RRYYRRYYRR.",
        "..RRRRRRRR..",
        "...RRRRRR...",
        "....YYYY....",
        ".....TT.....",
        "....TTTT....",
        ".....TT....."
    ];

    function lanternTile(cv) {
        let x = fitTile(cv);
        return () => {
            if (cv.clientWidth && Math.abs(cv.clientWidth - cv._w) > 1) x = fitTile(cv);
            const w = cv._w, h = cv._h;
            x.clearRect(0, 0, w, h);
            const t = performance.now();
            const ps = Math.max(4, Math.min(6, Math.round(Math.min(w, h) / 32)));
            const sw = 12 * ps, sh = 12 * ps;
            const ox = w - sw - 18;
            const swing = Math.sin(t * 0.0024) * 3.5;
            const oy = Math.round(h - sh - 12 + Math.cos(t * 0.0048) * 1.5);

            // Organic flicker intensity
            const flicker = 0.72 + 0.28 * Math.sin(t * 0.017) * Math.cos(t * 0.031);

            // Warm lantern glow behind sprite
            const gx = ox + sw / 2 + swing, gy = oy + sh * 0.42;
            const rad = ctxGrad(x, gx, gy, ps * 7, `rgba(239, 68, 68, ${0.26 * flicker})`, `rgba(251, 191, 36, ${0.12 * flicker})`);
            x.fillStyle = rad;
            x.beginPath();
            x.arc(gx, gy, ps * 7, 0, Math.PI * 2);
            x.fill();

            const redShade = flicker > 0.85 ? '#ef4444' : '#dc2626';
            const goldShade = flicker > 0.8 ? '#fde047' : '#eab308';
            drawSprite(x, SPR_LANTERN, ox + swing, oy, ps, {
                R: redShade,
                Y: goldShade,
                T: '#f59e0b'
            });
        };
    }

    function ctxGrad(x, cx, cy, r, c1, c2) {
        const g = x.createRadialGradient(cx, cy, 2, cx, cy, r);
        g.addColorStop(0, c1);
        g.addColorStop(0.6, c2);
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        return g;
    }

    // 4. Cyborg / Exoskeleton Bot (Card 4: Knee Exoskeleton Control)
    const SPR_CYBORG = [
        "....HHHH....",
        "...HEEEHH...",
        "...HHHHHH...",
        "....NNNN....",
        "..AABBBBAA..",
        ".AA.BBBB.AA.",
        "....BBBB....",
        "...LL..LL...",
        "...LL..LL...",
        "...JJ..JJ...",
        "...BB..BB..."
    ];
    const PAL_CYBORG = {
        H: '#94a3b8',
        E: '#38bdf8',
        N: '#475569',
        B: '#64748b',
        A: '#cbd5e1',
        L: '#94a3b8',
        J: '#f59e0b'
    };

    function cyborgTile(cv) {
        let x = fitTile(cv);
        return () => {
            if (cv.clientWidth && Math.abs(cv.clientWidth - cv._w) > 1) x = fitTile(cv);
            const w = cv._w, h = cv._h;
            x.clearRect(0, 0, w, h);
            const t = performance.now();
            const ps = Math.max(4, Math.min(6, Math.round(Math.min(w, h) / 32)));
            const sw = 12 * ps, sh = 11 * ps;
            const ox = w - sw - 18;
            const oy = Math.round(h - sh - 12 + Math.sin(t * 0.003) * 2);

            drawSprite(x, SPR_CYBORG, ox, oy, ps, PAL_CYBORG);

            // Knee servo joint highlight pulse
            const pulse = 0.5 + 0.5 * Math.sin(t * 0.006);
            x.fillStyle = `rgba(56, 189, 248, ${0.4 + 0.6 * pulse})`;
            x.fillRect(Math.round(ox + 3 * ps), Math.round(oy + 9 * ps), ps, ps);
            x.fillRect(Math.round(ox + 8 * ps), Math.round(oy + 9 * ps), ps, ps);
        };
    }

    // 5. Bouncing Pink Brain (Card 5: Second Brain & Smart Finance Bot)
    const SPR_BRAIN = [
        "...PPPPPPPP...",
        "..PPLPPPPPP...",
        ".PPPPPPPPPP...",
        ".PPDPLPPDPLP..",
        "PPPPPPPPPPPPPP",
        "PPPDLPPPPDLPPP",
        ".PPPPPPPPPPPP.",
        "..PPPPPPPPPP..",
        "....BBBBBB...."
    ];
    const PAL_BRAIN = {
        P: '#f472b6',
        L: '#fbcfe8',
        D: '#db2777',
        B: '#9d174d'
    };

    function pinkBrainTile(cv) {
        let x = fitTile(cv);
        return () => {
            if (cv.clientWidth && Math.abs(cv.clientWidth - cv._w) > 1) x = fitTile(cv);
            const w = cv._w, h = cv._h;
            x.clearRect(0, 0, w, h);
            const t = performance.now();
            const ps = Math.max(4, Math.min(6, Math.round(Math.min(w, h) / 32)));
            const sw = 14 * ps, sh = 9 * ps;
            const ox = w - sw - 16;

            // Gentle, smooth bounce
            const phase = (t % 2400) / 2400;
            const bounce = Math.abs(Math.sin(phase * Math.PI)) * (ps * 2.2);
            const oy = Math.round(h - sh - 14 - bounce);

            // Shadow scales inversely with jump height
            const shadowScale = pxLerp(1, 0.55, bounce / (ps * 2.2));
            x.fillStyle = 'rgba(244, 114, 182, 0.22)';
            x.beginPath();
            x.ellipse(ox + sw / 2, h - 10, sw * 0.36 * shadowScale, ps * 0.7, 0, 0, Math.PI * 2);
            x.fill();

            drawSprite(x, SPR_BRAIN, ox, oy, ps, PAL_BRAIN);
        };
    }

    // 6. Smart Home Hub + Wireless Pulse (Card 6: IoT & Robotics)
    function smartHomeTile(cv) {
        let x = fitTile(cv);
        return () => {
            if (cv.clientWidth && Math.abs(cv.clientWidth - cv._w) > 1) x = fitTile(cv);
            const w = cv._w, h = cv._h;
            x.clearRect(0, 0, w, h);
            const t = performance.now();
            const ps = Math.max(4, Math.min(6, Math.round(Math.min(w, h) / 34)));
            const cx = w - ps * 6 - 16;
            const cy = h - ps * 5 - 12;

            // House base
            x.fillStyle = '#334155';
            x.fillRect(cx - ps * 3, cy - ps * 2, ps * 6, ps * 4.5);
            // Roof
            x.fillStyle = '#f59e0b';
            x.fillRect(cx - ps * 4, cy - ps * 3, ps * 8, ps * 1.2);
            x.fillRect(cx - ps * 2.5, cy - ps * 4.2, ps * 5, ps * 1.2);
            // Glowing status LED
            x.fillStyle = '#38bdf8';
            x.fillRect(cx - ps * 0.6, cy - ps * 0.6, ps * 1.2, ps * 1.2);

            // Expanding Wi-Fi/IoT ring
            const p = (t % 1800) / 1800;
            x.strokeStyle = `rgba(56, 189, 248, ${(1 - p) * 0.7})`;
            x.lineWidth = 1.5;
            x.beginPath();
            x.arc(cx, cy - ps * 5.5, ps * (1 + p * 3.5), Math.PI * 1.15, Math.PI * 1.85);
            x.stroke();
        };
    }

    window.__PIXEL_TILE_BUILDERS = {
        tileCam: cameraTile,
        tilePodcast: podcastTile,
        tileLantern: lanternTile,
        tileCyborg: cyborgTile,
        tileBrain: pinkBrainTile,
        tileSmartHome: smartHomeTile
    };
})();
