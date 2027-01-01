// MEGADOME 2067, the website: Bob and Gloria, Coach, the guns, the jetpacks and the ad break.
// Most lines are the game's own (jetpacknoir: shared/HostLines, Brands, Loadout, Megabowl).
{
const $ = id => document.getElementById(id), SITE = window.SITE || {};
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const pick = (list, last) => { let x; do x = list[Math.random() * list.length | 0]; while (list.length > 1 && x === last); return x; };
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };

/* ---------- what they say. B = Bob, G = Gloria. Third word = the gag: brow, slide, wigoff, glitch, roll ---------- */
const SAYS = {
  hello: [["G", "Oh look, a new contestant."], ["B", "A fresh face! Welcome to the MEGADOME!", "brow"], ["G", "It's a website, Bob."], ["B", "A fresh BROWSER!", "slide"]],
  ep1: [["B", "Please welcome... forty tons of MEGABOT!", "brow"], ["G", "Run."]],
  ep2: [["B", "Coach! What are we playing today?"], ["G", "Whatever he isn't losing at."], ["B", "So... nothing yet?", "slide"]],
  ep3: [["B", "Episode Three! The MEGATOWER is OPEN!", "brow"], ["G", "It's still missing an R, Bob."], ["B", "It's missing a ROOF!", "wigoff"]],
  guns: [["B", "Pick a gun! Any gun!", "brow"], ["G", "Not that end, Bob."]],
  packs: [["B", "Is that a BOB JUNKHOUSE jetpack?!", "brow"], ["G", "Somebody had to."], ["B", "It's SOLD OUT!"], ["G", "We made one."]],
  ads: [["B", "We're experiencing tech-tech-tech-", "glitch"], ["G", "Shoot the ads. Not the red ones."]],
  city: [["B", "We're the LUCKIEST people alive!", "brow"], ["G", "How many others have you met?"], ["B", "None! THAT'S how lucky!"]],
  sign: [["B", "Good luck. You'll need it!", "brow"], ["G", "He says that to everyone."], ["G", "And everyone needs it."]],
  off: [["B", "You can't turn me off! I'm the HOST!", "slide"], ["G", "Watch."]],
  on: [["B", "We're BACK! Did you miss me?", "brow"], ["G", "They pressed it by accident."]],
  twitter: [["B", "Follow us on Twitter!", "brow"], ["G", "We haven't got one yet, Bob."], ["B", "Then follow us HOME!", "wigoff"], ["G", "Please don't."]],
  discord: [["B", "Join our Discord!", "brow"], ["G", "It isn't open yet."], ["G", "I'm enjoying the quiet."]],
  gauge: [["B", "Air quality today: EXCELLENT!", "brow"], ["G", "It was excellent yesterday."], ["B", "And the day before! What a STREAK!"]],
  gauge2: [["G", "The gauge hasn't moved in years, Bob."], ["B", "That's how GOOD it is!", "brow"], ["G", "Or how painted on.", "roll"]],
  adsgood: [["B", "They shot our SPONSORS!", "wigoff"], ["G", "Beautifully."]],
  adsbad: [["B", "They hit the RED ones!", "slide"], ["G", "I did mention the red ones."]],
};
const BANTER = [
  [["B", "Ladies and gentlemen... YOUR NEXT CONTESTANT!", "brow"], ["G", "Nobody's clapping, Bob."], ["B", "They're clapping on the INSIDE."]],
  [["G", "Someone's here, Bob."], ["B", "A CONTESTANT! Quick, look rich!", "slide"], ["G", "Too late."]],
  [["B", "Fame! Fortune! Robots!", "brow"], ["G", "Mostly robots."]],
  [["B", "Live! Nightly! No refunds!", "slide"], ["G", "Your hair's moving, Bob."]],
  [["G", "How many contestants come back, Bob?"], ["B", "Define 'back'!", "brow"]],
  [["B", "My grandma fights faster than this!"], ["G", "You're a robot, Bob."], ["B", "...She was a toaster.", "slide"]],
  [["G", "The ratings are dropping, Bob."], ["B", "Quick, Gloria! Do a dance!", "brow"], ["G", "No."]],
  [["B", "Here's looking at you, Gloria.", "brow"], ["G", "That's a mirror, Bob.", "roll"]],
  [["B", "We'll always have... the car park.", "brow"], ["G", "You reversed into my car."], ["B", "Twice! I couldn't stop thinking about you!"], ["G", "You couldn't see over your wig.", "roll"]],
  [["B", "Folks, it's an ACTION show!"], ["B", "Where's the ACTION?!", "wigoff"], ["G", "Same place as your hair."]],
  [["B", "A big round of applause!"], ["G", "It's a recording, Bob."]],
  [["B", "Another beautiful day of breathing!", "brow"], ["B", "Brought to you by MEGACORP."], ["G", "As opposed to what, Bob?"]],
  [["B", "Somebody asked if the dome has a door."], ["B", "HA! Good one!", "wigoff"], ["G", "They weren't joking, Bob."]],
];
const HECKLES = [
  [["B", "WHO SAID THAT?", "wigoff"], ["G", "Everyone, Bob."]],
  [["B", "I've been heckled by PROFESSIONALS!", "brow"], ["G", "By me."]],
  [["B", "Security! Remove that website visitor!", "slide"], ["G", "They own the website visitor, Bob. It's their sofa."]],
  [["B", "Hello? Is this thing on?", "glitch"], ["G", "Sadly."]],
  [["B", "You think YOU could do this job?"], ["G", "They've got their own hair. They're halfway there."]],
];

/* ---------- voices: the game's blips, one a syllable. Off until asked for ---------- */
let voices = false, ac, clips = {};
async function wake() {
  ac ||= new (window.AudioContext || window.webkitAudioContext)();
  await ac.resume();
  await Promise.all([["B", "bob"], ["G", "gloria"]].map(async ([k, f]) => clips[k] ||= await ac.decodeAudioData(await (await fetch(`sound/${f}.wav`)).arrayBuffer())));
}
function blip(who) {
  if (!voices || !clips[who]) return;
  const s = ac.createBufferSource(), g = ac.createGain();
  s.buffer = clips[who]; s.playbackRate.value = .92 + Math.random() * .2; g.gain.value = .3;
  s.connect(g).connect(ac.destination); s.start();
}

/* ---------- one TV picture with the pair of them in it ---------- */
const AT = { "bob-body": [3.49, 50.6, 38.91, 49.4], "glo-body": [60.89, 51.34, 32.66, 48.66], "bob-head": [11.46, 24.93, 22.92, 33.55], "bob-talk": [11.46, 24.93, 22.92, 33.55], "bob-wig": [10.05, 17.7, 24.32, 22.89],
  "bob-wigback": [15.05, 27.71, 19.48, 21.78], "bob-brow": [13.54, 28.64, 7.14, 5.56], "bob-mic": [25.26, 50.97, 9.79, 34.01], "glo-head": [62.08, 14.27, 29.84, 43.28], "glo-talk": [62.08, 14.27, 29.84, 43.28], "glo-roll": [62.08, 14.27, 29.84, 43.28], "glo-blink": [62.08, 14.27, 29.84, 43.28] };
const layer = (n, c = "") => { const [x, y, w, h] = AT[n]; return `<img class="${c}" src="img/${n}.webp" alt="" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%">`; };
class TV {
  constructor(el) {
    this.el = el; this.run = 0; this.busy = false;
    el.insertAdjacentHTML("beforeend", `<div class="set" aria-hidden="true"><div class="in">
      ${layer("bob-body")}${layer("glo-body")}
      <div class="grp bob" style="transform-origin:23% 56%"><div class="grp wig" style="transform-origin:22% 36%">${layer("bob-wigback")}</div>${layer("bob-head", "shut")}${layer("bob-talk", "talk")}<div class="grp brow">${layer("bob-brow")}</div><div class="grp wig" style="transform-origin:22% 36%">${layer("bob-wig")}</div></div>
      ${layer("bob-mic")}
      <div class="grp glo" style="transform-origin:77% 56%">${layer("glo-head", "shut")}${layer("glo-talk", "talk")}${layer("glo-roll", "roll")}${layer("glo-blink", "blink")}</div>
    </div></div><div class="cap"><b></b><p><span class="sr"></span><span class="typed" aria-hidden="true"></span></p></div>`);
    const q = s => el.querySelector(s);
    this.set = q(".set"); this.bob = q(".bob"); this.glo = q(".glo"); this.brow = q(".brow"); this.wigs = [...el.querySelectorAll(".wig")];
    this.cap = q(".cap"); this.tag = q(".cap b"); this.sr = q(".sr"); this.typed = q(".typed");
    this.face(this.bob, "shut"); this.face(this.glo, "shut"); this.pose(0, null, 0);
  }
  face(who, on) { for (const i of who.querySelectorAll(":scope>img")) i.style.visibility = i.classList.contains(on) ? "visible" : "hidden"; }
  // the game's own moves (client/ShowHost pose), flat instead of round
  pose(t, line, lt) {
    if (calm) return;
    const gag = line?.[2], bobs = line?.[0] === "B";
    this.bob.style.transform = `translateY(${bobs ? Math.sin(t * 13) * .5 : 0}%) rotate(${Math.sin(t * 1.7) * 1.6 + (bobs ? 0 : 2)}deg)`;
    this.glo.style.transform = `rotate(${Math.sin(t * 1.1) * 1.1}deg)`;
    this.brow.style.transform = gag === "brow" && lt < 1.2 ? `translateY(${-2.6 - Math.abs(Math.sin(lt * 9)) * 1.4}%)` : "";
    let w = "";
    if (this.off != null) { const k = Math.min(t - this.off, 3); w = `translate(${k * 18}%,${-86 * k + 30 * k * k}%) rotate(${k * 330}deg)`; }
    else if (gag === "slide" && lt < 1.6) { const k = lt < .9 ? Math.sin(lt / .9 * Math.PI / 2) : Math.max(0, 1 - (lt - .9) / .2); w = `translate(${3 * k}%,${3 * k}%) rotate(${22 * k}deg)`; }
    for (const g of this.wigs) g.style.transform = w;
  }
  async play(lines) {
    const run = ++this.run; this.busy = true; this.off = null;
    const t0 = performance.now();
    for (const line of lines) {
      const [who, text, gag] = line, bob = who === "B", me = bob ? this.bob : this.glo, start = performance.now();
      this.cap.classList.toggle("co", !bob); this.tag.textContent = (bob ? "BOB JUNKHOUSE" : "GLORIA GLAMOUR").split(" ", this.el.id === "corner" ? 1 : 2).join(" "); this.sr.textContent = text;
      const typing = calm ? 0 : text.length * .045, hold = 1.05 + text.length * (calm ? .06 : .012);
      let beat = -1;
      if (calm) this.typed.textContent = text;
      if (gag === "wigoff") this.off = (start - t0) / 1000;
      await new Promise(done => {
        const step = now => {
          if (run !== this.run) return done();
          const lt = (now - start) / 1000, t = (now - t0) / 1000;
          if (!calm) this.typed.textContent = text.slice(0, Math.max(0, lt / .045 | 0));
          this.set.classList.toggle("glitch", !calm && gag === "glitch" && lt < 1.4 && Math.sin(lt * 31) > -.2);
          const b = lt / (bob ? .085 : .1) | 0;
          if (b !== beat) {
            beat = b;
            const open = lt < typing && b % 2 === 0;
            this.face(me, gag === "roll" && lt > typing && lt < typing + 1 ? "roll" : open ? "talk" : "shut");
            this.face(bob ? this.glo : this.bob, bob && b % 34 === 20 ? "blink" : "shut");
            if (open) blip(who);
          }
          this.pose(t, line, lt);
          lt > typing + hold ? done() : requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
      if (run !== this.run) return false;
    }
    this.busy = false; this.off = null; this.face(this.bob, "shut"); this.face(this.glo, "shut"); this.pose(0, null, 0); this.set.classList.remove("glitch");
    return true;
  }
  stop() { this.run++; this.busy = false; this.set.classList.remove("glitch"); }
}

/* ---------- the big screen: banter while you're looking at it ---------- */
const big = new TV($("big"));
big.tag.textContent = "BOB JUNKHOUSE"; big.typed.textContent = big.sr.textContent = "Ladies and gentlemen... YOUR NEXT CONTESTANT!";
let seen = false, lastB, lastH, gap, video;
async function banter(first) {
  clearTimeout(gap);
  if (!seen || video?.isConnected && !video.hidden) return;
  if (await big.play(first || (lastB = pick(BANTER, lastB)))) gap = setTimeout(banter, 1500);
}
new IntersectionObserver(([e]) => {
  if (e.isIntersecting === seen) return;
  seen = e.isIntersecting; clearTimeout(gap);
  seen ? (hush(), banter(lastB ? null : lastB = BANTER[0])) : big.stop();
}, { threshold: .45 }).observe($("big"));
$("heckle").onclick = () => { seen = true; showVideo(false); banter(lastH = pick(HECKLES, lastH)); };
$("voices").onclick = async e => {
  voices = !voices;
  try { if (voices) await wake(); } catch { voices = false; }
  e.target.setAttribute("aria-pressed", voices); e.target.textContent = `Voices: ${voices ? "on" : "off"}`;
};
function showVideo(on) {
  if (!video) return;
  video.hidden = !on; $("watch").setAttribute("aria-pressed", on); $("watch").textContent = on ? "Back to Bob and Gloria" : "Watch the gameplay";
  on ? (big.stop(), clearTimeout(gap), video.play().catch(() => {})) : video.pause();
}
if (SITE.video) {
  video = Object.assign(document.createElement("video"), { src: SITE.video, muted: true, loop: true, playsInline: true, preload: "metadata", hidden: true });
  video.controls = true; $("big").append(video); $("watch").hidden = false;
  $("watch").onclick = () => { showVideo(video.hidden); if (video.hidden) banter(); };
}

/* ---------- the corner window: slides in when they've something to say, and out again ---------- */
const corner = $("corner"), small = new TV(corner), said = new Set();
let spot, muted = store.get("hosts") === "off", away;
$("on").hidden = !muted;
function clear() { // never on top of a Play button
  if (corner.hidden) return;
  const h = corner.offsetHeight, w = corner.offsetWidth, x = corner.offsetLeft, y = innerHeight - h - 20;
  const hit = [...document.querySelectorAll("main .play,.go,#limb")].some(p => { const r = p.getBoundingClientRect(); return r.width && r.right > x && r.left < x + w && r.bottom > y - 8 && r.top < innerHeight; });
  corner.classList.toggle("up", hit || spot === "up" && innerWidth > 980);
}
function hush() { small.stop(); clearTimeout(away); corner.hidden = true; }
async function say(key, force) {
  if (muted && !force || seen && !force || game) return; // (not while you're shooting)
  clearTimeout(away); corner.classList.remove("zap");
  spot = innerWidth > 980 && { ep2: "up", guns: "left" }[key]; corner.classList.toggle("left", spot === "left"); // (off Coach's face, and off the gun you're reading about)
  corner.hidden = false; clear();
  if (await small.play(SAYS[key])) away = setTimeout(() => corner.hidden = true, 900);
}
addEventListener("scroll", () => { $("bar").classList.toggle("solid", scrollY > innerHeight * .7); clear(); }, { passive: true });
$("bar").classList.toggle("solid", scrollY > innerHeight * .7);
const watcher = new IntersectionObserver(es => {
  for (const e of es) if (e.isIntersecting) {
    const k = e.target.dataset.says;
    if (k === "none" || said.has(k)) continue;
    said.add(k); setTimeout(say, k === "hello" ? 1400 : 350, k);
  }
}, { rootMargin: "-48% 0px -48% 0px" });
document.querySelectorAll("[data-says]").forEach(s => watcher.observe(s));
$("off").onclick = async () => {
  muted = true; store.set("hosts", "off");
  if (!await small.play(SAYS.off)) return;
  corner.classList.add("zap"); setTimeout(() => { corner.hidden = true; corner.classList.remove("zap"); $("on").hidden = false; }, calm ? 0 : 200);
};
$("on").onclick = () => { muted = false; store.set("hosts", "on"); $("on").hidden = true; say("on", true); };

/* ---------- Coach ---------- */
const COACH = ["Nice jetpack. Does your mom pick you up in it?", "You throw like a vending machine!", "I peaked in high school. And I am STILL PEAKING!", "What are you looking at? ...Seriously, my left eye's loose.",
  "I eat guys like you for breakfast. With bolts. And MILK.", "You beat Megabot? My GRANDMOTHER beat Megabot. She's a toaster.", "There's no 'I' in team. There's a 'ME' though. Look it up.", "I've seen better hang time from a WET TOWEL!", "Feelings are a PENALTY!", "Kevin! GET UP, KEVIN!"];
let coachLast;
$("coach").onclick = e => {
  $("coachsays").textContent = coachLast = pick(COACH, coachLast);
  const c = e.currentTarget.parentElement; c.classList.remove("yell"); void c.offsetWidth; c.classList.add("yell");
};
$("coachsays").setAttribute("aria-live", "polite");

/* ---------- the guns: name, picture, price, blurb, and the Green Room's bars (shared/Loadout) ---------- */
const GUNS = {
  Light: [
    ["MEGAPISTOL", "pistol", 0, "Quick and steady. Never lets you down.", { Power: 2, Speed: 4, Range: 3, Ammo: 5, Melee: 1 }],
    ["BUZZSAW", "buzzsaw", 1200, "Full-auto machine pistol. Get close and shred, but fire in bursts or it overheats.", { Power: 2, Speed: 5, Range: 2, Ammo: 3, Melee: 2 }],
    ["MEGASHOT", "twoforone", 1600, "Up close it takes limbs off, or a head. Fired in mid-air, the kick throws you clear.", { Power: 5, Speed: 2, Range: 1, Ammo: 2, Melee: 2 }],
    ["BANKSHOT", "bankshot", 2000, "Sends an Agent flying. Bank it off a wall, or into its friends.", { Power: 4, Speed: 2, Range: 3, Ammo: 2, Melee: 1 }],
    ["GOO GUN", "goo", 2200, "Corrosive goo. A few blobs keep eating an Agent long after you've gone. Spray the floor and nobody crosses it for free.", { Power: 3, Speed: 3, Range: 2, Ammo: 2, Melee: 2 }],
    ["SWARM", "swarm", 2500, "Crystal darts that chase the Agent in your sights. Five stuck in one and they all go off.", { Power: 3, Speed: 5, Range: 3, Ammo: 2, Melee: 2 }],
    ["REPO", "repo", 2800, "Claws an Agent to your feet, or a drone out of the sky. Every bash spins it round to a laser pistol, and back.", { Power: 2, Speed: 3, Range: 3, Ammo: 4, Melee: 3 }]],
  Heavy: [
    ["MEGARIFLE", "rifle", 0, "Scoped three-shot bursts. A burst to the head drops an Agent.", { Power: 4, Speed: 3, Range: 5, Ammo: 3, Melee: 3 }],
    ["ARC CASTER", "arc", 1500, "Short-circuits Agents and holds them in the air. Set them up, finish them off.", { Power: 1, Speed: 1, Range: 3, Ammo: 1, Melee: 3 }],
    ["LONGSHOT", "longshot", 3000, "Bolt-action sniper with a full scope. One to the head drops an Agent. Hold still and the aim steadies.", { Power: 5, Speed: 1, Range: 5, Ammo: 1, Melee: 3 }],
    ["BOOM TUBE", "thundertube", 3500, "One rocket at a time. Fire it at your feet to rocket jump.", { Power: 5, Speed: 1, Range: 3, Ammo: 1, Melee: 5 }],
    ["OVERTIME", "overtime", 4500, "Spins up, then flattens Agents and cover alike. You walk, not run. Never let go and it overheats.", { Power: 4, Speed: 5, Range: 3, Ammo: 5, Melee: 4 }],
    ["MEGASWORD", "megasword", 6000, "Get close until the M flashes red, then strike: you lunge and slice any Agent in half.", { Power: 5, Speed: 4, Range: 1, Ammo: 2, Melee: 5 }]],
  Throw: [
    ["GRENADE", "grenade", 0, "Bounces, then a big blast. Clears a crowd out of cover.", { Power: 4, Blast: 5, Throw: 5 }],
    ["STICKY", "sticky", 800, "Sticks to whatever it hits. Stick it on an Agent and that Agent is done.", { Power: 5, Blast: 3, Throw: 4 }],
    ["DOORBELL", "doorbell", 1500, "Stick it anywhere, up to three. The next Agent to come close rings it.", { Power: 5, Blast: 3, Throw: 4 }],
    ["PULSE", "pulse", 2000, "Fries every Agent it reaches. Finish one off to rewire it onto your side.", { Power: 1, Blast: 4, Throw: 4 }]],
};
const ALL = Object.values(GUNS).flat();
$("gungrid").innerHTML = Object.entries(GUNS).map(([k, l]) => `<h3>${k}</h3><div>${l.map(g => `<button type="button" data-g="${ALL.indexOf(g)}" aria-label="${g[0]}"><img src="img/gun-${g[1]}.webp" alt="" loading="lazy"></button>`).join("")}</div>`).join("");
function gun(i) {
  const [name, pic, cr, blurb, stats] = ALL[i];
  $("gun").innerHTML = `<img src="img/gun-${pic}.webp" alt=""><h3>${name}</h3><div class="price">${cr ? cr.toLocaleString("en-GB") + " CR" : "Yours from the start"}</div><p>${blurb}</p><dl class="stats">${Object.entries(stats).map(([k, n]) => `<div><dt>${k}</dt><dd><i style="width:${n * 20}%;--n:${n}"></i><span class="sr">${n} out of 5</span></dd></div>`).join("")}</dl>`;
  for (const b of $("gungrid").querySelectorAll("button")) b.setAttribute("aria-pressed", b.dataset.g == i);
}
$("gungrid").onclick = e => { const b = e.target.closest("button"); if (b) gun(b.dataset.g); };
gun(12); // (the MEGASWORD)

/* ---------- the jetpacks ---------- */
const PACKS = [
  ["contestant", "CONTESTANT", "#ff7a1a", "Free. Property of MEGACORP. If found, return to arena."],
  ["bob", "BOB JUNKHOUSE", "#ffc43c", "The wig moves. It has his smile: dazzling, and full of fuel."],
  ["gloria", "GLORIA GLAMOUR", "#ff4696", "Rolls its eyes at Bob. Superb workmanship."],
  ["gridlock", "COACH GRIDLOCK", "#7fe04a", "Beat Coach and wear his face. He'll have a view on that."],
  ["kintsugi", "KINTSUGI", "#ffc43c", "Broken, then mended with gold. Like you, but prettier."],
  ["bank", "MEGABANK", "#3caa69", "We hold it so you can't. You can hold this one."],
  ["shogun", "SHOGUN", "#e23a2e", "For level 40 and above. You'll know when you've earned it. So will everyone else."],
  ["salaryman", "SALARYMAN", "#9aa4c0", "For anyone who's ever wanted to leave a meeting through the ceiling."],
  ["luckycat", "LUCKY CAT", "#ffc43c", "Turn up for 28 days and it's yours. It waves. That's the luck."],
  ["bento", "BENTO", "#e23a2e", "Packed lunch at 200 feet."],
  ["dokuro", "DOKURO", "#e8e6e0", "It's a skull. It's smiling. It knows something."],
  ["boombox", "BOOMBOX", "#46e1ff", "For people who think a jetpack is too quiet."],
  ["cardboard", "CARDBOARD", "#c08a4e", "Cardboard. With fire coming out of it."],
];
$("rack").innerHTML = PACKS.map(([f, n, c, t]) => `<li style="--c:${c}"><img src="img/pack-${f}.webp" alt="The ${n} jetpack, worn" loading="lazy" width="410" height="557"><b>${n}</b><span>${t}</span></li>`).join("");
const slide = d => $("rack").scrollBy({ left: d * Math.max(286, innerWidth * .6), behavior: calm ? "auto" : "smooth" });
$("prev").onclick = () => slide(-1); $("next").onclick = () => slide(1);
$("rack").onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); slide(d); } };

/* ---------- the ad break: 30 seconds, shoot the adverts ---------- */
const BRANDS = [ // name, slogan, background, ink (shared/Brands)
  ["MEGABURGER", "Eat it. It's an order.", "#ffd65a,#f09632", "#46200c"], ["MEGA-COLA", "Ice cold. Slightly radioactive.", "#1846be,#0a185a", "#faf6eb"], ["MEGAVOLT", "Power you can't put down.", "#ffe23c,#fabe14", "#141418"],
  ["MEGAJET", "Why walk? You're better than that.", "#ff78a0,#501e78", "#fff6eb"], ["SECURITY", "We're always watching. You're welcome.", "#14285a,#0a0e22", "#ebf0ff"], ["MEGASMILE", "The toothpaste with a tracking chip.", "#78e6f0,#3ca0c8", "#0e283c"],
  ["MEGABANK", "We hold it so you can't.", "#1a5a40,#081e16", "#faf6eb"], ["BOTCOIN", "Up 400%! Down 900%!", "#ffaa28,#c85014", "#281408"], ["FIREWALL Q", "Quantum-proof. Toaster-proof.", "#781616,#1e080a", "#faf6eb"], ["JETSURE", "We cover the fall.", "#e9edf5,#a8b6d0", "#141c30"], ["ROBO-CHOW", "For the dog that never dies.", "#7ddc7a,#2d8a4a", "#06240f"]];
const range = $("range"), LAST = 30;
let game = null;
function spawn(now) {
  const W = range.clientWidth, H = range.clientHeight, r = Math.random(), kind = r < .14 ? "gold" : r < .36 ? "red" : "ad";
  const [n, s, bg, ink] = kind === "gold" ? ["SPONSOR PRIZE", "Shoot it!"] : kind === "red" ? ["AD BLOCKER", "Shoot me, lose credits"] : pick(BRANDS, game.brand);
  const el = document.createElement("button"), wide = W < 640 ? 168 : 236, high = W < 640 ? 104 : 118;
  el.type = "button"; el.className = `ad ${kind}`; el.innerHTML = `<b>${n}</b><span>${s}</span>`;
  if (bg) { el.style.background = `linear-gradient(140deg,${bg})`; el.style.color = ink; }
  const dir = Math.random() < .5 ? 1 : -1, speed = (kind === "gold" ? 210 : 120 + Math.random() * 60) * (W < 640 ? .62 : 1);
  const a = { el, kind, dir, speed, wide, high, born: now, y: 12 + Math.random() * (H - high - 24), x: calm ? Math.random() * (W - wide) : dir > 0 ? -wide : W, wob: Math.random() * 6 };
  el.onpointerdown = e => { e.preventDefault(); shoot(a); }; el.onclick = e => { if (!e.detail) shoot(a); }; // (a click with no pointer = the keyboard. Or one tap hits two)
  place(a, now); range.append(el); game.ads.add(a);
}
const place = (a, now) => a.el.style.transform = `translate(${a.x}px,${a.y + (calm ? 0 : Math.sin(now / 500 + a.wob) * 7)}px)`;
function shoot(a) {
  if (!game || !game.ads.delete(a)) return;
  const v = { ad: 25, gold: 100, red: -50 }[a.kind];
  game.score += v; game[a.kind]++; $("score").textContent = game.score;
  const p = document.createElement("div"); p.className = "pop"; p.textContent = (v > 0 ? "+" : "\u2212") + Math.abs(v);
  p.style.cssText = `left:${Math.max(6, Math.min(range.clientWidth - 60, a.x + a.wide / 2 - 24))}px;top:${a.y + a.high / 2 - 16}px;color:${{ ad: "#46e1ff", gold: "#ffc43c", red: "#ff6a5e" }[a.kind]}`;
  range.append(p); setTimeout(() => p.remove(), 800);
  const had = document.activeElement === a.el; a.el.remove();
  if (had) [...game.ads].find(x => x.kind !== "red")?.el.focus({ preventScroll: true }); // (so the keyboard keeps its place)
}
function frame(now) {
  if (!game) return;
  const dt = Math.min(.05, (now - game.then) / 1000); game.then = now; game.left -= dt; game.wait -= dt;
  $("clock").textContent = Math.max(0, Math.ceil(game.left));
  if (game.left <= 0) return finish();
  if (game.wait <= 0 && game.ads.size < (range.clientWidth < 640 ? 5 : 8)) { spawn(now); game.wait = .55; }
  for (const a of game.ads) {
    if (!calm) a.x += a.dir * a.speed * dt;
    if (calm ? now - a.born > 4200 : a.x < -a.wide - 4 || a.x > range.clientWidth + 4) { game.ads.delete(a); a.el.remove(); } else place(a, now);
  }
  requestAnimationFrame(frame);
}
function finish() {
  const g = game; game = null;
  for (const a of g.ads) a.el.remove();
  const n = g.ad + g.gold;
  $("verdict").textContent = `${g.score.toLocaleString("en-GB")} CR`;
  $("verdict2").textContent = n + g.red === 0 ? "You watched thirty seconds of adverts. MEGACORP would like to offer you a job."
    : `${n} ${n === 1 ? "ad" : "ads"} down${g.red ? `, and ${g.red} you were told not to` : ", and none of the red ones"}. Credits earned here have no cash value. Neither does Bob.`;
  $("go").textContent = "More ads, please"; $("standby").hidden = false;
  if (n + g.red) say(g.red > 2 ? "adsbad" : "adsgood");
}
$("go").onclick = () => {
  hush(); $("standby").hidden = true; $("score").textContent = 0;
  game = { score: 0, ad: 0, gold: 0, red: 0, left: LAST, wait: 0, then: performance.now(), ads: new Set() };
  requestAnimationFrame(frame);
};
document.addEventListener("visibilitychange", () => { if (game) game.then = performance.now(); });

/* ---------- the form, the links, the gauge ---------- */
$("limb").onchange = e => $("limbsays").textContent = e.target.value;
if (SITE.play) for (const a of document.querySelectorAll("[data-play]")) a.href = SITE.play;
const LOGO = {
  twitter: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.2 2.3h3.3l-7.2 8.2 8.5 11.2h-6.7l-5.2-6.8-6 6.8H1.6l7.7-8.8L1.2 2.3H8l4.7 6.2zm-1.1 17.5h1.8L7 4.1H5z"/></svg>`,
  discord: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.3 4.4A19.8 19.8 0 0 0 15.4 3l-.6 1.2a18.3 18.3 0 0 0-5.5 0L8.600 3a19.700 19.700 0 0 0-4.900 1.500C.600 9.100-.300 13.600.100 18.100a19.900 19.900 0 0 0 6 3l1.300-2a13 13 0 0 1-1.900-.900l.400-.300a14.200 14.200 0 0 0 12.100 0l.400.300a12.300 12.300 0 0 1-1.900.900l1.300 2a19.800 19.800 0 0 0 6-3c.500-5.200-.800-9.700-3.500-13.700zM8 15.300c-1.200 0-2.200-1.100-2.200-2.400s1-2.400 2.200-2.400 2.200 1.100 2.200 2.400-1 2.400-2.200 2.400zm8 0c-1.200 0-2.200-1.100-2.200-2.400s1-2.400 2.200-2.400 2.200 1.100 2.200 2.400-1 2.400-2.200 2.400z"/></svg>`,
};
for (const [id, name] of [["twitter", "Twitter"], ["discord", "Discord"]]) {
  if (/^https:\/\//.test(SITE[id] || "")) {
    const a = document.createElement("a"); a.href = SITE[id]; a.rel = "noopener"; a.innerHTML = LOGO[id] + name; $(id).append(a);
  } else {
    const b = document.createElement("button"); b.type = "button"; b.innerHTML = `${LOGO[id]}${name} <i>Soon</i>`; b.onclick = () => say(id, true); $(id).append(b);
  }
}
let taps = 0;
$("tap").onclick = () => say(taps++ % 2 ? "gauge2" : "gauge", true);
}
