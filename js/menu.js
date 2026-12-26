document.addEventListener("DOMContentLoaded", () => {
  const cardsGrid = document.querySelector(".cardsGrid");

  if (!cardsGrid) return;
  cardsGrid.innerHTML = "";

  rocnikData.forEach((item) => {
    let btnText = "POKRAČOVAT";
    if (item.progress === 0) {
      btnText = "ZAČÍT";
    }

    const cardHTML = `
      <div class="card">
        <div class="cardIcon">${item.icon}</div>
        <h2>${item.name}</h2>
        <p>${item.description}</p>
        <div>
          <div class="progressBar">
            <div class="fill" style="width: ${item.progress}%"></div>  
          </div>
        </div>
        <button type="button" class="btn" data-id="${item.id}">${btnText}</button>
      </div>
    `;
    cardsGrid.innerHTML += cardHTML;
  });

  // jeden listener na vsechny tlacitka - kdyz kliknu na tlacitko tak se do rocniku ulozi cislo kolikaty rocnik to je potreba do miniher kde to opennu podle rocniku
  cardsGrid.addEventListener("click", (event) => {
    const button = event.target.closest(".btn");
    if (!button) return;

    const rocnik = rocnikData.find((r) => r.id === Number(button.dataset.id));
    gameScreen.open(rocnik);
  });
});
