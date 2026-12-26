/* cela obrazovka okno, vyber lekce a spusteni minihry*/
const gameScreen = (() => {
  let dialog, title, backBtn, content;
  let rocnikName = "";
  let lessons = [];
  let stopGame = null;

  function createDialog() {
    dialog = document.createElement("dialog");
    dialog.className = "gameScreen";
    dialog.innerHTML = `
      <header class="screenHeader">
        <button type="button" class="screenBtn screenBack">← Lekce</button>
        <h2></h2>
        <button type="button" class="screenBtn screenClose" aria-label="Zavřít">✕</button>
      </header>
      <div class="screenContent"></div>
    `;
    document.body.appendChild(dialog);

    title = dialog.querySelector("h2");
    backBtn = dialog.querySelector(".screenBack");
    content = dialog.querySelector(".screenContent");

    backBtn.addEventListener("click", showLessons);
    dialog.querySelector(".screenClose").addEventListener("click", () => {
      endGame();
      dialog.close();
    });
    dialog.addEventListener("cancel", endGame); // kdyz dam ESCAPE tak se ukonci hra a nepobezi furt na pozadi ikdyz bych ji nevidel
  }

  function endGame() {
    if (stopGame) stopGame();
    stopGame = null;
  }

  function showLessons() {
    endGame();
    title.textContent = rocnikName;
    backBtn.hidden = true;
    content.innerHTML = "";

    const list = document.createElement("div");
    list.className = "lessonList";
    lessons.forEach((lekce) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "btn lessonBtn";
      button.textContent = lekce.nazev;
      button.addEventListener("click", () => startLesson(lekce));
      list.appendChild(button);
    });
    content.appendChild(list);
  }

  function startLesson(lekce) {
    title.textContent = lekce.nazev;
    backBtn.hidden = false;
    content.innerHTML = "";

    const game = games[Math.floor(Math.random() * games.length)];
    stopGame = game.start(content, lekce.slovicka);
  }

  function open(rocnik) {
    const data = slovickaData.find((r) => r.rocnikId === rocnik.id);
    if (!data) return;

    if (!dialog) createDialog();
    rocnikName = rocnik.name;
    lessons = data.lekce;
    showLessons();
    dialog.showModal();
  }

  return { open };
})();
