import { birthdayConfig } from "../config/birthdayConfig.js";
import { generatePaperTexture, probeImageExists } from "../utils/proceduralTextures.js";

/**
 * LetterScene — Physical ivory/cream paper inspection view.
 * Animates from the letter's exact desk coordinates to center-screen and back.
 */
export class LetterScene {
  constructor(container, { onOpenComplete, onCloseRequest, onCloseComplete }) {
    this.container = container;
    this.onOpenComplete = onOpenComplete;
    this.onCloseRequest = onCloseRequest;
    this.onCloseComplete = onCloseComplete;
    this.isAnimating = false;
    this.isOpen = false;
    this.paperUrl = null;
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.handleKeyDown = this._onKeyDown.bind(this);
  }

  async init() {
    const hasCustomPaper = birthdayConfig.assets.useCustomAssets
      ? await probeImageExists(birthdayConfig.assets.paperTexture)
      : false;
    this.paperUrl = hasCustomPaper
      ? birthdayConfig.assets.paperTexture
      : generatePaperTexture(680, 900);
  }

  _buildMarkup() {
    const { title, body, senderName, recipientName, emptyHint } = birthdayConfig.letterContent;
    const paragraphs = body
      ? body
          .split(/\n\s*\n/)
          .map((p) => p.trim())
          .filter(Boolean)
      : [];

    return `
      <div id="letter-overlay"
           role="dialog"
           aria-modal="true"
           aria-label="Tampilan membaca surat"
           class="fixed inset-0 z-40 flex items-center justify-center p-4 sm:p-8">

        <!-- Soft darkened backdrop (clicking outside closes safely) -->
        <div id="letter-backdrop"
             class="absolute inset-0 bg-stone-950/50 opacity-0"></div>

        <!-- Physical Paper Sheet -->
        <article id="letter-sheet"
                 class="relative z-10 w-full max-w-[600px] max-h-[84vh] rounded-[4px] flex flex-col overflow-hidden"
                 style="background-image: url('${this.paperUrl}'); background-size: cover; background-position: center;
                        box-shadow: 0 30px 75px rgba(10,6,3,0.68), 0 6px 18px rgba(10,6,3,0.38), inset 0 0 0 1px rgba(175,152,120,0.42);">

          <!-- Top Bar with Subtle Close Control (always stays accessible) -->
          <div class="flex items-center justify-end px-5 sm:px-8 pt-4 sm:pt-5 pb-2 shrink-0">
            <button type="button"
                    id="close-letter-btn"
                    aria-label="Tutup surat"
                    class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-stone-700 hover:text-stone-950 bg-stone-900/5 hover:bg-stone-900/12 border border-stone-800/15 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 cursor-pointer">
              <span>Tutup surat</span>
              <span aria-hidden="true" class="text-sm leading-none">✕</span>
            </button>
          </div>

          <!-- Scrollable Letter Content Area -->
          <div class="px-6 sm:px-11 pb-8 sm:pb-11 pt-2 overflow-y-auto overscroll-contain text-stone-800 leading-relaxed min-h-[300px] sm:min-h-[380px] flex flex-col justify-between"
               style="font-family: Georgia, 'Times New Roman', serif;">
            <div>
              ${
                recipientName
                  ? `<p class="text-sm sm:text-base text-stone-600 mb-3">${this._escapeHtml(recipientName)}</p>`
                  : ""
              }
              ${
                title
                  ? `<h2 class="text-xl sm:text-2xl font-semibold text-stone-900 mb-5 tracking-tight">${this._escapeHtml(title)}</h2>`
                  : ""
              }
              ${
                paragraphs.length > 0
                  ? paragraphs
                      .map(
                        (p) =>
                          `<p class="text-sm sm:text-[16px] text-stone-800/95 mb-4 whitespace-pre-line">${this._escapeHtml(p)}</p>`
                      )
                      .join("")
                  : emptyHint
                    ? `<p class="text-sm italic text-stone-500/80 mt-6">${this._escapeHtml(emptyHint)}</p>`
                    : `<div class="h-44 sm:h-56" aria-hidden="true"></div>`
              }
            </div>

            ${
              senderName
                ? `<div class="mt-6 pt-3 text-right">
                     <p class="text-sm sm:text-base font-medium text-stone-800">${this._escapeHtml(senderName)}</p>
                   </div>`
                : ""
            }
          </div>
        </article>
      </div>
    `;
  }

  _escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  async open(originRect) {
    if (this.isAnimating || this.isOpen) return;
    if (!this.paperUrl) await this.init();

    this.isAnimating = true;
    this.container.innerHTML = this._buildMarkup();
    this.container.classList.remove("hidden");

    const backdrop = this.container.querySelector("#letter-backdrop");
    const sheet = this.container.querySelector("#letter-sheet");
    const closeBtn = this.container.querySelector("#close-letter-btn");

    closeBtn.addEventListener("click", () => this.onCloseRequest());
    backdrop.addEventListener("click", () => this.onCloseRequest());
    window.addEventListener("keydown", this.handleKeyDown);

    const targetRect = sheet.getBoundingClientRect();
    const delta = this._computeDelta(originRect, targetRect);

    if (this.reducedMotion || !window.gsap) {
      backdrop.style.opacity = "1";
      this.isAnimating = false;
      this.isOpen = true;
      closeBtn.focus();
      this.onOpenComplete();
      return;
    }

    const tl = window.gsap.timeline({
      onComplete: () => {
        this.isAnimating = false;
        this.isOpen = true;
        closeBtn.focus();
        this.onOpenComplete();
      },
    });

    tl.to(backdrop, {
      opacity: 1,
      duration: 0.45,
      ease: "sine.out",
    }).fromTo(
      sheet,
      {
        x: delta.dx,
        y: delta.dy,
        scale: delta.scale,
        rotation: -7,
        opacity: 0.35,
      },
      {
        x: 0,
        y: 0,
        scale: 1,
        rotation: 0,
        opacity: 1,
        duration: 0.65,
        ease: "power3.out",
      },
      0
    );
  }

  close(originRect) {
    if (this.isAnimating || !this.isOpen) return;
    this.isAnimating = true;
    window.removeEventListener("keydown", this.handleKeyDown);

    const backdrop = this.container.querySelector("#letter-backdrop");
    const sheet = this.container.querySelector("#letter-sheet");
    const targetRect = sheet.getBoundingClientRect();
    const delta = this._computeDelta(originRect, targetRect);

    const finishClose = () => {
      this.container.innerHTML = "";
      this.container.classList.add("hidden");
      this.isAnimating = false;
      this.isOpen = false;
      this.onCloseComplete();
    };

    if (this.reducedMotion || !window.gsap) {
      finishClose();
      return;
    }

    const tl = window.gsap.timeline({
      onComplete: finishClose,
    });

    tl.to(sheet, {
      x: delta.dx,
      y: delta.dy,
      scale: delta.scale,
      rotation: -7,
      opacity: 0,
      duration: 0.55,
      ease: "power3.inOut",
    }).to(
      backdrop,
      {
        opacity: 0,
        duration: 0.4,
        ease: "sine.in",
      },
      "-=0.4"
    );
  }

  _computeDelta(originRect, targetRect) {
    if (!originRect || !targetRect || !targetRect.width) {
      return { dx: 0, dy: 120, scale: 0.25 };
    }
    const originCx = originRect.left + originRect.width / 2;
    const originCy = originRect.top + originRect.height / 2;
    const targetCx = targetRect.left + targetRect.width / 2;
    const targetCy = targetRect.top + targetRect.height / 2;

    return {
      dx: originCx - targetCx,
      dy: originCy - targetCy,
      scale: Math.max(0.18, Math.min(0.45, originRect.width / targetRect.width)),
    };
  }

  _onKeyDown(e) {
    if (e.key === "Escape" && this.isOpen && !this.isAnimating) {
      e.preventDefault();
      this.onCloseRequest();
    }
  }

  destroy() {
    window.removeEventListener("keydown", this.handleKeyDown);
  }
}
