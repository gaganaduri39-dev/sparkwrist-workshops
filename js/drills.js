/* Drills: quick-fire practice that makes each idea stick.
 *  - Questions are generated fresh every time, so kids can't just memorize answers.
 *  - A missed question comes back 2 questions later (retrieval practice).
 *  - About 1 in 3 questions reviews an earlier week (spiral review).
 *  - Finish by getting GOAL answers right. Every answer updates the kid's skills tracker.
 */
const Drills = (() => {
  const S = window.SPARK;
  const B = S.drillBank;
  const GOAL = 8;
  const rnd = (n) => Math.floor(Math.random() * n);
  const pick = (a) => a[rnd(a.length)];
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = UI.esc;
  // Build a multiple-choice question; options are shuffled and the answer index tracked.
  const mc = (q, right, wrongs, why, art = "") => {
    const uniq = [...new Set(wrongs.map(String))].filter((w) => w !== String(right)).slice(0, 2);
    const options = shuffle([String(right), ...uniq]);
    return { q, options, answer: options.indexOf(String(right)), why, art };
  };
  const ARW = { up: "↑", down: "↓", left: "←", right: "→" };
  const D = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
  const L = "ABCDEFGHIJKLMNOP";

  // 4x4 grid picture with letters, a robot and (optionally) a flag.
  function grid(start, flag) {
    let s = "";
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      s += `<rect x="${x * 44 + 2}" y="${y * 44 + 2}" width="40" height="40" rx="7" class="dg-cell"/>`;
      if (!(x === start[0] && y === start[1]) && !(flag && x === flag[0] && y === flag[1])) s += `<text x="${x * 44 + 22}" y="${y * 44 + 28}" text-anchor="middle" class="dg-l">${L[y * 4 + x]}</text>`;
    }
    if (flag) s += `<g transform="translate(${flag[0] * 44 + 12} ${flag[1] * 44 + 8})"><path d="M3 2v26" class="dg-pole"/><path d="M4 3h16l-4 5 4 5H4z" class="dg-flag"/></g>`;
    s += `<g transform="translate(${start[0] * 44 + 8} ${start[1] * 44 + 9})"><rect width="28" height="26" rx="7" class="dg-bot"/><circle cx="10" cy="11" r="3" fill="#fff"/><circle cx="18" cy="11" r="3" fill="#fff"/></g>`;
    return `<svg class="drill-grid" viewBox="0 0 178 178" role="img" aria-label="4 by 4 grid of lettered squares with a robot${flag ? " and a flag" : ""}">${s}</svg>`;
  }
  // A random walk that never leaves the grid or steps back where it just was.
  function walk(start, n) {
    let [x, y] = start;
    const moves = [];
    let guard = 0;
    while (moves.length < n && guard++ < 200) {
      const m = pick(Object.keys(D));
      const nx = x + D[m][0], ny = y + D[m][1];
      const last = moves[moves.length - 1];
      const back = last && D[last][0] === -D[m][0] && D[last][1] === -D[m][1];
      if (nx < 0 || ny < 0 || nx > 3 || ny > 3 || back) continue;
      moves.push(m); x = nx; y = ny;
    }
    return { moves, end: [x, y] };
  }
  const shiftWord = (w, k) => w.replace(/[A-Z]/g, (c) => String.fromCharCode(((c.charCodeAt(0) - 65 + k + 26) % 26) + 65));

  const GEN = {
    sequence: [
      () => {
        const start = [rnd(4), rnd(4)];
        const { moves, end } = walk(start, 3);
        const near = [[end[0] + 1, end[1]], [end[0] - 1, end[1]], [end[0], end[1] + 1], [end[0], end[1] - 1], start]
          .filter(([x, y]) => x >= 0 && y >= 0 && x < 4 && y < 4 && !(x === start[0] && y === start[1])).map(([x, y]) => L[y * 4 + x]);
        return mc(`The robot runs this program: <span class="drill-code">${moves.map((m) => ARW[m]).join(" ")}</span> Which square does it end on?`,
          L[end[1] * 4 + end[0]], shuffle(near), "Follow each arrow one step at a time, in order. Computers do exactly that.", grid(start));
      },
      () => {
        const r = pick(B.routines), i = rnd(3);
        return mc(`Put these in order: <em>${shuffle(r).map(esc).join(" · ")}</em>. What comes right after "${esc(r[i])}"?`,
          r[i + 1], shuffle(r.filter((_, j) => j !== i + 1 && j !== i)), `The order is: ${r.map(esc).join(" → ")}. An algorithm is steps in the right order.`);
      },
      () => {
        const r = pick(B.routines);
        return mc(`Which step should come FIRST? <em>${shuffle(r).map(esc).join(" · ")}</em>`, r[0], shuffle(r.slice(1)), `You have to ${esc(r[0].toLowerCase())} before anything else. Order matters!`);
      }
    ],
    debug: [
      () => {
        // Keep making puzzles until exactly one step can be changed to fix the program.
        const endOf = (st, ms) => ms.reduce(([x, y], m) => [x + D[m][0], y + D[m][1]], st);
        let start, moves, end, bug, wrong, tries = 0;
        do {
          start = [0, rnd(4)];
          ({ moves, end } = walk(start, 4));
          bug = rnd(moves.length);
          wrong = moves.slice();
          wrong[bug] = pick(Object.keys(D).filter((m) => m !== moves[bug]));
        } while (tries++ < 50 && wrong.some((_, j) => j !== bug && Object.keys(D).some((m) => { const t = wrong.slice(); t[j] = m; const e = endOf(start, t); return e[0] === end[0] && e[1] === end[1]; })));
        const others = shuffle([...Array(moves.length).keys()].filter((i) => i !== bug)).map((i) => `Step ${i + 1}`);
        return mc(`This program should take the robot to the flag, but it has one bug: <span class="drill-code">${wrong.map((m, i) => `${i + 1}. ${ARW[m]}`).join("&nbsp;&nbsp; ")}</span> Which step is wrong?`,
          `Step ${bug + 1}`, others, `Step ${bug + 1} should be ${ARW[moves[bug]]}. Trace the program one step at a time to find bugs.`, grid(start, end));
      },
      () => mc("Your program does something you didn't expect. What should you do first?", "Go through it step by step to find the bug", ["Delete everything and give up", "Make the program longer"], "Debugging means tracing your steps to find the one that's wrong."),
      () => {
        const n = 3 + rnd(3);
        return mc(`You want the cat to say hello ${n} times, but it only says it once. What's the most likely bug?`, "The say block isn't inside the repeat", ["The cat is the wrong color", "The green flag is broken"], "If a block is outside the loop, it only runs once. Check what's inside the loop.");
      }
    ],
    loop: [
      () => { const n = 2 + rnd(5), k = 1 + rnd(3); return mc(`<span class="drill-code">repeat ${n} times: ${Array(k).fill("clap").join(", ")}</span> How many claps in total?`, n * k, [n + k, n, n * k + n], `${n} times × ${k} clap${k > 1 ? "s" : ""} each = ${n * k}.`); },
      () => { const n = 3 + rnd(4), st = pick([10, 20, 25, 50]); return mc(`<span class="drill-code">repeat ${n} times: move ${st} steps</span> How far does the sprite move in total?`, n * st, [n + st, st, (n + 1) * st], `${n} × ${st} = ${n * st} steps.`); },
      () => { const n = 3 + rnd(4); return mc(`Which loop does the same thing as: <span class="drill-code">${Array(n).fill("move, turn").join(", ")}</span>`, `repeat ${n}: move, turn`, [`repeat ${n * 2}: move, turn`, `repeat ${n}: move`], `"move, turn" happens ${n} times, so: repeat ${n}.`); },
      () => mc("Why do coders use loops?", "To repeat code without copying it over and over", ["To make the computer turn off", "To change a sprite's color"], "Loops keep code short and easy to change.")
    ],
    angles: [
      () => { const n = pick([3, 4, 5, 6, 8, 9, 10, 12]); return mc(`To draw a shape with ${n} corners, how many degrees should each turn be?`, 360 / n, [Math.round(360 / (n + 1)), 90 === 360 / n ? 60 : 90, 180], `360 ÷ ${n} corners = ${360 / n} degrees.`); },
      () => { const [n, name] = pick([[3, "triangle"], [4, "square"], [5, "pentagon"], [6, "hexagon"], [8, "octagon"]]); return mc(`<span class="drill-code">repeat ${n}: move 100, turn ${360 / n}</span> What shape does it draw?`, `A ${name}`, ["A triangle", "A square", "A hexagon", "A circle"].filter((x) => x !== `A ${name}`), `${n} sides with ${360 / n}° turns makes a ${name}.`); },
      () => mc("How many degrees do you turn to go all the way around?", 360, [100, 180, 90], "A full turn is always 360 degrees.")
    ],
    events: [
      () => mc("Which one is an event?", pick(["Pressing the space key", "Clicking the green flag", "Clicking on a sprite", "The timer reaching 0"]), shuffle(["The color blue", "The number 7", "A sprite's name", "The word hello"]), "An event is something that happens, and it starts code running."),
      () => { const [k, act] = pick([["up arrow", "jump"], ["space", "shoot a star"], ["left arrow", "move left"], ["right arrow", "move right"]]); return mc(`<span class="drill-code">when ${k} key pressed → ${act}</span> You press the ${k} key. What happens?`, `The sprite will ${act}`, ["Nothing happens", "The game ends"], `The event (pressing ${k}) starts the code under it.`); },
      () => mc("In Scratch, which color are the event blocks like 'when green flag clicked'?", "Yellow", ["Blue", "Purple"], "Event blocks are yellow and sit at the top of a script.")
    ],
    conditionals: [
      () => { const t = 3 + rnd(6), sc = rnd(12); return mc(`<span class="drill-code">if score &gt; ${t} then say "You win!" else say "Keep going!"</span> The score is ${sc}. What does the sprite say?`, sc > t ? "You win!" : "Keep going!", ["You win!", "Keep going!", "Nothing"], `Is ${sc} more than ${t}? ${sc > t ? "Yes" : "No"}, so it says "${sc > t ? "You win!" : "Keep going!"}"`); },
      () => { const w = pick(["rainy", "sunny"]); return mc(`If it's rainy, then take an umbrella. Else, take sunglasses. Today it's ${w}. What do you take?`, w === "rainy" ? "An umbrella" : "Sunglasses", ["An umbrella", "Sunglasses", "Both"], `It's ${w}, so the ${w === "rainy" ? "if" : "else"} part runs.`); },
      () => mc("In a catch game, which rule makes the score go up?", "If the apple touches the basket, then add 1 point", ["Repeat forever: add 1 point", "When the green flag is clicked, add 1 point"], "The score should only go up IF the apple is caught. That's a conditional."),
      () => { const lives = rnd(3); return mc(`<span class="drill-code">if lives = 0 then game over</span> You have ${lives} lives left. Is it game over?`, lives === 0 ? "Yes" : "No", ["Yes", "No", "Maybe"], `The if checks lives = 0. You have ${lives}, so ${lives === 0 ? "yes, game over" : "the game keeps going"}.`); }
    ],
    caesar: [
      () => { const w = pick(B.words), k = 1 + rnd(4), c = shiftWord(w, k); const same = B.words.filter((x) => x.length === w.length && x !== w); return mc(`Crack it! The key is ${k}. <span class="drill-code">${c}</span> Shift each letter back ${k}.`, w, shuffle(same).slice(0, 2).concat([shiftWord(w, 1)]), `${c.split("").map((ch, i) => `${ch}→${w[i]}`).join(", ")}. The word is ${w}.`); },
      () => { const w = pick(B.words), k = 1 + rnd(3); return mc(`Code the word <span class="drill-code">${w}</span> with a key of ${k}. (Move each letter forward ${k}.)`, shiftWord(w, k), [shiftWord(w, -k), shiftWord(w, k + 1)], `${w.split("").map((ch) => `${ch}→${shiftWord(ch, k)}`).join(", ")}.`); },
      () => { const ch = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[rnd(26)], k = 1 + rnd(5); return mc(`With a shift of ${k}, what does ${ch} become?`, shiftWord(ch, k), [shiftWord(ch, k + 1), shiftWord(ch, -k)], `Count forward ${k} letters from ${ch}.`); },
      () => mc("Why is a Caesar cipher easy to crack?", "There are only 25 keys, so you can try them all", ["It uses numbers", "Nobody knows about it"], "Only 25 shifts. Real encryption has billions and billions of keys.")
    ],
    passwords: [
      () => { const strong = pick(["pickle-rocket-ocean-lamp", "purple-taco-volcano", "giraffe-pancake-moon-7", "snowy-banjo-lemon-kite"]); return mc("Which password is the strongest?", strong, shuffle(["max2015", "password1", "abc123", "Tg7!", "soccer", "iloveyou"]), "Long passwords made of random words are the hardest to guess."); },
      () => mc("Who can you share your password with?", "A parent or guardian", ["Your best friend", "Someone in a game who asks nicely"], "Only a trusted grown-up who helps keep you safe."),
      () => mc("Should you use the same password for every game and app?", "No, use a different one for each", ["Yes, so it's easy to remember", "Only for games"], "If one gets stolen, the others stay safe."),
      () => { const w = pick(["fluffy2016", "minecraft", "123456", "qwerty"]); return mc(`Why is "${w}" a weak password?`, "It's short or common, so it's easy to guess", ["It has too many letters", "It's too hard to type"], "Tricksters try common words, names, years and patterns first.");
      }
    ],
    phishing: [
      () => { const m = pick(B.messages); return mc(`<span class="drill-msg"><strong>${esc(m.from)}</strong><br>${esc(m.text)}</span> Real or fake?`, m.fake ? "Fake" : "Real", [m.fake ? "Real" : "Fake"], m.fake ? `Fake. Red flag: ${m.flag.toLowerCase()}.` : "Real. It's from someone you know and doesn't ask for anything private."); },
      () => { const m = pick(B.messages.filter((x) => x.fake)); const other = shuffle(B.messages.filter((x) => x.fake && x.flag !== m.flag)).map((x) => x.flag); return mc(`<span class="drill-msg"><strong>${esc(m.from)}</strong><br>${esc(m.text)}</span> What's the biggest red flag?`, m.flag, other.concat(["It uses capital letters"]), `${m.flag}. When you see a red flag: don't click, tell a grown-up.`); },
      () => mc("You get a message with a red flag. What do you do?", "Don't click, and tell a grown-up", ["Click to see what happens", "Send it to your friends"], "You're never in trouble for asking a grown-up.")
    ],
    privacy: [
      () => { const ok = Math.random() < 0.45, item = ok ? pick(B.shareOk) : pick(B.keepPrivate); return mc(`Someone online you don't know asks for ${esc(item)}. Should you share it?`, ok ? "It's okay to share" : "No, keep it private", ["It's okay to share", "No, keep it private", "Yes, if they're nice"], ok ? `${item[0].toUpperCase() + item.slice(1)} doesn't tell anyone who or where you are.` : `${item[0].toUpperCase() + item.slice(1)} is private. It could tell a stranger who or where you are.`); },
      () => mc("You post a photo and delete it a minute later. Is it gone forever?", "Not always, someone could have saved it", ["Yes, deleting erases it everywhere", "Only if you post it again"], "That's your digital footprint. Think before you post."),
      () => mc("A friend wants to post a picture of you. What should they do first?", "Ask you if it's okay", ["Post it right away", "Add your address to it"], "Always ask before posting about someone else.")
    ],
    vocab: [
      () => { const [t, d] = pick(B.vocab); return mc(`What does <strong>${esc(t)}</strong> mean?`, d, shuffle(B.vocab.filter((v) => v[0] !== t)).map((v) => v[1]), `${t}: ${d.toLowerCase()}.`); },
      () => { const [t, d] = pick(B.vocab); return mc(`Which word means: "${esc(d)}"?`, t, shuffle(B.vocab.filter((v) => v[0] !== t)).map((v) => v[0]), `${t}: ${d.toLowerCase()}.`); }
    ]
  };

  const drillable = Object.keys(S.skills).filter((k) => !S.skills[k].noDrill);
  const make = (skill) => Object.assign(pick(GEN[skill])(), { skill });

  // Mix: this week's skills about 2/3 of the time, earlier weeks for review the rest.
  function plan(week) {
    const now = week.skills.filter((k) => GEN[k]);
    const earlier = drillable.filter((k) => S.skills[k].week < week.n);
    const pool = week.n === 6 ? drillable : now;
    return () => (earlier.length && Math.random() < (week.n === 6 ? 0.6 : 0.34) ? pick(earlier) : pick(pool));
  }

  function run(root, week, onAnswer, onDone) {
    const nextSkill = plan(week);
    const retry = []; // skills to bring back after a miss: [{skill, due}]
    let right = 0, tries = 0, streak = 0, best = 0, cur = null, answered = false;

    root.innerHTML = `
      <div class="drill">
        <div class="drill-top">
          <ol class="drill-dots" aria-hidden="true">${Array(GOAL).fill("<li></li>").join("")}</ol>
          <p class="drill-count" aria-live="polite"><strong id="dr">0</strong> of ${GOAL} right · streak <strong id="ds">0</strong></p>
        </div>
        <div class="drill-card" id="dc"></div>
      </div>`;
    const card = root.querySelector("#dc");

    function next() {
      tries++;
      const due = retry.findIndex((r) => r.due <= tries);
      const skill = due >= 0 ? retry.splice(due, 1)[0].skill : nextSkill();
      cur = make(skill);
      answered = false;
      card.innerHTML = `
        <p class="drill-skill">${esc(S.skills[skill].name)}${due >= 0 ? " · try again" : S.skills[skill].week < week.n && week.n !== 6 ? " · review" : ""}</p>
        <div class="drill-q-wrap">${cur.art ? `<div class="drill-art">${cur.art}</div>` : ""}<p class="drill-q" id="dq">${cur.q}</p></div>
        <div class="drill-opts" role="group" aria-labelledby="dq">${cur.options.map((o, i) => `<button type="button" class="drill-opt" data-i="${i}"><span class="drill-key" aria-hidden="true">${i + 1}</span><span>${esc(o)}</span></button>`).join("")}</div>
        <div class="drill-fb" role="status"></div>`;
      card.querySelectorAll(".drill-opt").forEach((b) => b.addEventListener("click", () => answer(+b.dataset.i)));
      card.querySelector(".drill-opt").focus();
    }

    function answer(i) {
      if (answered) return;
      answered = true;
      const ok = i === cur.answer;
      const btns = card.querySelectorAll(".drill-opt");
      btns.forEach((b, j) => { b.disabled = true; if (j === cur.answer) b.classList.add("right"); else if (j === i) b.classList.add("wrong"); });
      onAnswer(cur.skill, ok);
      if (ok) { right++; streak++; best = Math.max(best, streak); }
      else { streak = 0; retry.push({ skill: cur.skill, due: tries + 2 }); }
      root.querySelectorAll(".drill-dots li").forEach((d, j) => d.classList.toggle("on", j < right));
      root.querySelector("#dr").textContent = right;
      root.querySelector("#ds").textContent = streak;
      const fb = card.querySelector(".drill-fb");
      const done = right >= GOAL;
      fb.className = "drill-fb " + (ok ? "good" : "bad");
      fb.innerHTML = `<p><strong>${ok ? pick(["Yes!", "Nice!", "You got it!", "Correct!"]) : "Not quite."}</strong> ${cur.why}${ok ? "" : " This kind of question will come back so you can try again."}</p>
        <button type="button" class="btn btn-sm" id="dn"><span>${done ? "Finish" : "Next question"}</span></button>`;
      const nb = fb.querySelector("#dn");
      nb.focus();
      nb.addEventListener("click", () => {
        if (!done) return next();
        card.innerHTML = `<div class="drill-done"><h3>Drill complete!</h3>
          <p>${GOAL} right in ${tries} tries. Best streak: ${best}. ${tries <= GOAL + 1 ? "That's almost perfect!" : "Every miss you fixed made your brain stronger."}</p>
          <div class="act-row"><button type="button" class="btn btn-ghost" id="again"><span>Drill again</span></button></div></div>`;
        card.querySelector("#again").addEventListener("click", () => run(root, week, onAnswer, onDone));
        onDone({ tries, best });
      });
    }
    root.addEventListener("keydown", (e) => {
      if (answered || !/^[1-3]$/.test(e.key) || e.target.closest("input, textarea")) return;
      const b = card.querySelector(`.drill-opt[data-i="${+e.key - 1}"]`);
      if (b) { e.preventDefault(); answer(+e.key - 1); }
    });
    next();
  }

  return { run, GOAL, make, GEN };
})();
