(function () {
  const grid = document.getElementById("game-grid");
  const games = Array.isArray(window.SPOKO_GAMES) ? window.SPOKO_GAMES : [];
  const visuals = {
    crossword: '<div class="crossword-art" aria-hidden="true"><span>K</span><span>Ř</span><span>Í</span><span>Ž</span><span>O</span><span>V</span><span>K</span><span>Y</span><span>Č</span><span>E</span><span>S</span><span>K</span><span>É</span><span>H</span><span>R</span><span>A</span><span>J</span><span>!</span><span> </span><span> </span></div>',
    wordsearch: '<div class="letter-board" aria-hidden="true"><span>P</span><span>O</span><span>L</span><span>E</span><span>S</span><span>R</span><span>H</span><span>R</span><span>A</span><span>Y</span><span>K</span><span>A</span><span>M</span><span>A</span><span>R</span><span>Á</span><span>D</span><span>I</span><span>T</span><span>E</span></div>',
    sudoku: '<div class="sudoku-art" aria-hidden="true"><span>5</span><span></span><span>2</span><span>8</span><span>1</span><span></span><span>7</span><span>4</span><span>9</span></div>',
    piskvorky: '<div class="piskvorky-art" aria-hidden="true"><span>X</span><span>O</span><span></span><span></span><span>X</span><span></span><span>O</span><span></span><span>X</span></div>',
    music: '<div class="music-art" aria-hidden="true"><span>𝄞</span><i>♪</i><b>♫</b></div>',
    coop: '<div class="coop-icons" aria-hidden="true"><div class="coop-avatar one">✦</div><div class="coop-link">↔</div><div class="coop-avatar two">★</div></div>',
    placeholder: '<div class="coop-icons" aria-hidden="true"><div class="coop-avatar one">✧</div><div class="coop-avatar two">?</div></div>'
  };
  function createCard(game) {
    const available = game.status === "available" && Boolean(game.href);
    const card = document.createElement(available ? "a" : "article");
    card.className = "game-card" + (available ? "" : " disabled");
    if (available) {
      card.href = game.href;
      card.target = game.href.startsWith("http") ? "_blank" : "_self";
      if (card.target === "_blank") card.rel = "noopener noreferrer";
      card.setAttribute("aria-label", game.title + " — otevřít hru");
    }
    const visual = document.createElement("div");
    visual.className = "game-visual visual-" + (game.visual || "placeholder");
    visual.innerHTML = visuals[game.visual] || visuals.placeholder;
    if (!available) {
      const stamp = document.createElement("span");
      stamp.className = "coming-stamp";
      stamp.textContent = game.status === "coming-soon" ? "JIŽ BRZY" : "PŘIPRAVUJEME";
      visual.appendChild(stamp);
    }
    const info = document.createElement("div");
    info.className = "game-info";
    const category = document.createElement("div");
    category.className = "game-meta";
    category.textContent = game.category || "HRA";
    const title = document.createElement("h3");
    title.textContent = game.title;
    const description = document.createElement("p");
    description.textContent = game.description || "";
    const action = document.createElement("div");
    action.className = "game-action";
    const actionText = document.createElement("span");
    actionText.textContent = available ? (game.action || "Hrát hru") : (game.action || "Připravujeme");
    const arrow = document.createElement("span");
    arrow.textContent = available ? "↗" : "…";
    action.append(actionText, arrow);
    info.append(category, title, description, action);
    card.append(visual, info);
    return card;
  }
  games.forEach((game) => grid.appendChild(createCard(game)));
  document.getElementById("year").textContent = String(new Date().getFullYear());
})();