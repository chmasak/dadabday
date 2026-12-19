/* ========== EDIT HERE ========== */
const CONFIG = {
  password: "victoria",            // not case-sensitive
  hint: "Hint: [one word, starts with v, ends with a]",
  nickname: "[nickname]",
  music: "assets/music.mp3",       // add your own file
  secret: "Hehe, are you readyyyyyy?? Lessssss gooooooooooo!!!",
  soundFiles: { drop: "", shred: "", pop: "" }, // optional sound files
  // Add your own emojis here for the vending-machine celebration.
  vendingConfettiEmojis: ["✨", "💌", "🎈", "⭐"]
};
// Vending machine: add, remove or edit lines. Use \n\n for a new paragraph.
const LETTERS = [
  ["Need a laugh?", "How was the short trip jokhon amra apparently mishti kinte gechilam bikel 5:30 te?🤣"],
  ["Having a rough day?", "Take a deep breath. You're doing amazing, you have come this far bcus of ur efforts. Baby Bunny would be so proud of you rn, you've got this!🫂"],
  ["Missing me?", "Ha to call karo direct..📲"],
  ["Reason to go to gym?", "Reason maane? u have to lift me up after a few yrs, prolly when u will be in ur late 30s or 40 so ofc u need to be strong enough. So go to gym rn and start lifting weights💪🏻"],
  ["Need motivation?", "Remember how u were so firm about ur decision of studying bio and not maths in 11-12, and u did it, u got AIIMS, well what can be a bigger motivation than that, going against ur mom and believing in urself!🙂‍↔"],
  ["Big achievement!", "Everything that u have achieved till now, and everything that u will achieve in future. Plus what can be a bigger achievement than having a person looking up to u always when they have merely been close🤗"],
  ["Overthinking again?", "Ye time bhi guzar jayega, keep pushing, keep the faith in urself, in God and in universe. Hard work never goes in vain!💖"],
  ["Can’t sleep?", "Yaar itna thakne k baad bhi ninni nhi aa rhi, but it's okay, just close ur eyes and think about the good things that happened today, thank the universe for everything you were grateful for today, and the good things that will happen tomorrow✨. Goodnight! nd don't snore too muchhhhhh😂😂"],
  ["Need some nostalgia?", "Yaar literally kuch dino pehle we were literally hanging out so much, having fun, dw will meet again, soon, for sure, prolly will be joined by my future bhabhi too!😉"],
  ["Birthday blues?", "Cheer up, it's ur birthday, enjoy it to the fullest, and remember that I will always be there for you, no matter what.💗"],
  ["Need a sibling?", "Yaar to fir phone karroooo, am always there for you, and will always be there for you, no matter what.📲😉"],
  ["A little something for the future.", "Everything is aligning in your favour, everything that is bothering today will be gone tomorrow. Keep faith in yourself. Tough times are endurance tests and we are strong enough to pass them. You are doing amazing, and I am proud of you. You are the BEST, Keep smiling and shining!!💞💞💞💞"]
];
const EXCUSES = ["I’ll do it tomorrow.", "Just five more minutes.", "One last email.", "I’ll start on Monday.", "I’m too busy."];
const TASKS = ["Reply to 47 emails.", "Fix everything.", "Become a responsible adult.", "Stop overthinking.", "Remember where you kept your keys."];


/* ========== CODE ========== */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const el = (tag, text, cls) => Object.assign(document.createElement(tag), { textContent: text, className: cls || "" });
$$(".nickname").forEach(n => n.textContent = CONFIG.nickname);
$("#hint").textContent = CONFIG.hint;

let muted = false, ctx;
function sound(name, freq) {
  if (muted) return;
  if (CONFIG.soundFiles[name]) return void new Audio(CONFIG.soundFiles[name]).play().catch(() => {});
  try {
    ctx ||= new AudioContext();
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = name === "shred" ? "sawtooth" : "sine";
    o.frequency.value = freq;
    g.gain.setValueAtTime(.07, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + .25);
    o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime + .25);
  } catch {}
}
function show(...nodes) { $("#body").replaceChildren(...nodes); if (!$("#modal").open) $("#modal").showModal(); }
const note = (title, text) => show(el("h2", title), ...text.split("\n\n").map(t => el("p", t)));
$("#close").onclick = () => $("#modal").close();
$("#modal").onclick = e => { if (e.target === $("#modal")) $("#modal").close(); };

function confetti({ emojis = null, count = 100 } = {}) {
  const symbols = emojis && emojis.length ? emojis : ["✦", "●", "■", "✧"];
  const layer = el("div", "", "confetti-layer");
  layer.setAttribute("aria-hidden", "true");
  document.body.append(layer);
  for (let i = 0; i < count; i++) {
    const bit = el("span", symbols[Math.floor(Math.random() * symbols.length)], "confetti-bit");
    bit.style.left = Math.random() * 100 + "vw";
    bit.style.setProperty("--drift", (Math.random() * 240 - 120) + "px");
    bit.style.setProperty("--spin", (Math.random() * 900 - 450) + "deg");
    bit.style.animationDelay = (Math.random() * .45) + "s";
    bit.style.fontSize = (emojis ? 18 + Math.random() * 16 : 7 + Math.random() * 9) + "px";
    layer.append(bit);
  }
  setTimeout(() => layer.remove(), 2600);
}

$("#gateForm").onsubmit = e => {
  e.preventDefault();
  if ($("#pw").value.trim().toLowerCase() !== CONFIG.password.toLowerCase()) { $("#error").textContent = "Not quite. Try again."; return $("#pw").select(); }
  // The form submission is a user gesture, so start the music immediately.
  const audio = $("#audio");
  audio.src = CONFIG.music;
  audio.play().then(() => label("♫ Pause music", true)).catch(() => label("Play music", false));
  confetti({ count: 72 });
  $("#gate").classList.add("leaving");
  setTimeout(() => { $("#gate").hidden = true; $("#site").hidden = false; scrollTo(0, 0); $("#hello").focus({ preventScroll: true }); }, still() ? 0 : 700);
};

const seen = new IntersectionObserver(list => list.forEach(x => x.isIntersecting && x.target.classList.add("in")), { threshold: .05 });
$$(".reveal").forEach(n => seen.observe(n));
addEventListener("scroll", () => $("#progress").style.width = scrollY / (document.documentElement.scrollHeight - innerHeight) * 100 + "%");
$("#top").onclick = () => scrollTo({ top: 0 });

$$(".photo img").forEach(img => {
  img.tabIndex = 0; img.role = "button";
  img.onclick = () => show(img.cloneNode(), el("p", img.closest("figure").textContent.trim()));
  img.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); img.click(); } };
});

let taps = 0, current;
$("#egg").onclick = () => { if (++taps % 3 === 0) note("You found it.", CONFIG.secret); };

function dispense(i) {
  current = LETTERS[i];
  $$("#choices button").forEach((b, n) => b.setAttribute("aria-pressed", n === i));
  const p = $("#parcel");
  p.hidden = true; void p.offsetWidth; p.hidden = false;
  p.textContent = "✉ Open: " + current[0];
  sound("drop", 180);
  confetti({ emojis: CONFIG.vendingConfettiEmojis, count: 34 });
}
LETTERS.forEach(([title], i) => {
  const b = el("button", `${i + 1}. ${title}`); b.setAttribute("aria-pressed", false);
  b.onclick = () => dispense(i); $("#choices").append(b);
});
$("#surprise").onclick = () => dispense(Math.floor(Math.random() * LETTERS.length));
$("#parcel").onclick = () => note(...current);


let shredTimer;
function resetShred() { clearTimeout(shredTimer); $("#stress").value = ""; $("#strips").replaceChildren(); $("#result").replaceChildren(); }
$("#reset").onclick = resetShred;
$("#shred").onclick = () => {
  const text = $("#stress").value.trim();
  if (!text) return $("#stress").focus();
  resetShred(); sound("shred", 90);
  for (let i = 0; i < 12; i++) {
    const s = el("span", text);
    s.style.clipPath = `inset(0 ${100 - (i + 1) * 100 / 12}% 0 ${i * 100 / 12}%)`;
    $("#strips").append(s);
    if (!still()) s.animate([{ transform: "none" }, { transform: `translateY(${80 + Math.random() * 90}px) rotate(${Math.random() * 30 - 15}deg)`, opacity: 0 }], { duration: 1600, fill: "forwards" });
  }
  shredTimer = setTimeout(() => {
    $("#strips").replaceChildren();
    $("#result").replaceChildren(el("p", "DISPOSAL COMPLETE · 100% GONE", "result-kicker"), el("h3", "Problem destroyed."), el("p", "Your problem has officially been converted into absolutely nothing."), el("p", "At least for the next five minutes.", "note"));
    const b = el("button", "Shred something else", "quiet"); b.onclick = resetShred; $("#result").append(b);
  }, 1700);
};


/* ========== THREE-ROUND MEMORY TREASURE HUNT ========== */
const huntRounds = [
  {
    token: "star",
    name: "The little star",
    title: "Where it all began",
    clue: "Remember the first day? Before everything felt familiar, there was a conversation that broke the ice. Look near where it began.",
    hint: "Look around the Day 01 story, near the poolside conversation.",
    found: "You found the star. A little reminder that you've always been someone I've looked up to."
  },
  {
    token: "film",
    name: "The film strip",
    title: "A day full of everything",
    clue: "Think of the unexpected tour, the conversations, and that very specific dance-related threat. One little memory from that day is waiting nearby.",
    hint: "Go back to Day 02. Look just around the quote about whether I would dance."
    ,
    found: "The film strip is yours. Three days, a thousand little moments, and so many memories still to make."
  },
  {
    token: "key",
    name: "The little key",
    title: "The day we didn't need a plan",
    clue: "On the last day, we found ourselves by the pool again, letting the hours pass. The final keepsake is hiding near that memory.",
    hint: "It's in the Day 03 story, close to the bit about being vella till late evening.",
    found: "You found the key. Here's to a new chapter, and to being a little more like twins than we knew."
  }
];
let huntIndex = 0;
const collectedKeepsakes = new Set();

function renderHuntRound() {
  const round = huntRounds[huntIndex];
  $("#clue-round").textContent = `Round 0${huntIndex + 1} · Find ${round.name.toLowerCase()}`;
  $("#clue-title").textContent = round.title;
  $("#clue-text").textContent = round.clue;
  $("#clue-hint-text").textContent = round.hint;
  $("#clue-hint-text").hidden = true;
  $("#clue-hint").hidden = false;
  $("#clue-status").textContent = `Find the ${round.name.toLowerCase()} hidden in the earlier chapters.`;
  $("#hunt-count").textContent = `${collectedKeepsakes.size} / 3 keepsakes`;
}

$("#clue-hint").onclick = () => {
  $("#clue-hint-text").hidden = false;
  $("#clue-hint").hidden = true;
};

$$(".hunt-token").forEach(button => {
  button.addEventListener("click", () => {
    const token = button.dataset.token;
    const expected = huntRounds[huntIndex];
    if (collectedKeepsakes.has(token)) return;
    if (!expected || token !== expected.token) {
      $("#hunt-return").textContent = "Not this keepsake just yet. Follow the current clue first.";
      $("#unsaid").scrollIntoView({ behavior: still() ? "auto" : "smooth" });
      return;
    }

    collectedKeepsakes.add(token);
    button.classList.add("collected");
    button.disabled = true;
    button.setAttribute("aria-label", `${expected.name} collected`);
    $(`[data-stamp="${token}"]`).classList.add("collected");
    sound("pop", 620);
    $("#hunt-count").textContent = `${collectedKeepsakes.size} / 3 keepsakes`;
    $("#hunt-return").textContent = expected.found;
    confetti({ emojis: ["✦", "✧", "♡"], count: 24 });

    huntIndex++;
    if (huntIndex === huntRounds.length) {
      $("#clue-round").textContent = "Complete · 03 / 03 keepsakes found";
      $("#clue-title").textContent = "You found them all.";
      $("#clue-text").textContent = "Three little pieces of our story, collected. There's just one thing left.";
      $("#clue-hint").hidden = true;
      $("#clue-hint-text").hidden = true;
      $("#clue-status").textContent = "The final letter is now unlocked.";
      $("#hunt-return").textContent = "Take a breath. This last part is just for you.";
      $("#final").hidden = false;
      confetti({ emojis: ["💌", "✨", "♡"], count: 52 });
    } else {
      renderHuntRound();
    }
    $("#unsaid").scrollIntoView({ behavior: still() ? "auto" : "smooth" });
  });
});

$("#open-final").onclick = () => {
  $("#final-message").hidden = false;
  $("#open-final").hidden = true;
  $("#final-message").scrollIntoView({ behavior: still() ? "auto" : "smooth", block: "nearest" });
};

renderHuntRound();

const audio = $("#audio"), music = $("#music");
audio.src = CONFIG.music;
const label = (t, on) => { music.querySelector("span").textContent = t.replace(/^♫\s*/, ""); music.setAttribute("aria-pressed", on); };
music.onclick = () => audio.paused ? audio.play().catch(() => label("Music unavailable", false)) : audio.pause();
audio.onplay = () => label("♫ Pause music", true);
audio.onpause = () => label("Play music", false);
$("#mute").onclick = () => { muted = !muted; audio.muted = muted; $("#mute").textContent = muted ? "Muted" : "Sounds on"; $("#mute").setAttribute("aria-pressed", muted); };
