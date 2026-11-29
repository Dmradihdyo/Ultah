/**
 * Generates high-resolution procedural material textures (oak wood, plaster wall,
 * ivory cotton paper, woven desk mat) as data URLs so surfaces have organic
 * tactile realism rather than flat CSS fills.
 *
 * Also supports automatic override if custom photo assets are placed in ./assets/.
 */

function makeCanvas(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}

export function generateOakTexture(width = 512, height = 768, baseHex = [196, 152, 108]) {
  const canvas = makeCanvas(width, height);
  const ctx = canvas.getContext("2d");
  const [br, bg, bb] = baseHex;

  ctx.fillStyle = `rgb(${br}, ${bg}, ${bb})`;
  ctx.fillRect(0, 0, width, height);

  // Subtle plank / grain bands
  for (let x = 0; x < width; x++) {
    const wave = Math.sin(x * 0.045) * 6 + Math.sin(x * 0.13) * 3;
    const shade = (Math.sin(x * 0.09 + wave * 0.1) * 0.5 + 0.5) * 14 - 7;
    ctx.fillStyle = `rgba(${shade > 0 ? 255 : 55}, ${shade > 0 ? 235 : 32}, ${shade > 0 ? 205 : 15}, ${Math.abs(shade) / 140})`;
    ctx.fillRect(x, 0, 1, height);
  }

  // Fine organic wood fibers
  for (let i = 0; i < 1600; i++) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const len = 18 + Math.random() * 85;
    const dark = Math.random() > 0.35;
    ctx.strokeStyle = dark
      ? `rgba(72, 42, 18, ${0.04 + Math.random() * 0.09})`
      : `rgba(245, 222, 188, ${0.03 + Math.random() * 0.06})`;
    ctx.lineWidth = 0.6 + Math.random() * 1.1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(
      x + (Math.random() - 0.5) * 3,
      y + len * 0.35,
      x + (Math.random() - 0.5) * 3,
      y + len * 0.7,
      x + (Math.random() - 0.5) * 2,
      y + len
    );
    ctx.stroke();
  }

  // Subtle warm side-light gradient
  const grad = ctx.createLinearGradient(0, 0, width, height * 0.8);
  grad.addColorStop(0, "rgba(255, 240, 214, 0.12)");
  grad.addColorStop(0.5, "rgba(0, 0, 0, 0)");
  grad.addColorStop(1, "rgba(25, 14, 6, 0.16)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  return canvas.toDataURL("image/jpeg", 0.88);
}

export function generatePlasterTexture(width = 512, height = 512) {
  const canvas = makeCanvas(width, height);
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#dfd2c0";
  ctx.fillRect(0, 0, width, height);

  const img = ctx.getImageData(0, 0, width, height);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * 10;
    d[i] = Math.min(255, Math.max(0, d[i] + n));
    d[i + 1] = Math.min(255, Math.max(0, d[i + 1] + n * 0.95));
    d[i + 2] = Math.min(255, Math.max(0, d[i + 2] + n * 0.88));
  }
  ctx.putImageData(img, 0, 0);

  return canvas.toDataURL("image/jpeg", 0.85);
}

export function generatePaperTexture(width = 640, height = 840) {
  const canvas = makeCanvas(width, height);
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#f6f0e4";
  ctx.fillRect(0, 0, width, height);

  // Cotton fiber grain
  const img = ctx.getImageData(0, 0, width, height);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * 9;
    d[i] = Math.min(255, Math.max(0, d[i] + n));
    d[i + 1] = Math.min(255, Math.max(0, d[i + 1] + n));
    d[i + 2] = Math.min(255, Math.max(0, d[i + 2] + n * 0.92));
  }
  ctx.putImageData(img, 0, 0);

  // Subtle horizontal fold crease across center
  const foldY = height * 0.5;
  const foldGrad = ctx.createLinearGradient(0, foldY - 14, 0, foldY + 14);
  foldGrad.addColorStop(0, "rgba(120, 98, 72, 0)");
  foldGrad.addColorStop(0.47, "rgba(110, 88, 62, 0.055)");
  foldGrad.addColorStop(0.5, "rgba(255, 252, 245, 0.35)");
  foldGrad.addColorStop(0.54, "rgba(110, 88, 62, 0.045)");
  foldGrad.addColorStop(1, "rgba(120, 98, 72, 0)");
  ctx.fillStyle = foldGrad;
  ctx.fillRect(0, foldY - 14, width, 28);

  // Soft edge vignette
  const vig = ctx.createRadialGradient(
    width * 0.5,
    height * 0.45,
    width * 0.25,
    width * 0.5,
    height * 0.5,
    width * 0.78
  );
  vig.addColorStop(0, "rgba(255, 255, 255, 0)");
  vig.addColorStop(1, "rgba(165, 142, 112, 0.14)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, width, height);

  return canvas.toDataURL("image/jpeg", 0.9);
}

export function generateDeskMatTexture(width = 512, height = 256) {
  const canvas = makeCanvas(width, height);
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#1f2124";
  ctx.fillRect(0, 0, width, height);

  const img = ctx.getImageData(0, 0, width, height);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const weave = ((i / 4) % 2 === 0 ? 2 : -2) + (Math.random() - 0.5) * 6;
    d[i] = Math.min(255, Math.max(0, d[i] + weave));
    d[i + 1] = Math.min(255, Math.max(0, d[i + 1] + weave));
    d[i + 2] = Math.min(255, Math.max(0, d[i + 2] + weave));
  }
  ctx.putImageData(img, 0, 0);

  return canvas.toDataURL("image/jpeg", 0.85);
}

export function probeImageExists(url) {
  return new Promise((resolve) => {
    if (!url) {
      resolve(false);
      return;
    }
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
}
