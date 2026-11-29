---
name: cinematic-birthday-experience
description: Mandatory project rules for building a photorealistic, cinematic, interactive birthday website with a wooden PIN door, realistic computer desk, inspectable letter, and timed laptop/monitor surprise. Follow this skill for every design, implementation, and revision task in this project.
---

# CINEMATIC BIRTHDAY EXPERIENCE — PROJECT SKILL

## 0. MANDATORY STATUS

This document is the project's **design constitution and implementation contract**.

You MUST read and follow it before:
- planning or generating UI;
- creating or editing components;
- choosing or replacing visual assets;
- implementing animations or audio;
- refactoring project structure;
- making responsive changes;
- fixing bugs or interpreting new user requests.

These rules are mandatory, not optional suggestions.

### Priority order

If instructions conflict, follow this order:

1. The user's latest explicit instruction.
2. The user's supplied reference images and approved visual decisions.
3. This skill document.
4. Existing project implementation, only where it does not conflict with the above.
5. Your own design preferences.

Do not silently reinterpret the concept, remove features, replace realistic visuals with illustrations, or simplify interactions. If a genuine technical conflict prevents compliance, explain the conflict and propose the closest faithful solution before making a major compromise.

**Do not claim a requirement is complete unless it has actually been implemented and tested.**

---

# 1. PROJECT VISION — DO NOT CHANGE THE CONCEPT

Build a birthday website that feels like entering and exploring a real, carefully art-directed room. It should feel closer to a polished interactive game opening or cinematic product experience than a conventional landing page.

The intended sequence is:

1. The visitor sees a realistic wooden door with a black smart lock and numeric keypad.
2. The visitor enters a PIN.
3. A correct PIN causes the door to open with a convincing sense of depth and camera movement.
4. The camera transitions into a realistic computer desk scene.
5. The desk contains a laptop, external monitor, keyboard, mouse, mousepad, monitor riser/stand, desk, and one physical-looking letter.
6. Only the letter is interactive. All other desk objects are visual set dressing and must not respond to clicks.
7. Clicking the letter moves the camera/focus toward it and opens a readable letter-inspection view.
8. Closing the letter returns the visitor to the desk.
9. Only after the letter has fully closed, the laptop turns on and displays an electronic glitch effect for 2 seconds.
10. At exactly 2 seconds after the sequence begins, the external monitor turns on and displays the birthday greeting with fireworks/confetti for 5 seconds.
11. The laptop remains active for 7 seconds total. At second 7, both displays turn off.
12. The desk returns to its idle state. The letter can be opened again, and closing it triggers the same sequence again.

The experience must preserve the illusion that all scenes belong to one coherent physical space.

---

# 2. NON-NEGOTIABLE VISUAL QUALITY

## 2.1 Photorealism is the default

The door, room, desk, computer equipment, and letter must look like **real photographed or convincingly rendered physical objects**.

Target visual direction:
- photorealistic interior photography;
- premium architectural/interior visualization;
- cinematic product photography;
- natural materials and physically plausible lighting;
- realistic object proportions and perspective;
- subtle imperfections that make objects feel real;
- carefully controlled depth of field and shadows.

The supplied reference images are the primary visual guidance:
- Door reference: natural/light oak wooden door, black smart lock with numeric keypad and horizontal handle, warm beige surroundings, natural side lighting.
- Desk reference: a lived-in computer workstation with an open laptop, external monitor, keyboard, mouse, large mousepad, monitor stand, and a letter placed on the desk.

Use these references to guide composition, material, mood, and object placement. Do not copy unrelated clutter or low-quality details from the reference photos.

### Absolutely avoid

Unless the user explicitly asks for a different style, DO NOT use:
- cartoon, anime, chibi, low-poly, or toy-like visuals;
- flat vector illustrations;
- emoji as substitutes for physical objects;
- generic dashboard/card UI as the main scene;
- simplistic CSS rectangles pretending to be a door, laptop, monitor, or desk;
- floating isolated PNG objects with visibly mismatched perspective;
- mismatched stock images assembled into one scene;
- excessive gradients, neon outlines, glassmorphism, or decorative UI that conflicts with the warm realistic room;
- a static collage that looks like unrelated images placed beside one another;
- fake 3D created by arbitrary shadows and rotations when it visibly looks artificial.

**A visually functional but obviously cartoon-like or flat scene is not an acceptable final result.**

## 2.2 Build a coherent physical environment

The door and desk scenes must appear to belong to the same house/room.

Maintain consistency in:
- wood tone and material language;
- wall color and room lighting;
- light direction and color temperature;
- camera height, perspective, and lens character;
- shadow direction and intensity;
- overall color grading.

Use warm, natural, restrained colors. The visual mood should feel intimate, premium, calm, and slightly mysterious before the birthday reveal.

## 2.3 Composition and visual hierarchy

### Door scene
- The door is the hero object and occupies most of the visual attention.
- Use realistic wood grain, panel edges, frame depth, handle geometry, and smart-lock details.
- The keypad must be legible and positioned at a believable height.
- PIN UI should look integrated with the lock or subtly overlaid without looking like a generic login form.
- Keep the background restrained.

### Desk scene
The scene must read as one believable workstation, not a grid of UI components.

Required visible objects:
- desk surface;
- open laptop on the left side or a compositionally equivalent position;
- external monitor as the main central visual anchor;
- monitor riser/stand beneath the monitor;
- keyboard in front of the monitor;
- mouse to the right of the keyboard;
- mousepad;
- one clearly visible physical-looking letter/envelope placed within easy reach.

Object placement can be adjusted to fit the viewport, but do not omit required objects. The letter must be visually discoverable without being confused with a decorative card.

At idle:
- laptop screen is OFF/dark;
- external monitor screen is OFF/dark;
- no birthday greeting is visible;
- the letter is the only clickable object.

### Letter inspection scene
- The letter should look like a physical paper object, not a modal card.
- Use ivory/cream paper, subtle paper grain, realistic edge/shadow, restrained folds, and readable typography.
- The desk background should remain perceptible but softly defocused/dimmed.
- Text must be comfortable to read on desktop and mobile.
- Provide a clear close control without making it look like a generic application dialog.

---

# 3. ASSET STRATEGY — DO NOT FAKE PHOTOREALISM

Before implementing the scenes, inspect the supplied reference images and determine the best asset strategy.

Preferred order:

1. Use user-provided assets when they match the required visual role.
2. Generate or create purpose-made photorealistic assets when image-generation tools are available.
3. Use properly licensed photographic or high-quality 3D assets when suitable.
4. Use CSS/SVG for interface overlays, lighting accents, keypad indicators, screen effects, and small details—not as a substitute for the entire photorealistic environment.

If an image-generation tool is available:
- create assets specifically for this project's camera angle and composition;
- request realistic materials, physically plausible lighting, natural perspective, and high-detail textures;
- avoid text in generated scene images because text should be rendered as real HTML;
- keep the letter separate or provide a reliable separate clickable region;
- create consistent assets for door, desk, and letter rather than unrelated visual styles.

If image generation is not available:
- do not pretend CSS-only shapes are photorealistic;
- search the project's existing assets first;
- explain which assets are missing;
- use the best available properly licensed assets or ask the user to provide/generate the missing images;
- build the application architecture so assets can be replaced without rewriting the interaction logic.

### Asset composition requirements

For a scene background image:
- use a sufficiently high-resolution image;
- preserve a clear clickable letter region;
- avoid embedding essential text in the image;
- avoid cropping important objects at common desktop and mobile sizes;
- ensure the background and interactive overlays share the same coordinate system.

Do not use one generic image for all three scenes. Door, desk, and letter are distinct visual states and need appropriate assets or carefully composed layers.

---

# 4. MOTION DESIGN — CINEMATIC, NOT GENERIC

The motion should communicate physical movement and camera attention.

## 4.1 Door opening

The transition must feel like a real door opening:
- hinge-based rotation or an equivalent physically convincing technique;
- visible depth/perspective;
- plausible movement direction;
- subtle change in light as the door opens;
- camera push-through or carefully layered scene reveal;
- no abrupt page replacement.

Do not use only a simple opacity fade to represent opening the door.

## 4.2 Door-to-desk transition

The visitor should feel as if the camera passes through the doorway and arrives at the desk.

Use an intentional combination of:
- camera push-in;
- depth and parallax layers;
- scale/position changes;
- lighting transition;
- scene reveal or masking;
- carefully timed easing.

The final desk composition must settle naturally and remain stable.

## 4.3 Desk-to-letter transition

When the letter is clicked:
- focus attention on the exact letter position;
- move/zoom toward it;
- make the letter grow naturally into the reading view;
- softly blur or dim the desk behind it;
- avoid a generic modal popping into view.

When closing:
- reverse the spatial transition;
- return the letter to its original location;
- restore the desk's original framing;
- start the birthday sequence only after the return transition has completed.

## 4.4 Birthday reveal

Laptop:
- turns on first;
- uses a short power-on flicker;
- displays electronic glitch/static/scanlines/RGB separation/horizontal interference;
- remains visually confined to the laptop screen;
- must not look like the laptop physically breaks.

Monitor:
- turns on 2 seconds after the laptop;
- shows a clear birthday message;
- includes fireworks/confetti animation within or visually associated with the monitor display;
- remains active for 5 seconds;
- then turns off.

The animation should feel polished and deliberate, not like random CSS effects layered together.

## 4.5 Animation principles

- Use precise timelines for dependent sequences.
- Use intentional easing; do not apply the same generic easing everywhere.
- Use subtle motion where appropriate. Avoid excessive bouncing.
- Keep motion continuity between scenes.
- Avoid jarring layout shifts.
- Ensure animations do not fight each other.
- Every animation must have a clear purpose.
- Respect `prefers-reduced-motion`.

---

# 5. REQUIRED TECHNOLOGY DIRECTION

Preferred stack:

- **Next.js + React** for the application architecture.
- **TypeScript** for typed components, state, configuration, and event handling.
- **Tailwind CSS** for responsive styling and design-system consistency.
- **GSAP** as the primary engine for cinematic sequences and precisely timed animation timelines.
- **Motion for React (Framer Motion)** for isolated UI interactions and micro-interactions where useful.
- **Howler.js** for sound effects, music, volume, mute, and audio lifecycle.
- **Three.js / React Three Fiber** only if genuine 3D geometry materially improves the result.

Rules:
- Inspect the existing repository before choosing or changing the stack.
- Preserve an existing working stack if it already satisfies the requirements.
- Do not migrate frameworks merely for novelty.
- Do not install a library unless it has a clear role.
- Avoid using GSAP and Motion to animate the same CSS properties on the same element.
- Use CSS/SVG for appropriate visual effects such as scanlines, noise, glow, and simple confetti.
- Do not add Bootstrap if Tailwind is already the chosen styling system.
- Keep dependencies reasonable and explain any major new dependency.

If the project environment cannot use the preferred stack, explain why and use the closest compatible alternative without changing the visual/interaction requirements.

---

# 6. INTERACTION CONTRACT

## 6.1 PIN door
- Numeric keypad supports pointer/touch and physical keyboard.
- Backspace removes the last digit.
- Enter submits the PIN.
- PIN length is configurable.
- Wrong PIN gives clear but restrained feedback and keeps the door closed.
- Correct PIN triggers the door-opening sequence exactly once.
- Never expose the configured PIN in visible UI or console logs.

## 6.2 Desk
- Only the letter is interactive.
- Laptop, monitor, keyboard, mouse, mousepad, desk, and monitor stand are not clickable.
- Non-interactive objects must not show pointer cursor or misleading hover effects.
- The letter has a clear hover/focus state and keyboard accessibility.
- Do not attach click handlers to the entire desk scene.

## 6.3 Letter
- Opens from the letter's actual location in the desk scene.
- Content is configurable from one central data object.
- Supports long text and scrolling.
- Close control remains accessible.
- Closing must finish its return animation before the birthday sequence starts.
- Prevent repeated open/close actions from corrupting state.

## 6.4 Birthday sequence — exact timing

The timer starts only after the letter has fully returned to the desk.

| Elapsed time | Laptop | External monitor |
|---|---|---|
| 0.0 s | Turns on; glitch begins | Off |
| 0–2.0 s | Glitch continues | Off |
| 2.0 s | Glitch continues | Turns on; birthday message and fireworks begin |
| 2.0–7.0 s | Glitch continues | Birthday display continues |
| 7.0 s | Turns off | Turns off |

Requirements:
- Laptop total active duration: exactly 7 seconds.
- Monitor start delay: exactly 2 seconds.
- Monitor active duration: exactly 5 seconds.
- After 7 seconds, both screens return to their original OFF state.
- The letter becomes available again.
- Opening and closing the letter again must replay the complete sequence.
- Prevent duplicate sequence starts.
- Clean up timers, animation timelines, and audio when the sequence ends or the component unmounts.
- Use a single source of truth for sequence state and timing.

Do not start the birthday sequence when the letter opens. Start it only after the letter closes and the desk has returned.

---

# 7. AUDIO RULES

- Use separate assets for glitch and birthday audio.
- Use original, user-provided, or properly licensed audio.
- Do not assume an audio file exists if it has not been supplied or generated.
- Do not use copyrighted music without permission.
- The glitch sound should be short, electronic, and controlled—not painfully loud.
- The birthday audio should begin with the monitor reveal or at the intended reveal moment.
- Provide mute/unmute and sensible volume defaults.
- Handle browser autoplay restrictions.
- If audio is blocked or missing, the entire visual experience must still work.
- Stop or reset audio correctly at the end of the sequence.

---

# 8. UI/UX AND RESPONSIVE REQUIREMENTS

## Desktop
Desktop is the primary art direction target because the desk scene needs room to breathe.

- Preserve the cinematic composition.
- Avoid excessive UI chrome.
- Do not cover the hero objects with navigation bars, cards, or dashboards.
- Keep keypad controls readable.
- Keep the letter visually prominent but naturally placed.

## Tablet and mobile
- Recompose or scale the scene intentionally.
- Do not simply shrink a desktop layout until objects become unreadable.
- Keep the keypad touch-friendly.
- Keep the letter visible and tappable.
- Keep letter text readable without horizontal scrolling.
- Ensure the close button remains accessible.
- Prevent important scene elements from being clipped by viewport edges.

## Accessibility
- Use semantic buttons and controls.
- Support keyboard navigation.
- Provide visible focus states.
- Do not communicate PIN errors only through color.
- Respect reduced-motion preferences.
- Ensure readable contrast and text sizing.

---

# 9. CONTENT AND CONFIGURATION

Centralize editable content and settings. Do not hardcode the same value in multiple components.

At minimum, provide configuration for:
- PIN value;
- PIN length;
- letter title;
- letter body;
- sender name;
- recipient name;
- birthday headline;
- birthday sub-message;
- audio asset paths;
- audio volume;
- laptop active duration (7000 ms);
- monitor delay (2000 ms);
- monitor active duration (5000 ms).

Use placeholder content until the user provides the final personal message. Do not invent personal details or write a final letter on the user's behalf.

---

# 10. REQUIRED PROJECT WORKFLOW

Follow this workflow. Do not jump straight into coding the entire experience without checking the visual direction.

## Phase 1 — Inspect
1. Inspect the repository, framework, dependencies, current routes, assets, and existing code.
2. Identify the available image-generation or asset tools.
3. Review the user's reference images.
4. Report the current project structure and any missing assets.
5. Do not overwrite working code before understanding it.

## Phase 2 — Visual plan
Create a concise visual implementation plan covering:
- door composition;
- desk composition and object positions;
- letter position and reading layout;
- camera perspective and scene continuity;
- desktop and mobile behavior;
- asset requirements.

The plan must follow this skill. Do not propose a flat illustration or generic dashboard as a substitute.

## Phase 3 — Build and validate scenes
Build in this order:
1. Door scene.
2. Desk scene.
3. Letter scene.
4. Transitions between scenes.
5. Birthday sequence.
6. Audio and responsive refinements.

Validate the visual quality of each scene before treating it as complete.

## Phase 4 — Integration
Connect the scenes through a predictable state machine. Avoid unrelated route reloads or hard page jumps.

Suggested states:
- `door`
- `doorOpening`
- `desk`
- `letterOpening`
- `letter`
- `letterClosing`
- `birthdaySequence`

Use appropriate transitions and prevent invalid actions while a transition is running.

## Phase 5 — Test
Test the exact interaction and timing requirements in this document. Do not rely only on code inspection; run the application and inspect the rendered result.

---

# 11. ACCEPTANCE CHECKLIST — DEFINITION OF DONE

A task is NOT complete until the applicable checks pass.

## Visual fidelity
- [ ] Door looks like a realistic wooden door with a believable smart lock.
- [ ] Desk looks like a coherent real workstation, not a collection of flat UI shapes.
- [ ] Laptop, monitor, keyboard, mouse, mousepad, monitor stand, desk, and letter are present.
- [ ] Materials, shadows, lighting, scale, and perspective are believable.
- [ ] Door and desk share a coherent visual world.
- [ ] Letter looks like physical paper and is readable.
- [ ] No unintended cartoon/flat-vector appearance.
- [ ] No placeholder shapes are presented as finished photorealistic assets.

## Interaction
- [ ] Wrong PIN does not open the door.
- [ ] Correct PIN opens the door once.
- [ ] Only the letter is interactive on the desk.
- [ ] Letter opens from its desk position.
- [ ] Letter closes back to its desk position.
- [ ] Birthday sequence starts only after letter closing completes.
- [ ] Sequence can be repeated without reloading the page.

## Timing and audio
- [ ] Laptop starts at 0 seconds.
- [ ] Monitor starts at 2 seconds.
- [ ] Monitor runs for 5 seconds.
- [ ] Laptop runs for 7 seconds total.
- [ ] Both displays turn off at 7 seconds.
- [ ] Audio can be muted and is cleaned up correctly.
- [ ] Visual experience still works if audio is blocked.

## Quality
- [ ] No console errors.
- [ ] No duplicate timers or event listeners.
- [ ] No broken or missing assets.
- [ ] No layout overflow on supported viewport sizes.
- [ ] Reduced-motion behavior is usable.
- [ ] The actual running website has been visually inspected.

---

# 12. CHANGE CONTROL — PROTECT THE USER'S VISION

When the user requests a revision:
1. Identify the exact scene, component, behavior, or asset affected.
2. Preserve all unrelated approved work.
3. Make the smallest change that fully satisfies the request.
4. Do not redesign the whole website unless explicitly requested.
5. Do not remove a required object, animation, interaction, or timing rule to make implementation easier.
6. If a change affects scene geometry, verify that the letter's clickable position and camera transitions remain aligned.
7. If a change affects timing, preserve the exact 0/2/7-second sequence unless the user explicitly changes it.
8. Report what changed and what was tested.

Never replace a photorealistic asset with a CSS illustration as a quick fix without explicit user approval.

---

# 13. COMMUNICATION RULES

- Be transparent about what is implemented, partially implemented, mocked, or still missing.
- If a visual asset is missing, say so directly.
- If an image is only a temporary placeholder, label it as a placeholder.
- Do not say "photorealistic" if the result is visibly flat or cartoon-like.
- Do not claim a morph transition if the implementation is only a hard cut or simple fade.
- Before a major visual compromise, explain the trade-off and ask for approval.
- Prefer showing a working preview over describing an imagined result.
- Keep progress reports concise and identify the next concrete step.

---

# FINAL DIRECTIVE

**The user's intended experience is the source of truth.**

The goal is not merely to produce a functioning birthday website. The goal is to produce a visually convincing, photorealistic, cinematic, emotionally engaging interactive experience that follows the exact door → desk → letter → laptop glitch → birthday monitor → idle loop sequence.

When forced to choose between a quick implementation and a faithful implementation, prioritize fidelity to the user's vision. Do not silently downgrade visual quality, scene continuity, interaction behavior, or timing.
