export const SOUND_STYLES = `<style>
.wq-sound-toggle {
  position: fixed;
  top: 14px;
  right: 14px;
  z-index: 1000;
  display: grid;
  width: 44px;
  height: 44px;
  place-items: center;
  border: 1px solid rgba(181, 198, 255, .2);
  border-radius: 50%;
  color: #f6f7ff;
  font: inherit;
  font-size: 1.15rem;
  background: rgba(17, 25, 51, .92);
  box-shadow: 0 8px 24px rgba(0, 0, 0, .24);
  cursor: pointer;
}
.wq-sound-toggle:focus-visible {
  outline: 3px solid rgba(88, 226, 255, .7);
  outline-offset: 3px;
}
.wq-sound-toggle[disabled] {
  opacity: .45;
  cursor: not-allowed;
}
@media (max-width: 700px) {
  .wq-sound-toggle {
    top: 10px;
    right: 10px;
    width: 40px;
    height: 40px;
  }
}
</style>`;

export const SOUND_SCRIPT = `<script>
(() => {
  const STORAGE_KEY = "wordQuestSoundEnabled";
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  let audioContext = null;
  let lastPlayed = "";

  function isEnabled() {
    return localStorage.getItem(STORAGE_KEY) !== "false";
  }

  async function getContext() {
    if (!AudioContextClass) return null;
    if (!audioContext) audioContext = new AudioContextClass();
    if (audioContext.state === "suspended") {
      try {
        await audioContext.resume();
      } catch {
        return null;
      }
    }
    return audioContext.state === "running" ? audioContext : null;
  }

  function tone(context, options) {
    const start = context.currentTime + (options.delay || 0) + .005;
    const duration = options.duration || .1;
    const end = start + duration;
    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = options.type || "sine";
    oscillator.frequency.setValueAtTime(options.from, start);
    oscillator.frequency.exponentialRampToValueAtTime(
      options.to || options.from,
      end,
    );
    gain.gain.setValueAtTime(.0001, start);
    gain.gain.exponentialRampToValueAtTime(options.volume || .05, start + .01);
    gain.gain.exponentialRampToValueAtTime(.0001, end);

    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(start);
    oscillator.stop(end + .02);
    oscillator.addEventListener("ended", () => {
      oscillator.disconnect();
      gain.disconnect();
    }, { once: true });
  }

  function noise(context) {
    const duration = .42;
    const frameCount = Math.floor(context.sampleRate * duration);
    const buffer = context.createBuffer(1, frameCount, context.sampleRate);
    const channel = buffer.getChannelData(0);
    const source = context.createBufferSource();
    const filter = context.createBiquadFilter();
    const gain = context.createGain();
    const start = context.currentTime + .005;
    const end = start + duration;

    for (let index = 0; index < frameCount; index += 1) {
      channel[index] = Math.random() * 2 - 1;
    }

    source.buffer = buffer;
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1700, start);
    filter.frequency.exponentialRampToValueAtTime(260, end);
    filter.Q.value = .8;
    gain.gain.setValueAtTime(.055, start);
    gain.gain.exponentialRampToValueAtTime(.0001, end);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(context.destination);
    source.start(start);
    source.stop(end);
    source.addEventListener("ended", () => {
      source.disconnect();
      filter.disconnect();
      gain.disconnect();
    }, { once: true });
  }

  const effects = {
    select(context) {
      tone(context, { from: 620, to: 880, duration: .1, type: "square", volume: .045 });
      tone(context, { from: 880, to: 1100, duration: .08, delay: .065, type: "square", volume: .038 });
    },
    card(context) {
      tone(context, { from: 430, to: 690, duration: .12, type: "sine", volume: .065 });
      tone(context, { from: 860, to: 1040, duration: .075, delay: .035, type: "triangle", volume: .025 });
    },
    success(context) {
      [523, 659, 784, 1047].forEach((frequency, index) => {
        tone(context, {
          from: frequency,
          to: frequency * 1.03,
          duration: .15,
          delay: index * .085,
          type: "triangle",
          volume: .05,
        });
      });
    },
    start(context) {
      [392, 523, 659, 784].forEach((frequency, index) => {
        tone(context, {
          from: frequency,
          to: frequency * 1.08,
          duration: .11,
          delay: index * .055,
          type: "square",
          volume: .032,
        });
      });
      tone(context, {
        from: 784,
        to: 1175,
        duration: .18,
        delay: .21,
        type: "triangle",
        volume: .05,
      });
    },
    retry(context) {
      tone(context, { from: 440, to: 350, duration: .18, type: "triangle", volume: .045 });
      tone(context, { from: 350, to: 260, duration: .2, delay: .12, type: "sine", volume: .04 });
    },
    vanish(context) {
      noise(context);
      tone(context, { from: 760, to: 190, duration: .38, type: "sine", volume: .025 });
    },
  };

  async function play(name) {
    if (!isEnabled() || !effects[name]) return false;
    const context = await getContext();
    if (!context) return false;
    effects[name](context);
    lastPlayed = name;
    const toggle = document.querySelector("#wqSoundToggle");
    if (toggle) toggle.dataset.lastSound = name;
    window.dispatchEvent(new CustomEvent("wordquest:sound", { detail: { name } }));
    return true;
  }

  function updateToggle(button) {
    const enabled = isEnabled();
    button.textContent = enabled ? "🔊" : "🔇";
    button.setAttribute("aria-pressed", String(enabled));
    button.setAttribute(
      "aria-label",
      enabled ? "効果音をオフにする" : "効果音をオンにする",
    );
  }

  function addToggle() {
    if (document.querySelector("#wqSoundToggle")) return;
    const button = document.createElement("button");
    button.id = "wqSoundToggle";
    button.className = "wq-sound-toggle";
    button.type = "button";
    if (!AudioContextClass) {
      button.textContent = "🔇";
      button.disabled = true;
      button.setAttribute("aria-label", "この端末では効果音を使用できません");
    } else {
      updateToggle(button);
      button.addEventListener("click", () => {
        const enabled = !isEnabled();
        localStorage.setItem(STORAGE_KEY, String(enabled));
        updateToggle(button);
        if (enabled) void play("select");
      });
    }
    document.body.append(button);
  }

  function getQuestLink(target) {
    if (!(target instanceof Element) || location.pathname !== "/") return null;
    return target.closest("a.quest-card");
  }

  document.addEventListener("click", async (event) => {
    const link = getQuestLink(event.target);
    if (!link || event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      void play("select");
      return;
    }
    event.preventDefault();
    const played = await play("select");
    if (played) await new Promise((resolve) => setTimeout(resolve, 170));
    location.href = link.href;
  });

  window.WordQuestSound = {
    play,
    isEnabled,
    getLastPlayed() {
      return lastPlayed;
    },
  };

  addToggle();
})();
<\/script>`;
