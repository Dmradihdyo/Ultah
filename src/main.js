import { SCENE_STATES, createSceneMachine } from "./state/sceneMachine.js";
import { audioManager } from "./audio/audioManager.js";
import { DoorScene } from "./components/DoorScene.js";
import { DeskScene } from "./components/DeskScene.js";
import { LetterScene } from "./components/LetterScene.js";
import { BirthdaySequence } from "./components/BirthdaySequence.js";

async function bootstrap() {
  const doorContainer = document.getElementById("door-scene-container");
  const deskContainer = document.getElementById("desk-scene-container");
  const letterContainer = document.getElementById("letter-scene-container");
  const muteBtn = document.getElementById("mute-toggle-btn");

  const machine = createSceneMachine(SCENE_STATES.DOOR);

  // Subtle mute/unmute button
  const updateMuteUI = () => {
    const muted = audioManager.isMuted();
    muteBtn.setAttribute("aria-pressed", String(muted));
    muteBtn.setAttribute("aria-label", muted ? "Nyalakan suara" : "Bisukan suara");
    muteBtn.innerHTML = muted
      ? `<span aria-hidden="true">🔇</span><span class="hidden sm:inline">Suara Mati</span>`
      : `<span aria-hidden="true">🔊</span><span class="hidden sm:inline">Suara Aktif</span>`;
  };
  updateMuteUI();

  muteBtn.addEventListener("click", () => {
    audioManager.unlock();
    audioManager.toggleMute();
    updateMuteUI();
  });

  let deskScene = null;
  let letterScene = null;
  let birthdaySequence = null;

  const doorScene = new DoorScene(doorContainer, {
    onUnlockComplete: async () => {
      machine.transition(SCENE_STATES.DOOR_OPENING);
      doorContainer.classList.add("hidden");
      doorScene.destroy();

      deskContainer.classList.remove("hidden");
      deskScene.playEntrance();
      machine.transition(SCENE_STATES.DESK);
    },
  });

  deskScene = new DeskScene(deskContainer, {
    onLetterClick: () => {
      if (machine.getState() !== SCENE_STATES.DESK) return;
      if (!machine.transition(SCENE_STATES.LETTER_OPENING)) return;

      deskScene.setInteractive(false);
      const originRect = deskScene.getLetterRect();
      deskScene.setLetterVisible(false);
      deskScene.setDimmed(true);
      letterScene.open(originRect);
    },
  });

  letterScene = new LetterScene(letterContainer, {
    onOpenComplete: () => {
      machine.transition(SCENE_STATES.LETTER);
    },
    onCloseRequest: () => {
      if (machine.getState() !== SCENE_STATES.LETTER) return;
      if (!machine.transition(SCENE_STATES.LETTER_CLOSING)) return;

      const originRect = deskScene.getLetterRect();
      deskScene.setDimmed(false);
      letterScene.close(originRect);
    },
    onCloseComplete: () => {
      deskScene.setLetterVisible(true);
      if (!machine.transition(SCENE_STATES.BIRTHDAY_SEQUENCE)) return;
      birthdaySequence.start();
    },
  });

  birthdaySequence = new BirthdaySequence({
    getLaptopScreenEl: () => deskScene.getLaptopScreenEl(),
    getMonitorScreenEl: () => deskScene.getMonitorScreenEl(),
    onComplete: () => {
      machine.transition(SCENE_STATES.DESK);
      deskScene.setInteractive(true);
    },
  });

  // Mount initial scenes
  await Promise.all([doorScene.mount(), deskScene.mount(), letterScene.init()]);

  window.addEventListener("beforeunload", () => {
    birthdaySequence.cleanup();
    doorScene.destroy();
    letterScene.destroy();
  });
}

bootstrap();
