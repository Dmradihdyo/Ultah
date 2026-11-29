import { birthdayConfig } from "../config/birthdayConfig.js";
import { audioManager } from "../audio/audioManager.js";
import {
  generateOakTexture,
  generatePlasterTexture,
  probeImageExists,
} from "../utils/proceduralTextures.js";

/**
 * DoorScene — Realistic light-oak wooden door with matte-black smart lock & keypad.
 * Supports pointer/touch and physical keyboard input (0-9, Backspace, Enter).
 */
export class DoorScene {
  constructor(container, { onUnlockComplete }) {
    this.container = container;
    this.onUnlockComplete = onUnlockComplete;
    this.enteredPin = "";
    this.isLocked = false;
    this.isUnlocking = false;
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.handleKeyDown = this._onKeyDown.bind(this);
  }

  async mount() {
    const hasCustomDoor = birthdayConfig.assets.useCustomAssets
      ? await probeImageExists(birthdayConfig.assets.doorImage)
      : false;
    const oakUrl = generateOakTexture(512, 820, [198, 154, 108]);
    const frameOakUrl = generateOakTexture(256, 820, [174, 130, 88]);
    const plasterUrl = generatePlasterTexture(512, 512);

    this.container.innerHTML = `
      <div class="door-stage relative w-full h-full overflow-hidden select-none flex items-center justify-center"
           style="background-image: url('${plasterUrl}'); background-size: 420px 420px;">
        <!-- Warm architectural side lighting & vignette -->
        <div class="pointer-events-none absolute inset-0"
             style="background: radial-gradient(circle at 24% 30%, rgba(255, 241, 214, 0.42), rgba(215, 196, 172, 0.25) 48%, rgba(56, 42, 30, 0.45) 100%);"></div>

        <!-- Subtle baseboard & architectural floor shadow -->
        <div class="pointer-events-none absolute bottom-0 inset-x-0 h-14 sm:h-16 border-t border-stone-400/30"
             style="background: linear-gradient(to bottom, #cbbba6, #b7a58e);"></div>
        <div class="pointer-events-none absolute bottom-0 inset-x-0 h-28"
             style="background: linear-gradient(to top, rgba(30,20,12,0.38), transparent);"></div>

        <!-- Camera wrapper for push-through transition -->
        <div id="door-camera" class="relative w-full h-full flex items-center justify-center pt-4 sm:pt-8 pb-0"
             style="perspective: 1500px; transform-style: preserve-3d;">

          <!-- Outer Door Frame -->
          <div class="relative w-[min(86vw,430px)] sm:w-[min(62vw,470px)] lg:w-[min(36vw,490px)] h-[88%] sm:h-[90%] rounded-t-[4px] shadow-[0_24px_70px_rgba(24,16,10,0.42)] flex p-[14px] sm:p-[18px] pb-0"
               style="background-image: url('${frameOakUrl}'); background-size: cover; box-shadow: inset 0 2px 4px rgba(255,240,215,0.35), 0 24px 60px rgba(28,18,10,0.45);">

            <!-- Inner room reveal behind door (visible when door swings open) -->
            <div id="door-interior-reveal"
                 class="absolute inset-[14px] sm:inset-[18px] bottom-0 overflow-hidden rounded-t-[2px]"
                 style="background: radial-gradient(circle at 55% 45%, #f5e2c4 0%, #c9a780 42%, #4a3525 100%);">
              <div class="absolute inset-0 opacity-60"
                   style="background: linear-gradient(120deg, rgba(255,244,218,0.65), transparent 60%);"></div>
            </div>

            <!-- Swinging Door Leaf -->
            <div id="door-leaf"
                 class="relative w-full h-full rounded-t-[2px] origin-left"
                 style="transform-style: preserve-3d; will-change: transform;
                        background-image: url('${hasCustomDoor ? birthdayConfig.assets.doorImage : oakUrl}');
                        background-size: cover; background-position: center;
                        box-shadow: inset -2px 0 6px rgba(0,0,0,0.22), inset 2px 0 4px rgba(255,242,220,0.25), 6px 0 18px rgba(0,0,0,0.28);">

              <!-- Minimalist architectural panel grooves (only when using procedural wood) -->
              ${
                hasCustomDoor
                  ? ""
                  : `
              <div class="pointer-events-none absolute inset-x-[12%] top-[7%] bottom-[8%] border border-amber-950/15 rounded-[2px] shadow-[inset_0_1px_2px_rgba(0,0,0,0.14),0_1px_0_rgba(255,240,210,0.22)]"></div>
              <div class="pointer-events-none absolute inset-x-[18%] top-[12%] h-[34%] border border-amber-950/10 rounded-[1px]"></div>
              <div class="pointer-events-none absolute inset-x-[18%] bottom-[13%] h-[36%] border border-amber-950/10 rounded-[1px]"></div>
              `
              }

              <!-- Subtle hinge hardware on left edge -->
              <div class="pointer-events-none absolute left-0 top-[18%] w-2 h-10 bg-gradient-to-r from-stone-700 to-stone-500 rounded-r-sm opacity-80"></div>
              <div class="pointer-events-none absolute left-0 bottom-[22%] w-2 h-10 bg-gradient-to-r from-stone-700 to-stone-500 rounded-r-sm opacity-80"></div>

              <!-- Matte-Black Smart Door Lock Assembly -->
              <div id="smart-lock"
                   class="absolute right-[7%] sm:right-[8%] top-[50%] -translate-y-1/2 w-[154px] sm:w-[172px] rounded-[14px] p-2.5 sm:p-3 flex flex-col items-center"
                   style="background: linear-gradient(155deg, #27292e 0%, #141518 65%, #0c0d0f 100%);
                          box-shadow: -8px 14px 26px rgba(18,11,6,0.52), -1px 0 0 rgba(255,255,255,0.08), inset 0 1px 1px rgba(255,255,255,0.14);">

                <!-- Top Status LED & Prompt -->
                <div class="w-full flex items-center justify-between px-1 mb-1.5">
                  <span id="lock-led" class="w-2 h-2 rounded-full bg-amber-300/75 shadow-[0_0_8px_rgba(252,211,77,0.7)] transition-colors duration-200"></span>
                  <span class="text-[9px] tracking-[0.18em] uppercase text-stone-400 font-medium">Smart Lock</span>
                </div>

                <!-- PIN Dots Display -->
                <div id="pin-dots"
                     class="w-full h-8 rounded-lg bg-black/75 border border-white/10 flex items-center justify-center gap-2 px-2 mb-2 shadow-inner"
                     aria-label="Indikator PIN">
                  ${Array.from({ length: birthdayConfig.pin.length })
                    .map(
                      (_, idx) =>
                        `<span data-dot="${idx}" class="w-2 h-2 rounded-full bg-stone-700 transition-all duration-150"></span>`
                    )
                    .join("")}
                </div>

                <!-- Numeric Keypad (0-9, Backspace, Confirm) -->
                <div class="grid grid-cols-3 gap-1.5 w-full mb-2.5" role="group" aria-label="Keypad PIN">
                  ${[1, 2, 3, 4, 5, 6, 7, 8, 9]
                    .map(
                      (n) => `
                    <button type="button" data-key="${n}"
                            class="keypad-btn h-8 sm:h-9 rounded-md bg-stone-800/80 hover:bg-stone-700/90 active:scale-95 text-stone-100 text-sm font-medium border border-white/10 transition focus:outline-none focus:ring-2 focus:ring-amber-300/70 cursor-pointer">
                      ${n}
                    </button>`
                    )
                    .join("")}
                  <button type="button" data-action="backspace" aria-label="Hapus digit terakhir"
                          class="keypad-btn h-8 sm:h-9 rounded-md bg-stone-800/60 hover:bg-stone-700/80 active:scale-95 text-stone-300 text-xs font-medium border border-white/10 transition focus:outline-none focus:ring-2 focus:ring-amber-300/70 cursor-pointer flex items-center justify-center">
                    ⌫
                  </button>
                  <button type="button" data-key="0"
                          class="keypad-btn h-8 sm:h-9 rounded-md bg-stone-800/80 hover:bg-stone-700/90 active:scale-95 text-stone-100 text-sm font-medium border border-white/10 transition focus:outline-none focus:ring-2 focus:ring-amber-300/70 cursor-pointer">
                    0
                  </button>
                  <button type="button" data-action="submit" aria-label="Konfirmasi PIN"
                          class="keypad-btn h-8 sm:h-9 rounded-md bg-amber-600/85 hover:bg-amber-500 active:scale-95 text-white text-xs font-semibold border border-amber-300/30 transition focus:outline-none focus:ring-2 focus:ring-amber-300 cursor-pointer flex items-center justify-center">
                    ✓
                  </button>
                </div>

                <!-- Horizontal Door Lever Handle -->
                <div class="w-full pt-1.5 border-t border-white/10 flex items-center justify-end pr-1">
                  <div class="relative w-full h-7 flex items-center justify-end">
                    <div class="w-6 h-6 rounded-full bg-gradient-to-br from-stone-700 to-stone-900 border border-white/10 shadow-md"></div>
                    <div id="door-handle"
                         class="absolute right-3 w-[98px] sm:w-[112px] h-3.5 rounded-full origin-right"
                         style="background: linear-gradient(180deg, #3a3d44 0%, #191b1f 55%, #0e0f12 100%);
                                box-shadow: 0 5px 10px rgba(0,0,0,0.6), inset 0 1px 1px rgba(255,255,255,0.2);"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Mysterious & personal prompt caption -->
          <div class="pointer-events-none absolute bottom-5 sm:bottom-7 inset-x-4 flex flex-col items-center gap-1 text-center">
            <p id="door-status-text"
               role="status"
               aria-live="polite"
               class="px-4 py-1.5 rounded-full bg-stone-950/70 backdrop-blur-sm text-stone-100/95 text-xs sm:text-sm tracking-wide shadow-lg border border-white/10 transition-colors duration-200">
              ${birthdayConfig.pin.promptText}
            </p>
          </div>
        </div>
      </div>
    `;

    this._bindEvents();
  }

  _bindEvents() {
    this.container.querySelectorAll("[data-key]").forEach((btn) => {
      btn.addEventListener("click", () => {
        this._appendDigit(btn.getAttribute("data-key"));
      });
    });

    const backspaceBtn = this.container.querySelector('[data-action="backspace"]');
    if (backspaceBtn) {
      backspaceBtn.addEventListener("click", () => this._backspace());
    }

    const submitBtn = this.container.querySelector('[data-action="submit"]');
    if (submitBtn) {
      submitBtn.addEventListener("click", () => this._submitPin());
    }

    window.addEventListener("keydown", this.handleKeyDown);
  }

  _onKeyDown(e) {
    if (this.isUnlocking) return;

    if (/^[0-9]$/.test(e.key)) {
      e.preventDefault();
      this._appendDigit(e.key);
    } else if (e.key === "Backspace") {
      e.preventDefault();
      this._backspace();
    } else if (e.key === "Enter") {
      e.preventDefault();
      this._submitPin();
    }
  }

  _appendDigit(digit) {
    if (this.isLocked || this.isUnlocking) return;
    if (this.enteredPin.length >= birthdayConfig.pin.length) return;

    audioManager.playKeyBeep();
    this.enteredPin += digit;
    this._renderDots();
    this._resetStatusText();
  }

  _backspace() {
    if (this.isLocked || this.isUnlocking) return;
    if (!this.enteredPin.length) return;

    audioManager.playKeyBeep();
    this.enteredPin = this.enteredPin.slice(0, -1);
    this._renderDots();
    this._resetStatusText();
  }

  _renderDots() {
    const dots = this.container.querySelectorAll("[data-dot]");
    dots.forEach((dot, idx) => {
      if (idx < this.enteredPin.length) {
        dot.classList.remove("bg-stone-700");
        dot.classList.add("bg-amber-300", "scale-110", "shadow-[0_0_6px_rgba(252,211,77,0.8)]");
      } else {
        dot.classList.add("bg-stone-700");
        dot.classList.remove("bg-amber-300", "scale-110", "shadow-[0_0_6px_rgba(252,211,77,0.8)]");
      }
    });
  }

  _resetStatusText() {
    const status = this.container.querySelector("#door-status-text");
    const led = this.container.querySelector("#lock-led");
    if (status) {
      status.textContent = birthdayConfig.pin.promptText;
      status.classList.remove("text-rose-200", "border-rose-400/50");
    }
    if (led) {
      led.className =
        "w-2 h-2 rounded-full bg-amber-300/75 shadow-[0_0_8px_rgba(252,211,77,0.7)] transition-colors duration-200";
    }
  }

  _submitPin() {
    if (this.isLocked || this.isUnlocking) return;

    if (this.enteredPin === birthdayConfig.pin.code) {
      this._triggerUnlock();
    } else {
      this._triggerError();
    }
  }

  _triggerError() {
    this.isLocked = true;
    audioManager.playErrorBeep();

    const lockEl = this.container.querySelector("#smart-lock");
    const status = this.container.querySelector("#door-status-text");
    const led = this.container.querySelector("#lock-led");

    if (status) {
      status.textContent = birthdayConfig.pin.errorText;
      status.classList.add("text-rose-200", "border-rose-400/50");
    }
    if (led) {
      led.className =
        "w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.95)] transition-colors duration-200";
    }

    if (window.gsap && lockEl && !this.reducedMotion) {
      window.gsap.fromTo(
        lockEl,
        { x: 0 },
        {
          x: 7,
          duration: 0.06,
          repeat: 5,
          yoyo: true,
          ease: "power2.inOut",
          onComplete: () => {
            window.gsap.set(lockEl, { x: 0 });
            this.enteredPin = "";
            this._renderDots();
            this.isLocked = false;
          },
        }
      );
    } else {
      setTimeout(() => {
        this.enteredPin = "";
        this._renderDots();
        this.isLocked = false;
      }, 450);
    }
  }

  _triggerUnlock() {
    this.isUnlocking = true;
    audioManager.playUnlockChime();
    window.removeEventListener("keydown", this.handleKeyDown);

    const led = this.container.querySelector("#lock-led");
    const status = this.container.querySelector("#door-status-text");
    const handle = this.container.querySelector("#door-handle");
    const doorLeaf = this.container.querySelector("#door-leaf");
    const camera = this.container.querySelector("#door-camera");

    if (led) {
      led.className =
        "w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.95)] transition-colors duration-200";
    }
    if (status) {
      status.textContent = "Pintu terbuka...";
    }

    if (this.reducedMotion || !window.gsap) {
      setTimeout(() => this.onUnlockComplete(), 450);
      return;
    }

    const tl = window.gsap.timeline({
      onComplete: () => this.onUnlockComplete(),
    });

    tl.to(handle, {
      rotation: -14,
      duration: 0.22,
      ease: "power2.out",
    })
      .to(
        handle,
        {
          rotation: 0,
          duration: 0.25,
          ease: "power2.inOut",
        },
        "+=0.05"
      )
      .to(
        doorLeaf,
        {
          rotationY: -68,
          duration: 1.25,
          ease: "power3.inOut",
        },
        "-=0.15"
      )
      .to(
        camera,
        {
          scale: 1.26,
          x: "-4%",
          duration: 1.15,
          ease: "power2.in",
        },
        "-=0.85"
      )
      .to(
        this.container,
        {
          opacity: 0,
          duration: 0.45,
          ease: "sine.inOut",
        },
        "-=0.35"
      );
  }

  destroy() {
    window.removeEventListener("keydown", this.handleKeyDown);
  }
}
