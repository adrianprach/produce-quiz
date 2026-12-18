(function () {
  var ITEMS = window.ITEMS || [];
  var CATEGORIES = window.CATEGORIES || [];
  var STORAGE_KEY = "produce-quiz-mastered-v1";

  var byId = {};
  ITEMS.forEach(function (item) { byId[item.id] = item; });

  var categoryById = {};
  CATEGORIES.forEach(function (cat) { categoryById[cat.id] = cat; });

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
  var tabList = document.getElementById("tab-list");
  var creditsBtn = document.getElementById("open-credits");

  var mastered = loadMastered();
  var mode = "quiz";
  var lastStudyMode = "quiz";
  var selectedGroup = "all";
  var onlyUnmastered = false;
  var listStatus = "all";
  var searchQuery = "";

  var round = [];
  var qIndex = 0;
  var score = 0;
  var phase = "ask";
  var quizPoolKey = "";

  var flipOrder = [];
  var flipIndex = 0;
  var flipped = false;
  var flipPoolKey = "";

  function loadMastered() {
    var map = {};
    try {
      var raw = window.localStorage && window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return map;
      var parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        parsed.forEach(function (id) {
          if (byId[id]) map[id] = true;
        });
      }
    } catch (e) {
      return {};
    }
    return map;
  }

  function saveMastered() {
    try {
      if (!window.localStorage) return;
      var ids = Object.keys(mastered).filter(function (id) { return !!mastered[id]; }).sort();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch (e) {
      // Ignore storage errors in restricted browsing contexts.
    }
  }

  function isMastered(id) {
    return !!mastered[id];
  }

  function toggleMastered(id) {
    if (!byId[id]) return;
    if (mastered[id]) delete mastered[id];
    else mastered[id] = true;
    saveMastered();
  }

  function setGroupMastered(groupId, value) {
    itemsInGroup(groupId).forEach(function (item) {
      if (value) mastered[item.id] = true;
      else delete mastered[item.id];
    });
    saveMastered();
  }

  function resetMastered() {
    if (typeof window.confirm === "function" && !window.confirm("Clear all known items?")) return;
    mastered = {};
    saveMastered();
  }

  function itemsInGroup(groupId) {
    if (!groupId || groupId === "all") return ITEMS.slice();
    return ITEMS.filter(function (item) { return item.group === groupId; });
  }

  function masteredCount(list) {
    var count = 0;
    list.forEach(function (item) {
      if (isMastered(item.id)) count += 1;
    });
    return count;
  }

  function getStudyPool() {
    var list = itemsInGroup(selectedGroup);
    if (onlyUnmastered) {
      list = list.filter(function (item) { return !isMastered(item.id); });
    }
    return list;
  }

  function currentStudyPoolKey() {
    if (!onlyUnmastered) return selectedGroup + "|all";
    var ids = getStudyPool().map(function (item) { return item.id; }).sort();
    return selectedGroup + "|unmastered|" + ids.join(",");
  }

  function categoryLabel(groupId) {
    return categoryById[groupId] ? categoryById[groupId].label : "All produce";
  }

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

  function findDataTarget(target, attrName) {
    var el = target;
    while (el && el !== app) {
      if (el.getAttribute && el.getAttribute(attrName) !== null) return el;
      el = el.parentNode;
    }
    return null;
  }

  function choicesFor(item) {
    var group = [];
    GROUPS.forEach(function (g) {
      if (g.indexOf(item.id) !== -1) group = g;
    });
    var used = {};
    used[item.id] = true;
    var picks = [];

    shuffle(group).forEach(function (id) {
      if (picks.length < 3 && !used[id] && byId[id]) {
        used[id] = true;
        picks.push(byId[id]);
      }
    });

    if (picks.length < 3 && item.group) {
      shuffle(itemsInGroup(item.group)).forEach(function (candidate) {
        if (picks.length < 3 && !used[candidate.id]) {
          used[candidate.id] = true;
          picks.push(candidate);
        }
      });
    }

    if (picks.length < 3) {
      shuffle(ITEMS).forEach(function (candidate) {
        if (picks.length < 3 && !used[candidate.id]) {
          used[candidate.id] = true;
          picks.push(candidate);
        }
      });
    }

    return shuffle([item].concat(picks));
  }

  function newRound() {
    round = shuffle(getStudyPool()).slice(0, 10).map(function (item) {
      return { item: item, choices: choicesFor(item), picked: null };
    });
    qIndex = 0;
    score = 0;
    phase = "ask";
    quizPoolKey = currentStudyPoolKey();
  }

  function resetFlipDeck() {
    flipOrder = shuffle(getStudyPool());
    flipIndex = 0;
    flipped = false;
    flipPoolKey = currentStudyPoolKey();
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

  function studyFilterBarHtml() {
    var allLeft = ITEMS.length - masteredCount(ITEMS);
    var groupItems = itemsInGroup(selectedGroup);
    var groupLeft = groupItems.length - masteredCount(groupItems);

    var html = '<div class="study-bar">' +
      '<select id="group-select" class="group-select" aria-label="Produce group">' +
      '<option value="all"' + (selectedGroup === "all" ? " selected" : "") + ">All produce (" +
        (onlyUnmastered ? allLeft + " left" : ITEMS.length) + ")</option>";

    CATEGORIES.forEach(function (cat) {
      var catItems = itemsInGroup(cat.id);
      var catLeft = catItems.length - masteredCount(catItems);
      html += '<option value="' + esc(cat.id) + '"' + (selectedGroup === cat.id ? " selected" : "") + ">" +
        esc(cat.label) + " (" + (onlyUnmastered ? catLeft + " left" : catItems.length) + ")</option>";
    });

    html += "</select>" +
      '<button type="button" id="toggle-unmastered" class="pill-toggle' + (onlyUnmastered ? " is-on" : "") +
      '" aria-pressed="' + (onlyUnmastered ? "true" : "false") + '">To learn (' + groupLeft + ")</button>" +
      "</div>";
    return html;
  }

  function bindStudyFilterBar() {
    var groupSelect = document.getElementById("group-select");
    var toggleBtn = document.getElementById("toggle-unmastered");
    if (groupSelect) {
      groupSelect.onchange = function () {
        selectedGroup = groupSelect.value;
        if (mode === "quiz") newRound();
        else if (mode === "flip") resetFlipDeck();
        render();
      };
    }
    if (toggleBtn) {
      toggleBtn.onclick = function () {
        onlyUnmastered = !onlyUnmastered;
        listStatus = onlyUnmastered ? "unmastered" : "all";
        if (mode === "quiz") newRound();
        else if (mode === "flip") resetFlipDeck();
        render();
      };
    }
  }

  function emptyStudyStateHtml() {
    var totalLeft = ITEMS.length - masteredCount(ITEMS);
    var msg = selectedGroup === "all"
      ? "You have marked all " + ITEMS.length + " items as known."
      : "You have marked every item in " + esc(categoryLabel(selectedGroup)) + " as known.";

    var html = '<section class="empty-state">' +
      "<h2>All caught up!</h2>" +
      "<p>" + msg + "</p>" +
      '<button type="button" class="next" id="empty-practice-all">Practice all in this group</button>';

    if (selectedGroup !== "all" && totalLeft > 0) {
      html += '<button type="button" class="next secondary" id="empty-other-unmastered">' +
        "Focus on other unmastered (" + totalLeft + ")</button>";
    }
    html += '<button type="button" class="next secondary" id="empty-view-list">View list</button></section>';
    return html;
  }

  function bindEmptyStudyState() {
    var practiceAll = document.getElementById("empty-practice-all");
    var otherBtn = document.getElementById("empty-other-unmastered");
    var viewList = document.getElementById("empty-view-list");
    if (practiceAll) {
      practiceAll.onclick = function () {
        onlyUnmastered = false;
        listStatus = "all";
        if (mode === "quiz") newRound();
        else if (mode === "flip") resetFlipDeck();
        render();
      };
    }
    if (otherBtn) {
      otherBtn.onclick = function () {
        selectedGroup = "all";
        onlyUnmastered = true;
        listStatus = "unmastered";
        if (mode === "quiz") newRound();
        else if (mode === "flip") resetFlipDeck();
        render();
      };
    }
    if (viewList) {
      viewList.onclick = function () { setMode("list"); };
    }
  }

  function masterButtonHtml(id, domId) {
    var known = isMastered(id);
    return '<button type="button" id="' + esc(domId) + '" class="master-toggle' + (known ? " is-mastered" : "") +
      '" aria-pressed="' + (known ? "true" : "false") + '">' + (known ? "✓ Known" : "Mark as known") + "</button>";
  }

  function renderQuiz() {
    var filterBar = studyFilterBarHtml();
    if (round.length === 0) {
      app.innerHTML = filterBar + emptyStudyStateHtml();
      bindStudyFilterBar();
      bindEmptyStudyState();
      return;
    }

    if (phase === "done") {
      app.innerHTML = filterBar +
        '<section class="score">' +
          "<h2>" + score + " of " + round.length + "</h2>" +
          "<p>Have another go, flip the deck, or check the full list.</p>" +
          '<button type="button" class="next" id="again">Play again</button>' +
          '<button type="button" class="next secondary" id="to-flip">Flip the deck</button>' +
          '<button type="button" class="next secondary" id="to-list">See full list</button>' +
        "</section>";
      bindStudyFilterBar();
      document.getElementById("again").onclick = function () { newRound(); render(); };
      document.getElementById("to-flip").onclick = function () { setMode("flip"); };
      document.getElementById("to-list").onclick = function () { setMode("list"); };
      return;
    }

    var q = round[qIndex];
    var item = q.item;
    var html = filterBar +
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
        masterButtonHtml(item.id, "quiz-master-btn") +
        '<button type="button" class="next" id="next-q">' +
          (qIndex + 1 === round.length ? "See score" : "Next") +
        "</button></section>";
    }
    app.innerHTML = html;
    bindStudyFilterBar();
    Array.prototype.forEach.call(app.querySelectorAll("[data-pick]"), function (btn) {
      btn.onclick = function () { answer(btn.getAttribute("data-pick")); };
    });
    var masterBtn = document.getElementById("quiz-master-btn");
    if (masterBtn) {
      masterBtn.onclick = function () {
        toggleMastered(item.id);
        render();
      };
    }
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
    var filterBar = studyFilterBarHtml();
    if (flipOrder.length === 0) {
      app.innerHTML = filterBar + emptyStudyStateHtml();
      bindStudyFilterBar();
      bindEmptyStudyState();
      return;
    }

    if (flipIndex >= flipOrder.length) flipIndex = 0;
    var item = flipOrder[flipIndex];
    var face = flipped
      ? '<div class="flip-face"><div class="back">' + namesHtml(item) + "</div></div>"
      : photoHtml(item, false);
    app.innerHTML = filterBar +
      '<p class="bar"><span>Card ' + (flipIndex + 1) + " of " + flipOrder.length +
      " · " + esc(categoryLabel(item.group)) + '</span><span>Tap to flip</span></p>' +
      '<button type="button" class="flip-card" id="flipper">' + face + "</button>" +
      '<p class="hint">' + (flipped ? "Tap again to see the photo." : "Tap the photo to see the names.") + "</p>" +
      masterButtonHtml(item.id, "flip-master-btn") +
      '<button type="button" class="next" id="flip-next">Next card</button>' +
      '<button type="button" class="next secondary" id="flip-prev">Previous</button>';
    bindStudyFilterBar();
    document.getElementById("flipper").onclick = function () { flipped = !flipped; render(); };
    document.getElementById("flip-master-btn").onclick = function () {
      toggleMastered(item.id);
      render();
    };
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

  function itemMatchesSearch(item, q, groupLabel) {
    if (!q) return true;
    var hay = [item.en, item.km, item.also, item.roman, item.note, groupLabel]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return hay.indexOf(q) !== -1;
  }

  function itemMatchesStatus(item) {
    if (listStatus === "unmastered") return !isMastered(item.id);
    if (listStatus === "mastered") return isMastered(item.id);
    return true;
  }

  function updateListView() {
    var progressEl = document.getElementById("list-progress");
    var statusEl = document.getElementById("list-status");
    var chipsEl = document.getElementById("list-chips");
    var resultsEl = document.getElementById("list-results");
    if (!progressEl || !statusEl || !chipsEl || !resultsEl) return;

    var knownTotal = masteredCount(ITEMS);
    var pct = ITEMS.length ? Math.round((knownTotal / ITEMS.length) * 100) : 0;
    progressEl.innerHTML =
      '<div class="progress-head">' +
        "<span><strong>" + knownTotal + "</strong> of " + ITEMS.length + " known</span>" +
        (knownTotal > 0 ? '<button type="button" class="text-btn reset-btn" data-reset-known="1">Reset known</button>' : "") +
      "</div>" +
      '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>';

    var scoped = itemsInGroup(selectedGroup);
    var scopedKnown = masteredCount(scoped);
    var scopedLeft = scoped.length - scopedKnown;
    var statuses = [
      { id: "all", label: "All", count: scoped.length },
      { id: "unmastered", label: "To learn", count: scopedLeft },
      { id: "mastered", label: "Known", count: scopedKnown }
    ];
    statusEl.innerHTML = statuses.map(function (st) {
      var on = listStatus === st.id;
      return '<button type="button" class="status-tab' + (on ? " is-on" : "") + '" data-status="' + st.id +
        '" aria-pressed="' + (on ? "true" : "false") + '">' + st.label + " (" + st.count + ")</button>";
    }).join("");

    var allComplete = ITEMS.length > 0 && knownTotal === ITEMS.length;
    var chipsHtml = '<button type="button" class="chip' + (selectedGroup === "all" ? " is-on" : "") +
      (allComplete ? " is-complete" : "") + '" data-group="all" aria-pressed="' +
      (selectedGroup === "all" ? "true" : "false") + '">All (' + ITEMS.length + ")" +
      (allComplete ? " ✓" : "") + "</button>";
    CATEGORIES.forEach(function (cat) {
      var catItems = itemsInGroup(cat.id);
      var catKnown = masteredCount(catItems);
      var complete = catItems.length > 0 && catKnown === catItems.length;
      var on = selectedGroup === cat.id;
      chipsHtml += '<button type="button" class="chip' + (on ? " is-on" : "") +
        (complete ? " is-complete" : "") + '" data-group="' + esc(cat.id) + '" aria-pressed="' +
        (on ? "true" : "false") + '">' + esc(cat.label) + " (" + catItems.length + ")" +
        (complete ? " ✓" : "") + "</button>";
    });
    chipsEl.innerHTML = chipsHtml;

    var q = searchQuery.trim().toLowerCase();
    var activeCats = selectedGroup === "all"
      ? CATEGORIES
      : CATEGORIES.filter(function (cat) { return cat.id === selectedGroup; });

    var sectionsHtml = "";
    activeCats.forEach(function (cat) {
      var fullGroup = itemsInGroup(cat.id);
      var groupKnown = masteredCount(fullGroup);
      var allGroupKnown = fullGroup.length > 0 && groupKnown === fullGroup.length;
      var visible = fullGroup.filter(function (item) {
        return itemMatchesStatus(item) && itemMatchesSearch(item, q, cat.label);
      }).sort(function (a, b) {
        return a.en.localeCompare(b.en);
      });

      if (visible.length === 0) return;

      sectionsHtml += '<section class="group-section">' +
        '<div class="group-head">' +
          '<div class="group-title-wrap">' +
            "<h2>" + esc(cat.label) + "</h2>" +
            '<span class="group-meta">' + groupKnown + " / " + fullGroup.length + " known</span>" +
          "</div>" +
          '<div class="group-actions">' +
            '<button type="button" class="group-btn" data-toggle-group-known="' + esc(cat.id) + '">' +
              (allGroupKnown ? "Unmark group" : "Mark group known") +
            "</button>" +
            '<button type="button" class="group-btn primary" data-quiz-group="' + esc(cat.id) + '">Quiz</button>' +
          "</div>" +
        "</div>" +
        '<div class="produce-grid">';

      visible.forEach(function (item) {
        var known = isMastered(item.id);
        sectionsHtml += '<article class="produce-card' + (known ? " is-mastered" : "") + '">' +
          '<div class="produce-photo"><img src="' + esc(item.image) + '" alt="' + esc(item.en) +
            '" loading="lazy" decoding="async"></div>' +
          '<div class="produce-body">' +
            '<p class="produce-en">' + esc(item.en) + "</p>" +
            (item.km
              ? '<p class="produce-km">' + esc(item.km) +
                (item.also ? ' <span class="also-inline">· ' + esc(item.also) + "</span>" : "") + "</p>"
              : '<p class="produce-km missing">Khmer not verified</p>') +
            (item.roman ? '<p class="produce-roman">' + esc(item.roman) + "</p>" : "") +
            (item.note ? '<p class="produce-note">' + esc(item.note) + "</p>" : "") +
          "</div>" +
          '<div class="produce-foot">' +
            '<button type="button" class="master-btn' + (known ? " is-mastered" : "") +
              '" data-toggle-known="' + esc(item.id) + '" aria-pressed="' + (known ? "true" : "false") + '">' +
              (known ? "✓ Known" : "Mark known") + "</button>" +
          "</div>" +
        "</article>";
      });

      sectionsHtml += "</div></section>";
    });

    if (!sectionsHtml) {
      var emptyMsg = listStatus === "unmastered" && !q
        ? "Everything in this selection is marked known."
        : "Try clearing your search or changing filters.";
      sectionsHtml = '<section class="empty-state">' +
        "<h2>No matching produce</h2>" +
        "<p>" + emptyMsg + "</p>" +
        '<button type="button" class="next" id="list-clear-filters" data-clear-filters="1">Clear filters</button>' +
      "</section>";
    }

    resultsEl.innerHTML = sectionsHtml;
  }

  function renderList() {
    var shell = document.getElementById("list-shell");
    if (!shell) {
      app.innerHTML =
        '<section id="list-shell" class="list-shell">' +
          '<div id="list-progress" class="list-progress"></div>' +
          '<div id="list-controls" class="list-controls">' +
            '<div class="list-toolbar">' +
              '<input type="search" id="list-search" class="list-search" placeholder="Search English or Khmer..." aria-label="Search produce">' +
              '<div id="list-status" class="status-tabs" role="group" aria-label="Filter by known status"></div>' +
            "</div>" +
            '<div id="list-chips" class="chip-row" aria-label="Produce groups"></div>' +
          "</div>" +
          '<div id="list-results"></div>' +
        "</section>";

      var searchInput = document.getElementById("list-search");
      searchInput.value = searchQuery;
      searchInput.oninput = function () {
        searchQuery = searchInput.value;
        updateListView();
      };

      document.getElementById("list-progress").onclick = function (e) {
        if (findDataTarget(e.target, "data-reset-known")) {
          resetMastered();
          updateListView();
        }
      };

      document.getElementById("list-status").onclick = function (e) {
        var btn = findDataTarget(e.target, "data-status");
        if (!btn) return;
        listStatus = btn.getAttribute("data-status");
        if (listStatus === "unmastered") onlyUnmastered = true;
        else if (listStatus === "all") onlyUnmastered = false;
        updateListView();
      };

      document.getElementById("list-chips").onclick = function (e) {
        var btn = findDataTarget(e.target, "data-group");
        if (!btn) return;
        selectedGroup = btn.getAttribute("data-group");
        updateListView();
      };

      document.getElementById("list-results").onclick = function (e) {
        var toggleItemBtn = findDataTarget(e.target, "data-toggle-known");
        if (toggleItemBtn) {
          toggleMastered(toggleItemBtn.getAttribute("data-toggle-known"));
          updateListView();
          return;
        }
        var toggleGroupBtn = findDataTarget(e.target, "data-toggle-group-known");
        if (toggleGroupBtn) {
          var catId = toggleGroupBtn.getAttribute("data-toggle-group-known");
          var groupItems = itemsInGroup(catId);
          var anyUnmastered = masteredCount(groupItems) < groupItems.length;
          setGroupMastered(catId, anyUnmastered);
          updateListView();
          return;
        }
        var quizGroupBtn = findDataTarget(e.target, "data-quiz-group");
        if (quizGroupBtn) {
          selectedGroup = quizGroupBtn.getAttribute("data-quiz-group");
          newRound();
          setMode("quiz");
          return;
        }
        var clearBtn = findDataTarget(e.target, "data-clear-filters");
        if (clearBtn) {
          selectedGroup = "all";
          listStatus = "all";
          onlyUnmastered = false;
          searchQuery = "";
          searchInput.value = "";
          updateListView();
        }
      };
    } else {
      var existingSearch = document.getElementById("list-search");
      if (existingSearch && existingSearch.value !== searchQuery) {
        existingSearch.value = searchQuery;
      }
    }

    updateListView();
  }

  function renderCredits() {
    var backLabel = "Back to the quiz";
    if (lastStudyMode === "flip") backLabel = "Back to flip cards";
    else if (lastStudyMode === "list") backLabel = "Back to the list";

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
    html += '<button type="button" class="next" id="credits-back">' + backLabel + "</button></section>";
    app.innerHTML = html;
    document.getElementById("credits-back").onclick = function () { setMode(lastStudyMode || "quiz"); };
  }

  function render() {
    if (document.body && document.body.classList) {
      document.body.classList.toggle("is-wide", mode === "list");
    }
    if (mode === "quiz") renderQuiz();
    else if (mode === "flip") renderFlip();
    else if (mode === "list") renderList();
    else renderCredits();

    tabQuiz.classList.toggle("is-on", mode === "quiz");
    tabFlip.classList.toggle("is-on", mode === "flip");
    tabList.classList.toggle("is-on", mode === "list");
    tabQuiz.setAttribute("aria-pressed", mode === "quiz" ? "true" : "false");
    tabFlip.setAttribute("aria-pressed", mode === "flip" ? "true" : "false");
    tabList.setAttribute("aria-pressed", mode === "list" ? "true" : "false");
  }

  function setMode(next) {
    if (mode !== "credits") lastStudyMode = mode;
    if (mode !== "credits" || next !== lastStudyMode) {
      if (next === "quiz" && quizPoolKey !== currentStudyPoolKey()) newRound();
      if (next === "flip" && flipPoolKey !== currentStudyPoolKey()) resetFlipDeck();
    }
    mode = next;
    if (next === "flip") flipped = false;
    render();
  }

  tabQuiz.onclick = function () { setMode("quiz"); };
  tabFlip.onclick = function () { setMode("flip"); };
  tabList.onclick = function () { setMode("list"); };
  creditsBtn.onclick = function () { setMode("credits"); };

  newRound();
  resetFlipDeck();
  render();
})();
