// minihra 1 - spoj cesky a anglicky slova
(() => {
  const PAIRS = 5;
  const SETS = 2; 
  const SECONDS = 15;
  const START_POINTS = 10;
  let set = 1;
  let timerId = null; // odpocet
  let deadline = 0;
  let timeLabel;
  let board, status, nextBtn;
  let words = []; // slova kteera tam jeste nebyly
  let allWords = [];
  let selected = null;
  let found = 0;
  let mistakes = 0;
  let roundSize = 0;

  // Fisher–Yates - shuffle
  function shuffle(array) {
    const a = [...array];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // vybere dvojice v jednom kole nejsou stejne
  function pickPairs() {
    if (words.length < PAIRS) words = shuffle(allWords);

    const picked = [];
    const rest = [];
    words.forEach((word) => {
      const duplicate = picked.some((p) => p.en === word.en || p.cz === word.cz);
      if (picked.length < PAIRS && !duplicate) picked.push(word);
      else rest.push(word);
    });
    words = rest;
    return picked;
  }

  function stopTimers() {
    clearInterval(timerId);
  }

  function startTimer() {
    stopTimers();
    deadline = Date.now() + SECONDS * 1000;
    showTime();
    timerId = setInterval(showTime, 200);
  }

  function showTime() {
    const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    timeLabel.textContent = `Sada ${set}/${SETS}, zbývá ${left} s, body: ${START_POINTS - mistakes}`;
    timeLabel.classList.toggle("low", left <= 5);
    if (left === 0) timeUp();
  }

  function timeUp() {
    stopTimers();
    board.querySelectorAll(".matchTile").forEach((t) => (t.disabled = true));
    status.textContent = "Čas vypršel! Body se nepřipsaly.";
    nextBtn.hidden = false;
  }

  function fail() {
    stopTimers();
    board.innerHTML = '<p class="matchFail">Tento level jsi nedal 😕</p>';
    status.textContent = "Máš 0 bodů.";
    nextBtn.hidden = false;
  }

  function newGame() {
    set = 1;
    mistakes = 0;
    newRound();
  }

  function newRound() {
    const pairs = pickPairs();
    roundSize = pairs.length;
    found = 0;
    selected = null;
    board.innerHTML = "";
    status.textContent = "Spoj české slovo s anglickým.";
    nextBtn.hidden = true;

    // leva cz prava en, v sloupci jsou promichany
    ["cz", "en"].forEach((lang) => {
      const column = document.createElement("div");
      column.className = "matchColumn";

      shuffle(pairs).forEach((pair) => {
        const tile = document.createElement("button");
        tile.type = "button";
        tile.className = "matchTile";
        tile.lang = lang === "cz" ? "cs" : "en";
        tile.textContent = pair[lang];
        tile.addEventListener("click", () => choose(tile, pair, lang));
        column.appendChild(tile);
      });

      board.appendChild(column);
    });

    startTimer();
  }

  function choose(tile, pair, lang) {
    // klik po vyprseni casu
    if (Date.now() >= deadline) return timeUp();

    // prvni kliknuti nebo klik ve stejnem sloupci
    if (!selected || selected.lang === lang) {
      const same = selected && selected.tile === tile;
      if (selected) selected.tile.classList.remove("selected");
      selected = same ? null : { tile, pair, lang };
      if (selected) tile.classList.add("selected");
      return;
    }

    const first = selected;
    selected = null;
    first.tile.classList.remove("selected");
    const tiles = [first.tile, tile];

    if (first.pair === pair) {
      tiles.forEach((t) => {
        t.classList.remove("wrong");
        t.classList.add("correct");
        t.disabled = true;
      });
      found++;
      status.textContent = "Správně!";

      if (found === roundSize) {
        stopTimers();
        if (set < SETS) {
          set++;
          status.textContent = "Výborně!";
          newRound();
        } else {
          const points = START_POINTS - mistakes;
          score.add(points);
          status.textContent = `Hotovo! Získané body: ${points}`;
          nextBtn.hidden = false;
          nextBtn.focus();
        }
      }
    } else {
      mistakes++;
      showTime();
      if (mistakes >= START_POINTS) return fail();
      status.textContent = "Špatně, zkus to znovu.";
      tiles.forEach((t) => t.classList.add("wrong"));
      setTimeout(() => tiles.forEach((t) => t.classList.remove("wrong")), 500);
    }
  }

  function start(container, lessonWords) {
    container.innerHTML = `
      <div class="matchGame">
        <p class="matchTime"></p>
        <div class="matchBoard"></div>
        <p class="matchStatus" aria-live="polite"></p>
        <button type="button" class="btn matchNext">HRÁT ZNOVU</button>
      </div>
    `;
    board = container.querySelector(".matchBoard");
    status = container.querySelector(".matchStatus");
    nextBtn = container.querySelector(".matchNext");
    timeLabel = container.querySelector(".matchTime");
    nextBtn.addEventListener("click", newGame);

    allWords = lessonWords;
    words = shuffle(allWords);
    newGame();
    return stopTimers;
  }

  games.push({ name: "Spojování slovíček", start });
})();
