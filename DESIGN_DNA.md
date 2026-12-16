# 🧬 DESIGN DNA — CompareStay

> Ye principles **permanent** hain — koi bhi naya feature/component inhi ke andar
> banta hai. Rules todne se pehle do baar sochna. 🙏

---

## DNA #1 — "Android pe iPhone jaisa feel" (SUPER SMOOTH) 📱

**Goal:** Android user ko lage ki wo iPhone chala raha hai — har interaction
butter-smooth, tactile, premium.

### Rules (CSS + JS dono me enforce)

| # | Rule | Kahan |
|---|------|-------|
| 1 | **Sirf spring/bounce curves** — `var(--spring)` = `cubic-bezier(0.32, 0.72, 0, 1)` (iOS native feel), `var(--bounce)` = `cubic-bezier(0.34, 1.56, 0.64, 1)` (overshoot) | `styles.css :root` |
| 2 | **Har tappable pe press feedback** — `:active { transform: scale(0.9–0.97) }` + spring transition | chips, buttons, cards, steps, iconbtn |
| 3 | **Haptic feedback** — `navigator.vibrate(8–20ms)` har `[data-act]` tap pe (Android pe buzz = iPhone Taptic feel) | `app.js → haptic()` |
| 4 | **Frosted glass** — sticky topbar, filterbar, sheets pe `backdrop-filter: blur()` | bars + sheets |
| 5 | **Momentum scroll** — horizontal rows pe `-webkit-overflow-scrolling: touch` + `overscroll-behavior-x: contain` | `.chips.scroll`, `.nbrow`, `.fwrap`, `.sug` |
| 6 | **Tap/select flash ZERO** — `-webkit-tap-highlight-color: transparent`, body pe `user-select: none` (sirf `input/textarea` me text select) | `body` |
| 7 | **Pull-to-refresh band** — `overscroll-behavior-y: contain` on body (galti se page refresh nahi) | `body` |
| 8 | **Details hamesha BOTTOM-SHEET me** — neeche se spring ke saath upar aata hai, backdrop blur | `openModal()` |
| 9 | **44px+ tap targets** — chhota button mat banao | sab `.btn`, `.chip` |
| 10 | **GPU-only animations** — sirf `transform` + `opacity` animate karo; layout properties (width/height/top) animate mat karo | sab keyframes |
| 11 | **`will-change: transform`** sirf heavy movers pe (`.tray`, `.sheet`) | sheets |
| 12 | **Reduced-motion respect** — `prefers-reduced-motion` pe sab animations off | `@media` block |

### Checklist naya component banate waqt

- [ ] Transition/animation `var(--spring)` ya `var(--bounce)` use kar raha hai? (plain `ease` nahi)
- [ ] `:active` scale feedback hai?
- [ ] Tap target ≥ 44px?
- [ ] Animate sirf `transform`/`opacity`?
- [ ] Scroll container hai toh momentum + `overscroll-behavior` laga?
- [ ] Tap-highlight/user-select flash nahi aa raha?

---

## DNA #2 — GenZ-lite marketplace (Nov 2026 refresh) 🛍️

Pehle dark neon tha; ab **PG Dekho jaisa clean marketplace** + apni GenZ
personality. Energy copy/motion me hai, colours me nahi.

- **Light warm canvas** (cream `#fbf8f3`) + **white cards** + soft shadows
- **Orange = primary action** — buttons, active steps/chips, distance badges
- **Purple = sirf AI + brand accents** — logo, AI badge, AI undo
- Pastel emoji tiles (heavy neon gradients nahi), clean 1px borders
- Hinglish microcopy + emoji badges + chunky Sora headings = personality intact
- Springy motion + haptics = GenZ energy, bina visual noise ke
- Zero-broker, student-first tone

## DNA #3 — Bhasha sabki apni 🌐

- 5 languages: Hinglish, English, മലയാളം+English, தமிழ்+English, తెలుగు+English
- First-launch pe language chooser — localStorage me save (`cpg-lang`)
- Settings ⚙️ (topbar) se kabhi bhi switch — instantly re-render
- "+English" mode = native script labels me English terms natural mix (asli Indian app feel)
- Data (college/PG names) English me hi — realistic

---

*File ka history: DNA #1 user requirement se aaya — "Android waale ko lage ki
main iPhone chala raha hoon, super smooth." (Nov 2026)*
