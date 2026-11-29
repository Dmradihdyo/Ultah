import { birthdayConfig } from "../config/birthdayConfig.js";
import { audioManager } from "../audio/audioManager.js";

/**
 * BirthdaySequence — Single source of truth for the exact 0s / 2s / 7s reveal:
 *   0.0s: Laptop turns on with electronic glitch (7000ms total)
 *   2.0s: External monitor turns on with birthday message & fireworks (5000ms total)
 *   7.0s: Both displays power off and return to idle state
 */
export class BirthdaySequence {
  constructor({ getLaptopScreenEl, getMonitorScreenEl, onComplete }) {
    this.getLaptopScreenEl = getLaptopScreenEl;
    this.getMonitorScreenEl = getMonitorScreenEl;
    this.onComplete = onComplete;
    this.isRunning = false;
    this.timers = [];
    this.rafId = null;
    this.gsapTimelines = [];
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;

    const { laptopActiveMs, monitorDelayMs } = birthdayConfig.sequenceTimings;

    // 0.0s — Laptop turns on with glitch + glitch audio
    this._startLaptopGlitch();
    audioManager.startGlitch();

    // 2.0s — External monitor turns on with birthday message + fireworks + birthday audio
    const monitorStartTimer = setTimeout(() => {
      if (!this.isRunning) return;
      this._startMonitorBirthday();
      audioManager.startBirthday();
    }, monitorDelayMs);
    this.timers.push(monitorStartTimer);

    // 7.0s — Both screens turn off, audio stops, return to idle
    const endTimer = setTimeout(() => {
      if (!this.isRunning) return;
      this._powerOffAll();
    }, laptopActiveMs);
    this.timers.push(endTimer);
  }

  _startLaptopGlitch() {
    const laptopEl = this.getLaptopScreenEl();
    if (!laptopEl) return;

    const overlay = document.createElement("div");
    overlay.id = "laptop-glitch-layer";
    overlay.className = "pointer-events-none absolute inset-0 overflow-hidden bg-[#0a1016]";
    overlay.innerHTML = `
      <!-- Electronic Signal Interference Base -->
      <div class="absolute inset-0 opacity-90"
           style="background: linear-gradient(180deg, rgba(18,34,46,0.9), rgba(8,12,18,0.96));"></div>

      <!-- Horizontal Scanlines -->
      <div class="absolute inset-0 opacity-55"
           style="background: repeating-linear-gradient(0deg, rgba(0,0,0,0.45) 0px, rgba(0,0,0,0.45) 1px, transparent 1px, transparent 3px);"></div>

      <!-- RGB Chromatic Split Bars -->
      <div id="glitch-bar-1" class="absolute inset-x-0 top-[22%] h-[10%] bg-cyan-400/25 mix-blend-screen"></div>
      <div id="glitch-bar-2" class="absolute inset-x-0 top-[56%] h-[14%] bg-rose-500/25 mix-blend-screen"></div>
      <div id="glitch-bar-3" class="absolute inset-x-0 top-[76%] h-[6%] bg-emerald-400/25 mix-blend-screen"></div>

      <!-- Subtle Signal Text -->
      <div class="absolute inset-0 flex flex-col items-center justify-center px-2 text-center">
        <span id="glitch-signal-text"
              class="font-mono text-[9px] sm:text-[11px] tracking-[0.22em] text-cyan-200/80 uppercase"
              style="text-shadow: -2px 0 rgba(244,63,94,0.75), 2px 0 rgba(34,211,238,0.75);">
          SIGNAL // 0xBDAY
        </span>
      </div>
    `;

    laptopEl.appendChild(overlay);

    if (!this.reducedMotion && window.gsap) {
      const bar1 = overlay.querySelector("#glitch-bar-1");
      const bar2 = overlay.querySelector("#glitch-bar-2");
      const bar3 = overlay.querySelector("#glitch-bar-3");
      const textEl = overlay.querySelector("#glitch-signal-text");

      const tl = window.gsap.timeline({ repeat: -1 });
      tl.fromTo(overlay, { opacity: 0.25 }, { opacity: 1, duration: 0.08 })
        .to(overlay, { opacity: 0.65, duration: 0.06 })
        .to(overlay, { opacity: 1, duration: 0.12 })
        .to(bar1, { y: 18, x: -6, scaleY: 1.4, duration: 0.11, ease: "steps(2)" })
        .to(bar2, { y: -22, x: 8, opacity: 0.55, duration: 0.09, ease: "steps(2)" }, "<")
        .to(bar3, { y: -12, x: -4, duration: 0.1, ease: "steps(2)" }, "<")
        .to(textEl, { x: 3, skewX: 8, opacity: 0.7, duration: 0.08, ease: "steps(2)" }, "<")
        .to([bar1, bar2, bar3, textEl], {
          x: 0,
          y: 0,
          skewX: 0,
          scaleY: 1,
          opacity: 0.9,
          duration: 0.14,
          ease: "steps(3)",
        });

      this.gsapTimelines.push(tl);
    }
  }

  _startMonitorBirthday() {
    const monitorEl = this.getMonitorScreenEl();
    if (!monitorEl) return;

    const { headline, recipientName, subMessage } = birthdayConfig.birthdayDisplay;

    const overlay = document.createElement("div");
    overlay.id = "monitor-birthday-layer";
    overlay.className =
      "pointer-events-none absolute inset-0 overflow-hidden flex flex-col items-center justify-center text-center px-3 sm:px-6";
    overlay.style.background =
      "radial-gradient(circle at 50% 42%, #291c3a 0%, #140f24 58%, #090712 100%)";

    overlay.innerHTML = `
      <!-- Confetti & Fireworks Canvas confined to Monitor -->
      <canvas id="birthday-fx-canvas" class="pointer-events-none absolute inset-0 w-full h-full"></canvas>

      <!-- Warm CRT/LCD Power-on Flash -->
      <div id="monitor-flash" class="pointer-events-none absolute inset-0 bg-amber-100 opacity-0"></div>

      <!-- Birthday Typography -->
      <div id="birthday-copy" class="relative z-10 flex flex-col items-center gap-1 sm:gap-2">
        <h2 class="text-sm sm:text-2xl lg:text-3xl font-bold tracking-wider text-amber-200 drop-shadow-[0_2px_12px_rgba(251,191,36,0.55)]">
          ${this._escapeHtml(headline)}
        </h2>
        ${
          recipientName
            ? `<p class="text-[11px] sm:text-base font-semibold text-rose-200 tracking-wide">${this._escapeHtml(recipientName)}</p>`
            : ""
        }
        ${
          subMessage
            ? `<p class="max-w-[88%] text-[8px] sm:text-xs text-stone-200/90 leading-snug">${this._escapeHtml(subMessage)}</p>`
            : ""
        }
      </div>
    `;

    monitorEl.appendChild(overlay);

    const flash = overlay.querySelector("#monitor-flash");
    const copy = overlay.querySelector("#birthday-copy");

    if (!this.reducedMotion && window.gsap) {
      const tl = window.gsap.timeline();
      tl.fromTo(overlay, { scaleY: 0.04, opacity: 0.4 }, { scaleY: 1, opacity: 1, duration: 0.28, ease: "power3.out" })
        .fromTo(flash, { opacity: 0.8 }, { opacity: 0, duration: 0.35, ease: "sine.out" }, "<")
        .fromTo(copy, { scale: 0.86, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, "-=0.15");
      this.gsapTimelines.push(tl);
    }

    this._runFireworks(overlay.querySelector("#birthday-fx-canvas"));
  }

  _runFireworks(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(180, Math.floor(rect.width));
    const h = Math.max(100, Math.floor(rect.height));
    canvas.width = w;
    canvas.height = h;

    const palette = ["#fcd34d", "#fb7185", "#38bdf8", "#a78bfa", "#34d399", "#fde68a"];
    const particles = [];

    const spawnBurst = (cx, cy) => {
      const count = this.reducedMotion ? 10 : 28;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = 1.1 + Math.random() * 2.6;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.4,
          size: 1.6 + Math.random() * 2.2,
          color: palette[Math.floor(Math.random() * palette.length)],
          alpha: 1,
          decay: 0.015 + Math.random() * 0.014,
          isConfetti: Math.random() > 0.45,
          rot: Math.random() * Math.PI,
        });
      }
    };

    // Initial bursts
    spawnBurst(w * 0.26, h * 0.34);
    spawnBurst(w * 0.74, h * 0.3);

    const burstTimer = setInterval(() => {
      if (!this.isRunning) return;
      spawnBurst(w * (0.2 + Math.random() * 0.6), h * (0.2 + Math.random() * 0.42));
    }, 850);
    this.timers.push(burstTimer);

    const tick = () => {
      if (!this.isRunning) return;
      ctx.clearRect(0, 0, w, h);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.045; // gravity
        p.vx *= 0.985;
        p.alpha -= p.decay;
        p.rot += 0.1;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.translate(p.x, p.y);
        if (p.isConfetti) {
          ctx.rotate(p.rot);
          ctx.fillRect(-p.size, -p.size * 0.5, p.size * 2, p.size);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.75, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      this.rafId = requestAnimationFrame(tick);
    };

    this.rafId = requestAnimationFrame(tick);
  }

  _powerOffAll() {
    audioManager.stopAll();
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }

    const laptopLayer = this.getLaptopScreenEl()?.querySelector("#laptop-glitch-layer");
    const monitorLayer = this.getMonitorScreenEl()?.querySelector("#monitor-birthday-layer");

    const finalize = () => {
      this.cleanup();
      this.onComplete();
    };

    if (!this.reducedMotion && window.gsap && (laptopLayer || monitorLayer)) {
      const targets = [laptopLayer, monitorLayer].filter(Boolean);
      const tl = window.gsap.timeline({ onComplete: finalize });
      tl.to(targets, {
        scaleY: 0.02,
        opacity: 0,
        duration: 0.24,
        ease: "power2.in",
      });
      this.gsapTimelines.push(tl);
    } else {
      finalize();
    }
  }

  cleanup() {
    this.isRunning = false;
    this.timers.forEach((t) => {
      clearTimeout(t);
      clearInterval(t);
    });
    this.timers = [];

    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }

    this.gsapTimelines.forEach((tl) => tl.kill());
    this.gsapTimelines = [];

    const laptopLayer = this.getLaptopScreenEl()?.querySelector("#laptop-glitch-layer");
    if (laptopLayer) laptopLayer.remove();

    const monitorLayer = this.getMonitorScreenEl()?.querySelector("#monitor-birthday-layer");
    if (monitorLayer) monitorLayer.remove();

    audioManager.stopAll();
  }

  _escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
}
