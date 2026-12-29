(() => {
  "use strict";

  const storageKey = "g0231-character";
  const defaults = {
    appearance: "pale",
    hairstyle: "cropped",
    outfit: "field",
    color: "moss"
  };
  const choices = {
    appearance: [
      { id: "pale", label: "PALE", color: "#d2ae91" },
      { id: "warm", label: "WARM", color: "#ac795a" },
      { id: "umber", label: "UMBER", color: "#765340" }
    ],
    hairstyle: [
      { id: "cropped", label: "CROPPED", color: "#292520" },
      { id: "long", label: "LONG", color: "#382c27" },
      { id: "shaved", label: "SHAVED", color: "#51483e" },
      { id: "tied", label: "TIED BACK", color: "#332921" }
    ],
    outfit: [
      { id: "field", label: "FIELD COAT", color: "#465140" },
      { id: "utility", label: "UTILITY VEST", color: "#555048" },
      { id: "raincoat", label: "RAINCOAT", color: "#413e39" }
    ],
    color: [
      { id: "moss", label: "MOSS", color: "#465140" },
      { id: "charcoal", label: "CHARCOAL", color: "#535452" },
      { id: "rust", label: "RUST", color: "#754038" },
      { id: "ochre", label: "OCHRE", color: "#77613a" }
    ]
  };

  function defaultCharacter() {
    return { ...defaults };
  }

  function normalize(value) {
    const character = defaultCharacter();
    let invalid = !value || typeof value !== "object" || Array.isArray(value);
    if (!invalid) {
      Object.keys(defaults).forEach((category) => {
        const valid = choices[category].some((choice) => choice.id === value[category]);
        if (valid) character[category] = value[category];
        else invalid = true;
      });
    }
    return { character, invalid };
  }

  function load() {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved === null) return { character: defaultCharacter(), error: "" };
      const result = normalize(JSON.parse(saved));
      return {
        character: result.character,
        error: result.invalid ? "Some saved choices were invalid; defaults are shown for those options." : ""
      };
    } catch {
      return { character: defaultCharacter(), error: "The saved character could not be read. Defaults are shown." };
    }
  }

  function save(value) {
    const result = normalize(value);
    if (result.invalid) throw new Error("Choose a valid option in each category before saving.");
    window.localStorage.setItem(storageKey, JSON.stringify(result.character));
    return result.character;
  }

  function draw(ctx, character, position) {
    const appearance = choices.appearance.find((choice) => choice.id === character.appearance);
    const outfit = character.outfit;
    const garment = choices.color.find((choice) => choice.id === character.color);
    const scale = position.scale || 1;
    const bob = position.bob || 0;
    const gait = position.moving ? Math.sin(position.walkPhase || 0) * 2.5 : 0;

    ctx.save();
    ctx.translate(position.x, position.y + bob);
    ctx.scale(scale, scale);
    ctx.rotate(position.facing || 0);

    ctx.fillStyle = "#060707";
    ctx.beginPath();
    ctx.ellipse(0, 8, 14, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = garment.color;
    ctx.strokeStyle = "#282724";
    ctx.lineWidth = 3.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-4, 8);
    ctx.lineTo(-6 + gait, 15);
    ctx.moveTo(4, 8);
    ctx.lineTo(6 - gait, 15);
    ctx.stroke();
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-6 + gait, 15);
    ctx.lineTo(-9, 16);
    ctx.moveTo(6 - gait, 15);
    ctx.lineTo(9, 16);
    ctx.stroke();
    ctx.strokeStyle = garment.color;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(-7, -5);
    ctx.lineTo(-11 - gait, 1);
    ctx.lineTo(-10 - gait, 7);
    ctx.moveTo(7, -5);
    ctx.lineTo(11 + gait, 1);
    ctx.lineTo(10 + gait, 7);
    ctx.stroke();

    ctx.beginPath();
    if (outfit === "raincoat") {
      ctx.moveTo(-7, -9);
      ctx.lineTo(-10, 4);
      ctx.lineTo(-12, 12);
      ctx.quadraticCurveTo(0, 17, 12, 12);
      ctx.lineTo(10, 4);
      ctx.lineTo(7, -9);
      ctx.quadraticCurveTo(0, -14, -7, -9);
    } else {
      ctx.ellipse(0, 0, outfit === "utility" ? 10 : 9, 12, 0, 0, Math.PI * 2);
    }
    ctx.fill();

    if (outfit === "utility") {
      ctx.fillStyle = "#282a27";
      ctx.beginPath();
      ctx.moveTo(-6, -8);
      ctx.lineTo(-2, -4);
      ctx.lineTo(-2, 10);
      ctx.lineTo(-8, 7);
      ctx.closePath();
      ctx.moveTo(6, -8);
      ctx.lineTo(2, -4);
      ctx.lineTo(2, 10);
      ctx.lineTo(8, 7);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#c0a76c";
      ctx.fillRect(-6, 3, 3, 3);
      ctx.fillRect(3, 3, 3, 3);
    } else if (outfit === "raincoat") {
      ctx.strokeStyle = "#c2b9a366";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-4, -7);
      ctx.lineTo(0, -2);
      ctx.lineTo(4, -7);
      ctx.stroke();
    } else {
      ctx.strokeStyle = "#d4c39655";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-6, 5);
      ctx.lineTo(6, 5);
      ctx.stroke();
    }

    ctx.fillStyle = appearance.color;
    ctx.beginPath();
    ctx.arc(0, -8, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#29231f";
    ctx.beginPath();
    if (character.hairstyle === "long") {
      ctx.moveTo(-6, -12);
      ctx.quadraticCurveTo(-7, -18, 0, -18);
      ctx.quadraticCurveTo(7, -18, 6, -12);
      ctx.lineTo(7, -2);
      ctx.lineTo(4, -5);
      ctx.lineTo(3, -13);
      ctx.lineTo(-3, -13);
      ctx.lineTo(-4, -4);
      ctx.lineTo(-7, -2);
      ctx.closePath();
    } else if (character.hairstyle === "cropped") {
      ctx.moveTo(-6, -10);
      ctx.quadraticCurveTo(-6, -17, 0, -16);
      ctx.quadraticCurveTo(6, -17, 6, -10);
      ctx.lineTo(3, -12);
      ctx.lineTo(-3, -12);
      ctx.closePath();
    } else if (character.hairstyle === "tied") {
      ctx.moveTo(-6, -10);
      ctx.quadraticCurveTo(-6, -17, 0, -16);
      ctx.quadraticCurveTo(6, -17, 6, -10);
      ctx.lineTo(3, -12);
      ctx.lineTo(-3, -12);
      ctx.closePath();
      ctx.ellipse(0, -17, 2.5, 2, 0, 0, Math.PI * 2);
    } else {
      ctx.ellipse(0, -12, 5, 1.5, 0, Math.PI, Math.PI * 2);
    }
    ctx.fill();

    ctx.fillStyle = "#d4bd7a";
    ctx.fillRect(-3, -19, 6, 3);
    ctx.restore();
  }

  window.BasementCharacter = Object.freeze({
    storageKey,
    defaults: Object.freeze(defaultCharacter()),
    choices: Object.freeze(choices),
    load,
    save,
    draw
  });
})();
