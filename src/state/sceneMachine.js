/**
 * Predictable finite state machine for the cinematic room experience.
 * Prevents invalid transitions and duplicate sequence triggers.
 */

export const SCENE_STATES = {
  DOOR: "door",
  DOOR_OPENING: "doorOpening",
  DESK: "desk",
  LETTER_OPENING: "letterOpening",
  LETTER: "letter",
  LETTER_CLOSING: "letterClosing",
  BIRTHDAY_SEQUENCE: "birthdaySequence",
};

const VALID_TRANSITIONS = {
  [SCENE_STATES.DOOR]: [SCENE_STATES.DOOR_OPENING],
  [SCENE_STATES.DOOR_OPENING]: [SCENE_STATES.DESK],
  [SCENE_STATES.DESK]: [SCENE_STATES.LETTER_OPENING],
  [SCENE_STATES.LETTER_OPENING]: [SCENE_STATES.LETTER],
  [SCENE_STATES.LETTER]: [SCENE_STATES.LETTER_CLOSING],
  [SCENE_STATES.LETTER_CLOSING]: [SCENE_STATES.BIRTHDAY_SEQUENCE, SCENE_STATES.DESK],
  [SCENE_STATES.BIRTHDAY_SEQUENCE]: [SCENE_STATES.DESK],
};

export function createSceneMachine(initialState = SCENE_STATES.DOOR) {
  let currentState = initialState;
  const listeners = new Set();

  return {
    getState() {
      return currentState;
    },

    canTransition(nextState) {
      const allowed = VALID_TRANSITIONS[currentState] || [];
      return allowed.includes(nextState);
    },

    transition(nextState) {
      if (!this.canTransition(nextState)) {
        return false;
      }
      const prevState = currentState;
      currentState = nextState;
      listeners.forEach((fn) => fn(currentState, prevState));
      return true;
    },

    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
}
