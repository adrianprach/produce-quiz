(function () {
  var ITEMS = window.ITEMS || [];
  var byId = {};
  ITEMS.forEach(function (item) { byId[item.id] = item; });

  var GROUPS = [
    ["lemon", "lime", "orange"],
    ["cucumber-continental", "cucumber-lebanese", "zucchini"],
    ["lettuce-coral", "lettuce-iceberg", "lettuce-cos", "lettuce-oak", "lettuce-baby-cos", "lettuce-coral-red", "salad-mix", "wild-rocket", "baby-spinach"],
    ["tomato-medium", "tomato-cherry"],
    ["onion-red", "onion-brown", "onion-white", "spring-onion", "leek", "garlic-peeled", "garlic-chives"],
    ["potato", "potato-red"],
    ["capsicum-red", "capsicum-green", "capsicum-yellow", "chilli-birds", "chilli-long"],
    ["mushroom-button", "mushroom-sliced", "mushroom-pearl", "shiitake", "shimeji-brown", "shimeji-white", "enoki", "king-oyster"],
    ["sweet-basil", "thai-basil", "basil-living", "mint"],
    ["dill", "parsley-curly", "rosemary", "sage", "coriander", "micro-herbs"],
    ["beans-stringless", "snake-beans", "snow-pea-sprouts", "bean-sprouts"],
    ["cabbage-green", "cabbage-savoy", "bok-choy", "gai-lan", "broccolini", "cauliflower", "kang-kong"],
    ["carrot", "daikon"]
  ];

  var app = document.getElementById("app");
  var tabQuiz = document.getElementById("tab-quiz");
  var tabFlip = document.getElementById("tab-flip");
  var creditsBtn = document.getElementById("open-credits");

  var mode = "quiz";
  var round = [];
  var qIndex = 0;
  var score = 0;
  var phase = "ask";
  var flipOrder = shuffle(ITEMS);
  var flipIndex = 0;
  var flipped = false;

  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function choicesFor(item) {
    var group = [];
    GROUPS.forEach(function (g) {
      if (g.indexOf(item.id) !== -1) group = g;
    });
    var pool = shuffle(group.filter(function (id) { return id !== item.id; }))
      .map(function (id) { return byId[id]; })
      .filter(Boolean);
    var picks = pool.slice(0, 3);
    if (picks.length < 3) {
      var used = {};
      used[item.id] = true;
      picks.forEach(function (p) { used[p.id] = true; });
      var rest = shuffle(ITEMS.filter(function (it) { return !used[it.id]; }));
      picks = picks.concat(rest.slice(0, 3 - picks.length));
    }
    return shuffle([item].concat(picks));
  }

  function newRound() {
    round = shuffle(ITEMS).slice(0, 10).map(function (item) {
      return { item: item, choices: choicesFor(item), picked: null };
    });
    qIndex = 0;
    score = 0;
    phase = "ask";
  }

  function namesHtml(item) {
    var html = '<p class="en-name">' + esc(item.en) + "</p>";
    if (item.km) {
      html += '<p class="km-name">' + esc(item.km);
      if (item.also) html += ' <span class="also-inline">· ' + esc(item.also) + "</span>";
      html += "</p>";
    } else {
      html += '<p class="km-name missing">Khmer name not verified</p>';
    }
    if (item.roman) html += '<p class="roman">' + esc(item.roman) + "</p>";
    if (item.note) html += '<p class="note">' + esc(item.note) + "</p>";
    return html;
  }

  function photoHtml(item, reveal) {
    var alt = reveal ? item.en : "Produce to identify";
    return '<div class="photo-wrap"><img src="' + esc(item.image) + '" alt="' + esc(alt) + '" data-id="' + esc(item.id) + '"></div>';
  }

  function renderQuiz() {
    if (phase === "done") {
      app.innerHTML =
        '<section class="score">' +
          "<h2>" + score + " of " + round.length + "</h2>" +
          "<p>Have another go, or flip through the deck.</p>" +
          '<button type="button" class="next" id="again">Play again</button>' +
          '<button type="button" class="next secondary" id="to-flip">Flip the deck</button>' +
        "</section>";
      document.getElementById("again").onclick = function () { newRound(); render(); };
      document.getElementById("to-flip").onclick = function () { setMode("flip"); };
      return;
    }

    var q = round[qIndex];
    var item = q.item;
    var html =
      '<p class="bar"><span>Question ' + (qIndex + 1) + " of " + round.length + "</span><span>" + score + " right</span></p>" +
      photoHtml(item, q.picked != null) +
      '<p class="prompt">What is this?</p>' +
      '<div class="choices">';
    q.choices.forEach(function (choice) {
      var cls = "choice";
      if (q.picked) {
        if (choice.id === item.id) cls += " is-right";
        else if (choice.id === q.picked) cls += " is-wrong";
      }
      html += '<button type="button" class="' + cls + '" data-pick="' + esc(choice.id) + '"' +
        (q.picked ? " disabled" : "") + ">" + esc(choice.en) + "</button>";
    });
    html += "</div>";
    if (q.picked) {
      var ok = q.picked === item.id;
      html += '<section class="answer">' +
        '<p class="result ' + (ok ? "ok" : "no") + '">' + (ok ? "Correct" : "Not quite") + "</p>" +
        namesHtml(item) +
        '<button type="button" class="next" id="next-q">' +
          (qIndex + 1 === round.length ? "See score" : "Next") +
        "</button></section>";
    }
    app.innerHTML = html;
    Array.prototype.forEach.call(app.querySelectorAll("[data-pick]"), function (btn) {
      btn.onclick = function () { answer(btn.getAttribute("data-pick")); };
    });
    var next = document.getElementById("next-q");
    if (next) next.onclick = advance;
  }

  function answer(id) {
    var q = round[qIndex];
    if (q.picked) return;
    q.picked = id;
    if (id === q.item.id) score += 1;
    render();
  }

  function advance() {
    if (qIndex + 1 >= round.length) phase = "done";
    else qIndex += 1;
    render();
  }

  function renderFlip() {
    var item = flipOrder[flipIndex];
    var face = flipped
      ? '<div class="flip-face"><div class="back">' + namesHtml(item) + "</div></div>"
      : photoHtml(item, false);
    app.innerHTML =
      '<p class="bar"><span>Card ' + (flipIndex + 1) + " of " + flipOrder.length + '</span><span>Tap to flip</span></p>' +
      '<button type="button" class="flip-card" id="flipper">' + face + "</button>" +
      '<p class="hint">' + (flipped ? "Tap again to see the photo." : "Tap the photo to see the names.") + "</p>" +
      '<button type="button" class="next" id="flip-next">Next card</button>' +
      '<button type="button" class="next secondary" id="flip-prev">Previous</button>';
    document.getElementById("flipper").onclick = function () { flipped = !flipped; render(); };
    document.getElementById("flip-next").onclick = function () {
      flipIndex = (flipIndex + 1) % flipOrder.length;
      flipped = false;
      render();
    };
    document.getElementById("flip-prev").onclick = function () {
      flipIndex = (flipIndex - 1 + flipOrder.length) % flipOrder.length;
      flipped = false;
      render();
    };
  }

  function renderCredits() {
    var html = '<section class="credits"><h2>Photo credits</h2>' +
      '<p class="lead">Every photo is a real picture from Wikimedia Commons, kept under its own free licence. The Khmer font is Noto Sans Khmer, SIL Open Font License.</p>';
    ITEMS.forEach(function (item) {
      var c = item.credit;
      html += '<article class="credit"><strong>' + esc(item.en) + "</strong>" +
        '<a href="' + esc(c.page) + '">' + esc(c.title) + "</a><br>" +
        esc(c.artist) + " · " + esc(c.license);
      if (c.licenseUrl) html += ' · <a href="' + esc(c.licenseUrl) + '">licence</a>';
      html += "</article>";
    });
    html += '<button type="button" class="next" id="credits-back">Back to the quiz</button></section>';
    app.innerHTML = html;
    document.getElementById("credits-back").onclick = function () { setMode("quiz"); };
  }

  function render() {
    if (mode === "quiz") renderQuiz();
    else if (mode === "flip") renderFlip();
    else renderCredits();
    tabQuiz.classList.toggle("is-on", mode === "quiz");
    tabFlip.classList.toggle("is-on", mode === "flip");
    tabQuiz.setAttribute("aria-pressed", mode === "quiz" ? "true" : "false");
    tabFlip.setAttribute("aria-pressed", mode === "flip" ? "true" : "false");
  }

  function setMode(next) {
    mode = next;
    if (next === "flip") flipped = false;
    render();
  }

  tabQuiz.onclick = function () { setMode("quiz"); };
  tabFlip.onclick = function () { setMode("flip"); };
  creditsBtn.onclick = function () { setMode("credits"); };

  newRound();
  render();
})();
