(function () {
  "use strict";
  var C = window.CONTENT || { chapters: [] };
  var QZ = window.QUIZZES || {};
  var EXAM = window.EXAM || [];
  var main = document.getElementById("main");

  /* ---------- helpers ---------- */
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function fmt(s) {
    var t = esc(s).replace(/\n/g, "<br>");
    t = t.replace(/(\d[\d.,]*)\s*(?:×|x)\s*10\^(-?\d+)/g, '<span class="ltr">$1 × 10<sup>$2</sup></span>');
    t = t.replace(/(^|[^\d.])(10)\^(-?\d+)/g, '$1<span class="ltr">$2<sup>$3</sup></span>');
    t = t.replace(/\{([^{}|]+)\|([^{}|]+)\}/g, '<span class="frac"><span class="n">$1</span><span class="d">$2</span></span>');
    return t;
  }
  var AR_LETTER = ["أ", "ب", "ج", "د"];

  /* ---------- content blocks ---------- */
  function renderBlocks(blocks) {
    var box = el("div", "blocks");
    (blocks || []).forEach(function (b) {
      if (b.t === "h") box.appendChild(el("h3", null, fmt(b.x)));
      else if (b.t === "h4") box.appendChild(el("h4", null, fmt(b.x)));
      else if (b.t === "p") box.appendChild(el("p", null, fmt(b.x)));
      else if (b.t === "ul") {
        var ul = el("ul");
        b.x.forEach(function (i) { ul.appendChild(el("li", null, fmt(i))); });
        box.appendChild(ul);
      } else if (b.t === "ol") {
        var ol = el("ol");
        b.x.forEach(function (i) { ol.appendChild(el("li", null, fmt(i))); });
        box.appendChild(ol);
      } else if (b.t === "f") {
        box.appendChild(el("div", "formula", fmt(b.x)));
      } else if (b.t === "note") {
        box.appendChild(el("div", "note", "<b>ملاحظة:</b> " + fmt(b.x)));
      } else if (b.t === "ex") {
        var ex = el("div", "example");
        ex.appendChild(el("div", "ttl", fmt(b.title || "مثال محلول")));
        var sol = el("div", "sol");
        (b.lines || []).forEach(function (line) {
          if (line.charAt(0) === "=") sol.appendChild(el("div", "formula", fmt(line.slice(1).trim())));
          else sol.appendChild(el("p", null, fmt(line)));
        });
        ex.appendChild(sol);
        box.appendChild(ex);
      } else if (b.t === "table") {
        var wrap = el("div", "scroll-x");
        var tb = el("table", "data");
        var thead = el("thead");
        var trh = el("tr");
        b.head.forEach(function (h) { trh.appendChild(el("th", null, fmt(h))); });
        thead.appendChild(trh); tb.appendChild(thead);
        var tbody = el("tbody");
        b.rows.forEach(function (r) {
          var tr = el("tr");
          r.forEach(function (c) { tr.appendChild(el("td", null, fmt(c))); });
          tbody.appendChild(tr);
        });
        tb.appendChild(tbody); wrap.appendChild(tb); box.appendChild(wrap);
      }
    });
    return box;
  }

  /* ---------- quiz widget ---------- */
  function buildQuiz(questions, title, opts) {
    opts = opts || {};
    var wrap = el("section", "quiz");
    var head = el("div", "quiz-head");
    head.appendChild(el("h3", null, fmt(title)));
    head.appendChild(el("span", "count", questions.length + " سؤال اختيار من متعدد"));
    wrap.appendChild(head);
    if (opts.note) wrap.appendChild(el("p", null, fmt(opts.note)));

    var answered = 0, correct = 0;
    var foot = el("div", "quiz-foot");
    var pill = el("div", "score-pill", "0 / " + questions.length);
    var reset = el("button", "btn btn-line", "إعادة المحاولة");
    reset.type = "button";

    questions.forEach(function (q, qi) {
      var item = el("div", "qitem");
      item.appendChild(el("div", "qtxt", '<span class="qn">' + (qi + 1) + ".</span>" + fmt(q.q)));
      var optsBox = el("div", "opts");
      var exp = el("div", "exp");
      var done = false;
      q.o.forEach(function (text, oi) {
        var b = el("button", "opt");
        b.type = "button";
        b.innerHTML = '<span class="tag">' + AR_LETTER[oi] + "</span><span>" + fmt(text) + "</span>";
        b.addEventListener("click", function () {
          if (done) return;
          done = true; answered++;
          var right = oi === q.a;
          if (right) correct++;
          Array.prototype.forEach.call(optsBox.children, function (c, ci) {
            c.disabled = true;
            if (ci === q.a) c.classList.add("correct");
            else if (ci === oi) c.classList.add("wrong");
          });
          if (!right) exp.classList.add("bad");
          exp.innerHTML = (right ? "<b>صح ✓</b> " : "<b>الإجابة الصحيحة: " + AR_LETTER[q.a] + "</b> ") + fmt(q.e || "");
          exp.classList.add("show");
          pill.textContent = correct + " / " + questions.length + (answered === questions.length ? " — خلصت الجزء ده" : "");
        });
        optsBox.appendChild(b);
      });
      item.appendChild(optsBox);
      item.appendChild(exp);
      wrap.appendChild(item);
    });

    reset.addEventListener("click", function () { route(); });
    foot.appendChild(pill);
    foot.appendChild(reset);
    wrap.appendChild(foot);
    return wrap;
  }

  /* ---------- pages ---------- */
  function pageHome() {
    var frag = document.createDocumentFragment();
    var hero = el("section", "hero");
    hero.innerHTML =
      '<span class="eyebrow">منهج الكيمياء العامة 1 · الفصول الخمسة</span>' +
      "<h1>مراجعة الفاينل التفاعلية</h1>" +
      '<p class="lede">شرح كامل للمنهج من ورق المحاضرات، وبعد كل جزء أسئلة اختيار من متعدد بتصحح نفسها وتشرح الإجابة، وفي الآخر امتحان شامل من 60 سؤالًا يطلع لك النتيجة.</p>' +
      '<div class="hero-cta">' +
      '<a class="btn btn-primary" href="#/ch/ch1">ابدأ من الفصل الأول</a>' +
      '<a class="btn btn-ghost" href="#/exam">جرّب الامتحان الشامل</a>' +
      "</div>";
    frag.appendChild(hero);

    var stats = el("section", "stats");
    var nQ = Object.keys(QZ).reduce(function (s, k) { return s + (QZ[k] || []).length; }, 0);
    [
      ["5", "فصول في المنهج"],
      [String(nQ), "سؤال بعد كل جزء"],
      [String(EXAM.length), "سؤال في الامتحان الشامل"],
      ["1", "كبسولة أرقام وقوانين"]
    ].forEach(function (s) {
      var d = el("div", "stat");
      d.appendChild(el("b", null, s[0]));
      d.appendChild(el("span", null, s[1]));
      stats.appendChild(d);
    });
    frag.appendChild(stats);

    var sh = el("div", "sec-head");
    sh.innerHTML = "<h2>فصول المنهج</h2><p class=\"hint\">كل فصل: شرح، أمثلة محلولة، ثم أسئلة عليه</p>";
    frag.appendChild(sh);

    var cards = el("div", "cards");
    C.chapters.forEach(function (ch) {
      var n = (QZ[ch.id] || []).length;
      var a = el("a", "card");
      a.href = "#/ch/" + ch.id;
      a.innerHTML =
        '<span class="kicker">' + fmt(ch.num) + "</span>" +
        "<h3>" + fmt(ch.title) + "</h3>" +
        '<span class="en">' + fmt(ch.en) + "</span>" +
        "<p>" + fmt(ch.summary) + "</p>" +
        '<span class="card-foot"><span>' + n + ' سؤال</span><span class="go">افتح الفصل ←</span></span>';
      cards.appendChild(a);
    });
    frag.appendChild(cards);

    var sh2 = el("div", "sec-head");
    sh2.innerHTML = "<h2>أدوات المراجعة</h2><p class=\"hint\">قبل ما تدخل الامتحان</p>";
    frag.appendChild(sh2);

    var tools = el("div", "cards");
    var t1 = el("a", "card gold");
    t1.href = "#/capsule";
    t1.innerHTML = '<span class="kicker">مراجعة سريعة</span><h3>كبسولة الأرقام والقوانين</h3><p>كل الثوابت والصيغ اللي بتتكرر في المسائل، في صفحة واحدة.</p><span class="card-foot"><span>ثوابت + قوانين</span><span class="go">افتح ←</span></span>';
    tools.appendChild(t1);
    var t2 = el("a", "card gold");
    t2.href = "#/mistakes";
    var nMis = (C.mistakes || []).length;
    t2.innerHTML = '<span class="kicker">قبل الفاينل</span><h3>بنك الأخطاء</h3><p>أشهر ' + nMis + ' غلطة في المادة، والفرق بين الصح والغلط في كل واحدة.</p><span class="card-foot"><span>' + nMis + ' خطأ</span><span class="go">افتح ←</span></span>';
    tools.appendChild(t2);
    var t3 = el("a", "card gold");
    t3.href = "#/exam";
    t3.innerHTML = '<span class="kicker">التقييم</span><h3>الامتحان الشامل</h3><p>' + EXAM.length + ' سؤال اختيار من متعدد على المنهج كله، بيتصحح ويطلع لك النتيجة وتحليل لكل فصل.</p><span class="card-foot"><span>' + EXAM.length + ' سؤال</span><span class="go">ابدأ ←</span></span>';
    tools.appendChild(t3);
    frag.appendChild(tools);

    main.appendChild(frag);
  }

  function pageChapter(id) {
    var idx = -1;
    C.chapters.forEach(function (c, i) { if (c.id === id) idx = i; });
    if (idx < 0) { pageHome(); return; }
    var ch = C.chapters[idx];

    var head = el("section", "ch-head");
    head.innerHTML =
      '<span class="kicker">' + fmt(ch.num) + "</span>" +
      "<h1>" + fmt(ch.title) + "</h1>" +
      '<div class="en">' + fmt(ch.en) + "</div>" +
      "<p>" + fmt(ch.summary) + "</p>";
    main.appendChild(head);

    var body = el("section", "ch-body");
    body.appendChild(renderBlocks(ch.blocks));
    main.appendChild(body);

    var qs = QZ[ch.id] || [];
    if (qs.length) {
      main.appendChild(buildQuiz(qs, "أسئلة " + ch.title, { note: "اختار إجابة واحدة، والتصحيح يظهر فورًا مع سبب الإجابة." }));
    }

    var nav = el("div", "ch-next");
    var prev = idx > 0 ? C.chapters[idx - 1] : null;
    var next = idx < C.chapters.length - 1 ? C.chapters[idx + 1] : null;
    if (prev) {
      var bp = el("a", "btn btn-line", "→ " + fmt(prev.title));
      bp.href = "#/ch/" + prev.id; nav.appendChild(bp);
    } else nav.appendChild(el("span"));
    if (next) {
      var bn = el("a", "btn btn-solid", fmt(next.title) + " ←");
      bn.href = "#/ch/" + next.id; nav.appendChild(bn);
    } else {
      var be = el("a", "btn btn-solid", "الامتحان الشامل ←");
      be.href = "#/exam"; nav.appendChild(be);
    }
    main.appendChild(nav);
  }

  function pageCapsule() {
    var head = el("section", "ch-head");
    head.innerHTML = '<span class="kicker">مراجعة سريعة</span><h1>كبسولة الأرقام والقوانين</h1><div class="en">Constants &amp; Formulas</div><p>كل الأرقام والصيغ اللي بتتكرر في مسائل المنهج، مجموعة في مكان واحد.</p>';
    main.appendChild(head);

    var body = el("section", "ch-body");
    body.appendChild(el("h3", null, "الثوابت"));
    var g1 = el("div", "cap-grid");
    (C.capsule.constants || []).forEach(function (c) {
      g1.appendChild(el("div", "cap", "<b>" + fmt(c.n) + "</b><code>" + esc(c.v) + "</code>" + (c.note ? "<p style='margin:6px 0 0;font-size:13.5px;color:#4a5c57'>" + fmt(c.note) + "</p>" : "")));
    });
    body.appendChild(g1);

    body.appendChild(el("h3", null, "القوانين الأساسية"));
    var g2 = el("div", "cap-grid");
    (C.capsule.formulas || []).forEach(function (c) {
      g2.appendChild(el("div", "cap", "<b>" + fmt(c.n) + "</b><code>" + esc(c.v) + "</code>" + (c.note ? "<p style='margin:6px 0 0;font-size:13.5px;color:#4a5c57'>" + fmt(c.note) + "</p>" : "")));
    });
    body.appendChild(g2);

    if (C.capsule.extra) {
      body.appendChild(el("h3", null, "أرقام لازم تكون في دماغك"));
      body.appendChild(renderBlocks(C.capsule.extra));
    }
    main.appendChild(body);
  }

  function pageMistakes() {
    var head = el("section", "ch-head");
    head.innerHTML = '<span class="kicker">قبل الفاينل</span><h1>بنك الأخطاء</h1><div class="en">Common Mistakes</div><p>الأخطاء اللي بتتكرر في الامتحانات، وكل واحد منها بالفرق بين الغلط والصح.</p>';
    main.appendChild(head);
    var body = el("section", "ch-body");
    (C.mistakes || []).forEach(function (m) {
      var d = el("div", "mist");
      d.innerHTML =
        '<div class="bad"><span class="ic">✕</span><span>' + fmt(m.wrong) + "</span></div>" +
        '<div class="good"><span class="ic">✓</span><span>' + fmt(m.right) + "</span></div>" +
        '<div class="why">' + fmt(m.why) + "</div>";
      body.appendChild(d);
    });
    main.appendChild(body);
  }

  /* ---------- exam ---------- */
  var EXAM_KEY = "chem1-exam-answers";
  function loadAnswers() {
    try {
      var raw = window.localStorage.getItem(EXAM_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) { return {}; }
  }
  function saveAnswers(a) {
    try { window.localStorage.setItem(EXAM_KEY, JSON.stringify(a)); } catch (e) {}
  }
  var examState = { answers: loadAnswers(), submitted: false };

  function pageExam() {
    var shell = el("section", "exam-shell");

    var head = el("div");
    head.innerHTML = '<h1 style="font-size:clamp(22px,3.4vw,30px);margin-bottom:6px">الامتحان الشامل</h1>' +
      '<p style="color:#3d534f;margin:0 0 14px">' + EXAM.length + ' سؤال اختيار من متعدد على الفصول الخمسة. جاوب على اللي تعرفه وسيب الباقي، وفي الآخر اضغط «صحّح الامتحان» وتشوف نتيجتك وتحليل كل فصل.</p>';
    shell.appendChild(head);

    var bar = el("div", "exam-bar");
    var meta = el("div", "meta", "0 من " + EXAM.length);
    var prog = el("div", "progress");
    var fill = el("i");
    prog.appendChild(fill);
    var navToggle = el("button", "btn btn-line", "كل الأسئلة");
    navToggle.type = "button";
    navToggle.style.padding = "8px 14px";
    navToggle.style.fontSize = "14px";
    bar.appendChild(meta); bar.appendChild(prog); bar.appendChild(navToggle);
    shell.appendChild(bar);

    var nav = el("div", "navigator");
    EXAM.forEach(function (q, i) {
      var a = el("a", null, String(i + 1));
      a.href = "#q" + (i + 1);
      a.dataset.nav = String(i);
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        var t = document.getElementById("q" + (i + 1));
        if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      nav.appendChild(a);
    });
    shell.appendChild(nav);
    navToggle.addEventListener("click", function () {
      nav.style.display = nav.style.display === "none" ? "flex" : "none";
    });

    var list = el("div");
    shell.appendChild(list);

    function refresh() {
      var n = Object.keys(examState.answers).length;
      meta.textContent = n + " من " + EXAM.length;
      fill.style.width = (n / EXAM.length * 100) + "%";
      Array.prototype.forEach.call(nav.children, function (a, i) {
        if (examState.answers[i] != null) a.classList.add("ans"); else a.classList.remove("ans");
      });
    }

    EXAM.forEach(function (q, qi) {
      var item = el("div", "qitem");
      item.id = "q" + (qi + 1);
      item.appendChild(el("div", "qtxt", '<span class="qn">' + (qi + 1) + ".</span>" + fmt(q.q)));
      var box = el("div", "opts");
      q.o.forEach(function (text, oi) {
        var b = el("button", "opt");
        b.type = "button";
        b.innerHTML = '<span class="tag">' + AR_LETTER[oi] + "</span><span>" + fmt(text) + "</span>";
        if (examState.answers[qi] === oi) b.classList.add("sel");
        b.addEventListener("click", function () {
          if (examState.submitted) return;
          examState.answers[qi] = oi;
          saveAnswers(examState.answers);
          Array.prototype.forEach.call(box.children, function (c) { c.classList.remove("sel"); });
          b.classList.add("sel");
          refresh();
        });
        box.appendChild(b);
      });
      item.appendChild(box);
      list.appendChild(item);
    });

    var submitWrap = el("div", "quiz-foot");
    var note = el("div", "meta", "الإجابات محفوظة على الجهاز، تقدر ترجع تكمل بعدين.");
    var submit = el("button", "btn btn-solid", "صحّح الامتحان");
    submit.type = "button";
    submitWrap.appendChild(note);
    submitWrap.appendChild(submit);
    shell.appendChild(submitWrap);
    main.appendChild(shell);
    refresh();

    submit.addEventListener("click", function () {
      var unanswered = EXAM.length - Object.keys(examState.answers).length;
      if (unanswered > 0 && !examState.warned) {
        examState.warned = true;
        note.textContent = "فاضل " + unanswered + " سؤال من غير إجابة. اضغط «صحّح الامتحان» تاني لو عايز تسلّم كده.";
        note.style.color = "#b0392f";
        var firstEmpty = 0;
        while (examState.answers[firstEmpty] != null) firstEmpty++;
        var target = document.getElementById("q" + (firstEmpty + 1));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      examState.submitted = true;
      showResult();
    });
  }

  function showResult() {
    var total = EXAM.length, score = 0;
    var perCh = {};
    EXAM.forEach(function (q, i) {
      var ok = examState.answers[i] === q.a;
      if (ok) score++;
      var k = q.ch || "other";
      perCh[k] = perCh[k] || { n: 0, ok: 0 };
      perCh[k].n++; if (ok) perCh[k].ok++;
    });
    var pct = Math.round(score / total * 100);

    main.innerHTML = "";
    var shell = el("section", "exam-shell");
    var res = el("div", "result");
    var circ = 2 * Math.PI * 72;
    var dash = circ * (pct / 100);
    var color = pct >= 80 ? "#2f7d4f" : pct >= 60 ? "#c08a2e" : "#b0392f";
    res.innerHTML =
      '<div class="ring"><svg width="170" height="170" viewBox="0 0 170 170">' +
      '<circle cx="85" cy="85" r="72" fill="none" stroke="#eceae1" stroke-width="14"/>' +
      '<circle cx="85" cy="85" r="72" fill="none" stroke="' + color + '" stroke-width="14" stroke-linecap="round" stroke-dasharray="' + dash + " " + (circ - dash) + '"/>' +
      "</svg>" +
      '<div class="val">' + pct + '%<small>' + score + " من " + total + "</small></div></div>" +
      "<h3>" + (pct >= 80 ? "ممتاز، جاهز للفاينل" : pct >= 60 ? "كويس، محتاج مراجعة كام نقطة" : "محتاج تعيد المراجعة من الفصول") + "</h3>" +
      "<p>جاوبت صح على " + score + " سؤال من " + total + ".</p>";
    shell.appendChild(res);

    var bd = el("div", "breakdown");
    C.chapters.forEach(function (ch) {
      var s = perCh[ch.id]; if (!s) return;
      bd.appendChild(el("div", "bd", "<b>" + fmt(ch.title) + "</b><span>" + s.ok + " صح من " + s.n + "</span>"));
    });
    shell.appendChild(bd);

    var wrongs = EXAM.map(function (q, i) { return { q: q, i: i }; })
      .filter(function (o) { return examState.answers[o.i] !== o.q.a; });

    if (wrongs.length) {
      shell.appendChild(el("h3", null, "الأسئلة اللي محتاجة مراجعة (" + wrongs.length + ")"));
      wrongs.forEach(function (o) {
        var item = el("div", "qitem");
        item.innerHTML = '<div class="qtxt"><span class="qn">' + (o.i + 1) + ".</span>" + fmt(o.q.q) + "</div>" +
          '<div class="exp show bad" style="margin-bottom:6px"><b>إجابتك:</b> ' +
          (examState.answers[o.i] == null ? "مفيش إجابة" : AR_LETTER[examState.answers[o.i]] + " — " + fmt(o.q.o[examState.answers[o.i]])) + "</div>" +
          '<div class="exp show"><b>الإجابة الصحيحة:</b> ' + AR_LETTER[o.q.a] + " — " + fmt(o.q.o[o.q.a]) + "<br>" + fmt(o.q.e || "") + "</div>";
        shell.appendChild(item);
      });
    } else {
      shell.appendChild(el("p", null, "كل الإجابات صح. تمام."));
    }

    var again = el("div", "quiz-foot");
    var b1 = el("button", "btn btn-solid", "أعد الامتحان");
    b1.type = "button";
    b1.addEventListener("click", function () {
      examState = { answers: {}, submitted: false };
      saveAnswers({});
      location.hash = "#/exam";
      route();
    });
    var b2 = el("a", "btn btn-line", "ارجع للفصول");
    b2.href = "#/";
    again.appendChild(b1); again.appendChild(b2);
    shell.appendChild(again);
    main.appendChild(shell);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------- router ---------- */
  function setNav(name) {
    Array.prototype.forEach.call(document.querySelectorAll(".mainnav a"), function (a) {
      a.classList.toggle("on", a.dataset.nav === name);
    });
  }
  function route() {
    var h = location.hash.replace(/^#/, "") || "/";
    main.innerHTML = "";
    var parts = h.split("/").filter(Boolean);
    if (parts.length === 0) { pageHome(); setNav("home"); }
    else if (parts[0] === "ch" && parts[1]) { pageChapter(parts[1]); setNav(parts[1]); }
    else if (parts[0] === "capsule") { pageCapsule(); setNav("capsule"); }
    else if (parts[0] === "mistakes") { pageMistakes(); setNav("mistakes"); }
    else if (parts[0] === "exam") { pageExam(); setNav("exam"); }
    else if (/^q\d+$/.test(parts[0])) {
      pageExam(); setNav("exam");
      var jump = document.getElementById(parts[0]);
      if (jump) jump.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    else { pageHome(); setNav("home"); }
    document.getElementById("mainnav").classList.remove("open");
    document.getElementById("menuBtn").setAttribute("aria-expanded", "false");
    if (!h.startsWith("/exam") && !/^q\d+$/.test(h)) window.scrollTo({ top: 0 });
    document.title = (C.meta && C.meta.title ? C.meta.title + " — " : "") +
      (parts[0] === "ch" ? (function () {
        var t = ""; C.chapters.forEach(function (c) { if (c.id === parts[1]) t = c.title; }); return t;
      })() : parts[0] === "exam" ? "الامتحان الشامل" : parts[0] === "capsule" ? "كبسولة الأرقام" : parts[0] === "mistakes" ? "بنك الأخطاء" : "الرئيسية");
  }

  document.getElementById("menuBtn").addEventListener("click", function () {
    var nav = document.getElementById("mainnav");
    var open = nav.classList.toggle("open");
    this.setAttribute("aria-expanded", open ? "true" : "false");
  });
  window.addEventListener("hashchange", route);
  route();
})();
