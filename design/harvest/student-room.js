/* Demo behaviour for design/harvest/student-room.html only.
   Accordion (THM: one <button> per task header, aria-expanded), hint
   toggle, demo answer checks, and the phone tabs of the split view. */
(() => {
  // Icons from our own set (js/sw-icons.js).
  document.querySelectorAll("[data-sw]").forEach((el) => {
    const label = el.dataset.label;
    el.insertAdjacentHTML("afterbegin", window.swIcon(el.dataset.sw, 20, label));
    if (label) el.setAttribute("title", label);
  });

  // Task accordion
  document.querySelectorAll(".sw-task-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      document.getElementById(btn.getAttribute("aria-controls")).hidden = open;
    });
  });

  // Hint toggle
  document.querySelectorAll(".sw-q-hint[aria-controls]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      btn.setAttribute("aria-label", open ? "Show a hint" : "Hide the hint");
      document.getElementById(btn.getAttribute("aria-controls")).hidden = open;
    });
  });

  // Demo checks (the real app grades in js/app.js and js/drills.js)
  const say = (form, ok, html) => {
    const msg = form.querySelector(".sw-q-msg");
    msg.className = "sw-q-msg " + (ok ? "sw-q-msg--right" : "sw-q-msg--wrong");
    msg.innerHTML = html;
    msg.hidden = false;
  };
  const mc = document.querySelector('[data-demo-q="mc"]');
  mc.addEventListener("change", (e) => {
    mc.querySelectorAll(".sw-opt").forEach((l) => l.classList.remove("is-right", "is-wrong"));
    const ok = e.target.value === "1";
    e.target.closest(".sw-opt").classList.add(ok ? "is-right" : "is-wrong");
    say(mc, ok, ok ? "<strong>Yes!</strong> <span>C, D, E, F: each letter moved 3.</span>" : "<strong>Not quite.</strong> <span>Count 3 letters on from C: D, E, F.</span>");
  });
  const tx = document.querySelector('[data-demo-q="text"]');
  tx.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = tx.querySelector("input");
    const v = input.value.trim().toUpperCase();
    const ok = v === "HELLO";
    tx.classList.toggle("is-right", ok);
    tx.classList.toggle("is-wrong", !ok && v !== "");
    input.setAttribute("aria-invalid", String(!ok && v !== ""));
    if (!v) return say(tx, false, "<strong>Type an answer first.</strong> <span>It's 5 letters long.</span>");
    if (ok) {
      input.readOnly = true;
      const b = tx.querySelector(".sw-q-submit");
      b.disabled = true;
      b.innerHTML = window.swIcon("check", 18) + "Correct";
      return say(tx, true, "<strong>Yes!</strong> <span>Every letter went back 3 places.</span>");
    }
    say(tx, false, "<strong>Not yet.</strong> <span>Check each letter: go back 3 places, so K becomes H. Try again as many times as you like.</span>");
  });

  // Split view tabs (phones)
  const tabs = [...document.querySelectorAll(".sw-split-tab")];
  const phone = matchMedia("(max-width: 899.98px)");
  let current = tabs[0];
  const show = (tab) => {
    current = tab;
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = phone.matches && !on;
    });
  };
  phone.addEventListener("change", () => show(current));
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => show(t));
    t.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
      show(next); next.focus();
    });
  });
  show(tabs[0]);
})();
