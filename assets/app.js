const levels = [
  { level: "N5", title: "Beginner", focus: "Everyday words, basic kanji, and simple sentences.", words: ["学校", "先生", "日本語", "今日"] },
  { level: "N4", title: "Elementary", focus: "Daily conversation, common grammar, and more kanji compounds.", words: ["旅行", "仕事", "天気", "家族"] },
  { level: "N3", title: "Intermediate", focus: "Natural conversation, opinions, explanations, and workplace Japanese.", words: ["経験", "準備", "必要", "社会"] },
  { level: "N2", title: "Upper intermediate", focus: "News, business, formal expressions, and complex grammar.", words: ["言語", "判断", "影響", "制度"] },
  { level: "N1", title: "Advanced", focus: "Academic, professional, literary, and highly nuanced Japanese.", words: ["概念", "抽象", "緻密", "洞察"] }
];

const kanjiData = {
  "語": {
    level: "JLPT N5",
    meaning: "word · language · speech",
    onyomi: "ゴ · go",
    kunyomi: "かた.る · kata-ru",
    speak: "語",
    vocab: [
      { word: "日本語", reading: "にほんご · nihongo", meaning: "Japanese language" },
      { word: "英語", reading: "えいご · eigo", meaning: "English language" },
      { word: "単語", reading: "たんご · tango", meaning: "word / vocabulary" },
      { word: "言語", reading: "げんご · gengo", meaning: "language" },
      { word: "語る", reading: "かたる · kataru", meaning: "to tell / talk about" }
    ],
    example: {
      japanese: "日本語の単語を毎日覚えています。",
      romaji: "Nihongo no tango o mainichi oboete imasu.",
      english: "I memorise Japanese vocabulary every day."
    }
  },
  "学": {
    level: "JLPT N5",
    meaning: "learn · study · science",
    onyomi: "ガク · gaku",
    kunyomi: "まな.ぶ · mana-bu",
    speak: "学",
    vocab: [
      { word: "学校", reading: "がっこう · gakkō", meaning: "school" },
      { word: "学生", reading: "がくせい · gakusei", meaning: "student" },
      { word: "大学", reading: "だいがく · daigaku", meaning: "university" },
      { word: "留学", reading: "りゅうがく · ryūgaku", meaning: "studying abroad" },
      { word: "学ぶ", reading: "まなぶ · manabu", meaning: "to learn" }
    ],
    example: {
      japanese: "大学で日本語を学んでいます。",
      romaji: "Daigaku de nihongo o manande imasu.",
      english: "I am studying Japanese at university."
    }
  },
  "生": {
    level: "JLPT N5",
    meaning: "life · birth · grow",
    onyomi: "セイ / ショウ · sei / shō",
    kunyomi: "い.きる · i-kiru",
    speak: "生",
    vocab: [
      { word: "先生", reading: "せんせい · sensei", meaning: "teacher" },
      { word: "学生", reading: "がくせい · gakusei", meaning: "student" },
      { word: "生活", reading: "せいかつ · seikatsu", meaning: "daily life" },
      { word: "人生", reading: "じんせい · jinsei", meaning: "human life" },
      { word: "生きる", reading: "いきる · ikiru", meaning: "to live" }
    ],
    example: {
      japanese: "日本での生活は楽しいです。",
      romaji: "Nihon de no seikatsu wa tanoshii desu.",
      english: "Life in Japan is enjoyable."
    }
  }
};

const quizQuestions = [
  { word: "言語", reading: "げんご · gengo", answer: "language", options: ["language", "school", "teacher", "travel"] },
  { word: "学生", reading: "がくせい · gakusei", answer: "student", options: ["university", "student", "life", "word"] },
  { word: "生活", reading: "せいかつ · seikatsu", answer: "daily life", options: ["daily life", "vocabulary", "study abroad", "English"] },
  { word: "単語", reading: "たんご · tango", answer: "word / vocabulary", options: ["speech", "word / vocabulary", "school", "teacher"] }
];

let selectedKanji = "語";
let quizIndex = 0;
let score = 0;
let answered = 0;

function speakJapanese(text) {
  if (!("speechSynthesis" in window)) {
    alert("Audio is not supported in this browser.");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ja-JP";
  utterance.rate = 0.88;
  const japaneseVoice = window.speechSynthesis.getVoices().find(voice => voice.lang.startsWith("ja"));
  if (japaneseVoice) utterance.voice = japaneseVoice;
  window.speechSynthesis.speak(utterance);
}

function renderLevels() {
  const grid = document.getElementById("levelGrid");
  grid.innerHTML = levels.map((item, index) => `
    <button class="level-button ${index === 0 ? "active" : ""}" type="button" data-level="${index}">
      <strong>${item.level}</strong>
      <span>${item.title}</span>
      <small>${item.focus}</small>
    </button>
  `).join("");

  grid.querySelectorAll(".level-button").forEach(button => {
    button.addEventListener("click", () => {
      grid.querySelectorAll(".level-button").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      renderLevelPreview(levels[Number(button.dataset.level)]);
    });
  });
  renderLevelPreview(levels[0]);
}

function renderLevelPreview(item) {
  document.getElementById("levelPreview").innerHTML = `
    <div>
      <p class="eyebrow">${item.level} · ${item.title}</p>
      <h3>${item.focus}</h3>
      <p>Example vocabulary from this stage of the forest:</p>
    </div>
    <div class="level-words">${item.words.map(word => `<span>${word}</span>`).join("")}</div>
  `;
}

function renderKanjiPicker() {
  const picker = document.getElementById("kanjiPicker");
  picker.innerHTML = Object.keys(kanjiData).map(kanji => `
    <button class="kanji-button ${kanji === selectedKanji ? "active" : ""}" type="button" data-kanji="${kanji}">${kanji}</button>
  `).join("");

  picker.querySelectorAll(".kanji-button").forEach(button => {
    button.addEventListener("click", () => {
      selectedKanji = button.dataset.kanji;
      renderKanjiPicker();
      renderKanjiTree();
    });
  });
}

function renderKanjiTree() {
  const data = kanjiData[selectedKanji];
  document.getElementById("mainKanji").textContent = selectedKanji;
  document.getElementById("detailKanji").textContent = selectedKanji;
  document.getElementById("kanjiLevel").textContent = data.level;
  document.getElementById("kanjiMeaning").textContent = data.meaning;
  document.getElementById("onyomi").textContent = data.onyomi;
  document.getElementById("kunyomi").textContent = data.kunyomi;
  document.getElementById("branchA").textContent = data.vocab[0].word;
  document.getElementById("branchB").textContent = data.vocab[1].word;
  document.getElementById("branchC").textContent = data.vocab[2].word;
  document.getElementById("branchD").textContent = data.vocab[3].word;
  document.getElementById("exampleJapanese").textContent = data.example.japanese;
  document.getElementById("exampleRomaji").textContent = data.example.romaji;
  document.getElementById("exampleEnglish").textContent = data.example.english;

  document.getElementById("vocabList").innerHTML = data.vocab.map(item => `
    <div class="vocab-item">
      <div><strong>${item.word}</strong><br><span>${item.reading} — ${item.meaning}</span></div>
      <button type="button" data-speak="${item.word}">Listen</button>
    </div>
  `).join("");

  document.querySelectorAll("[data-speak]").forEach(button => {
    button.addEventListener("click", () => speakJapanese(button.dataset.speak));
  });
}

function renderQuiz() {
  const question = quizQuestions[quizIndex];
  document.getElementById("quizWord").textContent = question.word;
  document.getElementById("quizReading").textContent = question.reading;
  document.getElementById("quizFeedback").textContent = "";
  document.getElementById("nextQuestion").hidden = true;

  const options = document.getElementById("quizOptions");
  options.innerHTML = question.options.map(option => `
    <button class="quiz-option" type="button" data-answer="${option}">${option}</button>
  `).join("");

  options.querySelectorAll(".quiz-option").forEach(button => {
    button.addEventListener("click", () => {
      const correct = button.dataset.answer === question.answer;
      answered += 1;
      if (correct) score += 1;
      document.getElementById("score").textContent = `${score} / ${answered}`;
      options.querySelectorAll(".quiz-option").forEach(optionButton => {
        optionButton.disabled = true;
        if (optionButton.dataset.answer === question.answer) optionButton.classList.add("correct");
      });
      if (!correct) button.classList.add("wrong");
      document.getElementById("quizFeedback").textContent = correct
        ? "Correct. Your tree is growing."
        : `Not quite. ${question.word} means “${question.answer}.”`;
      document.getElementById("nextQuestion").hidden = false;
      speakJapanese(question.word);
    });
  });
}

const speakKanjiButton = document.getElementById("speakKanji");
if (speakKanjiButton) {
  speakKanjiButton.addEventListener("click", () => speakJapanese(kanjiData[selectedKanji].speak));
}
const speakExampleButton = document.getElementById("speakExample");
if (speakExampleButton) {
  speakExampleButton.addEventListener("click", () => speakJapanese(kanjiData[selectedKanji].example.japanese));
}
document.querySelectorAll("[data-speak]").forEach(button => {
  button.addEventListener("click", () => speakJapanese(button.dataset.speak));
});

if (document.getElementById("kanjiPicker")) {
  renderKanjiPicker();
  renderKanjiTree();
}

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

// Responsive mobile navigation for phones, tablets, laptops, and desktops.
(() => {
  const header = document.querySelector(".site-header");
  const nav = header?.querySelector("nav");
  if (!header || !nav || header.querySelector(".menu-toggle")) return;

  const toggle = document.createElement("button");
  toggle.className = "menu-toggle";
  toggle.type = "button";
  toggle.textContent = "☰";
  toggle.setAttribute("aria-label", "Open navigation menu");
  toggle.setAttribute("aria-expanded", "false");
  header.insertBefore(toggle, nav);

  const closeMenu = () => {
    header.classList.remove("nav-open");
    toggle.textContent = "☰";
    toggle.setAttribute("aria-label", "Open navigation menu");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const open = header.classList.toggle("nav-open");
    toggle.textContent = open ? "×" : "☰";
    toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("click", event => {
    if (!header.contains(event.target)) closeMenu();
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 820) closeMenu();
  });
})();
