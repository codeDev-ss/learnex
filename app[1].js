// ------------------------------------------------------------
// app.js  -  the "engine" of Learnex.io
// 1. helpers and saved progress
// 2. one function per PAGE (home, subjects, topic, quiz, ...)
// 3. a tiny router: the web address (#/...) decides which page shows
// ------------------------------------------------------------
(function () {
  'use strict';

  const SUBJECTS = window.SUBJECTS;
  const TOPICS = window.TOPICS;
  const app = document.getElementById('app');

  const LEVELS = [
    { name: 'Beginner', hours: 20, icon: '🌱' },
    { name: 'Foundations', hours: 40, icon: '🧱' },
    { name: 'Intermediate', hours: 60, icon: '🚀' },
    { name: 'Advanced', hours: 80, icon: '🏆' }
  ];
  // words added to the video search so results match the stage
  const SUFFIX = ['for beginners', 'explained step by step', 'worked examples and problems', 'advanced lecture'];

  // words people type -> the topic they most likely mean
  const ALIASES = {
    calculus: 'calc1', derivative: 'calc1', derivatives: 'calc1', integral: 'calc2', integrals: 'calc2',
    'advanced calculus': 'advcalc', 'multivariable calculus': 'advcalc', 'vector calculus': 'advcalc',
    coding: 'python', programming: 'python', javascript: 'web', html: 'web', css: 'web', 'web development': 'web',
    'data structures': 'dsa', algorithms: 'dsa', 'machine learning': 'ml', ai: 'ml', 'artificial intelligence': 'ml',
    statistics: 'stats', probability: 'stats', physics: 'mechanics', electricity: 'em', magnetism: 'em',
    optics: 'waves', sound: 'waves', quantum: 'modern', relativity: 'modern', chemistry: 'general',
    biology: 'cell', dna: 'genetics', anatomy: 'physio', evolution: 'eco', ecology: 'eco', biochemistry: 'molbio',
    database: 'sql', databases: 'sql', github: 'git', linux: 'os', networking: 'networks', trigonometry: 'trig'
  };

  /* ---------------- helpers ---------------- */
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const enc = encodeURIComponent;
  const yt = (query) => 'https://www.youtube.com/results?search_query=' + enc(query);
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  const vars = (s) => '--c1:' + s.c1 + ';--c2:' + s.c2;
  const byId = (id) => TOPICS.find((t) => t.id === id);
  const visibleSubjects = () => Object.keys(SUBJECTS).filter((k) => !SUBJECTS[k].hidden);

  /* ---------------- saved progress (in the browser) ---------------- */
  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage blocked: app still works */ }
    }
  };
  let progress = store.get('lx-progress', {});
  let scores = store.get('lx-scores', {});
  let hours = Number(store.get('lx-hours', 5)) || 5;

  function conceptIds(t) {
    const ids = [];
    t.L.forEach((lv, li) => lv.forEach((c, ci) => ids.push(t.id + ':' + li + ':' + ci)));
    return ids;
  }
  function topicPct(t) {
    const ids = conceptIds(t);
    return ids.length ? Math.round((ids.filter((i) => progress[i]).length / ids.length) * 100) : 0;
  }
  function stagePct(t, li) {
    const n = t.L[li].length;
    let done = 0;
    for (let ci = 0; ci < n; ci++) if (progress[t.id + ':' + li + ':' + ci]) done++;
    return Math.round((done / n) * 100);
  }

  /* ---------------- custom topics (anything not in the catalog) ---------------- */
  function makeCustom(name) {
    const n = name;
    return {
      id: 'custom-' + slug(name), s: 'custom', t: name, i: '🎓', custom: true,
      d: 'A personal learning path for ' + name + '.',
      L: [
        ['What is ' + n + '? Key terms and the big picture', 'Why ' + n + ' matters: real-world uses', 'Set up your tools and study routine'],
        ['The core concepts of ' + n, 'Follow one structured beginner course', 'Practise with simple exercises every day'],
        ['Common mistakes and best practices in ' + n, 'Solve harder, real-world problems', 'Study how experts approach ' + n],
        ['Choose a specialisation within ' + n, 'Read advanced books or research papers', 'Teach ' + n + ' or build a capstone project']
      ]
    };
  }

  /* ---------------- reusable pieces ---------------- */
  function topicCard(t) {
    const s = SUBJECTS[t.s];
    const p = topicPct(t);
    const sc = scores[t.id];
    return '<a class="card hover topic-card" style="' + vars(s) + '" href="#/topic/' + t.id + '">' +
      '<div class="tc-top"><span class="tc-icon">' + t.i + '</span><span class="tag">' + esc(s.name) + '</span></div>' +
      '<h3>' + esc(t.t) + '</h3><p class="muted">' + esc(t.d) + '</p>' +
      '<div class="bar"><i style="width:' + p + '%"></i></div>' +
      '<div class="tc-foot"><span>' + p + '% complete</span>' +
      (sc ? '<span class="chip-s">🏅 Best ' + sc.best + '/' + sc.total + '</span>' : '<span>Path · quiz · project</span>') +
      '</div></a>';
  }
  function subjectCard(id) {
    const s = SUBJECTS[id];
    const n = TOPICS.filter((t) => t.s === id).length;
    return '<a class="card hover subject-card" style="' + vars(s) + '" href="#/subject/' + id + '">' +
      '<div class="sc-icon">' + s.icon + '</div><h3>' + esc(s.name) + '</h3>' +
      '<p class="muted">' + esc(s.blurb) + '</p><span class="sc-count">' + n + ' topics →</span></a>';
  }
  const crumbs = (html) => '<div class="crumbs">' + html + '</div>';

  /* ================== PAGE: HOME ================== */
  function viewHome() {
    const popular = ['algebra', 'calc1', 'python', 'dsa', 'mechanics', 'organic', 'genetics', 'ml'].map(byId).filter(Boolean);
    const nQuiz = TOPICS.reduce((n, t) => n + (t.Q ? t.Q.length : 0), 0);
    const nEx = TOPICS.reduce((n, t) => n + (t.E ? t.E.length : 0), 0);
    return '<section class="hero"><div class="hero-inner">' +
      '<span class="pill">✨ Free · No sign-up · Works on any device</span>' +
      '<h1>Master anything,<br /><span class="grad-text">one step at a time.</span></h1>' +
      '<p class="lead">Pick a topic and get a complete path from beginner to advanced: targeted videos, quizzes, practice exercises and hands-on projects.</p>' +
      '<form id="search" class="searchbar" autocomplete="off">' +
      '<input list="topiclist" type="text" placeholder="Try: Advanced Calculus, Python, Organic Chemistry, Guitar..." aria-label="What do you want to learn?" required />' +
      '<datalist id="topiclist">' + TOPICS.map((t) => '<option value="' + esc(t.t) + '"></option>').join('') + '</datalist>' +
      '<button class="btn btn-primary" type="submit">Generate my path →</button></form>' +
      '<div class="chips"><span class="label">Popular:</span>' +
      popular.map((t) => '<a class="chip" href="#/topic/' + t.id + '">' + t.i + ' ' + esc(t.t.replace(/ \(.*\)/, '')) + '</a>').join('') +
      '</div></div></section>' +

      '<div class="container">' +
      '<h2 class="section-title">Explore subjects</h2>' +
      '<div class="grid">' + visibleSubjects().map(subjectCard).join('') + '</div>' +

      '<h2 class="section-title">Everything you need to actually learn</h2>' +
      '<div class="features">' +
      '<div class="card feature"><div class="f-icon">🗺️</div><h3>Step-by-step paths</h3><p class="muted">Four stages, from your very first concept to advanced mastery, with a study-time estimate that fits your week.</p></div>' +
      '<div class="card feature"><div class="f-icon">🎬</div><h3>Targeted videos</h3><p class="muted">Every concept links to a search for the exact lesson, plus the best channels for that subject.</p></div>' +
      '<div class="card feature"><div class="f-icon">📝</div><h3>Quizzes &amp; exercises</h3><p class="muted">Test yourself with instant feedback, then work through practice problems with hints and full answers.</p></div>' +
      '<div class="card feature"><div class="f-icon">🛠️</div><h3>Hands-on projects</h3><p class="muted">Build real things with starter code, step-by-step tasks and ideas to take it further. Put them on GitHub.</p></div>' +
      '</div>' +

      '<div class="stats">' +
      '<div class="stat"><b>' + TOPICS.length + '</b>in-depth topics</div>' +
      '<div class="stat"><b>' + visibleSubjects().length + '</b>core subjects</div>' +
      '<div class="stat"><b>' + nQuiz + '</b>quiz questions</div>' +
      '<div class="stat"><b>' + nEx + '</b>practice exercises</div>' +
      '<div class="stat"><b>' + TOPICS.length + '</b>hands-on projects</div>' +
      '</div></div>';
  }
  function bindHome() {
    const form = document.getElementById('search');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = form.querySelector('input').value.trim();
      if (!v) return;
      const n = v.toLowerCase();
      const hit = TOPICS.find((t) => t.t.toLowerCase() === n) || byId(ALIASES[n]) || byId(slug(v)) ||
        TOPICS.find((t) => t.t.toLowerCase().includes(n) || n.includes(t.t.toLowerCase().replace(/ \(.*\)/, '')));
      location.hash = hit ? '#/topic/' + hit.id : '#/custom/' + enc(v);
    });
  }

  /* ================== PAGE: ALL SUBJECTS ================== */
  function viewSubjects() {
    return crumbs('<a href="#/">Home</a> › <span>Subjects</span>') +
      '<div class="container"><h1 class="section-title" style="margin-top:1.5rem">All subjects and topics</h1>' +
      visibleSubjects().map((id) => {
        const s = SUBJECTS[id];
        return '<h2 class="section-title" style="font-size:1.3rem">' + s.icon + ' <a href="#/subject/' + id + '" style="text-decoration:none">' + esc(s.name) + '</a></h2>' +
          '<div class="grid">' + TOPICS.filter((t) => t.s === id).map(topicCard).join('') + '</div>';
      }).join('') + '</div>';
  }

  /* ================== PAGE: ONE SUBJECT ================== */
  function viewSubject(id) {
    const s = SUBJECTS[id];
    const list = TOPICS.filter((t) => t.s === id);
    return crumbs('<a href="#/">Home</a> › <a href="#/subjects">Subjects</a> › <span>' + esc(s.name) + '</span>') +
      '<div class="container"><div class="banner" style="' + vars(s) + '"><div class="big-icon">' + s.icon + '</div>' +
      '<h1>' + esc(s.name) + '</h1><p>' + esc(s.blurb) + '</p>' +
      '<div class="meta"><span>' + list.length + ' topics</span><span>Quizzes</span><span>Exercises</span><span>Projects</span></div></div>' +
      '<h2 class="section-title">Choose a topic</h2><div class="grid">' + list.map(topicCard).join('') + '</div></div>';
  }

  /* ================== PAGE: A LEARNING PATH ================== */
  function stageHtml(t, li) {
    const s = SUBJECTS[t.s];
    const lv = LEVELS[li];
    const items = t.L[li];
    const weeks = Math.ceil(lv.hours / hours);
    const rows = items.map((c, ci) => {
      const id = t.id + ':' + li + ':' + ci;
      return '<li class="concept-row"><label class="concept"><input type="checkbox" data-id="' + esc(id) + '" ' + (progress[id] ? 'checked' : '') + ' /><span>' + esc(c) + '</span></label>' +
        '<a class="vid" target="_blank" rel="noopener" href="' + yt(c + ' ' + t.t + ' ' + SUFFIX[li]) + '">▶ Watch</a></li>';
    }).join('');
    const chans = s.channels.map((ch) => '<a class="chip" target="_blank" rel="noopener" href="' + yt(ch + ' ' + items[0] + ' ' + t.t) + '">▶ ' + esc(ch) + '</a>').join('');
    const extra = !t.custom && li === 3 && t.P
      ? '<a class="btn btn-proj btn-sm" href="#/topic/' + t.id + '/project">🛠 Start the capstone project</a>' : '';
    const test = !t.custom && t.Q
      ? '<a class="btn btn-quiz btn-sm" href="#/topic/' + t.id + '/quiz">📝 Test yourself</a>' : '';
    return '<div class="card stage" style="' + vars(s) + '">' +
      '<div class="stage-head"><div class="stage-badge">' + lv.icon + '</div><div><h3>Stage ' + (li + 1) + ': ' + lv.name + '</h3>' +
      '<div class="muted" style="font-size:.88rem">About ' + weeks + ' week' + (weeks > 1 ? 's' : '') + ' at ' + hours + ' hours a week · ' + items.length + ' topics</div></div>' +
      '<div class="stage-pct" id="sp-' + li + '">' + stagePct(t, li) + '%</div></div>' +
      '<div class="bar"><i id="sb-' + li + '" style="width:' + stagePct(t, li) + '%"></i></div>' +
      '<ul class="concepts">' + rows + '</ul>' +
      '<div class="subhead">Best channels for this stage</div><div class="chips" style="justify-content:flex-start;margin:0">' + chans + '</div>' +
      '<div class="milestone">🏁 <strong>Milestone:</strong> explain “' + esc(items[0]) + '” in your own words and complete a mini-challenge on “' + esc(items[items.length - 1]) + '”.</div>' +
      ((test || extra) ? '<div class="btn-row" style="margin-bottom:0">' + test + extra + '</div>' : '') +
      '</div>';
  }

  function viewTopic(t) {
    const s = SUBJECTS[t.s];
    const total = LEVELS.reduce((n, l) => n + Math.ceil(l.hours / hours), 0);
    const nConcepts = t.L.reduce((n, l) => n + l.length, 0);
    const p = topicPct(t);
    const base = '#/topic/' + t.id;
    const bc = t.custom
      ? crumbs('<a href="#/">Home</a> › <span>Custom path</span>')
      : crumbs('<a href="#/">Home</a> › <a href="#/subject/' + t.s + '">' + esc(s.name) + '</a> › <span>' + esc(t.t) + '</span>');
    const actions = t.custom ? '' :
      '<a class="btn btn-quiz" href="' + base + '/quiz">📝 Take the quiz</a>' +
      '<a class="btn btn-ex" href="' + base + '/exercises">✏️ Practice exercises</a>' +
      '<a class="btn btn-proj" href="' + base + '/project">🛠 Hands-on project</a>';
    const paceOpts = [2, 3, 5, 8, 10, 15, 20].map((h) => '<option value="' + h + '"' + (h === hours ? ' selected' : '') + '>' + h + ' hours / week</option>').join('');
    const sites = s.sites.map((x) => '<a class="chip" target="_blank" rel="noopener" href="' + esc(x[1].replace('{q}', enc(t.t))) + '">📚 ' + esc(x[0]) + '</a>').join('');
    return bc + '<div class="container"><div class="banner" style="' + vars(s) + '">' +
      '<div class="big-icon">' + t.i + '</div><h1>' + esc(t.t) + '</h1><p>' + esc(t.d) + '</p>' +
      '<div class="meta"><span>4 stages</span><span>' + nConcepts + ' concepts</span><span>≈ ' + total + ' weeks at ' + hours + ' h/week</span></div>' +
      '<div class="overall"><div class="bar"><i id="ob" style="width:' + p + '%"></i></div><small id="op">' + p + '% complete</small></div></div>' +
      '<div class="btn-row">' + actions +
      '<button class="btn btn-ghost" id="dl" type="button">⬇ Download plan (.md)</button></div>' +
      '<div class="toolbar"><div class="muted">Tick each concept as you learn it. Progress saves on this device.</div>' +
      '<label class="muted">Study pace: <select id="pace">' + paceOpts + '</select></label></div>' +
      '<div class="stages">' + [0, 1, 2, 3].map((li) => stageHtml(t, li)).join('') + '</div>' +
      '<h2 class="section-title">Free resources for ' + esc(t.t) + '</h2><div class="chips" style="justify-content:flex-start">' + sites + '</div>' +
      (t.custom ? '<div class="card" style="margin-top:1.5rem"><h3>Want quizzes and projects too?</h3><p class="muted">Quizzes, exercises and hands-on projects are included for the topics in our catalog.</p><a class="btn btn-primary btn-sm" href="#/subjects">Browse all subjects →</a></div>' : '') +
      '</div>';
  }

  function refreshProgress(t) {
    const p = topicPct(t);
    const ob = document.getElementById('ob'); if (ob) ob.style.width = p + '%';
    const op = document.getElementById('op'); if (op) op.textContent = p + '% complete';
    for (let li = 0; li < 4; li++) {
      const b = document.getElementById('sb-' + li); const x = document.getElementById('sp-' + li);
      if (b) b.style.width = stagePct(t, li) + '%';
      if (x) x.textContent = stagePct(t, li) + '%';
    }
  }

  function toMarkdown(t) {
    const s = SUBJECTS[t.s];
    let md = '# Learning path: ' + t.t + '\n\n' + t.d + '\n\n';
    t.L.forEach((items, li) => {
      md += '## Stage ' + (li + 1) + ': ' + LEVELS[li].name + '\n\n' +
        items.map((c) => '- [ ] ' + c + ' ([video](' + yt(c + ' ' + t.t + ' ' + SUFFIX[li]) + '))').join('\n') + '\n\n';
    });
    md += '## Free resources\n\n' + s.sites.map((x) => '- [' + x[0] + '](' + x[1].replace('{q}', enc(t.t)) + ')').join('\n') + '\n';
    if (t.P) {
      md += '\n## Project: ' + t.P.t + '\n\n' + t.P.d + '\n\n' + t.P.steps.map((x, i) => (i + 1) + '. ' + x).join('\n') + '\n';
    }
    return md;
  }

  function bindChecks(t) {
    document.querySelectorAll('input[data-id]').forEach((box) => {
      box.addEventListener('change', () => {
        progress[box.dataset.id] = box.checked;
        store.set('lx-progress', progress);
        refreshProgress(t);
      });
    });
  }

  function bindTopic(t) {
    bindChecks(t);
    document.getElementById('pace').addEventListener('change', (e) => {
      hours = Number(e.target.value) || 5;
      store.set('lx-hours', hours);
      route(true);
    });
    document.getElementById('dl').addEventListener('click', () => {
      const blob = new Blob([toMarkdown(t)], { type: 'text/markdown' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = slug(t.t) + '-learning-path.md';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
  }

  /* ================== PAGE: QUIZ ================== */
  function subNav(t, here) {
    const base = '#/topic/' + t.id;
    const link = (key, label, cls) => key === here ? '' : '<a class="btn ' + cls + ' btn-sm" href="' + base + (key ? '/' + key : '') + '">' + label + '</a>';
    return '<div class="btn-row">' + link('', '← Learning path', 'btn-ghost') + link('quiz', '📝 Quiz', 'btn-quiz') +
      link('exercises', '✏️ Exercises', 'btn-ex') + link('project', '🛠 Project', 'btn-proj') + '</div>';
  }
  function topicHeader(t, title, sub) {
    const s = SUBJECTS[t.s];
    return crumbs('<a href="#/">Home</a> › <a href="#/subject/' + t.s + '">' + esc(s.name) + '</a> › <a href="#/topic/' + t.id + '">' + esc(t.t) + '</a> › <span>' + title + '</span>') +
      '<div class="narrow"><div class="banner" style="' + vars(s) + ';margin-top:1rem"><div class="big-icon">' + t.i + '</div><h1>' + title + '</h1><p>' + esc(sub) + '</p></div>' + subNav(t, title.indexOf('Quiz') > -1 ? 'quiz' : title.indexOf('Exercises') > -1 ? 'exercises' : 'project');
  }

  function viewQuiz(t) {
    return topicHeader(t, 'Quiz: ' + t.t, t.Q.length + ' questions with instant feedback. Your best score is saved.') +
      '<div id="quiz" class="card quiz" style="' + vars(SUBJECTS[t.s]) + '"></div></div>';
  }
  function bindQuiz(t) {
    const box = document.getElementById('quiz');
    const Q = t.Q;
    let i = 0, score = 0, locked = false;

    function ask() {
      locked = false;
      const q = Q[i];
      box.innerHTML =
        '<div class="quiz-top"><span>Question ' + (i + 1) + ' of ' + Q.length + '</span><span>Score: ' + score + '</span></div>' +
        '<div class="bar"><i style="width:' + (i / Q.length) * 100 + '%"></i></div>' +
        '<h2 class="q-text">' + esc(q[0]) + '</h2>' +
        '<div class="opts">' + q[1].map((o, k) => '<button class="opt" data-k="' + k + '"><b>' + 'ABCD'[k] + '</b><span>' + esc(o) + '</span></button>').join('') + '</div>' +
        '<div id="fb"></div>';
      box.querySelectorAll('.opt').forEach((b) => b.addEventListener('click', () => pick(Number(b.dataset.k))));
    }
    function pick(k) {
      if (locked) return;
      locked = true;
      const q = Q[i];
      box.querySelectorAll('.opt').forEach((b, idx) => {
        b.disabled = true;
        if (idx === q[2]) b.classList.add('correct'); else if (idx === k) b.classList.add('wrong');
      });
      if (k === q[2]) score++;
      const last = i === Q.length - 1;
      document.getElementById('fb').innerHTML =
        '<div class="feedback ' + (k === q[2] ? 'good' : 'bad') + '"><strong>' + (k === q[2] ? '✅ Correct!' : '❌ Not quite.') + '</strong> ' + esc(q[3]) + '</div>' +
        '<button class="btn btn-primary" id="next" type="button">' + (last ? 'See my result' : 'Next question →') + '</button>';
      document.getElementById('next').addEventListener('click', () => { if (last) finish(); else { i++; ask(); } });
    }
    function finish() {
      const pct = Math.round((score / Q.length) * 100);
      const prev = scores[t.id];
      if (!prev || score > prev.best) { scores[t.id] = { best: score, total: Q.length }; store.set('lx-scores', scores); }
      const msg = pct === 100 ? 'Perfect score! 🎉' : pct >= 75 ? 'Great job! 👏' : pct >= 50 ? 'Good start. Review the tricky ones.' : 'Keep going. Revisit the path and try again.';
      box.innerHTML = '<div class="result"><div class="score">' + score + ' / ' + Q.length + '</div><h2>' + msg + '</h2>' +
        '<p class="muted">Best score: ' + scores[t.id].best + ' / ' + scores[t.id].total + '</p>' +
        '<div class="btn-row"><button class="btn btn-quiz" id="retry" type="button">🔁 Try again</button>' +
        '<a class="btn btn-ex" href="#/topic/' + t.id + '/exercises">✏️ Practice exercises</a>' +
        '<a class="btn btn-ghost" href="#/topic/' + t.id + '">← Back to the path</a></div></div>';
      document.getElementById('retry').addEventListener('click', () => { i = 0; score = 0; ask(); });
    }
    ask();
  }

  /* ================== PAGE: EXERCISES ================== */
  function viewExercises(t) {
    const cards = t.E.map((e, n) =>
      '<div class="card ex"><h3><span class="ex-num">' + (n + 1) + '</span><span>' + esc(e[0]) + '</span></h3>' +
      '<details><summary>💡 Show hint</summary><div class="muted">' + esc(e[1]) + '</div></details>' +
      '<details><summary>✅ Show answer</summary>' + (e[3] ? '<pre><code>' + esc(e[2]) + '</code></pre>' : '<div>' + esc(e[2]) + '</div>') + '</details></div>'
    ).join('');
    return topicHeader(t, 'Exercises: ' + t.t, 'Try each problem on paper or in code first. Use the hint only if you are stuck.') + cards +
      '<div class="btn-row" style="margin-top:1.5rem"><a class="btn btn-quiz" href="#/topic/' + t.id + '/quiz">📝 Take the quiz</a><a class="btn btn-proj" href="#/topic/' + t.id + '/project">🛠 Hands-on project</a></div></div>';
  }

  /* ================== PAGE: PROJECT ================== */
  function viewProject(t) {
    const P = t.P;
    const steps = P.steps.map((x, i) => {
      const id = t.id + ':p:' + i;
      return '<li><label class="concept"><input type="checkbox" data-id="' + esc(id) + '" ' + (progress[id] ? 'checked' : '') + ' /><span>' + esc(x) + '</span></label></li>';
    }).join('');
    let code = '';
    if (P.code) {
      code = '<h2 class="section-title" style="font-size:1.3rem">Starter code</h2>' +
        '<div class="codebox"><button class="btn btn-ghost btn-sm copy" type="button" data-copy="code-main">📋 Copy</button><pre id="code-main"><code>' + esc(P.code) + '</code></pre></div>';
    }
    let run = '';
    const playSrc = P.lang === 'js' ? P.code : t.play;
    if (playSrc) {
      run = '<h2 class="section-title" style="font-size:1.3rem">▶ Try JavaScript right here</h2>' +
        '<p class="muted">Edit the code and press Run. Output from <code>console.log</code> appears below.</p>' +
        '<textarea id="pg-code" class="editor" spellcheck="false">' + esc(playSrc) + '</textarea>' +
        '<div class="btn-row" style="margin:.75rem 0 0"><button class="btn btn-proj" id="runBtn" type="button">▶ Run code</button></div>' +
        '<pre id="pg-out" class="output">Press “Run code” to see the output.</pre>';
    } else if (P.lang === 'python') {
      run = '<div class="card" style="margin-top:1rem"><strong>No Python installed yet?</strong> <span class="muted">Run the code free in your browser:</span> ' +
        '<div class="chips" style="justify-content:flex-start;margin-top:.6rem">' +
        '<a class="chip" target="_blank" rel="noopener" href="https://www.programiz.com/python-programming/online-compiler/">▶ Programiz online Python</a>' +
        '<a class="chip" target="_blank" rel="noopener" href="https://colab.research.google.com/">▶ Google Colab</a>' +
        '<a class="chip" target="_blank" rel="noopener" href="https://www.python.org/downloads/">⬇ Install Python</a></div></div>';
    }
    const more = P.more && P.more.length ? '<h2 class="section-title" style="font-size:1.3rem">Stretch goals</h2><ul class="list-plain">' + P.more.map((m) => '<li>' + esc(m) + '</li>').join('') + '</ul>' : '';
    return topicHeader(t, 'Project: ' + P.t, P.d) +
      '<h2 class="section-title" style="font-size:1.3rem">Your tasks</h2><ol class="steps">' + steps + '</ol>' +
      code + run + more +
      '<div class="card" style="margin-top:1.5rem"><h3>📤 Put it on GitHub</h3><p class="muted" style="margin:0">Save your finished project in your GitHub repository with a short README explaining what it does. Finished projects are the best proof of skill.</p></div>' +
      '<div class="btn-row" style="margin-top:1.5rem"><a class="btn btn-quiz" href="#/topic/' + t.id + '/quiz">📝 Take the quiz</a><a class="btn btn-ghost" href="#/topic/' + t.id + '">← Back to the path</a></div></div>';
  }
  function bindProject(t) {
    bindChecks(t);
    document.querySelectorAll('.copy').forEach((btn) => {
      btn.addEventListener('click', () => {
        const text = document.getElementById(btn.dataset.copy).textContent;
        const done = () => { btn.textContent = '✅ Copied!'; setTimeout(() => { btn.textContent = '📋 Copy'; }, 1600); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, done); else done();
      });
    });
    const run = document.getElementById('runBtn');
    if (run) {
      run.addEventListener('click', () => {
        const out = document.getElementById('pg-out');
        const logs = [];
        const fmt = (a) => { if (typeof a === 'object' && a !== null) { try { return JSON.stringify(a); } catch (e) { return String(a); } } return String(a); };
        const fake = {
          log: (...a) => logs.push(a.map(fmt).join(' ')),
          warn: (...a) => logs.push('Warning: ' + a.map(fmt).join(' ')),
          error: (...a) => logs.push('Error: ' + a.map(fmt).join(' '))
        };
        try { new Function('console', document.getElementById('pg-code').value)(fake); } catch (e) { logs.push('⚠ ' + e.message); }
        out.textContent = logs.length ? logs.join('\n') : '(no output. Use console.log to print something.)';
      });
    }
  }

  /* ================== PAGE: MY PROGRESS ================== */
  function viewProgress() {
    const active = TOPICS.filter((t) => topicPct(t) > 0 || scores[t.id]);
    const body = active.length
      ? '<div class="grid">' + active.map(topicCard).join('') + '</div><div class="btn-row" style="margin-top:2rem"><button class="btn btn-ghost btn-sm" id="reset" type="button">🗑 Reset all progress</button></div>'
      : '<div class="card empty"><div style="font-size:3rem">🌱</div><h3>Nothing here yet</h3><p class="muted">Open a topic and tick off your first concept. It will show up here.</p><a class="btn btn-primary" href="#/subjects">Browse subjects →</a></div>';
    return crumbs('<a href="#/">Home</a> › <span>My progress</span>') + '<div class="container"><h1 class="section-title" style="margin-top:1.5rem">📈 My progress</h1>' + body + '</div>';
  }
  function bindProgress() {
    const r = document.getElementById('reset');
    if (r) r.addEventListener('click', () => {
      if (confirm('Erase all saved progress and quiz scores on this device?')) {
        progress = {}; scores = {};
        store.set('lx-progress', progress); store.set('lx-scores', scores);
        route();
      }
    });
  }

  function viewNotFound() {
    return '<div class="container"><div class="card empty" style="margin-top:3rem"><div style="font-size:3rem">🧭</div><h2>Page not found</h2><p class="muted">That page does not exist.</p><a class="btn btn-primary" href="#/">Go home</a></div></div>';
  }

  /* ================== ROUTER ================== */
  function route(keepScroll) {
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map((p) => { try { return decodeURIComponent(p); } catch (e) { return p; } });
    const a = parts[0], b = parts[1], c = parts[2];
    let html = '', after = null, nav = 'home';

    if (!a) { html = viewHome(); after = bindHome; }
    else if (a === 'subjects') { html = viewSubjects(); nav = 'subjects'; }
    else if (a === 'subject' && SUBJECTS[b] && !SUBJECTS[b].hidden) { html = viewSubject(b); nav = 'subjects'; }
    else if (a === 'progress') { html = viewProgress(); after = bindProgress; nav = 'progress'; }
    else if (a === 'custom' && b) { const t = makeCustom(b); html = viewTopic(t); after = () => bindTopic(t); nav = 'subjects'; }
    else if (a === 'topic' && byId(b)) {
      const t = byId(b); nav = 'subjects';
      if (!c) { html = viewTopic(t); after = () => bindTopic(t); }
      else if (c === 'quiz' && t.Q) { html = viewQuiz(t); after = () => bindQuiz(t); }
      else if (c === 'exercises' && t.E) { html = viewExercises(t); }
      else if (c === 'project' && t.P) { html = viewProject(t); after = () => bindProject(t); }
      else html = viewNotFound();
    }
    else html = viewNotFound();

    const y = window.scrollY;
    app.innerHTML = '<div class="page">' + html + '</div>';
    if (keepScroll === true) window.scrollTo(0, y); else window.scrollTo(0, 0);
    if (after) after();
    document.querySelectorAll('[data-nav]').forEach((el) => el.classList.toggle('active', el.dataset.nav === nav));
    document.title = (a ? 'Learnex.io | ' + (byId(b) ? byId(b).t : (SUBJECTS[b] ? SUBJECTS[b].name : (a === 'custom' && b ? b : a))) : 'Learnex.io | Your personal learning path generator');
  }

  /* ================== THEME + START ================== */
  function applyTheme(th) {
    document.documentElement.setAttribute('data-theme', th);
    store.set('lx-theme', th);
    const btn = document.getElementById('theme');
    if (btn) btn.textContent = th === 'dark' ? '☀️' : '🌙';
  }
  applyTheme(store.get('lx-theme', 'dark'));
  document.getElementById('theme').addEventListener('click', () => {
    applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });

  window.addEventListener('hashchange', () => route());
  route();
})();
