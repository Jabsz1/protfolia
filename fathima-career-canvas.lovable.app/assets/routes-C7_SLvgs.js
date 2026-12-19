import {
    n as e,
    r as t,
    t as n
} from "./index-l8beVbEj.js";
var r = (...e) => e.filter((e, t, n) => !!e && e.trim() !== `` && n.indexOf(e) === t).join(` `).trim(),
    i = e => e.replace(/([a-z0-9])([A-Z])/g, `$1-$2`).toLowerCase(),
    a = e => e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) => n ? n.toUpperCase() : t.toLowerCase()),
    o = e => {
        let t = a(e);
        return t.charAt(0).toUpperCase() + t.slice(1)
    },
    s = {
        xmlns: `http://www.w3.org/2000/svg`,
        width: 24,
        height: 24,
        viewBox: `0 0 24 24`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: 2,
        strokeLinecap: `round`,
        strokeLinejoin: `round`
    },
    c = e => {
        for (let t in e)
            if (t.startsWith(`aria-`) || t === `role` || t === `title`) return !0;
        return !1
    },
    l = t(e()),
    u = (0, l.forwardRef)(({
        color: e = `currentColor`,
        size: t = 24,
        strokeWidth: n = 2,
        absoluteStrokeWidth: i,
        className: a = ``,
        children: o,
        iconNode: u,
        ...d
    }, f) => (0, l.createElement)(`svg`, {
        ref: f,
        ...s,
        width: t,
        height: t,
        stroke: e,
        strokeWidth: i ? Number(n) * 24 / Number(t) : n,
        className: r(`lucide`, a),
        ...!o && !c(d) && {
            "aria-hidden": `true`
        },
        ...d
    }, [...u.map(([e, t]) => (0, l.createElement)(e, t)), ...Array.isArray(o) ? o : [o]])),
    d = (e, t) => {
        let n = (0, l.forwardRef)(({
            className: n,
            ...a
        }, s) => (0, l.createElement)(u, {
            ref: s,
            iconNode: t,
            className: r(`lucide-${i(o(e))}`, `lucide-${e}`, n),
            ...a
        }));
        return n.displayName = o(e), n
    },
    f = d(`arrow-down-right`, [
        [`path`, {
            d: `m7 7 10 10`,
            key: `1fmybs`
        }],
        [`path`, {
            d: `M17 7v10H7`,
            key: `6fjiku`
        }]
    ]),
    p = d(`arrow-right`, [
        [`path`, {
            d: `M5 12h14`,
            key: `1ays0h`
        }],
        [`path`, {
            d: `m12 5 7 7-7 7`,
            key: `xquz4c`
        }]
    ]),
    m = d(`arrow-up-right`, [
        [`path`, {
            d: `M7 7h10v10`,
            key: `1tivn9`
        }],
        [`path`, {
            d: `M7 17 17 7`,
            key: `1vkiza`
        }]
    ]),
    h = d(`arrow-up`, [
        [`path`, {
            d: `m5 12 7-7 7 7`,
            key: `hav0vg`
        }],
        [`path`, {
            d: `M12 19V5`,
            key: `x0mq9r`
        }]
    ]),
    g = d(`blocks`, [
        [`path`, {
            d: `M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2`,
            key: `1ah6g2`
        }],
        [`rect`, {
            x: `14`,
            y: `2`,
            width: `8`,
            height: `8`,
            rx: `1`,
            key: `88lufb`
        }]
    ]),
    _ = d(`book-open-check`, [
        [`path`, {
            d: `M12 21V7`,
            key: `gj6g52`
        }],
        [`path`, {
            d: `m16 12 2 2 4-4`,
            key: `mdajum`
        }],
        [`path`, {
            d: `M22 6V4a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4 4 4 0 0 0-4-4H3a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h6a3 3 0 0 1 3 3 3 3 0 0 1 3-3h6a1 1 0 0 0 1-1v-1.3`,
            key: `8arnkb`
        }]
    ]),
    v = d(`calendar-days`, [
        [`path`, {
            d: `M8 2v4`,
            key: `1cmpym`
        }],
        [`path`, {
            d: `M16 2v4`,
            key: `4m81vk`
        }],
        [`rect`, {
            width: `18`,
            height: `18`,
            x: `3`,
            y: `4`,
            rx: `2`,
            key: `1hopcy`
        }],
        [`path`, {
            d: `M3 10h18`,
            key: `8toen8`
        }],
        [`path`, {
            d: `M8 14h.01`,
            key: `6423bh`
        }],
        [`path`, {
            d: `M12 14h.01`,
            key: `1etili`
        }],
        [`path`, {
            d: `M16 14h.01`,
            key: `1gbofw`
        }],
        [`path`, {
            d: `M8 18h.01`,
            key: `lrp35t`
        }],
        [`path`, {
            d: `M12 18h.01`,
            key: `mhygvu`
        }],
        [`path`, {
            d: `M16 18h.01`,
            key: `kzsmim`
        }]
    ]),
    y = d(`check`, [
        [`path`, {
            d: `M20 6 9 17l-5-5`,
            key: `1gmf2c`
        }]
    ]),
    b = d(`circle-check`, [
        [`circle`, {
            cx: `12`,
            cy: `12`,
            r: `10`,
            key: `1mglay`
        }],
        [`path`, {
            d: `m9 12 2 2 4-4`,
            key: `dzmm74`
        }]
    ]),
    x = d(`code-xml`, [
        [`path`, {
            d: `m18 16 4-4-4-4`,
            key: `1inbqp`
        }],
        [`path`, {
            d: `m6 8-4 4 4 4`,
            key: `15zrgr`
        }],
        [`path`, {
            d: `m14.5 4-5 16`,
            key: `e7oirm`
        }]
    ]),
    S = d(`file-spreadsheet`, [
        [`path`, {
            d: `M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,
            key: `1oefj6`
        }],
        [`path`, {
            d: `M14 2v5a1 1 0 0 0 1 1h5`,
            key: `wfsgrz`
        }],
        [`path`, {
            d: `M8 13h2`,
            key: `yr2amv`
        }],
        [`path`, {
            d: `M14 13h2`,
            key: `un5t4a`
        }],
        [`path`, {
            d: `M8 17h2`,
            key: `2yhykz`
        }],
        [`path`, {
            d: `M14 17h2`,
            key: `10kma7`
        }]
    ]),
    C = d(`file-text`, [
        [`path`, {
            d: `M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,
            key: `1oefj6`
        }],
        [`path`, {
            d: `M14 2v5a1 1 0 0 0 1 1h5`,
            key: `wfsgrz`
        }],
        [`path`, {
            d: `M10 9H8`,
            key: `b1mrlr`
        }],
        [`path`, {
            d: `M16 13H8`,
            key: `t4e002`
        }],
        [`path`, {
            d: `M16 17H8`,
            key: `z1uh3a`
        }]
    ]),
    ee = d(`graduation-cap`, [
        [`path`, {
            d: `M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z`,
            key: `j76jl0`
        }],
        [`path`, {
            d: `M22 10v6`,
            key: `1lu8f3`
        }],
        [`path`, {
            d: `M6 12.5V16a6 3 0 0 0 12 0v-3.5`,
            key: `1r8lef`
        }]
    ]),
    te = d(`languages`, [
        [`path`, {
            d: `m5 8 6 6`,
            key: `1wu5hv`
        }],
        [`path`, {
            d: `m4 14 6-6 2-3`,
            key: `1k1g8d`
        }],
        [`path`, {
            d: `M2 5h12`,
            key: `or177f`
        }],
        [`path`, {
            d: `M7 2h1`,
            key: `1t2jsx`
        }],
        [`path`, {
            d: `m22 22-5-10-5 10`,
            key: `don7ne`
        }],
        [`path`, {
            d: `M14 18h6`,
            key: `1m8k6r`
        }]
    ]),
    ne = d(`laptop`, [
        [`path`, {
            d: `M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z`,
            key: `1pdavp`
        }],
        [`path`, {
            d: `M20.054 15.987H3.946`,
            key: `14rxg9`
        }]
    ]),
    w = d(`lightbulb`, [
        [`path`, {
            d: `M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5`,
            key: `1gvzjb`
        }],
        [`path`, {
            d: `M9 18h6`,
            key: `x1upvd`
        }],
        [`path`, {
            d: `M10 22h4`,
            key: `ceow96`
        }]
    ]),
    T = d(`linkedin`, [
        [`path`, {
            d: `M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z`,
            key: `c2jq9f`
        }],
        [`rect`, {
            width: `4`,
            height: `12`,
            x: `2`,
            y: `9`,
            key: `mk3on5`
        }],
        [`circle`, {
            cx: `4`,
            cy: `4`,
            r: `2`,
            key: `bt5ra8`
        }]
    ]),
    E = d(`mail`, [
        [`path`, {
            d: `m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7`,
            key: `132q7q`
        }],
        [`rect`, {
            x: `2`,
            y: `4`,
            width: `20`,
            height: `16`,
            rx: `2`,
            key: `izxlao`
        }]
    ]),
    D = d(`map-pin`, [
        [`path`, {
            d: `M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`,
            key: `1r0f0z`
        }],
        [`circle`, {
            cx: `12`,
            cy: `10`,
            r: `3`,
            key: `ilqhr7`
        }]
    ]),
    O = d(`menu`, [
        [`path`, {
            d: `M4 5h16`,
            key: `1tepv9`
        }],
        [`path`, {
            d: `M4 12h16`,
            key: `1lakjw`
        }],
        [`path`, {
            d: `M4 19h16`,
            key: `1djgab`
        }]
    ]),
    k = d(`messages-square`, [
        [`path`, {
            d: `M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z`,
            key: `1n2ejm`
        }],
        [`path`, {
            d: `M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1`,
            key: `1qfcsi`
        }]
    ]),
    A = d(`monitor`, [
        [`rect`, {
            width: `20`,
            height: `14`,
            x: `2`,
            y: `3`,
            rx: `2`,
            key: `48i651`
        }],
        [`line`, {
            x1: `8`,
            x2: `16`,
            y1: `21`,
            y2: `21`,
            key: `1svkeh`
        }],
        [`line`, {
            x1: `12`,
            x2: `12`,
            y1: `17`,
            y2: `21`,
            key: `vw1qmm`
        }]
    ]),
    j = d(`palette`, [
        [`path`, {
            d: `M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z`,
            key: `e79jfc`
        }],
        [`circle`, {
            cx: `13.5`,
            cy: `6.5`,
            r: `.5`,
            fill: `currentColor`,
            key: `1okk4w`
        }],
        [`circle`, {
            cx: `17.5`,
            cy: `10.5`,
            r: `.5`,
            fill: `currentColor`,
            key: `f64h9f`
        }],
        [`circle`, {
            cx: `6.5`,
            cy: `12.5`,
            r: `.5`,
            fill: `currentColor`,
            key: `qy21gx`
        }],
        [`circle`, {
            cx: `8.5`,
            cy: `7.5`,
            r: `.5`,
            fill: `currentColor`,
            key: `fotxhn`
        }]
    ]),
    M = d(`phone`, [
        [`path`, {
            d: `M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384`,
            key: `9njp5v`
        }]
    ]),
    N = d(`school`, [
        [`path`, {
            d: `M14 21v-3a2 2 0 0 0-4 0v3`,
            key: `1rgiei`
        }],
        [`path`, {
            d: `M18 5v16`,
            key: `1ethyx`
        }],
        [`path`, {
            d: `m4 6 7.106-3.79a2 2 0 0 1 1.788 0L20 6`,
            key: `zywc2d`
        }],
        [`path`, {
            d: `m6 11-3.52 2.147a1 1 0 0 0-.48.854V19a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a1 1 0 0 0-.48-.853L18 11`,
            key: `1d4ql0`
        }],
        [`path`, {
            d: `M6 5v16`,
            key: `1sn0nx`
        }],
        [`circle`, {
            cx: `12`,
            cy: `9`,
            r: `2`,
            key: `1092wv`
        }]
    ]),
    P = d(`sheet`, [
        [`rect`, {
            width: `18`,
            height: `18`,
            x: `3`,
            y: `3`,
            rx: `2`,
            ry: `2`,
            key: `1m3agn`
        }],
        [`line`, {
            x1: `3`,
            x2: `21`,
            y1: `9`,
            y2: `9`,
            key: `1vqk6q`
        }],
        [`line`, {
            x1: `3`,
            x2: `21`,
            y1: `15`,
            y2: `15`,
            key: `o2sbyz`
        }],
        [`line`, {
            x1: `9`,
            x2: `9`,
            y1: `9`,
            y2: `21`,
            key: `1ib60c`
        }],
        [`line`, {
            x1: `15`,
            x2: `15`,
            y1: `9`,
            y2: `21`,
            key: `1n26ft`
        }]
    ]),
    F = d(`sparkles`, [
        [`path`, {
            d: `M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`,
            key: `1s2grr`
        }],
        [`path`, {
            d: `M20 2v4`,
            key: `1rf3ol`
        }],
        [`path`, {
            d: `M22 4h-4`,
            key: `gwowj6`
        }],
        [`circle`, {
            cx: `4`,
            cy: `20`,
            r: `2`,
            key: `6kqj1y`
        }]
    ]),
    I = d(`target`, [
        [`circle`, {
            cx: `12`,
            cy: `12`,
            r: `10`,
            key: `1mglay`
        }],
        [`circle`, {
            cx: `12`,
            cy: `12`,
            r: `6`,
            key: `1vlfrh`
        }],
        [`circle`, {
            cx: `12`,
            cy: `12`,
            r: `2`,
            key: `1c9p78`
        }]
    ]),
    L = d(`user-round`, [
        [`circle`, {
            cx: `12`,
            cy: `8`,
            r: `5`,
            key: `1hypcn`
        }],
        [`path`, {
            d: `M20 21a8 8 0 0 0-16 0`,
            key: `rfgkzh`
        }]
    ]),
    R = d(`users-round`, [
        [`path`, {
            d: `M18 21a8 8 0 0 0-16 0`,
            key: `3ypg7q`
        }],
        [`circle`, {
            cx: `10`,
            cy: `8`,
            r: `5`,
            key: `o932ke`
        }],
        [`path`, {
            d: `M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3`,
            key: `10s06x`
        }]
    ]),
    z = d(`x`, [
        [`path`, {
            d: `M18 6 6 18`,
            key: `1bl5f8`
        }],
        [`path`, {
            d: `m6 6 12 12`,
            key: `d8bk6v`
        }]
    ]),
    B = {
        version: 1,
        asset_id: `68be1e64-d8bc-4c2e-8cb8-aad4e2dcfbd6`,
        project_id: `a6c5b556-a584-4b42-880a-e510383d2f57`,
        url: `./__l5e/assets-v1/68be1e64-d8bc-4c2e-8cb8-aad4e2dcfbd6/fathima-rummanah-rishan.webp`,
        r2_key: `a/v1/a6c5b556-a584-4b42-880a-e510383d2f57/68be1e64-d8bc-4c2e-8cb8-aad4e2dcfbd6/fathima-rummanah-rishan.webp`,
        original_filename: `fathima-rummanah-rishan.webp`,
        size: 136524,
        content_type: `image/webp`,
        created_at: `2026-12-17T10:01:29Z`
    },
    V = n();

function H() {
    let e = window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;
    window.scrollTo({
        top: 0,
        behavior: e ? `auto` : `smooth`
    })
}

function U() {
    let [e, t] = (0, l.useState)(!1);
    return (0, l.useEffect)(() => {
        let e = () => t(window.scrollY > 600);
        return e(), window.addEventListener(`scroll`, e, {
            passive: !0
        }), () => window.removeEventListener(`scroll`, e)
    }, []), (0, V.jsx)(`button`, {
        type: `button`,
        onClick: H,
        "aria-label": `Back to top`,
        tabIndex: e ? 0 : -1,
        className: `fixed bottom-5 right-5 z-40 flex size-12 items-center justify-center rounded-full border border-primary/20 bg-primary text-primary-foreground shadow-elegant transition-all duration-300 hover:-translate-y-1 sm:bottom-8 sm:right-8 ${e?`visible translate-y-0 opacity-100`:`invisible translate-y-3 opacity-0`}`,
        children: (0, V.jsx)(h, {
            className: `size-5`,
            "aria-hidden": `true`
        })
    })
}
var W = [{
        name: `Microsoft Word`,
        level: `Basic`,
        icon: C
    }, {
        name: `Microsoft Excel`,
        level: `Basic`,
        icon: P
    }, {
        name: `Email Communication`,
        icon: E
    }, {
        name: `HTML`,
        level: `Basic knowledge`,
        icon: x
    }, {
        name: `Graphic Designing`,
        level: `Basic knowledge`,
        icon: j
    }, {
        name: `Computer Literacy`,
        icon: A
    }, {
        name: `Software Engineering`,
        level: `Basic knowledge`,
        icon: g
    }],
    G = [`Good Communication Skills`, `Active Listening`, `Problem-Solving`, `Patience and Empathy`, `Time Management`, `Teamwork and Cooperation`, `Adaptability`, `Willingness to Learn`, `Positive Attitude`, `Ability to Follow Instructions`],
    K = [{
        title: `Software Engineering Assignments`,
        description: `Completed academic assignments related to Software Engineering.`,
        icon: g
    }, {
        title: `HTML Practice`,
        description: `Gained basic practical knowledge of HTML.`,
        icon: x
    }, {
        title: `Graphic Designing Assignments`,
        description: `Completed graphic designing assignments as part of academic studies.`,
        icon: j
    }, {
        title: `Microsoft Word & Excel Practice`,
        description: `Practised using Microsoft Word and Excel for basic academic tasks.`,
        icon: S
    }, {
        title: `Computer & Digital Communication`,
        description: `Developed basic computer and digital communication skills through coursework.`,
        icon: ne
    }],
    q = [`Business Fundamentals`, `Information Technology`, `Basic HTML`, `Microsoft Word and Excel`, `Software Engineering Assignments`, `Graphic Designing`],
    J = [`English`, `Sinhala`, `Tamil`],
    Y = [{label:`Home`,href:`#home`,id:`home`},{label:`About`,href:`#about`,id:`about`},{label:`Education`,href:`#education`,id:`education`},{label:`Skills`,href:`#skills`,id:`skills`},{label:`Experience`,href:`#coursework`,id:`coursework`},{label:`Contact`,href:`#contact`,id:`contact`}];

function X() {
    let [e, t] = (0, l.useState)(!1), [n, r] = (0, l.useState)(`home`), [i, a] = (0, l.useState)(!1);
    return (0, l.useEffect)(() => {
        a(!0);
        let e = [`home`, ...Y.map(e => e.id)].map(e => document.getElementById(e)).filter(e => e !== null),
            t = new IntersectionObserver(e => {
                for (let t of e) t.isIntersecting && r(t.target.id)
            }, {
                rootMargin: `-25% 0px -65% 0px`,
                threshold: 0
            });
        for (let n of e) t.observe(n);
        return () => t.disconnect()
    }, []), (0, l.useEffect)(() => {
        if (!e) return;
        let n = e => {
            e.key === `Escape` && t(!1)
        };
        return window.addEventListener(`keydown`, n), () => window.removeEventListener(`keydown`, n)
    }, [e]), (0, V.jsxs)(`header`, {
        "data-ready": i ? `true` : void 0,
        className: `sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-xl`,
        children: [(0, V.jsxs)(`div`, {
            className: `mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-12`,
            children: [(0, V.jsxs)(`a`, {
                href: `#home`,
                onClick: () => t(!1),
                className: `group flex min-w-0 items-center gap-3`,
                "aria-label": `Fathima Rummanah Rishan — back to home`,
                children: [(0, V.jsx)(`span`, {
                    className: `flex size-11 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-secondary font-display text-lg text-primary transition-transform duration-300 group-hover:-rotate-6`,
                    children: `FR`
                }), (0, V.jsxs)(`span`, {
                    className: `hidden min-w-0 sm:block`,
                    children: [(0, V.jsx)(`span`, {
                        className: `block truncate text-sm font-bold tracking-[-0.01em] text-foreground`,
                        children: `Fathima Rummanah Rishan`
                    }), (0, V.jsx)(`span`, {
                        className: `block text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground`,
                        children: `Business & IT Portfolio`
                    })]
                })]
            }), (0, V.jsx)(`nav`, {
                className: `hidden items-center gap-7 lg:flex`,
                "aria-label": `Main navigation`,
                children: Y.map(e => (0, V.jsx)(`a`, {
                    href: e.href,
                    className: `relative py-2 text-sm font-semibold transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-primary after:transition-transform ${n===e.id?`text-primary after:scale-x-100`:`text-muted-foreground after:scale-x-0 hover:text-foreground hover:after:scale-x-100`}`,
                    children: e.label
                }, e.id))
            }), (0, V.jsxs)(`a`, {
                href: `#contact`,
                className: `hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-elegant lg:inline-flex`,
                children: [`Let's talk`, (0, V.jsx)(m, {
                    className: `size-4`,
                    "aria-hidden": `true`
                })]
            }), (0, V.jsx)(`button`, {
                type: `button`,
                onClick: () => t(e => !e),
                className: `flex size-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-secondary lg:hidden`,
                "aria-expanded": e,
                "aria-controls": `mobile-navigation`,
                "aria-label": e ? `Close navigation menu` : `Open navigation menu`,
                children: e ? (0, V.jsx)(z, {
                    className: `size-5`,
                    "aria-hidden": `true`
                }) : (0, V.jsx)(O, {
                    className: `size-5`,
                    "aria-hidden": `true`
                })
            })]
        }), (0, V.jsx)(`nav`, {
            id: `mobile-navigation`,
            "aria-label": `Mobile navigation`,
            className: `mobile-navigation absolute inset-x-0 top-full border-b border-border bg-background px-5 shadow-elegant transition-all duration-300 lg:hidden ${e?`visible translate-y-0 opacity-100`:`invisible -translate-y-2 opacity-0`}`,
            children: (0, V.jsx)(`div`, {
                className: `mx-auto max-w-7xl py-4`,
                children: Y.map(r => (0, V.jsxs)(`a`, {
                    href: r.href,
                    onClick: () => t(!1),
                    tabIndex: e ? 0 : -1,
                    className: `flex items-center justify-between border-b border-border/60 py-4 text-base font-semibold last:border-0 ${n===r.id?`text-primary`:`text-foreground`}`,
                    children: [r.label, (0, V.jsx)(m, {
                        className: `size-4 text-muted-foreground`,
                        "aria-hidden": `true`
                    })]
                }, r.id))
            })
        })]
    })
}

function Z({
    children: e,
    className: t = ``,
    delay: n = 0
}) {
    let r = (0, l.useRef)(null),
        [i, a] = (0, l.useState)(!1);
    return (0, l.useEffect)(() => {
        let e = r.current;
        if (!e) return;
        if (window.matchMedia(`(prefers-reduced-motion: reduce)`).matches || !(`IntersectionObserver` in window)) {
            a(!0);
            return
        }
        let t = new IntersectionObserver(([e]) => {
            e ?.isIntersecting && (a(!0), t.disconnect())
        }, {
            threshold: .08,
            rootMargin: `0px 0px -32px 0px`
        });
        return t.observe(e), () => t.disconnect()
    }, []), (0, V.jsx)(`div`, {
        ref: r,
        className: `reveal ${i?`reveal-visible`:``} ${t}`,
        style: {
            transitionDelay: `${n}ms`
        },
        children: e
    })
}

function Q({
    number: e,
    eyebrow: t,
    title: n,
    description: r
}) {
    return (0, V.jsxs)(`div`, {
        className: `max-w-3xl`,
        children: [(0, V.jsxs)(`div`, {
            className: `mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-primary`,
            children: [(0, V.jsx)(`span`, {
                className: `font-mono text-[0.7rem] tracking-normal text-muted-foreground`,
                children: e
            }), (0, V.jsx)(`span`, {
                className: `h-px w-8 bg-primary/40`,
                "aria-hidden": `true`
            }), (0, V.jsx)(`span`, {
                children: t
            })]
        }), (0, V.jsx)(`h2`, {
            className: `font-display text-4xl leading-[1.06] tracking-[-0.025em] text-foreground sm:text-5xl lg:text-6xl`,
            children: n
        }), r ? (0, V.jsx)(`p`, {
            className: `mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg`,
            children: r
        }) : null]
    })
}
var $ = `mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12`;

function re() {
    return (0, V.jsxs)(`div`, {
        className: `min-h-screen overflow-x-clip bg-background text-foreground`,
        children: [(0, V.jsx)(`a`, {
            href: `#main-content`,
            className: `skip-link`,
            children: `Skip to content`
        }), (0, V.jsx)(X, {}), (0, V.jsxs)(`main`, {
            id: `main-content`,
            children: [(0,V.jsxs)("section",{id:"home",className:"reference-image-hero",children:[(0,V.jsx)("h1",{className:"sr-only",children:"Fathima Rummanah Rishan — Business & IT Portfolio"}),(0,V.jsx)("img",{src:"./assets/reference-hero.jpeg",alt:"Fathima Rummanah Rishan portfolio hero artwork",width:1215,height:1295,fetchPriority:"high"}),(0,V.jsx)("a",{className:"reference-hotspot reference-home",href:"#home","aria-label":"Home"}),(0,V.jsx)("a",{className:"reference-hotspot reference-about",href:"#about","aria-label":"About"}),(0,V.jsx)("a",{className:"reference-hotspot reference-portfolio",href:"#coursework","aria-label":"Portfolio"}),(0,V.jsx)("a",{className:"reference-hotspot reference-services",href:"#skills","aria-label":"Services"}),(0,V.jsx)("a",{className:"reference-hotspot reference-contact-nav",href:"#contact","aria-label":"Contact"}),(0,V.jsx)("a",{className:"reference-hotspot reference-talk",href:"#contact","aria-label":"Let’s Talk"}),(0,V.jsx)("a",{className:"reference-hotspot reference-explore",href:"#coursework","aria-label":"Explore My Work"}),(0,V.jsx)("a",{className:"reference-hotspot reference-about-cta",href:"#about","aria-label":"About Me"})]}), (0, V.jsx)(`section`, {
                id: `about`,
                className: `border-t border-border/60 py-24 sm:py-28 lg:py-36`,
                children: (0, V.jsxs)(`div`, {
                    className: $,
                    children: [(0, V.jsx)(Z, {
                        children: (0, V.jsx)(Q, {
                            number: `01`,
                            eyebrow: `About me`,
                            title: (0, V.jsxs)(V.Fragment, {
                                children: [`A strong foundation. `, (0, V.jsx)(`span`, {
                                    className: `italic text-primary`,
                                    children: `A forward-looking mindset.`
                                })]
                            })
                        })
                    }), (0, V.jsxs)(`div`, {
                        className: `mt-14 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20`,
                        children: [(0, V.jsxs)(Z, {
                            className: `space-y-6 text-base leading-8 text-muted-foreground sm:text-lg`,
                            children: [(0, V.jsx)(`p`, {
                                children: `I am an enthusiastic individual who has completed a Degree Foundation in Business and IT at AOG Campus, Kollonnawa. I have developed foundational knowledge in business fundamentals, information technology, basic HTML, graphic designing and software engineering.`
                            }), (0, V.jsx)(`p`, {
                                children: `I am a quick learner with good communication, problem-solving and teamwork skills. I am interested in exploring new opportunities, gaining practical experience and developing my professional career.`
                            }), (0, V.jsxs)(`div`, {
                                className: `flex items-center gap-3 pt-3 text-sm font-bold text-foreground`,
                                children: [(0, V.jsx)(`span`, {
                                    className: `h-px w-12 bg-primary`,
                                    "aria-hidden": `true`
                                }), `Curious to learn. Committed to grow.`]
                            })]
                        }), (0, V.jsx)(Z, {
                            delay: 120,
                            children: (0, V.jsxs)(`div`, {
                                className: `relative overflow-hidden rounded-3xl bg-primary p-7 text-primary-foreground shadow-elegant sm:p-9`,
                                children: [(0, V.jsx)(`div`, {
                                    className: `absolute -right-16 -top-16 size-48 rounded-full border border-primary-foreground/10`,
                                    "aria-hidden": `true`
                                }), (0, V.jsx)(`div`, {
                                    className: `absolute -right-8 -top-8 size-32 rounded-full border border-primary-foreground/10`,
                                    "aria-hidden": `true`
                                }), (0, V.jsx)(`p`, {
                                    className: `text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground/60`,
                                    children: `What I bring`
                                }), (0, V.jsx)(`h3`, {
                                    className: `mt-4 font-display text-3xl leading-tight sm:text-4xl`,
                                    children: `A positive approach to every new opportunity.`
                                }), (0, V.jsx)(`div`, {
                                    className: `mt-8 space-y-5`,
                                    children: [{
                                        icon: _,
                                        text: `Quick and enthusiastic learner`
                                    }, {
                                        icon: k,
                                        text: `Thoughtful communication`
                                    }, {
                                        icon: R,
                                        text: `Collaborative team mindset`
                                    }].map(e => (0, V.jsxs)(`div`, {
                                        className: `flex items-center gap-4 border-t border-primary-foreground/15 pt-5`,
                                        children: [(0, V.jsx)(e.icon, {
                                            className: `size-5 shrink-0 text-primary-foreground/70`,
                                            "aria-hidden": `true`
                                        }), (0, V.jsx)(`span`, {
                                            className: `text-sm font-semibold sm:text-base`,
                                            children: e.text
                                        })]
                                    }, e.text))
                                })]
                            })
                        })]
                    })]
                })
            }), (0, V.jsx)(`section`, {
                id: `education`,
                className: `bg-secondary/45 py-24 sm:py-28 lg:py-36`,
                children: (0, V.jsxs)(`div`, {
                    className: $,
                    children: [(0, V.jsx)(Z, {
                        children: (0, V.jsx)(Q, {
                            number: `02`,
                            eyebrow: `Education`,
                            title: (0, V.jsxs)(V.Fragment, {
                                children: [`Learning that shapes `, (0, V.jsx)(`span`, {
                                    className: `italic text-primary`,
                                    children: `my next chapter.`
                                })]
                            }),
                            description: `My academic foundation in business, information technology and essential digital skills.`
                        })
                    }), (0, V.jsxs)(`div`, {
                        className: `mt-14 max-w-5xl`,
                        children: [(0, V.jsx)(Z, {
                            children: (0, V.jsxs)(`article`, {
                                className: `grid grid-cols-[auto_minmax(0,1fr)] gap-5 sm:gap-7`,
                                children: [(0, V.jsxs)(`div`, {
                                    className: `flex flex-col items-center`,
                                    children: [(0, V.jsx)(`span`, {
                                        className: `flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-elegant`,
                                        children: (0, V.jsx)(ee, {
                                            className: `size-5`,
                                            "aria-hidden": `true`
                                        })
                                    }), (0, V.jsx)(`span`, {
                                        className: `mt-4 w-px flex-1 bg-primary/20`,
                                        "aria-hidden": `true`
                                    })]
                                }), (0, V.jsxs)(`div`, {
                                    className: `mb-10 rounded-3xl border border-border bg-card p-6 shadow-elegant sm:p-9`,
                                    children: [(0, V.jsxs)(`div`, {
                                        className: `flex flex-col gap-5 border-b border-border pb-7 sm:flex-row sm:items-start sm:justify-between`,
                                        children: [(0, V.jsxs)(`div`, {
                                            children: [(0, V.jsx)(`p`, {
                                                className: `mb-3 text-xs font-bold uppercase tracking-[0.18em] text-primary`,
                                                children: `Degree Foundation`
                                            }), (0, V.jsx)(`h3`, {
                                                className: `font-display text-3xl leading-tight text-foreground sm:text-4xl`,
                                                children: `Business and IT`
                                            }), (0, V.jsxs)(`p`, {
                                                className: `mt-4 flex items-center gap-2 text-sm font-semibold text-muted-foreground`,
                                                children: [(0, V.jsx)(N, {
                                                    className: `size-4 text-primary`,
                                                    "aria-hidden": `true`
                                                }), `AOG Campus – Kollonnawa`]
                                            })]
                                        }), (0, V.jsxs)(`span`, {
                                            className: `inline-flex w-fit items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-bold text-secondary-foreground`,
                                            children: [(0, V.jsx)(v, {
                                                className: `size-4`,
                                                "aria-hidden": `true`
                                            }), `October 2024 – January 2026`]
                                        })]
                                    }), (0, V.jsx)(`p`, {
                                        className: `mb-4 mt-7 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground`,
                                        children: `Subjects studied`
                                    }), (0, V.jsx)(`ul`, {
                                        className: `grid gap-3 sm:grid-cols-2`,
                                        children: q.map(e => (0, V.jsxs)(`li`, {
                                            className: `flex items-start gap-3 rounded-xl bg-background p-3.5 text-sm font-medium leading-6 text-foreground`,
                                            children: [(0, V.jsx)(b, {
                                                className: `mt-0.5 size-4 shrink-0 text-primary`,
                                                "aria-hidden": `true`
                                            }), e]
                                        }, e))
                                    })]
                                })]
                            })
                        }), (0, V.jsx)(Z, {
                            delay: 100,
                            children: (0, V.jsxs)(`article`, {
                                className: `grid grid-cols-[auto_minmax(0,1fr)] gap-5 sm:gap-7`,
                                children: [(0, V.jsx)(`div`, {
                                    className: `flex flex-col items-center`,
                                    children: (0, V.jsx)(`span`, {
                                        className: `flex size-12 items-center justify-center rounded-full border border-primary/25 bg-card text-primary`,
                                        children: (0, V.jsx)(_, {
                                            className: `size-5`,
                                            "aria-hidden": `true`
                                        })
                                    })
                                }), (0, V.jsx)(`div`, {
                                    className: `rounded-3xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-elegant sm:p-8`,
                                    children: (0, V.jsxs)(`div`, {
                                        className: `flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between`,
                                        children: [(0, V.jsxs)(`div`, {
                                            children: [(0, V.jsx)(`p`, {
                                                className: `mb-2 text-xs font-bold uppercase tracking-[0.18em] text-primary`,
                                                children: `School Education`
                                            }), (0, V.jsx)(`h3`, {
                                                className: `font-display text-2xl text-foreground sm:text-3xl`,
                                                children: `G.C.E Ordinary Level`
                                            })]
                                        }), (0, V.jsx)(`span`, {
                                            className: `w-fit rounded-full bg-secondary px-4 py-2 text-xs font-bold text-secondary-foreground`,
                                            children: `Completed: 2023 (2024)`
                                        })]
                                    })
                                })]
                            })
                        })]
                    })]
                })
            }), (0, V.jsx)(`section`, {
                id: `skills`,
                className: `py-24 sm:py-28 lg:py-36`,
                children: (0, V.jsxs)(`div`, {
                    className: $,
                    children: [(0, V.jsx)(Z, {
                        children: (0, V.jsx)(Q, {
                            number: `03`,
                            eyebrow: `Technical skills`,
                            title: (0, V.jsxs)(V.Fragment, {
                                children: [`A growing toolkit, `, (0, V.jsx)(`span`, {
                                    className: `italic text-primary`,
                                    children: `presented honestly.`
                                })]
                            }),
                            description: `Foundational digital and technical skills developed through my education and academic practice.`
                        })
                    }), (0, V.jsx)(`div`, {
                        className: `mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3`,
                        children: W.map((e, t) => (0, V.jsx)(Z, {
                            delay: t % 3 * 70,
                            className: `h-full`,
                            children: (0, V.jsxs)(`article`, {
                                className: `group flex h-full min-h-44 flex-col justify-between rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-elegant`,
                                children: [(0, V.jsxs)(`div`, {
                                    className: `flex items-start justify-between gap-4`,
                                    children: [(0, V.jsx)(`span`, {
                                        className: `flex size-12 items-center justify-center rounded-xl bg-secondary text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground`,
                                        children: (0, V.jsx)(e.icon, {
                                            className: `size-5`,
                                            "aria-hidden": `true`
                                        })
                                    }), e.level ? (0, V.jsx)(`span`, {
                                        className: `rounded-full border border-border bg-background px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.1em] text-muted-foreground`,
                                        children: e.level
                                    }) : null]
                                }), (0, V.jsxs)(`div`, {
                                    className: `mt-8 flex items-end justify-between gap-4`,
                                    children: [(0, V.jsx)(`h3`, {
                                        className: `text-base font-bold leading-6 text-foreground`,
                                        children: e.name
                                    }), (0, V.jsx)(`span`, {
                                        className: `font-mono text-xs text-muted-foreground`,
                                        children: String(t + 1).padStart(2, `0`)
                                    })]
                                })]
                            })
                        }, e.name))
                    }), (0, V.jsxs)(`div`, {
                        className: `mt-24 sm:mt-28`,
                        children: [(0, V.jsx)(Z, {
                            children: (0, V.jsxs)(`div`, {
                                className: `flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between`,
                                children: [(0, V.jsxs)(`div`, {
                                    children: [(0, V.jsx)(`p`, {
                                        className: `mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary`,
                                        children: `Beyond the technical`
                                    }), (0, V.jsx)(`h3`, {
                                        className: `font-display text-3xl text-foreground sm:text-5xl`,
                                        children: `Personal strengths`
                                    })]
                                }), (0, V.jsx)(`p`, {
                                    className: `max-w-md text-sm leading-7 text-muted-foreground`,
                                    children: `The qualities I bring to learning, collaboration and new challenges.`
                                })]
                            })
                        }), (0, V.jsx)(`div`, {
                            className: `mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5`,
                            children: G.map((e, t) => (0, V.jsx)(Z, {
                                delay: t % 5 * 45,
                                className: `h-full`,
                                children: (0, V.jsxs)(`div`, {
                                    className: `group flex h-full min-h-32 flex-col justify-between rounded-2xl border border-border bg-background p-5 transition-all duration-300 hover:border-primary/30 hover:bg-secondary/55`,
                                    children: [(0, V.jsxs)(`div`, {
                                        className: `flex items-center justify-between`,
                                        children: [(0, V.jsx)(y, {
                                            className: `size-4 text-primary`,
                                            "aria-hidden": `true`
                                        }), (0, V.jsx)(`span`, {
                                            className: `font-mono text-[0.65rem] text-muted-foreground`,
                                            children: String(t + 1).padStart(2, `0`)
                                        })]
                                    }), (0, V.jsx)(`p`, {
                                        className: `mt-6 text-sm font-bold leading-6 text-foreground`,
                                        children: e
                                    })]
                                })
                            }, e))
                        })]
                    })]
                })
            }), (0, V.jsx)(`section`, {
                id: `coursework`,
                className: `border-y border-border/60 bg-muted/55 py-24 sm:py-28 lg:py-36`,
                children: (0, V.jsxs)(`div`, {
                    className: $,
                    children: [(0, V.jsx)(Z, {
                        children: (0, V.jsx)(Q, {
                            number: `04`,
                            eyebrow: `Academic projects & coursework`,
                            title: (0, V.jsxs)(V.Fragment, {
                                children: [`Practical learning through `, (0, V.jsx)(`span`, {
                                    className: `italic text-primary`,
                                    children: `academic experience.`
                                })]
                            }),
                            description: `A snapshot of the assignments and practical learning completed during my studies.`
                        })
                    }), (0, V.jsx)(`div`, {
                        className: `mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3`,
                        children: K.map((e, t) => (0, V.jsx)(Z, {
                            delay: t % 3 * 80,
                            className: `h-full`,
                            children: (0, V.jsxs)(`article`, {
                                className: `group flex h-full min-h-72 flex-col rounded-3xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-elegant sm:p-8`,
                                children: [(0, V.jsxs)(`div`, {
                                    className: `flex items-center justify-between`,
                                    children: [(0, V.jsx)(`span`, {
                                        className: `flex size-12 items-center justify-center rounded-full bg-secondary text-primary`,
                                        children: (0, V.jsx)(e.icon, {
                                            className: `size-5`,
                                            "aria-hidden": `true`
                                        })
                                    }), (0, V.jsxs)(`span`, {
                                        className: `font-mono text-xs text-muted-foreground`,
                                        children: [`/`, String(t + 1).padStart(2, `0`)]
                                    })]
                                }), (0, V.jsxs)(`div`, {
                                    className: `mt-10`,
                                    children: [(0, V.jsx)(`p`, {
                                        className: `mb-3 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-primary`,
                                        children: `Academic coursework`
                                    }), (0, V.jsx)(`h3`, {
                                        className: `font-display text-2xl leading-tight text-foreground`,
                                        children: e.title
                                    }), (0, V.jsx)(`p`, {
                                        className: `mt-4 text-sm leading-7 text-muted-foreground`,
                                        children: e.description
                                    })]
                                }), (0, V.jsxs)(`div`, {
                                    className: `mt-auto flex items-center gap-2 pt-7 text-xs font-bold text-foreground`,
                                    children: [(0, V.jsx)(b, {
                                        className: `size-4 text-primary`,
                                        "aria-hidden": `true`
                                    }), `Completed through study`]
                                })]
                            })
                        }, e.title))
                    })]
                })
            }), (0, V.jsx)(`section`, {
                id: `languages`,
                className: `py-24 sm:py-28`,
                children: (0, V.jsx)(`div`, {
                    className: $,
                    children: (0, V.jsxs)(`div`, {
                        className: `grid items-end gap-10 lg:grid-cols-[0.8fr_1.2fr]`,
                        children: [(0, V.jsx)(Z, {
                            children: (0, V.jsxs)(`div`, {
                                children: [(0, V.jsxs)(`div`, {
                                    className: `mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-primary`,
                                    children: [(0, V.jsx)(te, {
                                        className: `size-4`,
                                        "aria-hidden": `true`
                                    }), `Languages`]
                                }), (0, V.jsxs)(`h2`, {
                                    className: `font-display text-4xl leading-tight text-foreground sm:text-5xl`,
                                    children: [`Connecting across `, (0, V.jsx)(`span`, {
                                        className: `italic text-primary`,
                                        children: `languages.`
                                    })]
                                })]
                            })
                        }), (0, V.jsx)(`div`, {
                            className: `grid gap-4 sm:grid-cols-3`,
                            children: J.map((e, t) => (0, V.jsx)(Z, {
                                delay: t * 80,
                                children: (0, V.jsxs)(`div`, {
                                    className: `group rounded-2xl border border-border bg-card p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-elegant`,
                                    children: [(0, V.jsx)(`span`, {
                                        className: `mx-auto flex size-11 items-center justify-center rounded-full bg-secondary font-display text-lg italic text-primary`,
                                        children: e.charAt(0)
                                    }), (0, V.jsx)(`h3`, {
                                        className: `mt-4 text-base font-bold text-foreground`,
                                        children: e
                                    }), (0, V.jsx)(`p`, {
                                        className: `mt-1 text-xs text-muted-foreground`,
                                        children: `Language`
                                    })]
                                })
                            }, e))
                        })]
                    })
                })
            }), (0, V.jsx)(`section`, {
                id: `career`,
                className: `pb-24 sm:pb-28 lg:pb-36`,
                children: (0, V.jsx)(`div`, {
                    className: $,
                    children: (0, V.jsx)(Z, {
                        children: (0, V.jsxs)(`div`, {
                            className: `relative isolate overflow-hidden rounded-[2rem] bg-primary px-6 py-14 text-primary-foreground shadow-elegant sm:px-12 sm:py-16 lg:px-20 lg:py-20`,
                            children: [(0, V.jsx)(`div`, {
                                className: `absolute -right-28 -top-28 -z-10 size-96 rounded-full border border-primary-foreground/10`,
                                "aria-hidden": `true`
                            }), (0, V.jsx)(`div`, {
                                className: `absolute -right-16 -top-16 -z-10 size-72 rounded-full border border-primary-foreground/10`,
                                "aria-hidden": `true`
                            }), (0, V.jsxs)(`div`, {
                                className: `grid gap-10 lg:grid-cols-[auto_1fr_auto] lg:items-end lg:gap-12`,
                                children: [(0, V.jsx)(`span`, {
                                    className: `flex size-14 items-center justify-center rounded-full border border-primary-foreground/20 bg-primary-foreground/10`,
                                    children: (0, V.jsx)(I, {
                                        className: `size-6`,
                                        "aria-hidden": `true`
                                    })
                                }), (0, V.jsxs)(`div`, {
                                    className: `max-w-4xl`,
                                    children: [(0, V.jsx)(`p`, {
                                        className: `mb-5 text-xs font-bold uppercase tracking-[0.22em] text-primary-foreground/60`,
                                        children: `Career objective`
                                    }), (0, V.jsx)(`blockquote`, {
                                        className: `font-display text-3xl leading-[1.25] sm:text-4xl lg:text-[2.65rem]`,
                                        children: `“My goal is to begin my professional journey in a challenging and supportive environment where I can apply my existing knowledge, develop new skills, gain practical experience and grow into a capable professional.”`
                                    })]
                                }), (0, V.jsxs)(`a`, {
                                    href: `#contact`,
                                    className: `group inline-flex w-fit items-center gap-3 rounded-full bg-primary-foreground px-6 py-3.5 text-sm font-bold text-primary transition-transform duration-300 hover:-translate-y-1`,
                                    children: [`Let's connect`, (0, V.jsx)(m, {
                                        className: `size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5`,
                                        "aria-hidden": `true`
                                    })]
                                })]
                            })]
                        })
                    })
                })
            }), (0, V.jsx)(`section`, {
                id: `contact`,
                className: `border-t border-border/60 bg-secondary/40 py-24 sm:py-28 lg:py-36`,
                children: (0, V.jsx)(`div`, {
                    className: $,
                    children: (0, V.jsxs)(`div`, {
                        className: `grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20`,
                        children: [(0, V.jsx)(Z, {
                            children: (0, V.jsxs)(`div`, {
                                children: [(0, V.jsxs)(`div`, {
                                    className: `mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-primary`,
                                    children: [(0, V.jsx)(`span`, {
                                        className: `font-mono text-[0.7rem] tracking-normal text-muted-foreground`,
                                        children: `05`
                                    }), (0, V.jsx)(`span`, {
                                        className: `h-px w-8 bg-primary/40`,
                                        "aria-hidden": `true`
                                    }), `Contact`]
                                }), (0, V.jsxs)(`h2`, {
                                    className: `font-display text-5xl leading-[1.02] tracking-[-0.03em] text-foreground sm:text-6xl lg:text-7xl`,
                                    children: [`Let's start a `, (0, V.jsx)(`span`, {
                                        className: `italic text-primary`,
                                        children: `conversation.`
                                    })]
                                }), (0, V.jsx)(`p`, {
                                    className: `mt-7 max-w-lg text-base leading-8 text-muted-foreground sm:text-lg`,
                                    children: `Interested in connecting or discussing an opportunity? I would be happy to hear from you.`
                                }), (0, V.jsxs)(`div`, {
                                    className: `mt-8 flex items-center gap-3 text-sm font-semibold text-foreground`,
                                    children: [(0, V.jsx)(w, {
                                        className: `size-5 text-primary`,
                                        "aria-hidden": `true`
                                    }), `Open to learning and professional opportunities`]
                                })]
                            })
                        }), (0, V.jsx)(Z, {
                            delay: 120,
                            children: (0, V.jsxs)(`div`, {
                                className: `rounded-3xl border border-border bg-card p-6 shadow-elegant sm:p-9`,
                                children: [(0, V.jsxs)(`div`, {
                                    className: `flex items-center gap-4 border-b border-border pb-6`,
                                    children: [(0, V.jsx)(`span`, {
                                        className: `flex size-12 shrink-0 items-center justify-center rounded-full bg-secondary text-primary`,
                                        children: (0, V.jsx)(L, {
                                            className: `size-5`,
                                            "aria-hidden": `true`
                                        })
                                    }), (0, V.jsxs)(`div`, {
                                        className: `min-w-0`,
                                        children: [(0, V.jsx)(`p`, {
                                            className: `text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground`,
                                            children: `Name`
                                        }), (0, V.jsx)(`h3`, {
                                            className: `mt-1 text-base font-bold text-foreground sm:text-lg`,
                                            children: `Fathima Rummanah Rishan`
                                        })]
                                    })]
                                }), (0, V.jsxs)(`div`, {
                                    className: `divide-y divide-border`,
                                    children: [(0, V.jsxs)(`a`, {
                                        href: `mailto:fathimarummana2006@gmail.com`,
                                        className: `group grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 py-5`,
                                        children: [(0, V.jsx)(E, {
                                            className: `size-5 text-primary`,
                                            "aria-hidden": `true`
                                        }), (0, V.jsxs)(`span`, {
                                            className: `min-w-0`,
                                            children: [(0, V.jsx)(`span`, {
                                                className: `block text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground`,
                                                children: `Email`
                                            }), (0, V.jsx)(`span`, {
                                                className: `mt-1 block break-all text-sm font-semibold text-foreground transition-colors group-hover:text-primary sm:text-base`,
                                                children: `fathimarummana2006@gmail.com`
                                            })]
                                        })]
                                    }), (0, V.jsxs)(`a`, {
                                        href: `tel:+94768778445`,
                                        className: `group grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 py-5`,
                                        children: [(0, V.jsx)(M, {
                                            className: `size-5 text-primary`,
                                            "aria-hidden": `true`
                                        }), (0, V.jsxs)(`span`, {
                                            children: [(0, V.jsx)(`span`, {
                                                className: `block text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground`,
                                                children: `Phone`
                                            }), (0, V.jsx)(`span`, {
                                                className: `mt-1 block text-sm font-semibold text-foreground transition-colors group-hover:text-primary sm:text-base`,
                                                children: `0768778445`
                                            })]
                                        })]
                                    }), (0, V.jsxs)(`div`, {
                                        className: `grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 py-5`,
                                        children: [(0, V.jsx)(D, {
                                            className: `size-5 text-primary`,
                                            "aria-hidden": `true`
                                        }), (0, V.jsxs)(`span`, {
                                            children: [(0, V.jsx)(`span`, {
                                                className: `block text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground`,
                                                children: `Location`
                                            }), (0, V.jsx)(`span`, {
                                                className: `mt-1 block text-sm font-semibold text-foreground sm:text-base`,
                                                children: `Sri Lanka`
                                            })]
                                        })]
                                    })]
                                }), (0, V.jsxs)(`div`, {
                                    className: `mt-3 flex flex-col gap-3 sm:flex-row`,
                                    children: [(0, V.jsxs)(`a`, {
                                        href: `mailto:fathimarummana2006@gmail.com`,
                                        className: `group inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-elegant`,
                                        children: [(0, V.jsx)(E, {
                                            className: `size-4`,
                                            "aria-hidden": `true`
                                        }), `Email Me`]
                                    }), (0, V.jsxs)(`a`, {
                                        href: `tel:+94768778445`,
                                        className: `inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-border bg-background px-5 py-3 text-sm font-bold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:bg-secondary`,
                                        children: [(0, V.jsx)(M, {
                                            className: `size-4`,
                                            "aria-hidden": `true`
                                        }), `Contact Me`]
                                    })]
                                })]
                            })
                        })]
                    })
                })
            })]
        }), (0, V.jsx)(`footer`, {
            className: `bg-foreground text-background`,
            children: (0, V.jsx)(`div`, {
                className: `${$} py-10`,
                children: (0, V.jsxs)(`div`, {
                    className: `flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between`,
                    children: [(0, V.jsxs)(`a`, {
                        href: `#home`,
                        className: `flex items-center gap-3`,
                        "aria-label": `Back to the homepage`,
                        children: [(0, V.jsx)(`span`, {
                            className: `flex size-11 items-center justify-center rounded-full border border-background/20 font-display text-lg`,
                            children: `FR`
                        }), (0, V.jsxs)(`span`, {
                            children: [(0, V.jsx)(`span`, {
                                className: `block text-sm font-bold`,
                                children: `Fathima Rummanah Rishan`
                            }), (0, V.jsx)(`span`, {
                                className: `mt-1 block text-xs text-background/60`,
                                children: `Aspiring Business & IT Professional`
                            })]
                        })]
                    }), (0, V.jsxs)(`div`, {
                        className: `flex flex-col gap-3 text-xs text-background/60 sm:items-end`,
                        children: [(0, V.jsx)(`p`, {
                            children: `© 2026 Fathima Rummanah Rishan`
                        }), (0, V.jsx)(`p`, {
                            children: `Designed with purpose. Built for new beginnings.`
                        })]
                    })]
                })
            })
        }), (0, V.jsx)(U, {})]
    })
}
export {
    re as component
};
