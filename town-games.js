(() => {
  "use strict";

  const games = {
    gnomes: {
      label: "Ouvrir l’armoire des gnomes",
      place: "Sous-sol de Tweek Bros.",
      title: "L’affaire des slips",
      instruction: "Les gnomes ont tout mélangé. Ouvre deux tiroirs à la fois et retrouve les quatre paires.",
      reward: "Inventaire bouclé. Les gnomes sont prêts à passer à la phase suivante… dès qu’ils sauront laquelle.",
      episode: "S2 · E17",
    },
    signal: {
      label: "Brancher le récepteur",
      place: "Poste d’écoute de South Park",
      title: "Ils nous captent.",
      instruction: "Superpose ton signal bleu au tracé jaune, puis verrouille la fréquence. Deux transmissions arrivent de l’orbite.",
      reward: "Transmission décodée. Les visiteurs ont laissé des instructions à propos d’une vache et d’un certain Eric Cartman.",
      episode: "S1 · E1",
    },
  };
  const completed = new Set();
  const recordKey = (id, profileId) => "southtv.town.games.v1." + (profileId || "guest") + "." + id;

  function won(id, profileId) {
    const key = recordKey(id, profileId);
    if (completed.has(key)) return true;
    try { return localStorage.getItem(key) === "1"; }
    catch { return false; }
  }

  function element(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined) node.textContent = value;
    return node;
  }

  function button(className, label) {
    const node = element("button", className, label);
    node.type = "button";
    return node;
  }

  function shuffled(items) {
    const result = items.slice();
    for (let index = result.length - 1; index > 0; index--) {
      const swap = Math.floor(Math.random() * (index + 1));
      [result[index], result[swap]] = [result[swap], result[index]];
    }
    return result;
  }

  // Four screen-printed fabrics, cut to the same silhouette. The patterns also distinguish the pairs.
  const fabrics = [
    { name: "rayures", base: "#ed7d70", print: "#943e49" },
    { name: "pois", base: "#a9c5e1", print: "#4968a2" },
    { name: "éclairs", base: "#edc66e", print: "#92692e" },
    { name: "carreaux", base: "#99c9a8", print: "#417c6b" },
  ];

  function briefs(variant) {
    const canvas = element("canvas", "sg-fabric");
    canvas.width = 160;
    canvas.height = 110;
    canvas.setAttribute("aria-hidden", "true");
    const ctx = canvas.getContext("2d");
    if (!ctx) return canvas;
    const { base, print } = fabrics[variant];
    ctx.scale(2, 2);
    ctx.translate(3, 0);
    const shape = new Path2D("M9 10 L65 9 L68 27 Q56 27 48 45 L28 46 Q22 32 6 29 Z");
    ctx.save();
    ctx.translate(1, 2);
    ctx.fillStyle = "#201c1a55";
    ctx.fill(shape);
    ctx.restore();
    ctx.fillStyle = base;
    ctx.fill(shape);
    ctx.save();
    ctx.clip(shape);
    ctx.strokeStyle = ctx.fillStyle = print;
    if (variant === 0) {
      for (let y = 16; y < 50; y += 7) ctx.fillRect(4, y, 65, 3);
    } else if (variant === 1) {
      for (let row = 0; row < 5; row++) {
        for (let x = 6 + (row % 2) * 4; x < 73; x += 11) {
          ctx.beginPath();
          ctx.arc(x, 17 + row * 8, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (variant === 2) {
      for (const [x, y] of [[13, 18], [32, 18], [52, 18], [24, 31], [43, 31]]) {
        ctx.save();
        ctx.translate(x, y);
        ctx.fill(new Path2D("M4 0 L0 7 L4 7 L2 12 L10 4 L6 4 L9 0 Z"));
        ctx.restore();
      }
    } else {
      for (let x = 6; x < 75; x += 10) ctx.fillRect(x, 10, 3, 36);
      for (let y = 13; y < 50; y += 10) ctx.fillRect(6, y, 65, 2);
    }
    ctx.fillStyle = "#fff4d8";
    ctx.fillRect(5, 8, 65, 7);
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "#fff4d8";
    ctx.stroke(new Path2D("M4 26 Q21 27 30 47 M47 46 Q54 25 69 25"));
    ctx.restore();
    return canvas;
  }

  function playMemory(board, status, finish) {
    const inventory = element("div", "sg-inventory");
    const count = element("span", "sg-count", "0 / 4 paires");
    inventory.append(element("span", "", "Registre des gnomes"), count);
    const chest = element("div", "sg-chest");
    chest.setAttribute("role", "group");
    chest.setAttribute("aria-label", "Armoire à huit tiroirs");
    board.append(inventory, chest);

    const deck = shuffled([0, 0, 1, 1, 2, 2, 3, 3]);
    const drawers = [];
    const matched = new Set();
    let turns = 0;
    let revealed = [];

    function flip(index, state) {
      const node = drawers[index];
      node.dataset.state = state;
      const number = index + 1;
      const fabric = fabrics[deck[index]].name;
      node.setAttribute("aria-label", state === "closed" ? "Ouvrir le tiroir " + number :
        "Tiroir " + number + ", slip à " + fabric + (state === "matched" ? ", paire retrouvée" : ""));
      node.setAttribute("aria-disabled", String(state === "matched"));
    }

    function select(index) {
      if (matched.has(index)) return;
      if (revealed.length === 2) {
        for (const previous of revealed) flip(previous, "closed");
        revealed = [];
      }
      if (revealed.includes(index)) return;
      revealed.push(index);
      flip(index, "open");
      const first = revealed[0];
      if (revealed.length === 1) {
        status.textContent = "Slip à " + fabrics[deck[first]].name + ". Ouvre un deuxième tiroir.";
        return;
      }
      turns++;
      if (deck[first] !== deck[index]) {
        status.textContent = "Deux imprimés différents. Ouvre un tiroir pour réessayer.";
        return;
      }
      for (const item of revealed) {
        matched.add(item);
        flip(item, "matched");
      }
      revealed = [];
      const pairs = matched.size / 2;
      count.textContent = pairs + " / 4 paires";
      if (pairs === 4) {
        status.textContent = "Les quatre paires sont rangées en " + turns + " essais.";
        finish();
      } else {
        status.textContent = "Une paire à " + fabrics[deck[index]].name + " retrouvée !";
      }
    }
    deck.forEach((fabric, index) => {
      const node = button("sg-drawer", "");
      const face = element("span", "sg-drawer-face");
      const number = element("span", "sg-plate", String(index + 1).padStart(2, "0"));
      face.append(number, element("span", "sg-pull"));
      const inside = element("span", "sg-drawer-inside");
      inside.append(briefs(fabric), element("span", "sg-fabric-name", fabrics[fabric].name));
      node.append(face, inside);
      chest.append(node);
      drawers.push(node);
      flip(index, "closed");
      node.addEventListener("click", () => select(index));
    });
  }

  function scopeDisplay(canvas, target, frequency, gain) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const w = canvas.width, h = canvas.height;
    ctx.fillStyle = "#102a2b";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#30504c";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x < w; x += 30) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
    for (let y = 0; y < h; y += 20) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
    ctx.stroke();
    function trace(channel, level, color, dashed) {
      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = dashed ? 4 : 3;
      ctx.setLineDash(dashed ? [8, 6] : []);
      for (let x = 0; x <= w; x++) {
        const phase = (x / w) * (channel * .55 + .7) * Math.PI * 2;
        const y = h / 2 - (Math.sin(phase) + .21 * Math.sin(2 * phase)) * (8 + level * 4);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    trace(frequency, gain, "#83f3ff", false);
    trace(target[0], target[1], "#ffd774", true);
    ctx.setLineDash([]);
  }

  function playRadio(board, status, finish) {
    const receiver = element("div", "sg-receiver");
    const transmission = element("span", "", "Transmission 1 / 2");
    const head = element("div", "sg-radio-head");
    head.append(element("span", "sg-led"), transmission);
    const screen = element("canvas", "sg-scope");
    screen.width = 600;
    screen.height = 102;
    screen.setAttribute("aria-hidden", "true");
    const tuner = element("div", "sg-tuner");
    const readout = element("div", "sg-readout");
    const lock = button("sg-lock", "Verrouiller le signal");
    receiver.append(head, screen, tuner, readout, lock);
    board.append(receiver);

    const frequencies = shuffled([2, 3, 4, 5, 6, 7]);
    const gains = shuffled([2, 3, 4, 5, 6, 7]);
    let stage = 0;
    let target = [frequencies[stage], gains[stage]];

    function slider(title, unit) {
      const label = element("label", "sg-slider");
      const caption = element("span", "sg-slider-caption", title);
      const value = element("span", "sg-value", "1");
      const input = element("input");
      input.type = "range";
      input.min = "1";
      input.max = "7";
      input.step = "1";
      input.value = "1";
      input.setAttribute("aria-label", title);
      caption.append(value);
      label.append(caption, input);
      tuner.append(label);
      input.addEventListener("input", update);
      return { input, value, unit };
    }

    const channel = slider("Canal", "");
    const level = slider("Gain", " / 7");
    function update() {
      const x = Number(channel.input.value), y = Number(level.input.value);
      channel.value.textContent = String(x).padStart(2, "0");
      level.value.textContent = y + level.unit;
      scopeDisplay(screen, target, x, y);
      function guide(value, correct, title) {
        return title + (value === correct ? " calé" : value < correct ? " trop bas" : " trop haut");
      }
      const channelHint = guide(x, target[0], "Canal");
      const gainHint = guide(y, target[1], "Gain");
      channel.input.setAttribute("aria-valuetext", x + ", " + channelHint);
      level.input.setAttribute("aria-valuetext", y + ", " + gainHint);
      readout.textContent = channelHint + " · " + gainHint;
      receiver.dataset.locked = String(x === target[0] && y === target[1]);
    }
    lock.addEventListener("click", () => {
      if (Number(channel.input.value) !== target[0] || Number(level.input.value) !== target[1]) {
        status.textContent = "Parasites. " + readout.textContent + ".";
        return;
      }
      if (stage === 0) {
        stage++;
        transmission.textContent = "Transmission 2 / 2";
        status.textContent = "Message 1 reçu : « Ramenez la vache. » Une seconde balise répond.";
        target = [frequencies[stage], gains[stage]];
        update();
        channel.input.focus();
      } else {
        status.textContent = "Message 2 reçu : « Cartman repéré à l’arrêt de bus. Récupérez la sonde. »";
        channel.input.disabled = level.input.disabled = lock.disabled = true;
        finish();
      }
    });
    update();
  }

  let current = null;
  function open(id, { profileId = "guest", watch } = {}) {
    const game = games[id];
    if (!game || current) return;
    const returnFocus = document.activeElement;
    const dialog = element("dialog", "sg-dialog sg-" + id);
    dialog.setAttribute("aria-labelledby", "sgGameTitle");
    const paper = element("section", "sg-sheet");
    const header = element("header", "sg-header");
    const heading = element("div");
    const title = element("h2", "", game.title);
    title.id = "sgGameTitle";
    heading.append(element("p", "sg-place", game.place), title);
    const close = button("sg-close", "×");
    close.setAttribute("aria-label", "Fermer le jeu");
    header.append(heading, close);
    const rules = element("p", "sg-instruction", game.instruction);
    const board = element("div", "sg-board");
    const status = element("p", "sg-status", won(id, profileId) ? "Déjà résolu sur ce profil. À toi de rejouer." : "");
    status.setAttribute("role", "status");
    const prize = element("div", "sg-prize");
    prize.hidden = true;
    paper.append(header, rules, board, status, prize);
    dialog.append(paper);
    document.body.append(dialog);
    current = dialog;
    close.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    let launching = false;
    dialog.addEventListener("close", () => {
      current = null;
      dialog.remove();
      if (!launching && returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
    }, { once: true });

    function finish() {
      const key = recordKey(id, profileId);
      completed.add(key);
      try { localStorage.setItem(key, "1"); } catch { /* The in-memory stamp still works for this visit. */ }
      const receipt = element("div", "sg-receipt");
      receipt.append(element("strong", "", "Affaire classée"), element("p", "", game.reward));
      prize.append(receipt);
      if (typeof watch === "function") {
        const play = button("sg-play", "▶  Voir l’épisode  ·  " + game.episode);
        play.addEventListener("click", async () => {
          if (launching) return;
          launching = true;
          play.disabled = true;
          try {
            if (await watch() === false) throw new Error("Épisode absent");
            if (dialog.open) dialog.close();
          } catch {
            launching = false;
            play.disabled = false;
            status.textContent = "L’épisode est indisponible pour le moment.";
          }
        });
        prize.append(play);
      }
      prize.hidden = false;
      (prize.querySelector("button") || close).focus({ preventScroll: true });
      prize.scrollIntoView({ block: "nearest" });
    }
    if (id === "gnomes") playMemory(board, status, finish);
    else playRadio(board, status, finish);
    dialog.showModal();
  }
  window.SouthTVTownGames = { label: (id) => games[id]?.label, won, open };
})();
