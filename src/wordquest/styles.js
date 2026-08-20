export const styles = {
  writingType: `<style>
:root {
  --bg:#070b18;
  --line:rgba(181,198,255,.16);
  --text:#f6f7ff;
  --muted:#aab5d0;
  --violet:#9d7bff;
  --cyan:#58e2ff;
}
* {
  box-sizing: border-box;
}
body {
  min-height: 100vh;
  margin: 0;
  color: var(--text);
  font-family:
    Inter,
    "Yu Gothic UI",
    sans-serif;
  background:
    radial-gradient(
      circle at 12% 0%,
      #233263 0,
      transparent 30rem),
    radial-gradient(
      circle at 100% 100%,
      #292052 0,
      transparent 35rem),
    var(--bg);
}
.shell {
  width: min(760px, 100%);
  margin: auto;
  padding: 26px 24px 52px;
}
.top {
  display: flex;
  align-items: center;
  gap: 13px;
  color: var(--text);
  font-size: .9rem;
  font-weight: 800;
  letter-spacing: .08em;
  text-decoration: none;
}
.mark {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 12px;
  color: #101426;
  background:
    linear-gradient(
      135deg,
      var(--cyan),
      var(--violet));
}
.progress {
  display: flex;
  gap: 7px;
  margin: 52px 0 22px;
}
.progress span {
  height: 6px;
  flex: 1;
  border-radius: 99px;
  background: rgba(181, 198, 255, .16);
}
.progress span:first-child {
  background:
    linear-gradient(
      90deg,
      var(--cyan),
      var(--violet));
}
.eyebrow {
  margin: 0;
  color: var(--cyan);
  font-size: .76rem;
  font-weight: 800;
  letter-spacing: .15em;
}
h1 {
  margin: 13px 0 11px;
  font-size: clamp(2rem, 7vw, 3.3rem);
  letter-spacing: -.06em;
  line-height: 1.14;
}
.lead {
  margin: 0 0 31px;
  color: var(--muted);
  line-height: 1.75;
}
.types {
  display: grid;
  gap: 12px;
}
.type-card {
  display: flex;
  align-items: center;
  width: 100%;
  gap: 16px;
  padding: 18px;
  border: 1px solid var(--line);
  border-radius: 18px;
  color: var(--text);
  text-align: left;
  background: rgba(18, 26, 53, .8);
  cursor: pointer;
  transition: .18s;
}
.type-card:hover,
.type-card:focus-visible {
  border-color: rgba(88, 226, 255, .7);
  transform: translateY(-2px);
  outline: none;
}
.type-card.selected {
  border-color: var(--cyan);
  background: rgba(88, 226, 255, .10);
  box-shadow: 0 0 0 3px rgba(88, 226, 255, .10);
}
.type-icon {
  display: grid;
  place-items: center;
  flex: 0 0 48px;
  width: 48px;
  height: 48px;
  border-radius: 14px;
  font-size: 1.5rem;
  background: rgba(157, 123, 255, .15);
}
.type-copy {
  display: grid;
  gap: 5px;
  min-width: 0;
}
.type-copy strong {
  font-size: 1.03rem;
}
.type-copy small {
  color: var(--muted);
  font-size: .84rem;
  line-height: 1.45;
}
.check {
  display: grid;
  place-items: center;
  flex: 0 0 24px;
  width: 24px;
  height: 24px;
  margin-left: auto;
  border: 1px solid var(--line);
  border-radius: 50%;
  color: #101426;
  background: transparent;
}
.selected .check {
  border-color: var(--cyan);
  background: var(--cyan);
}
.next {
  width: 100%;
  margin-top: 25px;
  padding: 16px;
  border: 0;
  border-radius: 14px;
  color: #0a1022;
  font: inherit;
  font-weight: 800;
  background:
    linear-gradient(
      135deg,
      #58e2ff,
      #9d7bff);
  cursor: pointer;
  opacity: .45;
  transition: .18s;
}
.next:enabled {
  opacity: 1;
}
.next:enabled:hover {
  transform: translateY(-2px);
  box-shadow: 0 9px 24px rgba(88, 226, 255, .2);
}
.hint {
  min-height: 22px;
  margin: 13px 0 0;
  color: var(--muted);
  font-size: .84rem;
  text-align: center;
}
@media (max-width: 520px) {
  .shell {
    padding: 20px 17px 40px;
  }
  .progress {
    margin-top: 38px;
  }
  .type-card {
    padding: 15px 13px;
    gap: 12px;
  }
  .type-icon {
    flex-basis: 42px;
    width: 42px;
    height: 42px;
    font-size: 1.25rem;
  }
  .type-copy small {
    font-size: .78rem;
  }
}
</style>`,

  theme: `<style>
:root {
  --bg:#070b18;
  --line:rgba(181,198,255,.16);
  --text:#f6f7ff;
  --muted:#aab5d0;
  --violet:#9d7bff;
  --cyan:#58e2ff;
}
* {
  box-sizing: border-box;
}
body {
  min-height: 100vh;
  margin: 0;
  color: var(--text);
  font-family:
    Inter,
    "Yu Gothic UI",
    sans-serif;
  background:
    radial-gradient(
      circle at 12% 0%,
      #233263 0,
      transparent 30rem),
    radial-gradient(
      circle at 100% 100%,
      #292052 0,
      transparent 35rem),
    var(--bg);
}
.shell {
  width: min(760px, 100%);
  margin: auto;
  padding: 26px 24px 52px;
}
.top {
  display: flex;
  align-items: center;
  gap: 13px;
  color: var(--text);
  font-size: .9rem;
  font-weight: 800;
  letter-spacing: .08em;
  text-decoration: none;
}
.mark {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 12px;
  color: #101426;
  background:
    linear-gradient(
      135deg,
      var(--cyan),
      var(--violet));
}
.progress {
  display: flex;
  gap: 7px;
  margin: 52px 0 22px;
}
.progress span {
  height: 6px;
  flex: 1;
  border-radius: 99px;
  background: rgba(181, 198, 255, .16);
}
.progress span:nth-child(-n+2) {
  background:
    linear-gradient(
      90deg,
      var(--cyan),
      var(--violet));
}
.eyebrow {
  margin: 0;
  color: var(--cyan);
  font-size: .76rem;
  font-weight: 800;
  letter-spacing: .15em;
}
h1 {
  margin: 13px 0 11px;
  font-size: clamp(2rem, 7vw, 3.3rem);
  letter-spacing: -.06em;
  line-height: 1.14;
}
.lead {
  margin: 0 0 28px;
  color: var(--muted);
  line-height: 1.75;
}
.selected {
  display: flex;
  align-items: center;
  gap: 9px;
  margin: 0 0 28px;
  padding: 12px 14px;
  border: 1px solid rgba(88, 226, 255, .26);
  border-radius: 13px;
  color: #dffbff;
  background: rgba(88, 226, 255, .08);
  font-size: .88rem;
}
.selected strong {
  color: var(--cyan);
}
label {
  display: block;
  margin-bottom: 11px;
  font-size: .92rem;
  font-weight: 800;
}
textarea {
  display: block;
  width: 100%;
  min-height: 155px;
  padding: 18px;
  border: 1px solid var(--line);
  border-radius: 18px;
  resize: vertical;
  color: var(--text);
  font: inherit;
  line-height: 1.7;
  background: rgba(18, 26, 53, .8);
  outline: none;
  transition: .18s;
}
textarea:focus {
  border-color: var(--cyan);
  box-shadow: 0 0 0 3px rgba(88, 226, 255, .10);
}
textarea::placeholder {
  color: #7f8ba8;
}
.count {
  margin: 9px 2px 0;
  color: var(--muted);
  font-size: .78rem;
  text-align: right;
}
.ideas {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 26px;
}
.ideas span {
  width: 100%;
  margin-bottom: 3px;
  color: var(--muted);
  font-size: .8rem;
}
.idea {
  padding: 9px 12px;
  border: 1px solid var(--line);
  border-radius: 999px;
  color: var(--text);
  font: inherit;
  font-size: .83rem;
  background: rgba(18, 26, 53, .7);
  cursor: pointer;
}
.idea:hover {
  border-color: var(--cyan);
  color: var(--cyan);
}
.actions {
  display: flex;
  gap: 12px;
  margin-top: 28px;
}
.back,
.next {
  padding: 15px 18px;
  border-radius: 14px;
  font: inherit;
  font-weight: 800;
  cursor: pointer;
}
.back {
  border: 1px solid var(--line);
  color: var(--text);
  background: transparent;
}
.next {
  flex: 1;
  border: 0;
  color: #0a1022;
  background:
    linear-gradient(
      135deg,
      #58e2ff,
      #9d7bff);
  opacity: .45;
}
.next:enabled {
  opacity: 1;
}
.hint {
  min-height: 22px;
  margin: 13px 0 0;
  color: var(--muted);
  font-size: .84rem;
  text-align: center;
}
@media (max-width: 520px) {
  .shell {
    padding: 20px 17px 40px;
  }
  .progress {
    margin-top: 38px;
  }
  .actions {
    flex-direction: column-reverse;
  }
  .back,
  .next {
    width: 100%;
  }
}
</style>`,

  wordCards: `<style>
:root {
  --bg:#070b18;
  --line:rgba(181,198,255,.16);
  --text:#f6f7ff;
  --muted:#aab5d0;
  --violet:#9d7bff;
  --cyan:#58e2ff;
  --lime:#b6ff70;
}
* {
  box-sizing: border-box;
}
body {
  min-height: 100vh;
  margin: 0;
  color: var(--text);
  font-family:
    Inter,
    "Yu Gothic UI",
    sans-serif;
  background:
    radial-gradient(
      circle at 12% 0%,
      #233263 0,
      transparent 30rem),
    radial-gradient(
      circle at 100% 100%,
      #292052 0,
      transparent 35rem),
    var(--bg);
}
.shell {
  width: min(760px, 100%);
  margin: auto;
  padding: 26px 24px 52px;
}
.top {
  display: flex;
  align-items: center;
  gap: 13px;
  color: var(--text);
  font-size: .9rem;
  font-weight: 800;
  letter-spacing: .08em;
  text-decoration: none;
}
.mark {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 12px;
  color: #101426;
  background:
    linear-gradient(
      135deg,
      var(--cyan),
      var(--violet));
}
.progress {
  display: flex;
  gap: 7px;
  margin: 52px 0 22px;
}
.progress span {
  height: 6px;
  flex: 1;
  border-radius: 99px;
  background: rgba(181, 198, 255, .16);
}
.progress span:nth-child(-n+3) {
  background:
    linear-gradient(
      90deg,
      var(--cyan),
      var(--violet));
}
.eyebrow {
  margin: 0;
  color: var(--cyan);
  font-size: .76rem;
  font-weight: 800;
  letter-spacing: .15em;
}
h1 {
  margin: 13px 0 11px;
  font-size: clamp(2rem, 7vw, 3.3rem);
  letter-spacing: -.06em;
  line-height: 1.14;
}
.lead {
  margin: 0 0 26px;
  color: var(--muted);
  line-height: 1.75;
}
.add {
  display: flex;
  gap: 10px;
  padding: 12px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: rgba(18, 26, 53, .8);
}
input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: none;
  color: var(--text);
  font: inherit;
  background: transparent;
}
input::placeholder {
  color: #7f8ba8;
}
.add button {
  padding: 10px 14px;
  border: 0;
  border-radius: 11px;
  color: #0a1022;
  font: inherit;
  font-weight: 800;
  background: var(--cyan);
  cursor: pointer;
}
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  min-height: 116px;
  margin-top: 18px;
  padding: 17px;
  border: 1px dashed rgba(181, 198, 255, .27);
  border-radius: 18px;
}
.empty {
  margin: auto;
  color: var(--muted);
  font-size: .88rem;
  text-align: center;
}
.card {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 42px;
  padding: 0 10px 0 14px;
  border: 1px solid rgba(182, 255, 112, .32);
  border-radius: 999px;
  color: #e8ffce;
  background: rgba(182, 255, 112, .10);
  font-weight: 700;
}
.remove {
  display: grid;
  place-items: center;
  width: 23px;
  height: 23px;
  border: 0;
  border-radius: 50%;
  color: #dfffc0;
  background: rgba(182, 255, 112, .16);
  font-size: 1rem;
  cursor: pointer;
}
.note {
  margin: 18px 2px 0;
  color: var(--muted);
  font-size: .84rem;
  line-height: 1.65;
}
.next {
  width: 100%;
  margin-top: 28px;
  padding: 16px;
  border: 0;
  border-radius: 14px;
  color: #0a1022;
  font: inherit;
  font-weight: 800;
  background:
    linear-gradient(
      135deg,
      #58e2ff,
      #9d7bff);
  cursor: pointer;
  opacity: .45;
}
.next:enabled {
  opacity: 1;
}
.message {
  min-height: 22px;
  margin: 13px 0 0;
  color: var(--muted);
  font-size: .84rem;
  text-align: center;
}
@media (max-width: 520px) {
  .shell {
    padding: 20px 17px 40px;
  }
  .progress {
    margin-top: 38px;
  }
  .add {
    padding: 9px;
  }
  .add button {
    padding: 9px 12px;
  }
}
</style>`,

  funQuest: `<style>
:root {
  --bg:#070b18;
  --panel:rgba(18,26,53,.82);
  --line:rgba(181,198,255,.18);
  --text:#f6f7ff;
  --muted:#aab5d0;
  --cyan:#58e2ff;
  --violet:#9d7bff;
  --pink:#ff83ca;
  --lime:#b6ff70;
}
* {
  box-sizing: border-box;
}
body {
  min-height: 100vh;
  margin: 0;
  color: var(--text);
  font-family:
    Inter,
    "Yu Gothic UI",
    sans-serif;
  background:
    radial-gradient(
      circle at 8% 0%,
      #24346b 0,
      transparent 28rem),
    radial-gradient(
      circle at 100% 100%,
      #4a1f5d 0,
      transparent 34rem),
    var(--bg);
}
.shell {
  width: min(780px, 100%);
  margin: auto;
  padding: 25px 24px 55px;
}
.top {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--text);
  font-size: .9rem;
  font-weight: 800;
  text-decoration: none;
}
.mark {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 12px;
  color: #101426;
  background:
    linear-gradient(
      135deg,
      var(--pink),
      var(--cyan));
}
.eyebrow {
  margin: 48px 0 9px;
  color: var(--pink);
  font-size: .76rem;
  font-weight: 900;
  letter-spacing: .17em;
}
h1 {
  margin: 0;
  font-size: clamp(2.7rem, 9vw, 4.8rem);
  letter-spacing: -.075em;
  line-height: 1;
}
.lead {
  margin: 16px 0 27px;
  color: var(--muted);
  line-height: 1.8;
}
.settings {
  padding: 20px;
  border: 1px solid var(--line);
  border-radius: 20px;
  background: var(--panel);
}
.settings-label {
  margin: 0 0 12px;
  font-size: .84rem;
  font-weight: 800;
}
.durations {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 9px;
}
.duration {
  padding: 12px;
  border: 1px solid var(--line);
  border-radius: 13px;
  color: var(--text);
  font: inherit;
  font-weight: 800;
  background: rgba(9, 14, 31, .52);
  cursor: pointer;
}
.duration[aria-pressed=true] {
  border-color: var(--pink);
  color: #160d22;
  background:
    linear-gradient(
      135deg,
      var(--pink),
      #ffc26b);
}
.start {
  width: 100%;
  margin-top: 14px;
  padding: 15px;
  border: 0;
  border-radius: 14px;
  color: #101426;
  font: inherit;
  font-weight: 900;
  background:
    linear-gradient(
      135deg,
      #ffc26b,
      var(--pink));
  cursor: pointer;
}
.timer-wrap {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 20px;
  margin: 26px 0 14px;
}
.timer-label {
  color: var(--muted);
  font-size: .78rem;
  font-weight: 800;
  letter-spacing: .13em;
}
.timer {
  font-variant-numeric: tabular-nums;
  font-size: clamp(3.7rem, 14vw, 7rem);
  font-weight: 900;
  letter-spacing: -.08em;
  line-height: .82;
  color: var(--cyan);
  text-shadow: 0 0 28px rgba(88, 226, 255, .38);
}
.status {
  max-width: 320px;
  color: var(--muted);
  font-size: .88rem;
  line-height: 1.6;
  text-align: right;
}
.add {
  display: flex;
  gap: 10px;
  padding: 11px;
  border: 1px solid var(--line);
  border-radius: 17px;
  background: var(--panel);
}
input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: none;
  color: var(--text);
  font: inherit;
  background: transparent;
}
input::placeholder {
  color: #7885a5;
}
.add button {
  padding: 10px 14px;
  border: 0;
  border-radius: 11px;
  color: #0a1022;
  font: inherit;
  font-weight: 900;
  background: var(--cyan);
  cursor: pointer;
}
.add button:disabled,
input:disabled {
  cursor: not-allowed;
  opacity: .45;
}
.cards {
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  gap: 10px;
  min-height: 132px;
  margin-top: 15px;
  padding: 17px;
  border: 1px dashed rgba(255, 131, 202, .38);
  border-radius: 18px;
  background: rgba(255, 131, 202, .035);
}
.empty {
  margin: auto;
  color: var(--muted);
  font-size: .88rem;
  text-align: center;
}
.card {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 43px;
  padding: 0 9px 0 14px;
  border: 1px solid rgba(182, 255, 112, .36);
  border-radius: 999px;
  color: #edffd9;
  background: rgba(182, 255, 112, .11);
  font-weight: 800;
  transform-origin: center;
  transition: .2s;
}
.remove {
  display: grid;
  place-items: center;
  width: 23px;
  height: 23px;
  border: 0;
  border-radius: 50%;
  color: #e8ffce;
  background: rgba(182, 255, 112, .18);
  font-size: 1rem;
  cursor: pointer;
}
.card.vanish {
  pointer-events: none;
  animation: vanish .62s ease-in forwards;
}
@keyframes vanish {
  0% {
    opacity: 1;
    transform: scale(1);
    filter: blur(0);
  }
  55% {
    opacity: .72;
    transform: scale(1.15) rotate(3deg);
    filter: blur(1px);
  }
  100% {
    opacity: 0;
    transform: scale(.1) translateY(-30px) rotate(16deg);
    filter: blur(10px);
  }
}
.rule {
  margin: 13px 2px 0;
  color: var(--muted);
  font-size: .82rem;
  line-height: 1.65;
}
.submit {
  width: 100%;
  margin-top: 21px;
  padding: 16px;
  border: 0;
  border-radius: 14px;
  color: #0a1022;
  font: inherit;
  font-weight: 900;
  background:
    linear-gradient(
      135deg,
      var(--cyan),
      var(--violet));
  cursor: pointer;
}
.submit:disabled {
  cursor: not-allowed;
  opacity: .4;
}
.result {
  margin-top: 24px;
  padding: 22px;
  border: 1px solid rgba(182, 255, 112, .35);
  border-radius: 19px;
  background: rgba(182, 255, 112, .08);
}
.result small {
  color: var(--lime);
  font-weight: 900;
  letter-spacing: .14em;
}
.result h2 {
  margin: 10px 0 13px;
}
.result p {
  margin: 0;
  white-space: pre-wrap;
  line-height: 1.9;
}
.result-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 18px;
}
.result-actions button,
.result-actions a {
  padding: 13px;
  border: 1px solid var(--line);
  border-radius: 12px;
  color: var(--text);
  font: inherit;
  font-weight: 800;
  text-align: center;
  text-decoration: none;
  background: rgba(18, 26, 53, .75);
  cursor: pointer;
}
.modal[hidden],
.result[hidden] {
  display: none;
}
.modal {
  position: fixed;
  inset: 0;
  z-index: 5;
  display: grid;
  place-items: center;
  padding: 22px;
  background: rgba(2, 5, 15, .78);
  backdrop-filter: blur(8px);
}
.dialog {
  width: min(470px, 100%);
  padding: 27px;
  border: 1px solid rgba(255, 131, 202, .38);
  border-radius: 23px;
  text-align: center;
  background: #151b37;
  box-shadow: 0 24px 80px rgba(0, 0, 0, .48);
}
.poof {
  font-size: 3rem;
}
.dialog h2 {
  margin: 11px 0 9px;
  font-size: 1.65rem;
}
.dialog p {
  margin: 0;
  color: var(--muted);
  line-height: 1.8;
}
.dialog button {
  width: 100%;
  margin-top: 20px;
  padding: 14px;
  border: 0;
  border-radius: 13px;
  color: #160d22;
  font: inherit;
  font-weight: 900;
  background:
    linear-gradient(
      135deg,
      #ffc26b,
      var(--pink));
  cursor: pointer;
}
@media (max-width: 520px) {
  .shell {
    padding: 20px 17px 42px;
  }
  .eyebrow {
    margin-top: 38px;
  }
  .settings {
    padding: 16px;
  }
  .timer-wrap {
    align-items: start;
    flex-direction: column;
  }
  .status {
    text-align: left;
  }
  .result-actions {
    grid-template-columns: 1fr;
  }
}
</style>`,

  review: `<style>
:root {
  --bg:#070b18;
  --line:rgba(181,198,255,.16);
  --text:#f6f7ff;
  --muted:#aab5d0;
  --violet:#9d7bff;
  --cyan:#58e2ff;
}
* {
  box-sizing: border-box;
}
body {
  min-height: 100vh;
  margin: 0;
  color: var(--text);
  font-family:
    Inter,
    "Yu Gothic UI",
    sans-serif;
  background:
    radial-gradient(
      circle at 12% 0%,
      #233263 0,
      transparent 30rem),
    radial-gradient(
      circle at 100% 100%,
      #292052 0,
      transparent 35rem),
    var(--bg);
}
.shell {
  width: min(760px, 100%);
  margin: auto;
  padding: 26px 24px 52px;
}
.top {
  display: flex;
  align-items: center;
  gap: 13px;
  color: var(--text);
  font-size: .9rem;
  font-weight: 800;
  letter-spacing: .08em;
  text-decoration: none;
}
.mark {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 12px;
  color: #101426;
  background:
    linear-gradient(
      135deg,
      var(--cyan),
      var(--violet));
}
.progress {
  display: flex;
  gap: 7px;
  margin: 52px 0 22px;
}
.progress span {
  height: 6px;
  flex: 1;
  border-radius: 99px;
  background: rgba(181, 198, 255, .16);
}
.progress span:nth-child(-n+4) {
  background:
    linear-gradient(
      90deg,
      var(--cyan),
      var(--violet));
}
.eyebrow {
  margin: 0;
  color: var(--cyan);
  font-size: .76rem;
  font-weight: 800;
  letter-spacing: .15em;
}
h1 {
  margin: 13px 0 11px;
  font-size: clamp(2rem, 7vw, 3.3rem);
  letter-spacing: -.06em;
  line-height: 1.14;
}
.lead {
  margin: 0 0 24px;
  color: var(--muted);
  line-height: 1.75;
}
.draft {
  min-height: 150px;
  margin: 0;
  padding: 22px;
  border: 1px solid rgba(88, 226, 255, .33);
  border-radius: 18px;
  color: #effcff;
  white-space: pre-wrap;
  line-height: 1.9;
  background: rgba(88, 226, 255, .08);
}
.question {
  margin: 29px 0 13px;
  font-weight: 800;
}
.choices {
  display: grid;
  gap: 10px;
}
.choice {
  padding: 16px 18px;
  border: 1px solid var(--line);
  border-radius: 14px;
  color: var(--text);
  font: inherit;
  font-weight: 700;
  text-align: left;
  background: rgba(18, 26, 53, .78);
  cursor: pointer;
}
.choice:hover {
  border-color: var(--cyan);
}
.choice[data-answer=yes]:hover {
  background: rgba(182, 255, 112, .12);
  border-color: #b6ff70;
}
.message {
  min-height: 25px;
  margin: 15px 0 0;
  color: var(--muted);
  line-height: 1.6;
}
</style>`,

  reviewEditor: `<style>
:root {
  --bg:#070b18;
  --line:rgba(181,198,255,.16);
  --text:#f6f7ff;
  --muted:#aab5d0;
  --violet:#9d7bff;
  --cyan:#58e2ff;
  --lime:#b6ff70;
}
* {
  box-sizing: border-box;
}
body {
  min-height: 100vh;
  margin: 0;
  color: var(--text);
  font-family:
    Inter,
    "Yu Gothic UI",
    sans-serif;
  background:
    radial-gradient(
      circle at 12% 0%,
      #233263 0,
      transparent 30rem),
    radial-gradient(
      circle at 100% 100%,
      #292052 0,
      transparent 35rem),
    var(--bg);
}
.shell {
  width: min(760px, 100%);
  margin: auto;
  padding: 26px 24px 52px;
}
.top {
  display: flex;
  align-items: center;
  gap: 13px;
  color: var(--text);
  font-size: .9rem;
  font-weight: 800;
  letter-spacing: .08em;
  text-decoration: none;
}
.mark {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 12px;
  color: #101426;
  background:
    linear-gradient(
      135deg,
      var(--cyan),
      var(--violet));
}
.progress {
  display: flex;
  gap: 7px;
  margin: 52px 0 22px;
}
.progress span {
  height: 6px;
  flex: 1;
  border-radius: 99px;
  background: rgba(181, 198, 255, .16);
}
.progress span:nth-child(-n+4) {
  background:
    linear-gradient(
      90deg,
      var(--cyan),
      var(--violet));
}
.eyebrow {
  margin: 0;
  color: var(--cyan);
  font-size: .76rem;
  font-weight: 800;
  letter-spacing: .15em;
}
h1 {
  margin: 13px 0 11px;
  font-size: clamp(2rem, 7vw, 3.3rem);
  letter-spacing: -.06em;
  line-height: 1.14;
}
.lead {
  margin: 0 0 24px;
  color: var(--muted);
  line-height: 1.75;
}
.draft {
  min-height: 130px;
  margin: 0;
  padding: 22px;
  border: 1px solid rgba(88, 226, 255, .33);
  border-radius: 18px;
  color: #effcff;
  white-space: pre-wrap;
  line-height: 1.9;
  background: rgba(88, 226, 255, .08);
}
.question {
  margin: 27px 0 13px;
  font-weight: 800;
}
.choices {
  display: grid;
  gap: 10px;
}
.choice,
.regenerate,
.add button {
  padding: 15px 18px;
  border: 1px solid var(--line);
  border-radius: 14px;
  color: var(--text);
  font: inherit;
  font-weight: 800;
  text-align: left;
  background: rgba(18, 26, 53, .78);
  cursor: pointer;
}
.choice:hover {
  border-color: var(--cyan);
}
.choice[data-answer=yes]:hover {
  border-color: var(--lime);
  background: rgba(182, 255, 112, .12);
}
.editor {
  display: none;
  margin-top: 28px;
  padding-top: 26px;
  border-top: 1px solid var(--line);
}
.editor.open {
  display: block;
}
.editor h2 {
  margin: 0 0 7px;
  font-size: 1.25rem;
}
.editor p {
  margin: 0;
  color: var(--muted);
  line-height: 1.65;
}
.add {
  display: flex;
  gap: 10px;
  margin-top: 18px;
  padding: 10px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: rgba(18, 26, 53, .8);
}
input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: none;
  color: var(--text);
  font: inherit;
  background: transparent;
}
input::placeholder {
  color: #7f8ba8;
}
.add button {
  padding: 9px 13px;
  border: 0;
  color: #0a1022;
  background: var(--cyan);
}
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
  min-height: 70px;
  margin-top: 13px;
  padding: 14px;
  border: 1px dashed rgba(181, 198, 255, .27);
  border-radius: 16px;
}
.card {
  display: flex;
  align-items: center;
  gap: 7px;
  height: 39px;
  padding: 0 8px 0 13px;
  border: 1px solid rgba(182, 255, 112, .32);
  border-radius: 999px;
  color: #e8ffce;
  background: rgba(182, 255, 112, .10);
  font-weight: 700;
}
.remove {
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border: 0;
  border-radius: 50%;
  color: #e8ffce;
  background: rgba(182, 255, 112, .18);
  font-size: 1rem;
  cursor: pointer;
}
.empty {
  margin: auto;
  color: var(--muted);
  font-size: .85rem;
}
.regenerate {
  width: 100%;
  margin-top: 17px;
  border: 0;
  color: #0a1022;
  text-align: center;
  background:
    linear-gradient(
      135deg,
      #58e2ff,
      #9d7bff);
}
.message {
  min-height: 25px;
  margin: 15px 0 0;
  color: var(--muted);
  line-height: 1.6;
}
@media (max-width: 520px) {
  .shell {
    padding: 20px 17px 40px;
  }
  .progress {
    margin-top: 38px;
  }
  .add {
    padding: 8px;
  }
  .add button {
    padding: 9px 11px;
  }
}
</style>`,

  finalReview: `<style>
:root {
  --bg:#070b18;
  --line:rgba(181,198,255,.16);
  --text:#f6f7ff;
  --muted:#aab5d0;
  --violet:#9d7bff;
  --cyan:#58e2ff;
  --lime:#b6ff70;
}
* {
  box-sizing: border-box;
}
body {
  min-height: 100vh;
  margin: 0;
  color: var(--text);
  font-family:
    Inter,
    "Yu Gothic UI",
    sans-serif;
  background:
    radial-gradient(
      circle at 12% 0%,
      #233263 0,
      transparent 30rem),
    radial-gradient(
      circle at 100% 100%,
      #292052 0,
      transparent 35rem),
    var(--bg);
}
.shell {
  width: min(760px, 100%);
  margin: auto;
  padding: 26px 24px 52px;
}
.top {
  display: flex;
  align-items: center;
  gap: 13px;
  color: var(--text);
  font-size: .9rem;
  font-weight: 800;
  letter-spacing: .08em;
  text-decoration: none;
}
.mark {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 12px;
  color: #101426;
  background:
    linear-gradient(
      135deg,
      var(--cyan),
      var(--violet));
}
.progress {
  display: flex;
  gap: 7px;
  margin: 52px 0 22px;
}
.progress span {
  height: 6px;
  flex: 1;
  border-radius: 99px;
  background: rgba(181, 198, 255, .16);
}
.progress span:nth-child(-n+4) {
  background:
    linear-gradient(
      90deg,
      var(--cyan),
      var(--violet));
}
.eyebrow {
  margin: 0;
  color: var(--cyan);
  font-size: .76rem;
  font-weight: 800;
  letter-spacing: .15em;
}
h1 {
  margin: 13px 0 11px;
  font-size: clamp(2rem, 7vw, 3.3rem);
  letter-spacing: -.06em;
  line-height: 1.14;
}
.lead {
  margin: 0 0 24px;
  color: var(--muted);
  line-height: 1.75;
}
.draft {
  min-height: 130px;
  margin: 0;
  padding: 22px;
  border: 1px solid rgba(88, 226, 255, .33);
  border-radius: 18px;
  color: #effcff;
  white-space: pre-wrap;
  line-height: 1.9;
  background: rgba(88, 226, 255, .08);
}
.question {
  margin: 27px 0 13px;
  font-weight: 800;
}
.choices,
.save-choices {
  display: grid;
  gap: 10px;
}
.button {
  padding: 16px 18px;
  border: 1px solid var(--line);
  border-radius: 14px;
  color: var(--text);
  font: inherit;
  font-weight: 800;
  text-align: left;
  background: rgba(18, 26, 53, .78);
  cursor: pointer;
}
.button:hover {
  border-color: var(--cyan);
}
.button.primary {
  border: 0;
  color: #0a1022;
  text-align: center;
  background:
    linear-gradient(
      135deg,
      #58e2ff,
      #9d7bff);
}
.editor,
.save-area {
  display: none;
  margin-top: 28px;
  padding-top: 26px;
  border-top: 1px solid var(--line);
}
.editor.open,
.save-area.open {
  display: block;
}
.editor h2,
.save-area h2 {
  margin: 0 0 7px;
  font-size: 1.25rem;
}
.editor p,
.save-area p {
  margin: 0;
  color: var(--muted);
  line-height: 1.65;
}
.add {
  display: flex;
  gap: 10px;
  margin-top: 18px;
  padding: 10px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: rgba(18, 26, 53, .8);
}
input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: none;
  color: var(--text);
  font: inherit;
  background: transparent;
}
input::placeholder {
  color: #7f8ba8;
}
.add button {
  padding: 9px 13px;
  border: 0;
  border-radius: 11px;
  color: #0a1022;
  font: inherit;
  font-weight: 800;
  background: var(--cyan);
  cursor: pointer;
}
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
  min-height: 70px;
  margin-top: 13px;
  padding: 14px;
  border: 1px dashed rgba(181, 198, 255, .27);
  border-radius: 16px;
}
.card {
  display: flex;
  align-items: center;
  gap: 7px;
  height: 39px;
  padding: 0 8px 0 13px;
  border: 1px solid rgba(182, 255, 112, .32);
  border-radius: 999px;
  color: #e8ffce;
  background: rgba(182, 255, 112, .10);
  font-weight: 700;
}
.remove {
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border: 0;
  border-radius: 50%;
  color: #e8ffce;
  background: rgba(182, 255, 112, .18);
  font-size: 1rem;
  cursor: pointer;
}
.empty {
  margin: auto;
  color: var(--muted);
  font-size: .85rem;
}
.message {
  min-height: 25px;
  margin: 15px 0 0;
  color: var(--muted);
  line-height: 1.6;
}
@media (max-width: 520px) {
  .shell {
    padding: 20px 17px 40px;
  }
  .progress {
    margin-top: 38px;
  }
}
</style>`,

  unifiedReview: `<style>
:root {
  --bg:#070b18;
  --line:rgba(181,198,255,.16);
  --text:#f6f7ff;
  --muted:#aab5d0;
  --violet:#9d7bff;
  --cyan:#58e2ff;
  --lime:#b6ff70;
}
* {
  box-sizing: border-box;
}
body {
  min-height: 100vh;
  margin: 0;
  color: var(--text);
  font-family:
    Inter,
    "Yu Gothic UI",
    sans-serif;
  background:
    radial-gradient(
      circle at 12% 0%,
      #233263 0,
      transparent 30rem),
    radial-gradient(
      circle at 100% 100%,
      #292052 0,
      transparent 35rem),
    var(--bg);
}
.shell {
  width: min(760px, 100%);
  margin: auto;
  padding: 26px 24px 52px;
}
.top {
  display: flex;
  align-items: center;
  gap: 13px;
  color: var(--text);
  font-size: .9rem;
  font-weight: 800;
  letter-spacing: .08em;
  text-decoration: none;
}
.mark {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 12px;
  color: #101426;
  background:
    linear-gradient(
      135deg,
      var(--cyan),
      var(--violet));
}
.progress {
  display: flex;
  gap: 7px;
  margin: 52px 0 22px;
}
.progress span {
  height: 6px;
  flex: 1;
  border-radius: 99px;
  background: rgba(181, 198, 255, .16);
}
.progress span:nth-child(-n+4) {
  background:
    linear-gradient(
      90deg,
      var(--cyan),
      var(--violet));
}
.eyebrow {
  margin: 0;
  color: var(--cyan);
  font-size: .76rem;
  font-weight: 800;
  letter-spacing: .15em;
}
h1 {
  margin: 13px 0 11px;
  font-size: clamp(2rem, 7vw, 3.3rem);
  letter-spacing: -.06em;
  line-height: 1.14;
}
.lead {
  margin: 0 0 24px;
  color: var(--muted);
  line-height: 1.75;
}
.draft {
  min-height: 130px;
  margin: 0;
  padding: 22px;
  border: 1px solid rgba(88, 226, 255, .33);
  border-radius: 18px;
  color: #effcff;
  white-space: pre-wrap;
  line-height: 1.9;
  background: rgba(88, 226, 255, .08);
}
.question {
  margin: 27px 0 13px;
  font-weight: 800;
}
.choices,
.save-choices {
  display: grid;
  gap: 10px;
}
.button {
  padding: 16px 18px;
  border: 1px solid var(--line);
  border-radius: 14px;
  color: var(--text);
  font: inherit;
  font-weight: 800;
  text-align: left;
  background: rgba(18, 26, 53, .78);
  cursor: pointer;
}
.button:hover {
  border-color: var(--cyan);
}
.button.primary {
  border: 0;
  color: #0a1022;
  text-align: center;
  background:
    linear-gradient(
      135deg,
      #58e2ff,
      #9d7bff);
}
.button:disabled {
  cursor: not-allowed;
  opacity: .45;
}
.editor,
.save-area {
  display: none;
  margin-top: 28px;
  padding-top: 26px;
  border-top: 1px solid var(--line);
}
.editor.open,
.save-area.open {
  display: block;
}
.editor h2,
.save-area h2 {
  margin: 0 0 7px;
  font-size: 1.25rem;
}
.editor p,
.save-area p {
  margin: 0;
  color: var(--muted);
  line-height: 1.65;
}
.writing-editor {
  width: 100%;
  min-height: 230px;
  margin-top: 18px;
  padding: 17px;
  border: 1px solid rgba(88, 226, 255, .33);
  border-radius: 16px;
  resize: vertical;
  outline: none;
  color: var(--text);
  font: inherit;
  line-height: 1.8;
  background: rgba(18, 26, 53, .8);
}
.writing-editor:focus {
  border-color: var(--cyan);
  box-shadow: 0 0 0 3px rgba(88, 226, 255, .1);
}
.add {
  display: flex;
  gap: 10px;
  margin-top: 18px;
  padding: 10px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: rgba(18, 26, 53, .8);
}
input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: none;
  color: var(--text);
  font: inherit;
  background: transparent;
}
input::placeholder {
  color: #7f8ba8;
}
.add button {
  padding: 9px 13px;
  border: 0;
  border-radius: 11px;
  color: #0a1022;
  font: inherit;
  font-weight: 800;
  background: var(--cyan);
  cursor: pointer;
}
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
  min-height: 70px;
  margin-top: 13px;
  padding: 14px;
  border: 1px dashed rgba(181, 198, 255, .27);
  border-radius: 16px;
}
.card {
  display: flex;
  align-items: center;
  gap: 7px;
  height: 39px;
  padding: 0 8px 0 13px;
  border: 1px solid rgba(182, 255, 112, .32);
  border-radius: 999px;
  color: #e8ffce;
  background: rgba(182, 255, 112, .10);
  font-weight: 700;
}
.remove {
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border: 0;
  border-radius: 50%;
  color: #e8ffce;
  background: rgba(182, 255, 112, .18);
  font-size: 1rem;
  cursor: pointer;
}
.empty {
  margin: auto;
  color: var(--muted);
  font-size: .85rem;
}
.regenerate {
  width: 100%;
  margin-top: 17px;
}
.message {
  min-height: 25px;
  margin: 15px 0 0;
  color: var(--muted);
  line-height: 1.6;
}
@media (max-width: 520px) {
  .shell {
    padding: 20px 17px 40px;
  }
  .progress {
    margin-top: 38px;
  }
  .add {
    padding: 8px;
  }
  .add button {
    padding: 9px 11px;
  }
}
</style>`,

  selfWriting: `<style>
:root {
  --bg:#070b18;
  --line:rgba(181,198,255,.16);
  --text:#f6f7ff;
  --muted:#aab5d0;
  --cyan:#58e2ff;
  --violet:#9d7bff;
}
* {
  box-sizing: border-box;
}
body {
  min-height: 100vh;
  margin: 0;
  color: var(--text);
  font-family:
    Inter,
    "Yu Gothic UI",
    sans-serif;
  background:
    radial-gradient(
      circle at 12% 0%,
      #233263 0,
      transparent 30rem),
    radial-gradient(
      circle at 100% 100%,
      #292052 0,
      transparent 35rem),
    var(--bg);
}
main {
  width: min(760px, 100%);
  margin: auto;
  padding: 28px 24px 50px;
}
.top {
  color: var(--text);
  font-size: .9rem;
  font-weight: 800;
  text-decoration: none;
}
.progress {
  display: flex;
  gap: 7px;
  margin: 48px 0 22px;
}
.progress span {
  height: 6px;
  flex: 1;
  border-radius: 99px;
  background: rgba(181, 198, 255, .16);
}
.progress span:nth-child(-n+3) {
  background:
    linear-gradient(
      90deg,
      var(--cyan),
      var(--violet));
}
.eyebrow {
  color: var(--cyan);
  font-size: .76rem;
  font-weight: 800;
  letter-spacing: .15em;
}
h1 {
  margin: 13px 0 11px;
  font-size: clamp(2rem, 7vw, 3.3rem);
  letter-spacing: -.06em;
  line-height: 1.14;
}
.lead {
  color: var(--muted);
  line-height: 1.75;
}
label {
  display: block;
  margin: 25px 0 10px;
  font-weight: 800;
}
textarea,
input {
  width: 100%;
  border: 1px solid var(--line);
  border-radius: 16px;
  outline: none;
  color: var(--text);
  font: inherit;
  background: rgba(18, 26, 53, .8);
}
textarea {
  min-height: 220px;
  padding: 17px;
  line-height: 1.8;
  resize: vertical;
}
input {
  padding: 14px;
}
textarea:focus,
input:focus {
  border-color: var(--cyan);
  box-shadow: 0 0 0 3px rgba(88, 226, 255, .1);
}
.hint {
  margin: 8px 2px;
  color: var(--muted);
  font-size: .82rem;
  line-height: 1.6;
}
.next {
  width: 100%;
  margin-top: 25px;
  padding: 16px;
  border: 0;
  border-radius: 14px;
  color: #091024;
  font: inherit;
  font-weight: 800;
  background:
    linear-gradient(
      135deg,
      #58e2ff,
      #9d7bff);
  cursor: pointer;
  opacity: .45;
}
.next:enabled {
  opacity: 1;
}
.message {
  min-height: 22px;
  margin-top: 13px;
  color: var(--muted);
  text-align: center;
}
</style>`,

  selfWritingThemeTitle: `<style>
.theme-title {
  margin: 25px 0 10px;
  color: var(--cyan);
  font-size: 1.08rem;
  font-weight: 800;
  line-height: 1.6;
}
</style>`,

  completion: `<style>
:root {
  --bg:#070b18;
  --text:#f6f7ff;
  --muted:#aab5d0;
  --violet:#9d7bff;
  --cyan:#58e2ff;
  --lime:#b6ff70;
}
* {
  box-sizing: border-box;
}
body {
  display: grid;
  min-height: 100vh;
  margin: 0;
  place-items: center;
  color: var(--text);
  font-family:
    Inter,
    "Yu Gothic UI",
    sans-serif;
  background:
    radial-gradient(
      circle at 50% 18%,
      #25476f 0,
      transparent 25rem),
    radial-gradient(
      circle at 20% 100%,
      #292052 0,
      transparent 34rem),
    var(--bg);
}
main {
  width: min(600px, 100%);
  padding: 32px 24px;
  text-align: center;
}
.mark {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  margin: 0 auto 30px;
  border-radius: 18px;
  color: #101426;
  font-weight: 900;
  background:
    linear-gradient(
      135deg,
      var(--cyan),
      var(--violet));
  box-shadow: 0 0 40px rgba(88, 226, 255, .35);
}
.done {
  color: var(--lime);
  font-size: .78rem;
  font-weight: 800;
  letter-spacing: .16em;
}
h1 {
  margin: 14px 0;
  font-size: clamp(2.5rem, 9vw, 4.4rem);
  letter-spacing: -.07em;
  line-height: 1;
}
.lead {
  margin: 0 auto;
  color: var(--muted);
  line-height: 1.8;
}
.reward {
  margin: 30px 0;
  padding: 18px;
  border: 1px solid rgba(182, 255, 112, .28);
  border-radius: 18px;
  color: #e7ffcb;
  background: rgba(182, 255, 112, .09);
}
.actions {
  display: grid;
  gap: 11px;
  margin-top: 24px;
}
.action {
  padding: 16px;
  border: 1px solid rgba(181, 198, 255, .18);
  border-radius: 14px;
  color: var(--text);
  font-weight: 800;
  text-decoration: none;
  background: rgba(18, 26, 53, .75);
}
.action.primary {
  border: 0;
  color: #0a1022;
  background:
    linear-gradient(
      135deg,
      #58e2ff,
      #9d7bff);
}
</style>`,

  completionOutput: `<style>
.output {
  margin: 24px 0;
  padding: 18px;
  border: 1px solid rgba(181, 198, 255, 0.18);
  border-radius: 16px;
  white-space: pre-wrap;
  text-align: left;
  line-height: 1.8;
  background: rgba(18, 26, 53, 0.62);
}

.status {
  min-height: 22px;
  color: var(--muted);
  font-size: 0.85rem;
}

@media print {
  body {
    color: #111;
    background: #fff;
  }

  main {
    width: 100%;
    max-width: none;
  }

  .mark,
  .done,
  .actions,
  .reward,
  .status {
    display: none;
  }

  .output {
    padding: 0;
    border: 0;
    background: #fff;
  }

  .lead {
    color: #333;
  }
}
</style>`,

  savedEntries: `<style>
:root {
  --bg:#070b18;
  --text:#f6f7ff;
  --muted:#aab5d0;
  --cyan:#58e2ff;
  --violet:#9d7bff;
}
* {
  box-sizing: border-box;
}
body {
  min-height: 100vh;
  margin: 0;
  color: var(--text);
  font-family:
    Inter,
    "Yu Gothic UI",
    sans-serif;
  background:
    radial-gradient(
      circle at 12% 0%,
      #233263 0,
      transparent 30rem),
    var(--bg);
}
main {
  width: min(760px, 100%);
  margin: auto;
  padding: 28px 24px;
}
.top {
  color: var(--text);
  font-size: .9rem;
  font-weight: 800;
  text-decoration: none;
}
.eyebrow {
  margin: 48px 0 10px;
  color: var(--cyan);
  font-size: .76rem;
  font-weight: 800;
  letter-spacing: .16em;
}
h1 {
  margin: 0 0 24px;
  font-size: clamp(2.2rem, 8vw, 3.8rem);
  letter-spacing: -.07em;
}
.entry {
  margin-top: 13px;
  padding: 20px;
  border: 1px solid rgba(181, 198, 255, .16);
  border-radius: 17px;
  white-space: pre-wrap;
  line-height: 1.8;
  background: rgba(18, 26, 53, .72);
}
.empty {
  padding: 30px;
  border: 1px dashed rgba(181, 198, 255, .25);
  border-radius: 17px;
  color: var(--muted);
  text-align: center;
}
</style>`,

  myQuestStatus: `<style>
.journey-title {
  margin: 0 0 7px;
  color: #b6ff70;
  font-size: 1.15rem;
}

.journey-message {
  margin: 0;
  color: var(--text);
  font-size: 1.05rem;
  line-height: 1.75;
}

.progress-label {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: 18px;
  color: var(--muted);
  font-size: 0.8rem;
}

.progress-bar {
  height: 8px;
  margin-top: 8px;
  overflow: hidden;
  border-radius: 99px;
  background: rgba(181, 198, 255, 0.15);
}

.progress-value {
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, #58e2ff, #b6ff70);
}

.profile-meta {
  margin-top: 42px;
  color: var(--muted);
  font-size: 0.78rem;
  line-height: 1.7;
}

.reset {
  margin-top: 22px;
  padding-top: 22px;
  border-top: 1px solid var(--line);
}

.reset p {
  margin: 0 0 12px;
  color: var(--muted);
  font-size: 0.82rem;
  line-height: 1.6;
}

.reset button {
  padding: 10px 12px;
  border: 1px solid rgba(255, 145, 145, 0.4);
  border-radius: 10px;
  color: #ffb5b5;
  font: inherit;
  font-size: 0.82rem;
  background: rgba(255, 110, 110, 0.06);
  cursor: pointer;
}
</style>`,

  myQuestDashboard: `<style>
:root {
  --bg:#070b18;
  --panel:rgba(18,26,53,.76);
  --line:rgba(181,198,255,.16);
  --text:#f6f7ff;
  --muted:#aab5d0;
  --cyan:#58e2ff;
  --lime:#b6ff70;
}
* {
  box-sizing: border-box;
}
body {
  min-height: 100vh;
  margin: 0;
  color: var(--text);
  font-family:
    Inter,
    "Yu Gothic UI",
    sans-serif;
  background:
    radial-gradient(
      circle at 12% 0%,
      #233263 0,
      transparent 30rem),
    radial-gradient(
      circle at 100% 100%,
      #292052 0,
      transparent 35rem),
    var(--bg);
}
main {
  width: min(900px, 100%);
  margin: auto;
  padding: 28px 24px 52px;
}
.top {
  color: var(--text);
  font-size: .9rem;
  font-weight: 800;
  text-decoration: none;
}
.eyebrow {
  margin: 48px 0 9px;
  color: var(--cyan);
  font-size: .76rem;
  font-weight: 800;
  letter-spacing: .16em;
}
h1 {
  margin: 0 0 11px;
  font-size: clamp(2.5rem, 8vw, 4rem);
  letter-spacing: -.07em;
}
.lead {
  margin: 0;
  color: var(--muted);
  line-height: 1.7;
}
.stats {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 13px;
  margin: 28px 0;
}
.stat,
.entry,
.history {
  padding: 20px;
  border: 1px solid var(--line);
  border-radius: 19px;
  background: var(--panel);
}
.stat small {
  color: var(--muted);
}
.stat strong {
  display: block;
  margin-top: 10px;
  font-size: 2rem;
}
.stat.word strong {
  color: var(--cyan);
}
.stat.knowledge strong {
  color: var(--lime);
}
h2 {
  margin: 34px 0 13px;
  font-size: 1.3rem;
}
.entry {
  margin-top: 12px;
}
.entry time {
  display: block;
  margin-bottom: 11px;
  color: var(--muted);
  font-size: .78rem;
}
.entry p {
  margin: 0;
  white-space: pre-wrap;
  line-height: 1.8;
}
.copy {
  margin-top: 15px;
  padding: 9px 12px;
  border: 1px solid var(--line);
  border-radius: 10px;
  color: var(--text);
  font: inherit;
  font-size: .82rem;
  background: transparent;
  cursor: pointer;
}
.history {
  color: var(--muted);
  line-height: 1.8;
}
.empty {
  padding: 28px;
  border: 1px dashed rgba(181, 198, 255, .28);
  border-radius: 18px;
  color: var(--muted);
  text-align: center;
}
@media (max-width: 520px) {
  main {
    padding: 22px 17px 40px;
  }
  .stats {
    grid-template-columns: 1fr;
  }
}
</style>`,
};
