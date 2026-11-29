import { birthdayConfig } from "../config/birthdayConfig.js";
import {
  generateOakTexture,
  generatePlasterTexture,
  generateDeskMatTexture,
  generatePaperTexture,
  probeImageExists,
} from "../utils/proceduralTextures.js";

/**
 * DeskScene — Cohesive personal computer workstation in the same warm room.
 * Only the physical letter on the desk is interactive; all other objects are
 * non-interactive set dressing.
 */
export class DeskScene {
  constructor(container, { onLetterClick }) {
    this.container = container;
    this.onLetterClick = onLetterClick;
    this.interactive = true;
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  async mount() {
    const hasCustomDesk = birthdayConfig.assets.useCustomAssets
      ? await probeImageExists(birthdayConfig.assets.deskImage)
      : false;
    const deskOakUrl = generateOakTexture(768, 420, [186, 140, 95]);
    const riserOakUrl = generateOakTexture(512, 160, [168, 124, 80]);
    const plasterUrl = generatePlasterTexture(512, 512);
    const matUrl = generateDeskMatTexture(512, 256);
    const paperUrl = generatePaperTexture(320, 220);

    this.container.innerHTML = `
      <div id="desk-root"
           class="relative w-full h-full overflow-hidden select-none flex items-center justify-center"
           style="background-image: url('${plasterUrl}'); background-size: 420px 420px;">

        <!-- Warm side-lighting & room atmosphere -->
        <div class="pointer-events-none absolute inset-0"
             style="background: radial-gradient(circle at 22% 22%, rgba(255, 240, 210, 0.42), rgba(196, 174, 148, 0.25) 52%, rgba(36, 26, 18, 0.56) 100%);"></div>

        <!-- Desk Camera Layer (dims & blurs during letter inspection) -->
        <div id="desk-backdrop"
             class="relative w-full h-full flex flex-col justify-end items-center transition-[filter] duration-500">

          ${
            hasCustomDesk
              ? `
            <img src="${birthdayConfig.assets.deskImage}"
                 alt="Meja kerja"
                 class="pointer-events-none absolute inset-0 w-full h-full object-cover" />
          `
              : `
          <!-- Cohesive Workstation Composition -->
          <div class="relative w-full max-w-[1280px] h-full flex flex-col justify-end items-center px-2 sm:px-6">

            <!-- Subtle warm desk lamp glow on wall -->
            <div class="pointer-events-none absolute left-[12%] top-[14%] w-72 h-72 rounded-full blur-3xl opacity-35"
                 style="background: radial-gradient(circle, rgba(255,222,165,0.7), transparent 70%);"></div>

            <!-- Upper Workstation Area (Monitor + Laptop sitting on the desk) -->
            <div class="pointer-events-none relative w-full flex items-end justify-center gap-3 sm:gap-7 lg:gap-10 z-10 translate-y-[28px] sm:translate-y-[36px] px-2">

              <!-- LEFT: Open Laptop (Screen OFF at idle) -->
              <div class="pointer-events-none relative flex flex-col items-center w-[34%] max-w-[320px] min-w-[130px] -rotate-[4deg] origin-bottom">
                <!-- Laptop Lid / Bezel -->
                <div class="w-full aspect-[16/10] rounded-t-[10px] p-[5px] sm:p-[7px] shadow-[0_14px_30px_rgba(18,12,7,0.45)]"
                     style="background: linear-gradient(145deg, #d8dadd, #9ea2a8 50%, #7d8187);">
                  <div class="w-full h-full rounded-[6px] bg-[#0b0c0e] p-[5px] sm:p-[7px] flex flex-col">
                    <!-- Laptop Screen Container (Target for 0-7s Glitch) -->
                    <div id="laptop-screen"
                         class="relative w-full h-full rounded-[3px] overflow-hidden bg-[#08090c]"
                         style="box-shadow: inset 0 0 18px rgba(0,0,0,0.9);">
                      <!-- Subtle dark glass reflection -->
                      <div class="pointer-events-none absolute inset-0 opacity-25"
                           style="background: linear-gradient(125deg, rgba(255,255,255,0.18) 0%, transparent 42%, rgba(255,255,255,0.04) 100%);"></div>
                    </div>
                  </div>
                </div>
                <!-- Laptop Base / Keyboard Deck -->
                <div class="w-[106%] h-3 sm:h-4 rounded-b-[8px] rounded-t-[2px] shadow-[0_10px_20px_rgba(15,10,5,0.5)]"
                     style="background: linear-gradient(to bottom, #cfd2d6, #8f949b); transform: perspective(300px) rotateX(28deg);">
                  <div class="mx-auto mt-0.5 w-10 sm:w-14 h-1 rounded-full bg-stone-600/50"></div>
                </div>
              </div>

              <!-- CENTER-RIGHT: External Monitor on Wooden Riser (Screen OFF at idle) -->
              <div class="pointer-events-none relative flex flex-col items-center w-[56%] max-w-[540px] min-w-[200px]">
                <!-- Monitor Frame -->
                <div class="w-full aspect-[16/9] rounded-[10px] p-[6px] sm:p-[9px] shadow-[0_22px_45px_rgba(15,10,5,0.5)]"
                     style="background: linear-gradient(155deg, #27292e 0%, #141518 75%, #0a0b0d 100%);
                            border: 1px solid rgba(255,255,255,0.08);">
                  <!-- Monitor Screen Container (Target for 2-7s Birthday Reveal) -->
                  <div id="monitor-screen"
                       class="relative w-full h-full rounded-[4px] overflow-hidden bg-[#07080b]"
                       style="box-shadow: inset 0 0 24px rgba(0,0,0,0.95);">
                    <!-- Subtle dark glass reflection -->
                    <div class="pointer-events-none absolute inset-0 opacity-22"
                         style="background: linear-gradient(118deg, rgba(255,255,255,0.15) 0%, transparent 38%, rgba(255,255,255,0.03) 100%);"></div>
                  </div>
                </div>

                <!-- Monitor Neck & Base -->
                <div class="w-6 sm:w-9 h-6 sm:h-9"
                     style="background: linear-gradient(90deg, #1b1d21, #383b42 50%, #16181c);"></div>
                <div class="w-28 sm:w-40 h-2 rounded-t-sm bg-gradient-to-b from-stone-600 to-stone-800 shadow-md"></div>

                <!-- Wooden Monitor Riser / Stand -->
                <div class="relative w-[92%] h-5 sm:h-7 rounded-t-[4px] shadow-[0_12px_22px_rgba(16,10,5,0.45)] flex justify-between px-4 sm:px-7"
                     style="background-image: url('${riserOakUrl}'); background-size: cover;
                            box-shadow: inset 0 2px 3px rgba(255,240,215,0.3), 0 10px 18px rgba(15,10,5,0.45);">
                  <div class="w-3 sm:w-4 h-4 sm:h-5 translate-y-full bg-stone-900/90 rounded-b-sm"></div>
                  <div class="w-3 sm:w-4 h-4 sm:h-5 translate-y-full bg-stone-900/90 rounded-b-sm"></div>
                </div>
              </div>
            </div>

            <!-- Desk Surface -->
            <div class="relative w-[112%] h-[36%] sm:h-[38%] rounded-t-[18px] shadow-[0_-10px_40px_rgba(20,12,6,0.38)] flex flex-col items-center pt-5 sm:pt-7"
                 style="background-image: url('${deskOakUrl}'); background-size: cover;
                        box-shadow: inset 0 2px 5px rgba(255,240,215,0.35), 0 -12px 36px rgba(18,10,5,0.4);">

              <!-- Large Dark Charcoal Mousepad / Desk Mat -->
              <div class="pointer-events-none relative w-[86%] max-w-[920px] h-[72%] rounded-[12px] shadow-[0_8px_20px_rgba(12,8,4,0.38)] border border-white/5 flex items-center justify-center gap-4 sm:gap-8 px-4 sm:px-10"
                   style="background-image: url('${matUrl}'); background-size: 320px 160px; transform: perspective(900px) rotateX(12deg);">

                <!-- Space on left of mat reserved for letter placement -->
                <div class="w-[22%] sm:w-[26%]"></div>

                <!-- Compact Mechanical Keyboard (Non-interactive) -->
                <div class="pointer-events-none w-[44%] max-w-[330px] h-[52%] min-h-[56px] rounded-[8px] p-1.5 sm:p-2 shadow-[0_8px_16px_rgba(0,0,0,0.55)] flex flex-col justify-between"
                     style="background: linear-gradient(160deg, #2b2d33, #17181c); border: 1px solid rgba(255,255,255,0.09);">
                  ${[0, 1, 2, 3]
                    .map(
                      (row) => `
                    <div class="flex gap-[3px] sm:gap-[4px] flex-1 my-[1px]">
                      ${Array.from({ length: row === 3 ? 8 : 13 })
                        .map((_, col) => {
                          const isSpace = row === 3 && col === 3;
                          return `<div class="${isSpace ? "flex-[3.5]" : "flex-1"} rounded-[2px] bg-stone-700/85 border-t border-white/10 shadow-[0_1px_0_rgba(0,0,0,0.6)]"></div>`;
                        })
                        .join("")}
                    </div>`
                    )
                    .join("")}
                </div>

                <!-- Wireless Mouse to the right of Keyboard (Non-interactive) -->
                <div class="pointer-events-none w-[44px] sm:w-[58px] h-[64px] sm:h-[82px] rounded-[24px] shadow-[0_8px_16px_rgba(0,0,0,0.55)] relative flex justify-center pt-2"
                     style="background: linear-gradient(150deg, #32353b, #16181c); border: 1px solid rgba(255,255,255,0.1);">
                  <div class="w-1.5 h-3.5 rounded-full bg-stone-500/80"></div>
                </div>
              </div>
            </div>
          </div>
          `
          }

          ${
            hasCustomDesk
              ? `
          <!-- Screen Overlays aligned for custom desk photo -->
          <div id="laptop-screen" class="pointer-events-none absolute left-[12%] top-[28%] w-[24%] h-[25%] rounded overflow-hidden"></div>
          <div id="monitor-screen" class="pointer-events-none absolute left-[38%] top-[16%] w-[40%] h-[34%] rounded overflow-hidden"></div>
          `
              : ""
          }

          <!-- INTERACTIVE OBJECT (ONLY THIS ELEMENT): Physical Letter on Desk -->
          <button type="button"
                  id="desk-letter-btn"
                  aria-label="Buka surat di atas meja"
                  class="group absolute left-[10%] sm:left-[18%] lg:left-[22%] bottom-[8%] sm:bottom-[10%] z-20
                         w-[126px] sm:w-[164px] h-[88px] sm:h-[112px] rounded-[4px]
                         cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300
                         transition-transform duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.03] active:scale-[0.98]"
                  style="background-image: url('${paperUrl}'); background-size: cover;
                         transform: rotate(-7deg);
                         box-shadow: 0 12px 24px rgba(18,11,5,0.52), 0 2px 5px rgba(18,11,5,0.35), inset 0 0 0 1px rgba(160,138,108,0.35);">
            <!-- Envelope flap crease lines -->
            <span class="pointer-events-none absolute inset-x-0 top-0 h-[54%] border-b border-stone-400/35 rounded-t-[4px]"
                  style="clip-path: polygon(0 0, 100% 0, 50% 100%); background: linear-gradient(to bottom, rgba(255,252,245,0.55), rgba(224,210,188,0.28));"></span>
            <!-- Subtle wax / seal dot -->
            <span class="pointer-events-none absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 w-5 h-5 sm:w-6 sm:h-6 rounded-full shadow-md flex items-center justify-center"
                  style="background: radial-gradient(circle at 35% 35%, #b94a48, #7c2322);">
              <span class="w-2.5 h-2.5 rounded-full border border-amber-200/35"></span>
            </span>
            <!-- Soft hover highlight ring -->
            <span class="pointer-events-none absolute -inset-1 rounded-[6px] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300"
                  style="box-shadow: 0 0 22px rgba(253, 224, 155, 0.55);"></span>
          </button>
        </div>
      </div>
    `;

    this.letterBtn = this.container.querySelector("#desk-letter-btn");
    this.backdropEl = this.container.querySelector("#desk-backdrop");

    this.letterBtn.addEventListener("click", () => {
      if (!this.interactive) return;
      this.onLetterClick();
    });
  }

  playEntrance() {
    if (this.reducedMotion || !window.gsap) return;
    window.gsap.fromTo(
      this.container,
      { opacity: 0, scale: 1.04 },
      { opacity: 1, scale: 1, duration: 0.75, ease: "power2.out" }
    );
  }

  setInteractive(enabled) {
    this.interactive = Boolean(enabled);
    if (this.letterBtn) {
      this.letterBtn.disabled = !this.interactive;
      this.letterBtn.style.pointerEvents = this.interactive ? "auto" : "none";
    }
  }

  setLetterVisible(visible) {
    if (!this.letterBtn) return;
    this.letterBtn.style.opacity = visible ? "1" : "0";
  }

  setDimmed(dimmed) {
    if (!this.backdropEl) return;
    if (dimmed) {
      this.backdropEl.style.filter = "blur(6px) brightness(0.55)";
    } else {
      this.backdropEl.style.filter = "none";
    }
  }

  getLetterRect() {
    return this.letterBtn ? this.letterBtn.getBoundingClientRect() : null;
  }

  getLaptopScreenEl() {
    return this.container.querySelector("#laptop-screen");
  }

  getMonitorScreenEl() {
    return this.container.querySelector("#monitor-screen");
  }
}
