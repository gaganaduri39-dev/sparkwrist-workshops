/* SparkInbox: the Week 5 practice inbox.
   Mail example from shadcn/ui (MIT), https://ui.shadcn.com/examples/mail
   Copyright (c) 2023 shadcn. Source: apps/www/app/(app)/examples/mail at tag shadcn@2.1.0
   (mail.tsx, nav.tsx, mail-list.tsx, mail-display.tsx) and the new-york components it uses
   (button, badge, separator, tabs, input, avatar, tooltip, textarea, alert, progress).
   The markup and the Tailwind classes below are copied from those files; React and Radix are
   replaced by plain DOM code. Styles: css/app-inbox.css, compiled by the Tailwind CLI from these
   classes and scoped under .sw-inbox. Notes: design/harvest/inbox.md.
   Icons: Lucide (ISC), the icon set the shadcn example uses, copied from lucide-static 0.460.0.

   Use: SparkInbox.mount(rootEl, { mail: [...], onDone: (res) => {} })
     mail   the emails (see design/harvest/inbox-demo.js or js/activities.js for the shape)
     onDone called once, when every email is sorted, with { first, total }
   Nothing here is real: links never open. Pointing at a link shows where it really goes.
   In an email body, {{double curly brackets}} mark a red flag; it lights up after the student decides.
   The page's Content-Security-Policy allows no inline styles, so the only style set from here is the
   progress bar's transform and the tooltip's position, through the CSSOM. */
(function () {
  /* Lucide icons, ISC License. Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022
     as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022. */
  var LUCIDE = {
    "inbox": '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    "file": '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
    "send": '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
    "archive-x": '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="m9.5 17 5-5"/><path d="m9.5 12 5 5"/>',
    "trash-2": '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',
    "archive": '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
    "search": '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    "reply": '<polyline points="9 17 4 12 9 7"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/>',
    "reply-all": '<polyline points="7 17 2 12 7 7"/><polyline points="12 17 7 12 12 7"/><path d="M22 18v-2a4 4 0 0 0-4-4H7"/>',
    "forward": '<polyline points="15 17 20 12 15 7"/><path d="M4 18v-2a4 4 0 0 1 4-4h12"/>',
    "flag": '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/>',
    "circle-check": '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    "lightbulb": '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    "external-link": '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    "arrow-left": '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>'
  };
  // <Icon className="h-4 w-4" /> from lucide-react, as a string. cls is always a literal class list.
  function icon(name, cls) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide ' + cls + '" aria-hidden="true" focusable="false">' + LUCIDE[name] + "</svg>";
  }
  // What tailwind-merge does inside shadcn's cn(): a later class replaces an earlier one of the same group.
  var GROUPS = [/^justify-/, /^whitespace-/, /^h-/, /^(p|px|py)-/];
  function cn() {
    var out = [];
    [].slice.call(arguments).join(" ").split(/\s+/).filter(Boolean).forEach(function (c) {
      var g = GROUPS.filter(function (r) { return r.test(c); })[0];
      if (g) {
        var axis = /^(p|px|py)-/.test(c) ? c.split("-")[0] : null;
        out = out.filter(function (o) {
          if (!g.test(o)) return true;
          if (!axis) return false;
          var oa = o.split("-")[0];
          return !(axis === "p" || oa === axis);
        });
      }
      out.push(c);
    });
    return out.join(" ");
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }

  /* ---------- shadcn/ui new-york class lists (copied from the component files) ---------- */
  // button.tsx: buttonVariants base + variants + sizes
  var BTN = "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50";
  var BTN_DEFAULT = "bg-primary text-primary-foreground shadow hover:bg-primary/90";
  var BTN_GHOST = "hover:bg-accent hover:text-accent-foreground";
  var BTN_LINK = "text-primary underline-offset-4 hover:underline";
  var SIZE_SM = "h-8 rounded-md px-3 text-xs";
  var SIZE_ICON = "h-9 w-9";
  /* The buttons a student presses to do the lab are the app's own buttons, not the Mail example's small
     rectangles: the public site's pill (css/sw.css ".sw-btn": 44px tall, 24px sides, 16/24 Figtree 600, 999px
     radius, 8px gap, 18px icon, 3px blue focus outline 2px away; ".sw-btn--secondary": white with a navy edge,
     hover #F4F6FA, pressed #E9EEF5; ".sw-btn--ghost": no edge; ".sw-btn--sm": 36px tall, 16px sides, 44px on
     touch screens; ":disabled": #E9EEF5 with #6B778A words), written as Tailwind classes for this scoped build.
     The Mail example's toolbar icon buttons, tabs and folder rows keep shadcn's classes above. */
  var PILL = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border text-base font-semibold transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:border-[#E9EEF5] disabled:bg-[#E9EEF5] disabled:text-[#6B778A]";
  var PILL_SECONDARY = "border-foreground bg-background text-foreground hover:bg-muted active:bg-[#E9EEF5]";
  var PILL_PRIMARY = "border-primary bg-primary text-primary-foreground hover:bg-[#2459C4] active:bg-[#1D4AA6]";
  var PILL_GHOST = "border-transparent text-foreground hover:bg-muted active:bg-[#E9EEF5]";
  var PILL_DEFAULT = "h-11 px-6";
  var PILL_SM = "h-9 px-4 [@media(pointer:coarse)]:h-11";
  // badge.tsx
  var BADGE = "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2";
  var BADGE_SECONDARY = "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80";
  var BADGE_DESTRUCTIVE = "border-transparent bg-destructive text-destructive-foreground shadow hover:bg-destructive/80";
  // separator.tsx
  var SEP_H = "shrink-0 bg-border h-[1px] w-full";
  var SEP_V = "shrink-0 bg-border h-full w-[1px]";
  // tabs.tsx
  var TABS_LIST = "inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground";
  var TABS_TRIGGER = "inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow";
  // input.tsx
  var INPUT = "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50";
  // textarea.tsx
  var TEXTAREA = "flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50";
  // avatar.tsx
  var AVATAR = "relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full";
  var AVATAR_FALLBACK = "flex h-full w-full items-center justify-center rounded-full bg-muted";
  // tooltip.tsx (TooltipContent)
  var TOOLTIP = "z-50 overflow-hidden rounded-md bg-primary px-3 py-1.5 text-xs text-primary-foreground animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2";
  // alert.tsx
  var ALERT = "relative w-full rounded-lg border px-4 py-3 text-sm [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground [&>svg~*]:pl-7 bg-background text-foreground";
  var ALERT_TITLE = "mb-1 font-medium leading-none tracking-tight";
  var ALERT_DESC = "text-sm [&_p]:leading-relaxed";
  // progress.tsx
  var PROGRESS = "relative h-2 w-full overflow-hidden rounded-full bg-primary/20";
  var PROGRESS_BAR = "h-full w-full flex-1 bg-primary transition-all";

  var FIRST = "Links in this inbox never open. Point at one, or tap it, to see where it really goes.";
  var uid = 0;

  function mount(root, options) {
    options = options || {};
    var MAIL = options.mail || [];
    var N = MAIL.length;
    var onDone = typeof options.onDone === "function" ? options.onDone : function () {};
    var id = "sw-inbox-" + (++uid);
    var st = MAIL.map(function () { return { solved: false, tries: 0, read: false }; });
    var state = { selected: 0, tab: "all", q: "", view: "list", unreadSnapshot: null, finished: false };

    var plain = function (t) { return t.replace(/\{\{|\}\}/g, ""); };
    // mail-display.tsx: mail.name.split(" ").map((chunk) => chunk[0]).join(""), kept to two letters.
    var initials = function (m) {
      return esc(m.name.split(/[\s_]+/).filter(Boolean).slice(0, 2).map(function (c) { return c[0]; }).join("").toUpperCase());
    };
    var sortedCount = function () { return st.filter(function (x) { return x.solved; }).length; };
    var unreadCount = function () { return st.filter(function (x) { return !x.read; }).length; };

    function progress(extra) {
      return '<div class="grid gap-1.5 ' + extra + '">' +
        '<p class="text-sm">Sorted <span class="font-semibold" data-count>0</span> of ' + N + "</p>" +
        '<div role="progressbar" aria-label="Emails sorted" aria-valuemin="0" aria-valuemax="' + N + '" aria-valuenow="0" class="' + PROGRESS + '"><div data-bar class="' + PROGRESS_BAR + '"></div></div>' +
        "</div>";
    }
    // nav.tsx, expanded state. Only Inbox is a real folder here, so the rest are shown but cannot be picked.
    function navLink(name, title, label, active) {
      return '<span class="' + cn(BTN, active ? BTN_DEFAULT : BTN_GHOST + " pointer-events-none", SIZE_SM, "justify-start") + '"' + (active ? ' aria-current="page"' : "") + ">" +
        icon(name, "mr-2 h-4 w-4") + title +
        (label !== "" ? '<span class="ml-auto' + (active ? " text-background" : "") + '"' + (active ? " data-unread" : " data-junk") + ">" + label + "</span>" : "") +
        "</span>";
    }
    function iconBtn(name, label) {
      return '<button type="button" class="' + BTN + " " + BTN_GHOST + " " + SIZE_ICON + '" disabled>' + icon(name, "h-4 w-4") + '<span class="sr-only">' + label + "</span></button>";
    }

    root.innerHTML =
      '<div class="sw-inbox" id="' + id + '">' +
      '<div class="@container">' +
      '<div class="flex overflow-hidden rounded-lg border bg-background text-foreground shadow @3xl:h-[680px]" role="group" aria-label="Practice inbox">' +
        // Left panel: folders (mail.tsx, first ResizablePanel). The account switcher's 52px row holds the progress.
        '<div class="hidden min-w-0 shrink-0 flex-col @5xl:flex @5xl:basis-[20%]">' +
          '<div class="flex h-[52px] items-center px-4">' + progress("w-full") + "</div>" +
          '<div class="' + SEP_H + '"></div>' +
          '<div class="group flex flex-col gap-4 py-2">' +
            '<nav class="grid gap-1 px-2" aria-label="Folders">' +
              navLink("inbox", "Inbox", String(N), true) +
              navLink("file", "Drafts", "", false) +
              navLink("send", "Sent", "", false) +
              navLink("archive-x", "Junk", "", false) +
              navLink("trash-2", "Trash", "", false) +
              navLink("archive", "Archive", "", false) +
            "</nav>" +
          "</div>" +
        "</div>" +
        '<div class="relative hidden w-px shrink-0 bg-border @5xl:flex" aria-hidden="true"></div>' +
        // Middle panel: Inbox header with tabs, search, the list.
        '<div class="flex w-full min-w-0 flex-col @3xl:flex @3xl:w-auto @3xl:basis-[42%] @5xl:basis-[32%]" data-listpane>' +
          '<div class="flex items-center px-4 py-2">' +
            '<h2 class="text-xl font-bold">Inbox</h2>' +
            '<div role="tablist" aria-label="Which emails to show" class="ml-auto ' + TABS_LIST + '">' +
              '<button type="button" role="tab" id="' + id + '-tab-all" aria-controls="' + id + '-list" data-tab="all" class="' + TABS_TRIGGER + ' text-muted-foreground">All mail</button>' +
              '<button type="button" role="tab" id="' + id + '-tab-unread" aria-controls="' + id + '-list" data-tab="unread" class="' + TABS_TRIGGER + ' text-muted-foreground">Unread</button>' +
            "</div>" +
          "</div>" +
          '<div class="' + SEP_H + '"></div>' +
          '<div class="bg-background p-4">' +
            '<form role="search" data-search>' +
              '<div class="relative">' +
                icon("search", "absolute left-2 top-2.5 h-4 w-4 text-muted-foreground") +
                '<label class="sr-only" for="' + id + '-q">Search mail</label>' +
                '<input id="' + id + '-q" type="search" placeholder="Search" autocomplete="off" class="' + INPUT + ' pl-8">' +
              "</div>" +
            "</form>" +
            progress("mt-4 @5xl:hidden") +
          "</div>" +
          '<div class="min-h-0 flex-1 @3xl:overflow-y-auto" role="tabpanel" id="' + id + '-list" tabindex="-1">' +
            '<div class="flex flex-col gap-2 p-4 pt-0" data-list></div>' +
          "</div>" +
        "</div>" +
        '<div class="relative hidden w-px shrink-0 bg-border @3xl:flex" aria-hidden="true"></div>' +
        // Right panel: the open email (mail-display.tsx).
        '<div class="hidden min-w-0 flex-1 flex-col @3xl:flex" data-readpane></div>' +
      "</div>" +
      '<div class="mt-4" data-note hidden></div>' +
      "</div>" +
      '<div role="tooltip" id="' + id + '-tip" data-side="bottom" data-state="delayed-open" class="' + TOOLTIP + ' fixed hidden max-w-[calc(100vw-32px)] break-all"></div>' +
      "</div>";

    var wrap = root.querySelector("#" + id);
    var $ = function (s) { return wrap.querySelector(s); };
    var listEl = $("[data-list]"), listPane = $("[data-listpane]"), readPane = $("[data-readpane]");
    var search = $("#" + id + "-q"), tip = $("#" + id + "-tip"), noteEl = $("[data-note]");
    var tabs = [].slice.call(wrap.querySelectorAll("[role=tab]"));

    /* ---------- progress and counts ---------- */
    function counts() {
      var n = sortedCount();
      [].forEach.call(wrap.querySelectorAll("[data-count]"), function (e) { e.textContent = n; });
      [].forEach.call(wrap.querySelectorAll("[role=progressbar]"), function (e) { e.setAttribute("aria-valuenow", n); });
      [].forEach.call(wrap.querySelectorAll("[data-bar]"), function (e) { e.style.transform = "translateX(-" + (100 - (N ? (n / N) * 100 : 0)) + "%)"; });
      var u = $("[data-unread]");
      if (u) u.textContent = unreadCount() || "";
    }

    /* ---------- the list (mail-list.tsx) ---------- */
    function visible() {
      var q = state.q.trim().toLowerCase();
      return MAIL.map(function (m, i) { return i; }).filter(function (i) {
        var m = MAIL[i];
        if (state.tab === "unread" && state.unreadSnapshot && !state.unreadSnapshot[i]) return false;
        return !q || [m.name, m.addr, m.subject, plain(m.body.join(" "))].join(" ").toLowerCase().indexOf(q) !== -1;
      });
    }
    function renderList() {
      var idx = visible();
      if (!idx.length) {
        listEl.innerHTML = '<p class="p-8 text-center text-sm text-muted-foreground">' + (state.q.trim() ? "No emails match your search." : "No unread emails.") + "</p>";
        return;
      }
      listEl.innerHTML = idx.map(function (i) {
        var m = MAIL[i], s = st[i], sel = state.selected === i;
        var label = s.solved
          ? '<div class="flex items-center gap-2"><div class="' + BADGE + " " + (m.fake ? BADGE_DESTRUCTIVE : BADGE_SECONDARY) + '">' + (m.fake ? "Reported as phishing" : "Kept") + "</div></div>"
          : "";
        return '<button type="button" data-i="' + i + '"' + (sel ? ' aria-current="true"' : "") +
          ' class="flex flex-col items-start gap-2 rounded-lg border p-3 text-left text-sm transition-all hover:bg-accent' + (sel ? " bg-muted" : "") + '">' +
            '<div class="flex w-full flex-col gap-1">' +
              '<div class="flex items-center">' +
                '<div class="flex items-center gap-2">' +
                  '<div class="font-semibold">' + esc(m.name) + "</div>" +
                  (!s.read ? '<span class="flex h-2 w-2 rounded-full bg-primary"></span><span class="sr-only">Unread</span>' : "") +
                "</div>" +
                '<div class="ml-auto text-xs ' + (sel ? "text-foreground" : "text-muted-foreground") + '">' + esc(m.time) + "</div>" +
              "</div>" +
              '<div class="text-xs font-medium">' + esc(m.subject) + "</div>" +
            "</div>" +
            '<div class="line-clamp-2 text-xs text-muted-foreground">' + esc(plain(m.body.join(" ")).substring(0, 300)) + "</div>" +
            label +
          "</button>";
      }).join("");
    }

    /* ---------- the open email (mail-display.tsx) ---------- */
    function bodyHtml(m, solved) {
      var paras = m.body.map(function (p) {
        var t = esc(p);
        return solved
          ? t.replace(/\{\{/g, '<mark class="rounded-sm bg-highlight px-0.5 text-foreground">').replace(/\}\}/g, "</mark>")
          : t.replace(/\{\{|\}\}/g, "");
      });
      var link = m.link
        ? '<button type="button" data-link aria-describedby="' + id + '-tip" class="' + cn(BTN, BTN_LINK, "h-auto whitespace-normal p-0 text-left underline") + '">' + esc(m.link.text) + "</button>"
        : "";
      return paras.join("\n\n") + (link ? "\n\n" + link : "");
    }
    function verdict(m) {
      return '<div role="status" class="' + ALERT + '" data-verdict>' + icon("circle-check", "h-4 w-4") +
        '<p class="' + ALERT_TITLE + '" tabindex="-1" data-verdict-title>' + (m.fake ? "Phishing. Good catch, you reported it." : "Safe. This one is real, and you kept it.") + "</p>" +
        '<div class="' + ALERT_DESC + '">' +
          (m.fake
            ? "<p>The red flags:</p><ul class=\"ml-6 mt-1 list-disc [&>li]:mt-1\">" + m.flags.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>"
            : "<p>" + esc(m.why) + "</p>") +
        "</div></div>";
    }
    function renderRead() {
      var i = state.selected, m = MAIL[i], s = st[i];
      readPane.innerHTML =
        '<div class="flex h-full flex-col">' +
          '<div class="flex items-center p-2">' +
            '<div class="flex items-center gap-2">' +
              '<button type="button" data-back class="' + PILL + " " + PILL_GHOST + " " + PILL_SM + ' @3xl:hidden">' + icon("arrow-left", "h-[18px] w-[18px]") + "Inbox</button>" +
              iconBtn("archive", "Archive") + iconBtn("archive-x", "Move to junk") + iconBtn("trash-2", "Move to trash") +
            "</div>" +
            '<div class="ml-auto flex items-center gap-2">' +
              iconBtn("reply", "Reply") + iconBtn("reply-all", "Reply all") + iconBtn("forward", "Forward") +
            "</div>" +
          "</div>" +
          '<div class="' + SEP_H + '"></div>' +
          '<div class="flex min-h-0 flex-1 flex-col @3xl:overflow-y-auto">' +
            '<div class="flex items-start p-4">' +
              '<div class="flex min-w-0 items-start gap-4 text-sm">' +
                '<span class="' + AVATAR + '" aria-hidden="true"><span class="' + AVATAR_FALLBACK + '">' + initials(m) + "</span></span>" +
                '<div class="grid min-w-0 gap-1">' +
                  '<h3 class="font-semibold" tabindex="-1" data-from>' + esc(m.name) + "</h3>" +
                  '<div class="line-clamp-1 text-xs">' + esc(m.subject) + "</div>" +
                  '<div class="text-xs"><span class="font-medium">From:</span> ' + esc(m.addr).replace(/@(.+)$/, '@<wbr><span class="whitespace-nowrap">$1</span>') + "</div>" +   // a long address breaks after the @, never inside the site's name
                "</div>" +
              "</div>" +
              '<div class="ml-auto shrink-0 pl-2 text-xs text-muted-foreground">' + esc(m.time) + "</div>" +
            "</div>" +
            '<div class="' + SEP_H + '"></div>' +
            '<div class="grid gap-3 p-4">' +
              (s.solved
                ? verdict(m)
                : '<p class="text-sm font-medium" id="' + id + '-ask">Is this email phishing?</p>' +
                  '<div class="flex flex-wrap items-center gap-2" role="group" aria-labelledby="' + id + '-ask">' +
                    '<button type="button" data-v="fake" class="' + PILL + " " + PILL_SECONDARY + " " + PILL_DEFAULT + '">' + icon("flag", "h-[18px] w-[18px]") + "Report phishing</button>" +
                    '<button type="button" data-v="real" class="' + PILL + " " + PILL_SECONDARY + " " + PILL_DEFAULT + '">' + icon("circle-check", "h-[18px] w-[18px]") + "Not phishing, keep it</button>" +
                  "</div>" +
                  '<div role="alert" class="' + ALERT + '" data-hint hidden>' + icon("lightbulb", "h-4 w-4") + '<div class="' + ALERT_DESC + '"><p data-hint-text></p></div></div>') +
            "</div>" +
            '<div class="' + SEP_H + '"></div>' +
            '<div class="flex-1 whitespace-pre-wrap p-4 text-sm">' + bodyHtml(m, s.solved) + "</div>" +
          "</div>" +
          '<div class="' + SEP_H + ' mt-auto"></div>' +
          '<div class="p-4">' +
            '<form data-reply>' +
              '<div class="grid gap-4">' +
                '<label class="sr-only" for="' + id + '-reply">Reply</label>' +
                '<textarea id="' + id + '-reply" class="' + cn(TEXTAREA, "p-4") + '" placeholder="Reply ' + esc(m.name) + '..." disabled></textarea>' +
                '<div class="flex items-center gap-2">' +
                  '<p class="text-xs text-muted-foreground">Replying is off in practice mode.</p>' +
                  '<button type="submit" class="' + PILL + " " + PILL_PRIMARY + " " + PILL_SM + ' ml-auto" disabled>Send</button>' +
                "</div>" +
              "</div>" +
            "</form>" +
          "</div>" +
          '<div class="' + SEP_H + '"></div>' +
          '<p class="flex items-start gap-2 px-4 py-2 text-xs text-muted-foreground" aria-live="polite">' + icon("external-link", "mt-px h-4 w-4 shrink-0") + '<span data-status>' + FIRST + "</span></p>" +
        "</div>";
    }

    /* ---------- tooltip (Radix Tooltip, sideOffset 4) ---------- */
    function showTip(target, text) {
      tip.textContent = text;
      tip.classList.remove("hidden");
      var r = target.getBoundingClientRect(), t = tip.getBoundingClientRect();
      var left = Math.max(16, Math.min(r.left + r.width / 2 - t.width / 2, window.innerWidth - 16 - t.width));
      // Under the link, so the email's own words stay readable; above it when there is no room below.
      var top = r.bottom + 4, side = "bottom";
      if (top + t.height > window.innerHeight - 8) { top = r.top - t.height - 4; side = "top"; }
      tip.setAttribute("data-side", side);
      tip.style.left = Math.round(left) + "px";
      tip.style.top = Math.round(top) + "px";
    }
    function hideTip() { tip.classList.add("hidden"); }

    /* ---------- views ---------- */
    function setView(v) {
      state.view = v;
      // Below the two-column width only one pane shows at a time; @3xl:flex shows both above it.
      listPane.classList.toggle("hidden", v === "mail");
      readPane.classList.toggle("hidden", v !== "mail");
      readPane.classList.toggle("flex", v === "mail");
    }
    var shown = function (e) { return getComputedStyle(e).display !== "none"; };
    var twoCols = function () { return shown(listPane) && shown(readPane); };

    function select(i, opts) {
      opts = opts || {};
      state.selected = i;
      // shadcn opens the first email on load; it only counts as read where the reading pane is on screen.
      if (!opts.initial || shown(readPane)) st[i].read = true;
      hideTip();
      renderList();
      renderRead();
      counts();
      if (opts.open) {
        setView("mail");
        if (!twoCols()) {
          var from = readPane.querySelector("[data-from]");
          if (from) from.focus({ preventScroll: true });
          wrap.scrollIntoView({ block: "start" });
        } else {
          var cur = listEl.querySelector('[data-i="' + i + '"]');
          if (cur) cur.focus();
        }
      }
    }

    function decide(v) {
      var i = state.selected, m = MAIL[i], s = st[i];
      if (s.solved) return;
      s.tries++;
      if ((v === "fake") === m.fake) {
        s.solved = true;
        renderList();
        renderRead();
        counts();
        var t = readPane.querySelector("[data-verdict-title]");
        if (t) t.focus();
        var n = sortedCount();
        if (n === N && !state.finished) {
          state.finished = true;
          var first = st.filter(function (x) { return x.tries === 1; }).length;
          noteEl.innerHTML = '<div role="status" class="' + ALERT + '">' + icon("circle-check", "h-4 w-4") +
            '<div class="' + ALERT_DESC + '"><p>Inbox sorted. You got <strong>' + first + " of " + N + "</strong> right on your first try. " +
            (first === N ? "" : "Open the ones you missed and read what gave them away.") + "</p></div></div>";
          noteEl.hidden = false;
          onDone({ first: first, total: N });
        }
      } else {
        readPane.querySelector("[data-hint-text]").textContent = m.hint || (m.fake
          ? "Look again. Who is it really from, what does it want from you, and where does the link go?"
          : "Look again. Does it ask for anything private? Is the address the real one?");
        readPane.querySelector("[data-hint]").hidden = false;
      }
    }

    function setTab(t) {
      state.tab = t;
      state.unreadSnapshot = t === "unread" ? st.map(function (x) { return !x.read; }) : null;
      tabs.forEach(function (b) {
        var on = b.getAttribute("data-tab") === t;
        b.setAttribute("aria-selected", on ? "true" : "false");
        b.setAttribute("data-state", on ? "active" : "inactive");
        b.tabIndex = on ? 0 : -1;
      });
      $("[role=tabpanel]").setAttribute("aria-labelledby", id + "-tab-" + t);
      renderList();
    }

    /* ---------- events ---------- */
    listEl.addEventListener("click", function (e) {
      var b = e.target.closest("[data-i]");
      if (b) select(+b.getAttribute("data-i"), { open: true });
    });
    // Arrow keys move between emails, like a real mail list.
    listEl.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      var items = [].slice.call(listEl.querySelectorAll("[data-i]"));
      var k = items.indexOf(document.activeElement);
      if (k === -1) return;
      e.preventDefault();
      var next = items[Math.max(0, Math.min(items.length - 1, k + (e.key === "ArrowDown" ? 1 : -1)))];
      next.focus();
    });
    tabs.forEach(function (b) {
      b.addEventListener("click", function () { setTab(b.getAttribute("data-tab")); });
      b.addEventListener("keydown", function (e) {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        var o = tabs[(tabs.indexOf(b) + 1) % tabs.length];
        setTab(o.getAttribute("data-tab"));
        o.focus();
      });
    });
    $("[data-search]").addEventListener("submit", function (e) { e.preventDefault(); });
    search.addEventListener("input", function () { state.q = search.value || ""; renderList(); });

    readPane.addEventListener("click", function (e) {
      var v = e.target.closest("[data-v]");
      if (v) { decide(v.getAttribute("data-v")); return; }
      if (e.target.closest("[data-back]")) {
        setView("list");
        var cur = listEl.querySelector('[data-i="' + state.selected + '"]');
        if (cur) cur.focus();
        return;
      }
      var l = e.target.closest("[data-link]");
      if (l) peek(l);
    });
    readPane.addEventListener("submit", function (e) { e.preventDefault(); });
    function peek(l) {
      var m = MAIL[state.selected];
      var s = readPane.querySelector("[data-status]");
      s.textContent = "This link really goes to: " + m.link.url;
      s.className = "font-medium text-foreground";
      showTip(l, m.link.url);
    }
    function away() {
      var s = readPane.querySelector("[data-status]");
      if (s) { s.textContent = FIRST; s.className = ""; }
      hideTip();
    }
    readPane.addEventListener("mouseover", function (e) { var l = e.target.closest("[data-link]"); if (l && !l.contains(e.relatedTarget)) peek(l); });
    readPane.addEventListener("mouseout", function (e) { var l = e.target.closest("[data-link]"); if (l && !l.contains(e.relatedTarget)) away(); });
    readPane.addEventListener("focusin", function (e) { var l = e.target.closest("[data-link]"); if (l) peek(l); });
    readPane.addEventListener("focusout", function (e) { var l = e.target.closest("[data-link]"); if (l) away(); });
    readPane.addEventListener("keydown", function (e) { if (e.key === "Escape") hideTip(); });
    window.addEventListener("scroll", hideTip, { passive: true });
    window.addEventListener("resize", hideTip);

    setTab("all");
    setView("list");
    select(0, { initial: true });
    return { el: wrap };
  }

  window.SparkInbox = { mount: mount };
})();
