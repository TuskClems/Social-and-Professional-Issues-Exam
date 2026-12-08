// Social & Professional Issues Exam Application Logic
(() => {
  const STORAGE_KEY = "spi_exam_state_v1";

  const state = {
    theme: "dark",
    view: "quiz",
    mode: "practice", // 'practice' | 'exam'
    topic: "all",     // 'all' | 'missed' | 'flagged' | topicId
    qType: "all",     // 'all' | 'mcq' | 'tf' | 'mtf' | 'id'
    shuffle: true,
    deck: [],
    index: 0,
    answers: {},
    missedIds: [],
    flaggedIds: [],
    examSubmitted: false,
    // Flashcards
    fcTopic: "all",
    fcDeck: [],
    fcIndex: 0,
    fcKnown: [],
    // Answer Key
    akTopic: "all",
    akType: "all",
    akQuery: "",
    akShowAll: false
  };

  const $ = (id) => document.getElementById(id);

  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.theme) state.theme = saved.theme;
      if (Array.isArray(saved.missedIds)) state.missedIds = saved.missedIds;
      if (Array.isArray(saved.flaggedIds)) state.flaggedIds = saved.flaggedIds;
      if (Array.isArray(saved.fcKnown)) state.fcKnown = saved.fcKnown;
    } catch (_) {}
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        theme: state.theme,
        missedIds: state.missedIds,
        flaggedIds: state.flaggedIds,
        fcKnown: state.fcKnown
      }));
    } catch (_) {}
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    $("themeIcon").textContent = state.theme === "dark" ? "☀️" : "🌙";
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", state.theme === "dark" ? "#0f111a" : "#f4f6fb");
    }
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getTopicName(topicId) {
    const t = SPI_DATA.topics.find((x) => x.id === topicId);
    return t ? t.short : topicId;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Safely render <u>...</u> for Modified True/False questions
  function renderQuestionHtml(str) {
    return escapeHtml(str)
      .replace(/&lt;u&gt;/g, "<u>")
      .replace(/&lt;\/u&gt;/g, "</u>");
  }

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[₱,.()'"–—-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function getTypeLabel(type) {
    if (type === "mcq") return "MCQ";
    if (type === "tf") return "T/F";
    if (type === "mtf") return "MOD. T/F";
    if (type === "id") return "IDENTIFICATION";
    return type.toUpperCase();
  }

  function isAnswerCorrect(q, userAns) {
    if (userAns === undefined || userAns === null) return false;
    if (q.type === "mcq" || q.type === "tf") {
      return userAns === q.correctIndex;
    }
    if (q.type === "mtf") {
      if (q.isTrue) return userAns.choice === "true";
      if (userAns.choice !== "false") return false;
      const norm = normalizeText(userAns.text);
      return q.acceptedAnswers.some((a) => normalizeText(a) === norm);
    }
    if (q.type === "id") {
      const norm = normalizeText(userAns.text);
      return q.acceptedAnswers.some((a) => normalizeText(a) === norm);
    }
    return false;
  }

  function formatCorrectAnswer(q) {
    if (q.type === "mcq" || q.type === "tf") {
      return q.displayChoices ? q.displayChoices[q.correctIndex] : q.choices[q.answer];
    }
    if (q.type === "mtf") {
      return q.isTrue ? "TRUE" : `FALSE — Replace with: ${q.correctReplacement}`;
    }
    if (q.type === "id") {
      return q.correctDisplay;
    }
    return "";
  }

  function formatUserAnswer(q, userAns) {
    if (userAns === undefined || userAns === null) return "Unanswered";
    if (q.type === "mcq" || q.type === "tf") {
      return q.displayChoices[userAns];
    }
    if (q.type === "mtf") {
      return userAns.choice === "true" ? "TRUE" : `FALSE (${userAns.text || "no replacement"})`;
    }
    if (q.type === "id") {
      return userAns.text || "Unanswered";
    }
    return String(userAns);
  }

  // ==================== QUIZ ENGINE ====================
  function buildTopicPills() {
    const container = $("topicPills");
    const pills = [
      { id: "all", label: `All (${SPI_DATA.questions.length})` },
      ...SPI_DATA.topics.map((t) => ({ id: t.id, label: t.short })),
      { id: "missed", label: `Missed (${state.missedIds.length})` },
      { id: "flagged", label: `Saved (${state.flaggedIds.length})` }
    ];

    container.innerHTML = "";
    pills.forEach((p) => {
      const btn = document.createElement("button");
      btn.className = "topic-pill" + (state.topic === p.id ? " active" : "");
      btn.textContent = p.label;
      btn.addEventListener("click", () => {
        state.topic = p.id;
        buildTopicPills();
        startQuiz();
      });
      container.appendChild(btn);
    });
  }

  function buildTypePills() {
    const container = $("typePills");
    const types = [
      { id: "all", label: "All Types" },
      { id: "mcq", label: "Multiple Choice" },
      { id: "mtf", label: "Modified T/F" },
      { id: "id", label: "Identification" },
      { id: "tf", label: "True/False" }
    ];
    container.innerHTML = "";
    types.forEach((t) => {
      const btn = document.createElement("button");
      btn.className = "topic-pill" + (state.qType === t.id ? " active" : "");
      btn.textContent = t.label;
      btn.addEventListener("click", () => {
        state.qType = t.id;
        buildTypePills();
        startQuiz();
      });
      container.appendChild(btn);
    });
  }

  function prepareQuestion(q) {
    if (q.type === "mtf" || q.type === "id") {
      return { ...q };
    }
    let indexed = q.choices.map((text, idx) => ({ text, isCorrect: idx === q.answer }));
    if (state.shuffle && q.type !== "tf") {
      indexed = shuffleArray(indexed);
    }
    const correctIndex = indexed.findIndex((c) => c.isCorrect);
    return {
      ...q,
      displayChoices: indexed.map((c) => c.text),
      correctIndex
    };
  }

  function getFilteredQuestions() {
    let list = SPI_DATA.questions;
    if (state.topic === "missed") {
      const set = new Set(state.missedIds);
      list = list.filter((q) => set.has(q.id));
    } else if (state.topic === "flagged") {
      const set = new Set(state.flaggedIds);
      list = list.filter((q) => set.has(q.id));
    } else if (state.topic !== "all") {
      list = list.filter((q) => q.topic === state.topic);
    }

    if (state.qType !== "all") {
      list = list.filter((q) => q.type === state.qType);
    }
    return list;
  }

  function startQuiz() {
    let list = getFilteredQuestions().map(prepareQuestion);
    if (state.shuffle) list = shuffleArray(list);
    state.deck = list;
    state.index = 0;
    state.answers = {};
    state.examSubmitted = false;

    $("summaryCard").classList.add("hidden");
    $("questionCard").classList.remove("hidden");
    $("quizFooter").classList.remove("hidden");

    renderQuestion();
  }

  function computeLiveScore() {
    let answered = 0;
    let correct = 0;
    state.deck.forEach((q) => {
      if (q.id in state.answers) {
        answered++;
        if (isAnswerCorrect(q, state.answers[q.id])) correct++;
      }
    });
    return { answered, correct, total: state.deck.length };
  }

  function renderQuestion() {
    const total = state.deck.length;
    if (total === 0) {
      $("qCounter").textContent = "0 questions";
      $("qScore").textContent = "Score: 0/0";
      $("progressFill").style.width = "0%";
      $("qTopicTag").textContent = "Empty Filter";
      $("qText").textContent =
        state.topic === "missed"
          ? "No missed questions yet! Answer some questions first."
          : "No saved questions yet. Tap '☆ Save' on any question to bookmark it.";
      $("choicesList").innerHTML = "";
      $("feedbackBox").classList.add("hidden");
      $("quizFooter").classList.add("hidden");
      return;
    }

    $("quizFooter").classList.remove("hidden");
    const q = state.deck[state.index];
    const chosen = state.answers[q.id];
    const isAnswered = chosen !== undefined;
    const { answered, correct } = computeLiveScore();

    $("qCounter").textContent = `Question ${state.index + 1} of ${total}`;
    $("qScore").textContent =
      state.mode === "exam" && !state.examSubmitted
        ? `Answered: ${answered}/${total}`
        : `Score: ${correct}/${answered}`;
    $("progressFill").style.width = `${Math.round(((state.index + 1) / total) * 100)}%`;

    $("qTopicTag").textContent = `${getTopicName(q.topic)} • ${getTypeLabel(q.type)}`;
    $("qText").innerHTML = renderQuestionHtml(q.question);

    const isFlagged = state.flaggedIds.includes(q.id);
    const flagBtn = $("flagBtn");
    flagBtn.textContent = isFlagged ? "★ Saved" : "☆ Save";
    flagBtn.classList.toggle("flagged", isFlagged);

    const choicesEl = $("choicesList");
    choicesEl.innerHTML = "";
    const letters = ["A", "B", "C", "D"];

    if (q.type === "mcq" || q.type === "tf") {
      q.displayChoices.forEach((text, idx) => {
        const btn = document.createElement("button");
        btn.className = "choice-btn";
        btn.type = "button";

        if (state.mode === "practice" && isAnswered) {
          btn.disabled = true;
          if (idx === q.correctIndex) btn.classList.add("correct");
          else if (idx === chosen) btn.classList.add("wrong");
        } else if (state.mode === "exam" && isAnswered && idx === chosen) {
          btn.classList.add("selected");
        }

        btn.innerHTML = `<span class="choice-letter">${letters[idx] || idx + 1}</span><span>${escapeHtml(text)}</span>`;
        btn.addEventListener("click", () => handleAnswer(q, idx));
        choicesEl.appendChild(btn);
      });
    } else if (q.type === "mtf") {
      const wrap = document.createElement("div");
      wrap.className = "input-answer-wrap";
      const hint = document.createElement("p");
      hint.className = "input-hint";
      hint.textContent = "Tap TRUE if the underlined word/phrase is correct, or FALSE and type the correct replacement:";
      wrap.appendChild(hint);

      const row = document.createElement("div");
      row.className = "mtf-toggle-row";

      const trueBtn = document.createElement("button");
      trueBtn.type = "button";
      trueBtn.className = "choice-btn";
      trueBtn.innerHTML = `<span class="choice-letter">T</span><span>TRUE</span>`;

      const falseBtn = document.createElement("button");
      falseBtn.type = "button";
      falseBtn.className = "choice-btn";
      falseBtn.innerHTML = `<span class="choice-letter">F</span><span>FALSE (Modify)</span>`;

      const input = document.createElement("input");
      input.type = "text";
      input.className = "answer-input hidden";
      input.placeholder = "Type the correct replacement term...";
      input.autocomplete = "off";

      const submitBtn = document.createElement("button");
      submitBtn.type = "button";
      submitBtn.className = "btn btn-primary hidden";
      submitBtn.textContent = state.mode === "exam" ? "Save Answer" : "Submit Answer";

      if (isAnswered) {
        if (chosen.choice === "true") trueBtn.classList.add(state.mode === "practice" ? (isAnswerCorrect(q, chosen) ? "correct" : "wrong") : "selected");
        if (chosen.choice === "false") {
          falseBtn.classList.add(state.mode === "practice" ? (isAnswerCorrect(q, chosen) ? "correct" : "wrong") : "selected");
          input.classList.remove("hidden");
          input.value = chosen.text || "";
          if (state.mode === "exam") submitBtn.classList.remove("hidden");
        }
        if (state.mode === "practice") {
          trueBtn.disabled = true;
          falseBtn.disabled = true;
          input.disabled = true;
        }
      }

      trueBtn.addEventListener("click", () => handleAnswer(q, { choice: "true", text: "" }));
      falseBtn.addEventListener("click", () => {
        falseBtn.classList.add("selected");
        trueBtn.classList.remove("selected");
        input.classList.remove("hidden");
        submitBtn.classList.remove("hidden");
        input.focus();
      });

      const doSubmit = () => {
        const val = input.value.trim();
        if (!val) { input.focus(); return; }
        handleAnswer(q, { choice: "false", text: val });
      };
      submitBtn.addEventListener("click", doSubmit);
      input.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); doSubmit(); } });

      row.appendChild(trueBtn);
      row.appendChild(falseBtn);
      wrap.appendChild(row);
      wrap.appendChild(input);
      wrap.appendChild(submitBtn);
      choicesEl.appendChild(wrap);
    } else if (q.type === "id") {
      const wrap = document.createElement("div");
      wrap.className = "input-answer-wrap";

      const input = document.createElement("input");
      input.type = "text";
      input.className = "answer-input";
      input.placeholder = "Type your answer here...";
      input.autocomplete = "off";

      const submitBtn = document.createElement("button");
      submitBtn.type = "button";
      submitBtn.className = "btn btn-primary";
      submitBtn.textContent = state.mode === "exam" ? "Save Answer" : "Submit Answer";

      if (isAnswered) {
        input.value = chosen.text || "";
        if (state.mode === "practice") {
          input.disabled = true;
          submitBtn.classList.add("hidden");
        } else {
          submitBtn.textContent = "✓ Saved (Update)";
        }
      }

      const doSubmit = () => {
        const val = input.value.trim();
        if (!val) { input.focus(); return; }
        handleAnswer(q, { text: val });
      };
      submitBtn.addEventListener("click", doSubmit);
      input.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); doSubmit(); } });

      wrap.appendChild(input);
      wrap.appendChild(submitBtn);
      choicesEl.appendChild(wrap);
    }

    const fb = $("feedbackBox");
    if (state.mode === "practice" && isAnswered) {
      const isRight = isAnswerCorrect(q, chosen);
      fb.classList.remove("hidden", "correct", "wrong");
      fb.classList.add(isRight ? "correct" : "wrong");
      $("feedbackHeader").textContent = isRight
        ? "✓ Correct!"
        : `✗ Correct answer: ${formatCorrectAnswer(q)}`;
      $("feedbackText").textContent = q.explanation;
    } else {
      fb.classList.add("hidden");
    }

    $("prevQBtn").disabled = state.index === 0;
    const isLast = state.index === total - 1;
    if (state.mode === "exam") {
      $("finishExamBtn").classList.remove("hidden");
      $("finishExamBtn").textContent = `Finish (${answered}/${total})`;
      $("nextQBtn").classList.toggle("hidden", isLast);
      $("nextQBtn").disabled = isLast;
      $("nextQBtn").textContent = "Next →";
    } else {
      $("finishExamBtn").classList.add("hidden");
      $("nextQBtn").classList.remove("hidden");
      $("nextQBtn").disabled = false;
      $("nextQBtn").textContent = isLast ? "See Results ✓" : "Next →";
    }
  }

  function handleAnswer(q, userAns) {
    state.answers[q.id] = userAns;

    if (state.mode === "practice") {
      const isRight = isAnswerCorrect(q, userAns);
      if (!isRight && !state.missedIds.includes(q.id)) {
        state.missedIds.push(q.id);
      } else if (isRight) {
        state.missedIds = state.missedIds.filter((id) => id !== q.id);
      }
      persist();
      buildTopicPills();
    }

    renderQuestion();
  }

  function showSummary() {
    state.examSubmitted = true;

    state.deck.forEach((q) => {
      const chosen = state.answers[q.id];
      if (chosen !== undefined) {
        if (!isAnswerCorrect(q, chosen) && !state.missedIds.includes(q.id)) {
          state.missedIds.push(q.id);
        } else if (isAnswerCorrect(q, chosen)) {
          state.missedIds = state.missedIds.filter((id) => id !== q.id);
        }
      }
    });
    persist();
    buildTopicPills();

    const { correct, total } = computeLiveScore();
    const pct = total ? Math.round((correct / total) * 100) : 0;

    $("questionCard").classList.add("hidden");
    $("quizFooter").classList.add("hidden");
    $("summaryCard").classList.remove("hidden");

    $("summaryScoreRing").textContent = `${pct}%`;
    $("summaryTitle").textContent =
      pct >= 90 ? "Exam Ready! 🔥" : pct >= 75 ? "Great Job! 💪" : "Keep Reviewing! 📚";
    $("summarySubtitle").textContent = `You got ${correct} out of ${total} questions correct.`;

    const byTopic = {};
    state.deck.forEach((q) => {
      if (!byTopic[q.topic]) byTopic[q.topic] = { right: 0, total: 0 };
      byTopic[q.topic].total++;
      if (isAnswerCorrect(q, state.answers[q.id])) byTopic[q.topic].right++;
    });

    const bd = $("topicBreakdown");
    bd.innerHTML = "";
    Object.entries(byTopic).forEach(([tid, stats]) => {
      const row = document.createElement("div");
      row.className = "breakdown-row";
      row.innerHTML = `<span>${escapeHtml(getTopicName(tid))}</span><strong>${stats.right}/${stats.total}</strong>`;
      bd.appendChild(row);
    });

    const missedInRun = state.deck.filter((q) => !isAnswerCorrect(q, state.answers[q.id]));
    $("drillMissedBtn").classList.toggle("hidden", state.missedIds.length === 0);

    const revList = $("reviewMissedList");
    revList.innerHTML = "";
    if (missedInRun.length > 0) {
      const heading = document.createElement("h3");
      heading.style.margin = "8px 0 4px";
      heading.style.fontSize = "1rem";
      heading.textContent = `Questions to Review (${missedInRun.length})`;
      revList.appendChild(heading);

      missedInRun.forEach((q) => {
        const yourAns = formatUserAnswer(q, state.answers[q.id]);
        const item = document.createElement("div");
        item.className = "review-item";
        item.innerHTML = `
          <p class="review-q">${renderQuestionHtml(q.question)}</p>
          <p class="review-yours">✗ Your answer: ${escapeHtml(yourAns)}</p>
          <p class="review-ans">✓ Correct: ${escapeHtml(formatCorrectAnswer(q))}</p>
          <p class="review-exp">${escapeHtml(q.explanation)}</p>
        `;
        revList.appendChild(item);
      });
    }
  }

  // ==================== FLASHCARDS ENGINE ====================
  function buildFcTopicPills() {
    const container = $("fcTopicPills");
    const pills = [
      { id: "all", label: `All (${SPI_DATA.flashcards.length})` },
      ...SPI_DATA.topics.map((t) => ({ id: t.id, label: t.short }))
    ];
    container.innerHTML = "";
    pills.forEach((p) => {
      const btn = document.createElement("button");
      btn.className = "topic-pill" + (state.fcTopic === p.id ? " active" : "");
      btn.textContent = p.label;
      btn.addEventListener("click", () => {
        state.fcTopic = p.id;
        buildFcTopicPills();
        initFlashcards(false);
      });
      container.appendChild(btn);
    });
  }

  function initFlashcards(doShuffle = false) {
    let cards = SPI_DATA.flashcards.map((c, idx) => ({ ...c, _id: idx }));
    if (state.fcTopic !== "all") {
      cards = cards.filter((c) => c.topic === state.fcTopic);
    }
    if (doShuffle) cards = shuffleArray(cards);
    state.fcDeck = cards;
    state.fcIndex = 0;
    renderFlashcard();
  }

  function renderFlashcard() {
    const fcEl = $("flashcard");
    fcEl.classList.remove("flipped");
    const total = state.fcDeck.length;
    if (total === 0) return;

    const card = state.fcDeck[state.fcIndex];
    $("fcCounter").textContent = `Card ${state.fcIndex + 1} of ${total}`;
    $("fcTagFront").textContent = getTopicName(card.topic);
    $("fcTagBack").textContent = getTopicName(card.topic);
    $("fcFrontText").textContent = card.front;
    $("fcBackText").textContent = card.back;

    const known = state.fcKnown.includes(card._id);
    const knownBtn = $("fcKnownBtn");
    knownBtn.classList.toggle("active", known);
    knownBtn.textContent = known ? "✓ Mastered" : "✓ Got It";

    $("fcPrevBtn").disabled = state.fcIndex === 0;
    $("fcNextBtn").disabled = state.fcIndex === total - 1;
    $("fcMastery").textContent = `Mastered: ${state.fcKnown.length} / ${SPI_DATA.flashcards.length}`;
  }

  // ==================== ANSWER KEY ====================
  function buildAkTopicPills() {
    const container = $("akTopicPills");
    const pills = [
      { id: "all", label: `All (${SPI_DATA.questions.length})` },
      ...SPI_DATA.topics.map((t) => ({ id: t.id, label: t.short }))
    ];
    container.innerHTML = "";
    pills.forEach((p) => {
      const btn = document.createElement("button");
      btn.className = "topic-pill" + (state.akTopic === p.id ? " active" : "");
      btn.textContent = p.label;
      btn.addEventListener("click", () => {
        state.akTopic = p.id;
        buildAkTopicPills();
        renderAnswerKey();
      });
      container.appendChild(btn);
    });
  }

  function buildAkTypePills() {
    const container = $("akTypePills");
    const types = [
      { id: "all", label: "All Types" },
      { id: "mcq", label: "Multiple Choice" },
      { id: "mtf", label: "Modified T/F" },
      { id: "id", label: "Identification" },
      { id: "tf", label: "True/False" }
    ];
    container.innerHTML = "";
    types.forEach((t) => {
      const btn = document.createElement("button");
      btn.className = "topic-pill" + (state.akType === t.id ? " active" : "");
      btn.textContent = t.label;
      btn.addEventListener("click", () => {
        state.akType = t.id;
        buildAkTypePills();
        renderAnswerKey();
      });
      container.appendChild(btn);
    });
  }

  function renderAnswerKey() {
    const list = $("answerKeyList");
    let items = SPI_DATA.questions;

    if (state.akTopic !== "all") {
      items = items.filter((q) => q.topic === state.akTopic);
    }
    if (state.akType !== "all") {
      items = items.filter((q) => q.type === state.akType);
    }

    const qStr = state.akQuery.trim().toLowerCase();
    if (qStr) {
      items = items.filter(
        (q) =>
          q.question.toLowerCase().includes(qStr) ||
          q.explanation.toLowerCase().includes(qStr) ||
          (q.choices && q.choices.some((c) => c.toLowerCase().includes(qStr))) ||
          (q.correctDisplay && q.correctDisplay.toLowerCase().includes(qStr)) ||
          (q.correctReplacement && q.correctReplacement.toLowerCase().includes(qStr))
      );
    }

    $("akCount").textContent = `Showing ${items.length} of ${SPI_DATA.questions.length} questions`;
    list.innerHTML = "";

    const letters = ["A", "B", "C", "D"];
    items.forEach((q) => {
      const card = document.createElement("article");
      card.className = "ak-card";
      const choicesHtml = q.choices
        ? `<ul class="ak-choices">${q.choices
            .map((c, idx) => `<li><strong>${letters[idx] || idx + 1}.</strong> ${escapeHtml(c)}</li>`)
            .join("")}</ul>`
        : "";

      const ansLine =
        q.type === "mcq" || q.type === "tf"
          ? `✓ ${letters[q.answer] || q.answer + 1}. ${escapeHtml(q.choices[q.answer])}`
          : `✓ ${escapeHtml(formatCorrectAnswer(q))}`;

      card.innerHTML = `
        <div class="ak-head">
          <span class="ak-num">Q${q.id} • <span class="type-badge">${getTypeLabel(q.type)}</span></span>
          <span class="topic-tag">${escapeHtml(getTopicName(q.topic))}</span>
        </div>
        <p class="ak-question">${renderQuestionHtml(q.question)}</p>
        ${choicesHtml}
        <details class="ak-dropdown" ${state.akShowAll ? "open" : ""}>
          <summary>Show Answer &amp; Explanation</summary>
          <div class="ak-answer-body">
            <p class="ak-correct-line">${ansLine}</p>
            <p class="ak-explanation">${escapeHtml(q.explanation)}</p>
          </div>
        </details>
      `;
      list.appendChild(card);
    });
  }

  // ==================== REVIEWER ====================
  function renderReviewer() {
    const list = $("reviewerList");
    list.innerHTML = "";
    SPI_DATA.reviewer.forEach((sec, idx) => {
      const details = document.createElement("details");
      details.className = "rev-card";
      if (idx === 0) details.open = true;
      details.innerHTML = `
        <summary>${escapeHtml(sec.title)}</summary>
        <ul class="rev-body">
          ${sec.bullets.map((b) => `<li>${b}</li>`).join("")}
        </ul>
      `;
      list.appendChild(details);
    });
  }

  // ==================== EVENTS ====================
  function bindEvents() {
    $("themeToggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      persist();
    });

    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-view");
        state.view = target;
        document.querySelectorAll(".nav-item").forEach((b) => b.classList.toggle("active", b === btn));
        document.querySelectorAll(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${target}`));
        window.scrollTo({ top: 0, behavior: "instant" });
      });
    });

    $("modePractice").addEventListener("click", () => {
      state.mode = "practice";
      $("modePractice").classList.add("active");
      $("modePractice").setAttribute("aria-selected", "true");
      $("modeExam").classList.remove("active");
      $("modeExam").setAttribute("aria-selected", "false");
      startQuiz();
    });

    $("modeExam").addEventListener("click", () => {
      state.mode = "exam";
      $("modeExam").classList.add("active");
      $("modeExam").setAttribute("aria-selected", "true");
      $("modePractice").classList.remove("active");
      $("modePractice").setAttribute("aria-selected", "false");
      startQuiz();
    });

    $("shuffleBtn").addEventListener("click", () => {
      state.shuffle = !state.shuffle;
      $("shuffleBtn").classList.toggle("active", state.shuffle);
      startQuiz();
    });

    $("restartQuizBtn").addEventListener("click", startQuiz);

    $("flagBtn").addEventListener("click", () => {
      const q = state.deck[state.index];
      if (!q) return;
      if (state.flaggedIds.includes(q.id)) {
        state.flaggedIds = state.flaggedIds.filter((id) => id !== q.id);
      } else {
        state.flaggedIds.push(q.id);
      }
      persist();
      buildTopicPills();
      renderQuestion();
    });

    $("prevQBtn").addEventListener("click", () => {
      if (state.index > 0) {
        state.index--;
        renderQuestion();
      }
    });

    $("nextQBtn").addEventListener("click", () => {
      if (state.index < state.deck.length - 1) {
        state.index++;
        renderQuestion();
      } else {
        showSummary();
      }
    });

    $("finishExamBtn").addEventListener("click", () => {
      const { answered, total } = computeLiveScore();
      if (answered < total && !confirm(`You have ${total - answered} unanswered question(s). Finish exam anyway?`)) {
        return;
      }
      showSummary();
    });

    $("retakeBtn").addEventListener("click", startQuiz);
    $("drillMissedBtn").addEventListener("click", () => {
      state.topic = "missed";
      state.mode = "practice";
      $("modePractice").classList.add("active");
      $("modePractice").setAttribute("aria-selected", "true");
      $("modeExam").classList.remove("active");
      $("modeExam").setAttribute("aria-selected", "false");
      buildTopicPills();
      startQuiz();
    });

    // Flashcards
    const fcEl = $("flashcard");
    fcEl.addEventListener("click", () => fcEl.classList.toggle("flipped"));
    fcEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        fcEl.classList.toggle("flipped");
      }
    });

    $("fcPrevBtn").addEventListener("click", () => {
      if (state.fcIndex > 0) {
        state.fcIndex--;
        renderFlashcard();
      }
    });

    $("fcNextBtn").addEventListener("click", () => {
      if (state.fcIndex < state.fcDeck.length - 1) {
        state.fcIndex++;
        renderFlashcard();
      }
    });

    $("fcKnownBtn").addEventListener("click", () => {
      const card = state.fcDeck[state.fcIndex];
      if (!card) return;
      if (state.fcKnown.includes(card._id)) {
        state.fcKnown = state.fcKnown.filter((id) => id !== card._id);
      } else {
        state.fcKnown.push(card._id);
      }
      persist();
      renderFlashcard();
    });

    $("fcShuffleBtn").addEventListener("click", () => initFlashcards(true));
    $("fcResetBtn").addEventListener("click", () => {
      state.fcKnown = [];
      persist();
      initFlashcards(false);
    });

    // Answer Key
    $("akSearch").addEventListener("input", (e) => {
      state.akQuery = e.target.value;
      renderAnswerKey();
    });

    $("akToggleAllBtn").addEventListener("click", () => {
      state.akShowAll = !state.akShowAll;
      $("akToggleAllBtn").classList.toggle("active", state.akShowAll);
      $("akToggleAllBtn").textContent = state.akShowAll ? "🙈 Hide All" : "👁 Show All";
      document.querySelectorAll("#answerKeyList .ak-dropdown").forEach((el) => {
        el.open = state.akShowAll;
      });
    });
  }

  // Init
  loadSaved();
  applyTheme();
  bindEvents();
  buildTopicPills();
  buildTypePills();
  startQuiz();
  buildFcTopicPills();
  initFlashcards(false);
  buildAkTopicPills();
  buildAkTypePills();
  renderAnswerKey();
  renderReviewer();
})();
