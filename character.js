(() => {
  "use strict";

  const config = window.BasementCharacter;
  const canvas = document.getElementById("characterPreview");
  const ctx = canvas.getContext("2d");
  const previewName = document.getElementById("previewName");
  const saveStatus = document.getElementById("saveStatus");
  const categories = ["appearance", "hairstyle", "outfit", "color"];
  const loaded = config.load();
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let character = loaded.character;

  function drawPreview(time) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const glow = ctx.createRadialGradient(160, 176, 12, 160, 176, 142);
    glow.addColorStop(0, "#d4bd7a18");
    glow.addColorStop(1, "#d4bd7a00");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#b8a77b20";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(48, 296);
    ctx.lineTo(272, 296);
    ctx.stroke();
    config.draw(ctx, character, {
      x: 160,
      y: 205,
      facing: 0,
      scale: 6.5,
      bob: reduceMotion ? 0 : Math.sin(time / 420) * 1.4
    });
  }

  function animatePreview(time) {
    drawPreview(time);
    if (!reduceMotion) requestAnimationFrame(animatePreview);
  }

  function updateChoiceStates() {
    document.querySelectorAll(".option-button").forEach((button) => {
      button.setAttribute("aria-pressed", String(character[button.dataset.category] === button.dataset.choice));
    });
  }

  function renderChoices() {
    categories.forEach((category) => {
      const container = document.getElementById(`${category}Choices`);
      container.replaceChildren();
      config.choices[category].forEach((choice) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "option-button";
        button.dataset.category = category;
        button.dataset.choice = choice.id;
        button.setAttribute("aria-pressed", String(character[category] === choice.id));
        const swatch = document.createElement("span");
        swatch.className = "option-swatch";
        swatch.style.backgroundColor = choice.color;
        swatch.setAttribute("aria-hidden", "true");
        const label = document.createElement("span");
        label.textContent = choice.label;
        button.append(swatch, label);
        button.addEventListener("click", () => {
          character[category] = choice.id;
          saveStatus.textContent = "Unsaved changes. Save to use this character in-game.";
          saveStatus.classList.remove("error");
          updateChoiceStates();
          updatePreviewName();
          drawPreview(performance.now());
        });
        container.append(button);
      });
    });
  }

  function updatePreviewName() {
    const outfit = config.choices.outfit.find((choice) => choice.id === character.outfit);
    const color = config.choices.color.find((choice) => choice.id === character.color);
    previewName.textContent = `${outfit.label} · ${color.label}`;
  }

  function saveCharacter(startGame) {
    try {
      character = config.save(character);
      saveStatus.textContent = "Character saved. It will appear in your next game.";
      saveStatus.classList.remove("error");
      if (startGame) window.location.href = "index.html?start=1";
    } catch (error) {
      saveStatus.textContent = `Couldn't save character: ${error.message}`;
      saveStatus.classList.add("error");
    }
  }

  document.getElementById("saveCharacter").addEventListener("click", () => saveCharacter(false));
  document.getElementById("saveAndPlay").addEventListener("click", () => saveCharacter(true));
  document.getElementById("resetCharacter").addEventListener("click", () => {
    character = { ...config.defaults };
    saveStatus.textContent = "Default look selected. Save to apply it.";
    saveStatus.classList.remove("error");
    updateChoiceStates();
    updatePreviewName();
    drawPreview(performance.now());
  });
  window.addEventListener("storage", (event) => {
    if (event.key !== config.storageKey && event.key !== null) return;
    const updated = config.load();
    character = updated.character;
    saveStatus.textContent = updated.error || "Loaded saved character from another tab.";
    saveStatus.classList.toggle("error", Boolean(updated.error));
    updateChoiceStates();
    updatePreviewName();
    drawPreview(performance.now());
  });

  if (loaded.error) {
    saveStatus.textContent = loaded.error;
    saveStatus.classList.add("error");
  }
  renderChoices();
  updateChoiceStates();
  updatePreviewName();
  if (reduceMotion) drawPreview(0);
  else requestAnimationFrame(animatePreview);
})();
