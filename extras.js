(() => {
  "use strict";

  const places = [
    { id: "bus", name: "Arrêt de bus", x: 27, y: 73, district: "Quartier des garçons", still: "busstop", episode: [1, 1], copy: "Sous le panneau jaune, Stan, Kyle, Cartman et Kenny attendent le bus. C’est ici que commence le tout premier épisode." },
    { id: "butters", name: "Chez les Stotch", x: 37, y: 73, district: "Quartier des garçons", still: "stotch-house", episode: [6, 6], copy: "La maison de Butters est la première depuis l’arrêt. À l’intérieur, une nouvelle identité se prépare. Place au professeur Chaos." },
    { id: "cartman", name: "Chez Cartman", x: 48, y: 73, district: "Quartier des garçons", still: "cartman-house", episode: [3, 7], copy: "La maison d’Eric et de Liane, au 28201 E. Bonanza Street. Garde un œil sur le chat et regarde près de la porte." },
    { id: "marsh", name: "Chez les Marsh", x: 59, y: 73, district: "Quartier des garçons", still: "marsh-house", episode: [1, 4], copy: "La maison verte de Stan, Sharon, Shelly et Randy. Dans leur premier épisode, Stan vient d’adopter un chien qui s’appelle Sparky." },
    { id: "kyle", name: "Chez les Broflovski", x: 74, y: 73, district: "Quartier des garçons", still: "broflovski-house", episode: [6, 13], copy: "Juste avant les rails, chez Kyle et Ike. Les garçons ont pour mission de rendre un DVD au vidéoclub." },
    { id: "kenny-house", name: "Chez les McCormick", x: 88, y: 73, district: "Quartier des garçons", still: "mccormick-house", episode: [2, 10], copy: "De l’autre côté du chemin de fer, la maison de Kenny est un petit pavillon isolé. Dans cet épisode, les parents organisent une soirée pyjama chez lui." },
    { id: "school", name: "École élémentaire", x: 12, y: 49, district: "Centre-ville", still: "school", episode: [14, 10], copy: "Le bureau de Mr Mackey est au bout du couloir. On y parle de casiers encombrés et de rêves un peu trop réalistes, m’voyez." },
    { id: "tweek", name: "Tweek Bros.", x: 39, y: 45, district: "Centre-ville", still: "tweek-bros", episode: [2, 17], copy: "Prends un café chez les parents de Tweek, puis cherche ce que les gnomes ont laissé derrière la boutique." },
    { id: "tom", name: "Tom’s Rhinoplasty", x: 50, y: 45, district: "Centre-ville", still: "downtown", episode: [1, 11], copy: "Pousse la porte du cabinet de chirurgie esthétique de Main Street. Mr Garrison en ressortira avec une tout autre tête." },
    { id: "townhall", name: "Mairie", x: 61, y: 45, district: "Centre-ville", still: "city-hall", episode: [25, 3], copy: "Sous le grand dôme, la maire s’occupe de la réputation de South Park. Aujourd’hui, il est question de déménagement et d’image publique." },
    { id: "wok", name: "City Wok", x: 56, y: 23, district: "Centre-ville", still: "city-wok", episode: [6, 11], copy: "Enseigne rouge, tuiles bleues et deux lions à l’entrée. Pour les questions de muraille, demande à M. Lu Kim." },
    { id: "planetarium", name: "Planétarium", x: 91, y: 39, district: "Centre-ville", episode: [2, 11], copy: "Une projection d’étoiles, un fauteuil confortable et une irrépressible envie de revenir demain." },
    { id: "pond", name: "Étang de Stark", x: 15, y: 30, district: "Alentours", episode: [1, 9], copy: "La glace recouvre l’étang. En hiver, les garçons s’y retrouvent et la ville prépare ses chants de Noël." },
    { id: "pitch", name: "Terrain de baseball", x: 11, y: 67, district: "Alentours", episode: [9, 5], copy: "Les enfants veulent perdre pour profiter de leurs vacances. Sur les gradins, Randy a une stratégie très différente." },
    { id: "center", name: "Salle polyvalente", x: 39, y: 90, district: "Alentours", episode: [16, 8], copy: "Une réunion publique sur le sport tourne à la démonstration de Sarcastaball." },
    { id: "farm", name: "Ferme Tégrité", x: 61, y: 91, district: "Alentours", episode: [22, 4], copy: "Randy a troqué la ville pour la campagne. Son idée de la vie tranquille n’a pas duré très longtemps." },
    { id: "casa", name: "Casa Bonita", x: 94, y: 93, district: "Excursion à Lakewood", still: "casa-bonita", episode: [7, 11], copy: "Direction Lakewood, près de Denver. Cartman est prêt à tout pour les grottes, les plongeurs et les sopapillas." },
  ];

  const secrets = [
    { id: "snack", name: "Paquet de Cheesy Poofs", x: 43, y: 70, color: "#e18b3b", mark: "◆", hint: "Inspecte le bord de l’allée près de chez Cartman.", episode: [2, 11], copy: "Le goûter préféré de Cartman. Sur le paquet, un casting pour la prochaine publicité." },
    { id: "toque", name: "Toque de laine", x: 24.7, y: 66.8, color: "#d85c41", mark: "●", hint: "Quelqu’un a laissé tomber quelque chose dans la neige à gauche de l’arrêt de bus.", episode: [1, 1], copy: "Une petite toque abandonnée. Avec le froid du Colorado, son propriétaire ne devrait pas tarder à revenir." },
    { id: "note", name: "Note de Mr Mackey", x: 15.7, y: 46.2, color: "#fff1bd", mark: "▣", hint: "Cherche un papier près des marches de l’école.", episode: [14, 10], copy: "Sur ce petit papier, on lit seulement « M’voyez ». Pas besoin de signature." },
    { id: "gnomes", name: "Plan des gnomes", x: 43.5, y: 37, color: "#d99ec2", mark: "▤", hint: "Regarde derrière le marchand de café.", episode: [2, 17], copy: "Phase 1 : récupérer les slips. Phase 2 : … Le plan s’arrête pile là où ça devient intéressant." },
    { id: "towel", name: "Serviette mauve", x: 20.4, y: 25.8, color: "#bca2e1", mark: "▰", hint: "Un objet mauve traîne au bord de l’étang de Stark.", episode: [5, 8], copy: "Une serviette que tu pourrais emporter partout. Curieusement, elle a l’air de très bien s’en sortir toute seule." },
    { id: "mysterion", name: "Badge de Mystérion", x: 86, y: 45, color: "#918bd7", mark: "?", hint: "Scrute l’ombre entre la maison et le planétarium.", episode: [13, 2], copy: "Un point d’interrogation violet. Le nom de son propriétaire reste un mystère… pour presque tout le monde." },
    { id: "ticket", name: "Ticket de la grotte", x: 81, y: 93, color: "#f5c46a", mark: "★", hint: "Fouille la neige à droite de Casa Bonita.", episode: [7, 11], copy: "Un ticket donne accès à la grotte. Les sopapillas se demandent séparément." },
    { id: "ball", name: "Balle de baseball", x: 16.4, y: 63.4, color: "#fff5db", mark: "●", hint: "Une balle a dépassé la clôture du terrain.", episode: [9, 5], copy: "Un souvenir du championnat. Elle a sans doute volé plus loin que prévu." },
    { id: "doorbell", name: "Sonnette de Cartman", x: 49.3, y: 67.2, color: "#e18365", mark: "!", hint: "Regarde à droite de la porte de Cartman.", episode: [3, 7], copy: "Une sonnette bricolée. Elle conduit à un screamer avec la voix VF de Cartman quand tu l’actives.", action: "screamer" },
    { id: "intercom", name: "Interphone de l’école", x: 10.5, y: 42.8, color: "#8fc5cf", mark: "▣", hint: "Cherche un petit boîtier à gauche des marches de l’école.", episode: [14, 10], copy: "Le micro du bureau de Mr Mackey est resté branché. Il reste une annonce à écouter.", action: "mackey" },
    { id: "kenny-message", name: "Talkie-walkie de Kenny", x: 28.8, y: 68.3, color: "#f0a255", mark: "◉", hint: "Un talkie-walkie orange traîne sous la pancarte de l’arrêt de bus.", episode: [1, 1], copy: "La réception est mauvaise, mais tu reconnaîtras ce rire sans difficulté.", action: "kenny" },
    { id: "randy-radio", name: "Radio du terrain", x: 6.8, y: 66.8, color: "#d5a5a9", mark: "♪", hint: "Fouille au bord du terrain de baseball, côté rue.", episode: [9, 5], copy: "L’arbitre a rayé la dernière annonce. Randy a laissé sa version de l’incident sur la bande.", action: "randy" },
    { id: "remote", name: "Télécommande perdue", x: 22.1, y: 61, color: "#d9c3a3", mark: "▤", hint: "Cherche une télécommande sur le trottoir entre les maisons et le centre-ville.", episode: [6, 13], copy: "Cette télécommande capte toutes les saisons. Chaque pression propose un autre épisode du catalogue.", action: "random" },
    { id: "night-switch", name: "Interrupteur municipal", x: 66.4, y: 87.6, color: "#bac5e3", mark: "☾", hint: "Une borne près de la ferme contrôle l’éclairage de la ville.", episode: [9, 8], copy: "Personne n’a expliqué pourquoi cet interrupteur agit sur tout le Colorado. Il est toujours sous tension.", action: "night" },
    { id: "signal", name: "Balise inconnue", x: 73.3, y: 54.8, color: "#a7cf91", mark: "◈", hint: "Au-dessus de la maison de Kyle, un point vert clignote dans la neige.", episode: [1, 1], copy: "Elle capte un signal bizarre venu de la ville. Son radar peut te donner un autre indice.", action: "radar" },
  ];

  const hatPalette = [["Comme la tenue", "auto"], ["Bleu nuit", "#124a80"], ["Turquoise", "#259ba6"], ["Vert", "#2f9f35"], ["Orange", "#ef691c"], ["Violet", "#9d64ad"], ["Noir", "#262328"], ["Crème", "#fff1c8"]];
  const trimPalette = [["Selon la pièce", "auto"], ["Rouge", "#c5223b"], ["Jaune", "#f7d52b"], ["Vert sapin", "#24823e"], ["Brun", "#774324"], ["Rose", "#e75b96"], ["Noir", "#262328"], ["Blanc", "#f8f6e8"]];
  const choices = {
    background: ["Décor", [["Montagnes", "snow"], ["Nuit étoilée", "night"], ["Rose", "pink"], ["Menthe", "mint"], ["Tournesol", "yellow"], ["Casiers", "lockers"], ["Gymnase", "gym"], ["Arrêt de bus", "bus"], ["Image transparente", "transparent"]]],
    skin: ["Carnation", [["Beige clair", "#ffdcc1"], ["Beige doré", "#edbc8e"], ["Miel", "#c98c5f"], ["Brun", "#a7654a"], ["Brun foncé", "#724934"], ["Pêche", "#f8d3a6"]]],
    hair: ["Coiffure", [["Mèche", "quiff"], ["Boucles", "curls"], ["Carré", "bob"], ["Pointes", "spikes"], ["Rasée", "none"], ["Méchettes", "tuft"], ["Longs", "long"], ["Deux couettes", "pigtails"]]],
    hairColor: ["Couleur des cheveux", [["Châtain", "#593424"], ["Noir", "#263041"], ["Blond", "#efbd58"], ["Roux", "#ae5533"], ["Prune", "#64356e"], ["Jaune vif", "#f7df38"], ["Noir charbon", "#252024"]]],
    hat: ["Couvre-chef", [["Aucun", "none"], ["Bonnet à pompon", "beanie"], ["Capuche", "hood"], ["Casquette", "cap"], ["Chapka", "earflaps"], ["Couronne", "crown"], ["Bonnet à bord fin", "cuff"], ["Béret", "beret"]]],
    eyes: ["Yeux", [["Classiques", "classic"], ["Surpris", "wide"], ["Malicieux", "sly"], ["Fermés", "closed"]]],
    mouth: ["Expression", [["Sourire", "smile"], ["Neutre", "neutral"], ["Surpris", "surprised"], ["Boudeur", "grumpy"]]],
    coat: ["Tenue", [["Manteau", "coat"], ["Parka", "parka"], ["Pull rayé", "sweater"], ["Écharpe", "scarf"], ["Blouson", "varsity"], ["Salopette", "overalls"]]],
    color: ["Couleur de la tenue", [["Rouge", "#c74339"], ["Orange", "#e98730"], ["Bleu", "#4875ae"], ["Vert", "#54946b"], ["Violet", "#895099"], ["Turquoise", "#2f9295"], ["Carmin", "#c42137"], ["Orange vif", "#ef691c"], ["Marron", "#70452f"], ["Menthe", "#64bcaa"], ["Parme", "#a87bb5"]]],
    extra: ["Accessoire", [["Aucun", "none"], ["Lunettes", "glasses"], ["Taches de rousseur", "freckles"], ["Moustache", "mustache"], ["Pansement", "patch"], ["Cache-œil", "eyepatch"]]],
    prop: ["À la main", [["Rien", "none"], ["Talkie-walkie", "radio"], ["Lait chocolaté", "milk"], ["Ballon", "ball"], ["Drapeau", "flag"], ["Baguette", "wand"]]],
    build: ["Silhouette", [["Classique", "classic"], ["Ronde", "round"], ["Élancée", "slim"], ["Petite", "small"]]],
    hatColor: ["Couleur du chapeau", hatPalette],
    trim: ["Bord du chapeau", trimPalette],
    gloves: ["Mains et moufles", [["Selon la tenue", "auto"], ["Sans moufles", "skin"], ...trimPalette.slice(1)]],
    pants: ["Pantalon", [["Bleu ardoise", "#354053"], ["Marron", "#594131"], ["Orange", "#dd5917"], ["Vert forêt", "#2d6243"], ["Bleu nuit", "#27517c"], ["Turquoise", "#477b83"], ["Noir", "#332833"]]],
  };
  const defaultDesign = Object.fromEntries(Object.keys(choices).map((key) => [key, 0]));
  const avatarPresets = [
    { name: "Cartman", design: { build: 1, hair: 4, hat: 6, hatColor: 2, trim: 2, gloves: 3, coat: 0, color: 6, pants: 1, mouth: 0, skin: 5 } },
    { name: "Kenny", design: { build: 3, hair: 4, hat: 2, hatColor: 4, trim: 4, gloves: 5, coat: 1, color: 7, pants: 2, mouth: 1, skin: 5 } },
    { name: "Stan", design: { hair: 4, hat: 1, hatColor: 1, trim: 1, gloves: 2, coat: 0, color: 8, pants: 4, mouth: 1, skin: 5 } },
    { name: "Kyle", design: { hair: 1, hairColor: 3, hat: 4, hatColor: 3, trim: 3, gloves: 4, coat: 1, color: 7, pants: 3, mouth: 1, skin: 5 } },
    { name: "Butters", design: { build: 2, hair: 5, hairColor: 5, hat: 0, gloves: 1, coat: 0, color: 9, pants: 5, mouth: 0, skin: 5 } },
    { name: "Wendy", design: { build: 2, hair: 6, hairColor: 6, hat: 7, hatColor: 5, trim: 5, gloves: 7, coat: 0, color: 10, pants: 6, mouth: 0, skin: 5 } },
  ];
  const avatarCache = new Map();
  const $ = (selector) => document.querySelector(selector);

  function normalizeDesign(design) {
    return Object.fromEntries(Object.entries(choices).map(([key, [, items]]) => {
      const index = Number(design?.[key]);
      return [key, Number.isInteger(index) && index >= 0 && index < items.length ? index : 0];
    }));
  }

  function polygon(ctx, color, ...points) {
    ctx.beginPath();
    points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  function ellipse(ctx, color, x, y, rx, ry, angle = 0) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }

  function rect(ctx, color, x, y, width, height) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
  }

  function tree(ctx, x, y, size, dark = false) {
    rect(ctx, "#654a3e", x - size * .08, y - size * .18, size * .16, size * .2);
    const leaf = dark ? "#274953" : "#357364";
    polygon(ctx, leaf, [x, y - size], [x + size * .27, y - size * .54], [x + size * .18, y - size * .55],
      [x + size * .4, y - size * .12], [x - size * .36, y - size * .12], [x - size * .16, y - size * .56], [x - size * .28, y - size * .54]);
    polygon(ctx, "#e5f1ee", [x, y - size], [x + size * .15, y - size * .75], [x - size * .13, y - size * .78]);
  }

  function drawTown(ctx) {
    const snow = "#fbfaf0";
    const ink = "#2c2d2a";
    const glass = "#acd9eb";
    ctx.save();
    ctx.setTransform(ctx.canvas.width / 1000, 0, 0, ctx.canvas.height / 552, 0, 0);
    ctx.lineJoin = "round";

    function shape(path, fill, stroke, width = 1) {
      const outline = new Path2D(path);
      if (fill) { ctx.fillStyle = fill; ctx.fill(outline); }
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(outline); }
    }

    function text(value, x, y, size, color = ink) {
      ctx.textAlign = "center";
      ctx.fillStyle = color;
      ctx.font = "800 " + size + "px 'Barlow Condensed', 'Arial Narrow', sans-serif";
      ctx.fillText(value, x, y, 150);
    }

    function at(x, y, callback) {
      ctx.save();
      ctx.translate(x, y);
      callback();
      ctx.restore();
    }

    function road(path, width) {
      shape(path, null, snow, width + 10);
      shape(path, null, "#8d9292", width + 4);
      shape(path, null, "#777e7e", width);
      ctx.setLineDash([12, 10]);
      shape(path, null, "#f1d781", 1.65);
      ctx.setLineDash([]);
    }

    function treeLine(list) {
      for (const [x, y, size] of list) {
        ellipse(ctx, "#bbcfd0", x + size * .08, y - 1, size * .34, size * .095);
        tree(ctx, x, y, size, true);
      }
    }

    function windowPane(x, y, width = 16, height = 13, tint = glass) {
      rect(ctx, "#4e5150", x, y, width, height);
      rect(ctx, tint, x + 1.5, y + 1.5, width - 3, height - 3);
      rect(ctx, "#68777b", x + width * .49, y + 1, 1, height - 2);
      rect(ctx, "#dce8e7", x - 1, y + height, width + 2, 1.5);
    }

    function entrance(x, y, width, height, paint) {
      rect(ctx, "#554a3e", x - 1.5, y - 1.5, width + 3, height + 1.5);
      rect(ctx, paint, x, y, width, height);
      rect(ctx, "#edc66a", x + width - 3.2, y + height * .57, 1.3, 1.4);
    }

    function home({siding, side, roof, door, type}) {
      shape("M-54-4L49-8 65 0 49 4-49 5Z", "#bdcaca");
      const level = type === "cormick" ? -25 : -36;
      shape("M-40 " + level + "H38V0H-40Z", siding);
      shape("M38 " + level + "l12 -7V-6L38 0Z", side);
      shape("M-46 " + (level + 2) + "l28 -20 56 1 17 10-13 9Z", roof);
      shape("M-48 " + level + "l29 -23 58 2 17 11-11 0-14-6-48-1-26 20Z", snow);
      rect(ctx, roof, 20, level - 27, 8, 15);
      rect(ctx, snow, 19, level - 28, 10, 3);
      for (let y = level + 9; y < -2; y += 6) rect(ctx, side, -39, y, 76, .6);
      windowPane(-34, level + 8, 20, type === "cormick" ? 11 : 14);
      entrance(-6, -22, 12, 22, door);
      if (type === "cartman" || type === "marsh") {
        shape("M14-23h32v23H14Z", side);
        shape("M10-24l8-5h26l7 6Z", snow);
        rect(ctx, "#e1dac6", 18, -18, 24, 17);
        for (const y of [-14,-10,-6]) rect(ctx, "#9d9c95", 18, y, 24, 1);
      } else {
        windowPane(14, level + 8, 17, type === "cormick" ? 11 : 14, type === "cormick" ? "#a4aea7" : glass);
      }
      rect(ctx, "#9b9f9b", -9, 0, 18, 2.5);
    }

    function shop(label, wall, dark, width, height) {
      rect(ctx, wall, -width / 2, -height, width, height);
      shape("M" + width / 2 + " " + -height + "l10-6v" + height + "l-10 6Z", dark);
      shape("M" + (-width / 2 - 3) + " " + -height + "l10-7h" + (width + 4) + "l-9 7Z", snow);
      rect(ctx, dark, -width / 2 + 3, -height + 5, width - 6, 12);
      text(label, 0, -height + 14, Math.min(9, width / (label.length * .48)), snow);
      windowPane(-width / 2 + 7, -21, width * .23, 16, "#87b6c4");
      windowPane(width * .21, -21, width * .19, 16, "#87b6c4");
      entrance(-7, -22, 14, 22, dark);
    }

    rect(ctx, "#8dd8e9", 0, 0, 1000, 552);
    shape("M0 81L58 34 83 48 137 6 177 43 198 30 242 64 302 16 337 39 364 22 427 67 495 13 558 59 602 42 633 51 704 9 768 57 814 25 863 62 926 17 1000 68V159H0Z", "#2c675b");
    shape("M28 58l30-24 25 14 54-42 41 37-21-9-16-11-8 11-11-6-37 28-24-11Z M251 57l51-41 35 23 27-17 42 30-39-15-6 10-24-1-24-15-13 10-9-7Z M449 50l46-37 42 30-44-13-6 9-9-6Z M651 40l53-31 50 38-41-15-11-12-11 14-10-4Z M888 47l38-30 54 36-51-20-10 9-10-7Z", snow);
    shape("M0 103Q67 54 142 79T313 77Q404 56 449 81T611 80Q713 55 776 76T1000 64V164H0Z", "#30624e");
    shape("M0 124Q85 104 144 114Q228 101 276 117T471 111Q545 93 650 112T831 103Q911 116 1000 98V552H0Z", "#e7eeea");
    shape("M0 187Q104 158 250 172T493 165T750 175T1000 146V243H0Z M0 374Q100 337 258 366T535 367T782 361T1000 337V460H0Z", "#d9e7e5");

    const farTrees = Array.from({length: 42}, (_, i) => [i * 24 - 4, 117 + (i * 7 % 13), 14 + (i * 23 % 27)]);
    treeLine(farTrees);
    treeLine([[22,161,53],[51,169,41],[89,147,30],[128,151,35],[208,137,28],[260,161,38],[317,139,32],[689,150,34],[749,151,48],[779,164,37],[960,174,48],[980,175,27],[990,214,44], [19,322,47],[41,310,30],[65,313,39], [912,353,39],[967,331,54],[986,350,34],[444,531,49],[465,520,33],[478,535,41],[24,534,42],[45,545,40]]);

    shape("M107 154Q139 122 199 135Q239 144 240 162Q238 180 173 189Q115 193 84 179Q80 166 107 154Z", "#90c3d5", "#7fa7b4", 2);
    shape("M102 164l37-14 40 4-11 4-21-3-22 8Z M177 177l25-5 24-12-8 9-14 8Z", "#c5e1e3");
    shape("M156 171l13-8 10 5 15-2 M116 175l17 4 18-3", null, "#5d9bb4", 1);
    const roads = [
      ["M-20 300Q145 270 255 269H710Q804 268 858 239L1020 219", 25],
      ["M-16 435Q36 402 111 409H754Q826 412 868 405Q928 402 1018 419", 21],
      ["M235 404Q217 355 223 318L229 272", 16],
      ["M692 266Q708 317 699 359L697 411", 16],
      ["M-20 219H279Q365 219 408 153Q440 121 497 129L700 143Q807 153 854 241", 16]
    ];
    for (const [path, width] of roads) road(path, width);
    text("MAIN STREET", 514, 266, 10, snow);
    text("E. BONANZA ST.", 539, 406, 9.5, snow);
    text("SOUTH PARK AVE.", 330, 205, 8, "#4b6466");
    text("STARK’S POND", 155, 198, 10, "#46686e");

    shape("M841 153L806 555", null, "#c2b9a2", 16);
    for (let i = 0; i < 53; i++) {
      const y = 154 + i * 7.7;
      const x = 840 - i * .67;
      shape("M" + (x-8) + " " + y + "h15", null, "#726654", 2.5);
    }
    shape("M836 153L801 552M844 153L810 552", null, "#696a66", 1.6);
    for (const [x, y] of [[820,249],[803,403]]) at(x,y,() => {
      rect(ctx, "#585a57", 0, -25, 2.5, 25);
      shape("M-6-22l13-10M-5-32l11 11", null, snow, 3);
      ellipse(ctx, "#b83f38", -3, -16, 2.8, 2.5);
      ellipse(ctx, "#b83f38", 6, -16, 2.8, 2.5);
    });

    at(117, 266, () => {
      shape("M-80-39h156v39H-80Z", "#e7bb67");
      shape("M-85-39l8-8H77l10 8Z", "#756184");
      shape("M-82-38l5-8h154l7 8Z", snow);
      rect(ctx, "#bc8e52", -17, -47, 42, 47);
      shape("M-22-47l25-14 27 14Z", "#756184");
      shape("M-22-50l25-14 27 14h-6L3-59-16-49Z", snow);
      for (const x of [-70, -50, -30, 34, 54]) {
        windowPane(x, -30, 16, 11, "#8abfc2");
        windowPane(x, -14, 16, 11, "#8abfc2");
      }
      entrance(-5, -24, 17, 24, "#36565c");
      rect(ctx, "#d9b786", -12, -43, 31, 12);
      text("SOUTH PARK", 3, -37, 5.2);
      text("ELEMENTARY", 3, -32, 4.5);
      rect(ctx, "#374343", -63, -61, 2, 19);
      shape("M-61-61h24l-4 9-20 1Z", "#b3453d");
      rect(ctx, "#e9c54c", -38, -40, 2, 12);
    });
    at(389, 239, () => {
      shop("TWEEK BROS. COFFEE", "#aaa291", "#567e69", 96, 49);
      rect(ctx, "#eee1b9", -41, -44, 82, 12);
      text("TWEEK BROS. COFFEE", 0, -35, 8.6, "#813f4c");
    });
    at(502, 240, () => shop("TOM’S RHINOPLASTY", "#a99c77", "#6c5572", 103, 45));
    at(613, 241, () => {
      shop("CITY HALL", "#a6aaac", "#5a646e", 93, 42);
      shape("M-34-44a34 28 0 0 1 68 0Z", "#747e87");
      shape("M-35-44a35 28 0 0 1 69-2l-15-6-10-12-10-4-15 7-11 13Z", snow);
      rect(ctx, "#4a575d", -1, -88, 2, 17);
      shape("M1-88l16 2-1 7-15-2Z", "#b53d46");
      for (const x of [-38,-23,18,33]) rect(ctx, "#d9d9d0", x, -28, 4, 28);
    });
    at(738, 223, () => {
      shop("SOUTH PARK CHURCH", "#e1d7bb", "#6b5750", 70, 32);
      shape("M-9-32v-24H10v24Z", "#9d8b73");
      shape("M-12-54L0-77 14-54Z", "#5f6267");
      shape("M0-87v14m-5-9h10", null, "#635443", 1.8);
      ellipse(ctx, "#d1bb90", .5, -42, 4, 6);
    });
    at(558, 119, () => {
      shop("CITY WOK", "#be8d63", "#a7443b", 111, 34);
      shape("M-61-30Q-49-33-46-50H46Q50-35 60-31l-11 4h-99Z", "#4c6997");
      shape("M-59-31h116l-8 5h-99Z", "#ac4039");
      shape("M-50-46l4-7h93l5 8-15-4h-70Z", snow);
      rect(ctx, "#f2cd7b", -22, -43, 44, 13);
      text("CITY WOK", 0, -33, 10, "#853330");
      for (const x of [-37,39]) ellipse(ctx, "#d64936", x, -26, 4, 6);
      for (const x of [-29,32]) at(x,0,() => {
        ellipse(ctx, "#a9a8a0", 0, -7, 4, 5);
        ellipse(ctx, "#c8c3ae", 0, -11, 3.2, 3);
        rect(ctx, "#8b8b82", -5, -2.5, 10, 2.5);
      });
    });
    at(683, 119, () => shop("JIMBO’S GUNS", "#a58867", "#695344", 85, 34));
    at(908, 208, () => {
      shape("M-55-39h106V0H-55Z", "#986f59");
      shape("M-41-39a41 42 0 1 1 82 0Z", "#687b91");
      shape("M-37-52q37-23 74 0m-53 13q0-30 16-42 16 12 16 42", null, "#a9c5d3", 2);
      windowPane(-43, -21, 21, 16); windowPane(21, -21, 21, 16);
      entrance(-8, -24, 16, 24, "#435968");
      rect(ctx, "#e2d7b2", -37, -34, 74, 11);
      text("PLANETARIUM", 0, -26, 9);
    });

    at(270, 390, () => {
      shape("M-54-2Q-10-13 49-7L61 1 42 6h-91Z", snow);
      treeLine([[-46,1,53],[-29,-8,35],[37,-3,44],[51,0,31]]);
      rect(ctx, "#6a594b", 14, -25, 2, 26);
      rect(ctx, "#e6b541", 9, -29, 13, 9);
      text("BUS", 15.5, -22.5, 5);
      for (const [x, coat, hat] of [[-25,"#b44b40","#368a9f"],[-13,"#da732e","#498e3b"],[-2,"#e67031","#db6d2e"],[9,"#745443","#4e6897"]]) {
        ellipse(ctx, ink, x, -1, 5.7, 1.5);
        ellipse(ctx, coat, x, -5, 5.5, 4.8);
        ellipse(ctx, hat, x, -12, 5.5, 5.4);
        ellipse(ctx, "#e5ba8e", x, -11, 4, 3.3);
      }
    });
    at(370, 388, () => home({siding:"#b67d72",side:"#995f52",roof:"#764f57",door:"#815950",type:"stotch"}));
    at(480, 388, () => home({siding:"#6a9c5e",side:"#507b4f",roof:"#6d6359",door:"#73554d",type:"cartman"}));
    at(591, 388, () => home({siding:"#476358",side:"#344f43",roof:"#575651",door:"#695443",type:"marsh"}));
    at(735, 386, () => home({siding:"#9b9d7d",side:"#7f836a",roof:"#67695a",door:"#6c5140",type:"kyle"}));
    at(875, 386, () => {
      home({siding:"#8b8b66",side:"#676a50",roof:"#83725e",door:"#685849",type:"cormick"});
      shape("M-35-16l19 5m31-7l15 7m-46 6l-9-3", null, "#765f4f", 1.9);
      for (const x of [-51,-47,53,60]) rect(ctx, "#907258", x, -11, 3, 13);
      shape("M-57-2h32v-6l-7-7h-13l-8 6h-4Z", "#863f46");
      ellipse(ctx, ink, -50, -1.5, 3.2, 3.5);
      ellipse(ctx, ink, -31, -1.5, 3.2, 3.5);
    });

    at(112, 374, () => {
      shape("M-69-27Q-46-67 3-66Q44-65 66-34L0 8Z", "#a0b087", "#7e9178");
      shape("M0 2l-30-26 30-24 31 25Z", "#b78a64", snow, 1.8);
      shape("M-66-30Q-37-70 5-65Q43-65 66-35", null, "#738a76", 2);
      for (const x of [-33, 33]) {rect(ctx, "#5d6260", x, -70, 2, 18);rect(ctx, "#ddd9b1", x-4, -71, 10, 3);}
    });
    at(392, 490, () => shop("COMMUNITY CENTER", "#9487a3", "#5e5e78", 105, 50));
    at(615, 492, () => {
      shape("M-42-34h71v34h-71Z", "#ac5348");
      shape("M-49-33l9-21 25-12 26 10 22 21h-7L5-49l-20-9-21 10-7 15Z", "#754f43");
      shape("M-46-41l6-15 25-12 27 11 13 14-16-10-24-10-20 11Z", snow);
      rect(ctx, "#daad7f", -30, -22, 21, 22);
      shape("M-28-19l17 17m0-17L-28-2", null, "#f1cf9e", 1.4);
      ellipse(ctx, "#abb3a1", 43, -45, 11, 9);
      rect(ctx, "#9aa899", 32, -44, 22, 44);
      text("TEGRIDY FARMS", -7, -29, 8.5, snow);
    });
    shape("M778 443h210v94H778Z", "#f0e2ba", "#95694e", 1.2);
    shape("M780 445h206v90H780Z", null, "#fff5db", 2);
    text("EXCURSION · LAKEWOOD", 885, 462, 10.5, "#814a3a");
    at(877, 511, () => {
      shape("M-57-25H17V0H-57Z M11-44h25V0H11Z", "#d78576");
      shape("M8-43q13-19 31 0Z", "#ab635b");
      shape("M19-52q4-11 10 0Z", "#853e47");
      for (const x of [-47,-30,-13, 19]) shape("M" + x + " 0v-13q5-10 10 0V0Z", "#795349");
      text("CASA BONITA", -21, -16, 8, "#fff2cf");
    });

    text("COLORADO", 818, 57, 13, snow);
    shape("M932 36l-9 20 9-5 9 5Z", snow, "#496862");
    text("N", 932, 30, 11, snow);
    ctx.restore();
  }

  function drawAvatar(canvas, design, crop = null, plain = false) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const value = (key) => choices[key][1][design[key]][1];
    const background = value("background"), skin = value("skin"), hair = value("hair"), hairColor = value("hairColor");
    const hat = value("hat"), eyes = value("eyes"), mouth = value("mouth"), coat = value("coat");
    const color = value("color"), extra = value("extra"), prop = value("prop");
    const build = value("build"), pants = value("pants");
    const hatColor = value("hatColor") === "auto" ? color : value("hatColor");
    const trimColor = value("trim");
    const trim = (fallback) => trimColor === "auto" ? fallback : trimColor;
    const ink = "#241f25", cream = "#fff1c8", dark = "#42363d", gold = "#f3bb47";
    const fill = (paint, path) => { ctx.fillStyle = paint; ctx.fill(new Path2D(path)); };
    const oval = (paint,x,y,rx,ry,angle = 0) => ellipse(ctx,paint,x,y,rx,ry,angle);
    const box = (paint,x,y,w,h) => rect(ctx,paint,x,y,w,h);
    const line = (paint,width,path) => {
      ctx.strokeStyle = paint; ctx.lineWidth = width; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke(new Path2D(path));
    };
    const label = (text,x,y,size,paint) => {
      ctx.fillStyle = paint; ctx.font = "900 " + size + "px Arial, sans-serif"; ctx.textAlign = "center"; ctx.fillText(text,x,y);
    };
    const frame = crop || [0,0,320,320];
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.scale(canvas.width / frame[2], canvas.height / frame[3]);
    ctx.translate(-frame[0], -frame[1]);
    const skies = {snow:"#8dd1db",night:"#253855",pink:"#db9b9f",mint:"#91bda5",yellow:"#e2b55b",lockers:"#8caa9f",gym:"#ab754f",bus:"#79b4ba"};
    if (plain || background !== "transparent") box(plain ? "#ebe4d6" : skies[background],0,0,320,320);
    if (!plain && background !== "transparent") {
      if (background === "snow" || background === "night" || background === "bus") {
        const night = background === "night";
        const bus = background === "bus";
        if (!bus) oval(night ? "#ffe7a2" : "#f7e8ba",250,52,22,22);
        if (night) {
          oval(skies.night,259,45,19,19);
          for (let i=0; i<32; i++) oval("#fff4d2", (i*81+13)%320,(i*31+17)%125,1.1,1.1);
        } else {
          fill("#d6e8df","M-10 48q15-9 27-4 9-16 24-5 15 0 18 9Z M200 30q12-8 22-4 8-13 22-4 12 0 18 9Z");
        }
        fill(night ? "#445471" : "#467e74","M0 128 51 84 80 110 133 42 204 117 248 69 320 123V250H0Z");
        fill(night ? "#b3c9ce" : "#f2f1e4","M19 111 51 84 67 99 53 94 48 101 40 99Z M93 94 133 42 172 83 152 71 145 77 131 60 124 72 118 68Z M227 92 248 69 276 91 250 81 244 86 241 81Z");
        fill(night ? "#334e58" : "#245b49","M0 161Q50 131 100 149T194 148Q257 127 320 133V238H0Z");
        for (let i=0; i<17; i++) {
          const x=i*21-4, base=185+(i*19)%28, h=24+(i*17)%47;
          ctx.save(); ctx.translate(x,base); ctx.scale(h/50,h/50);
          fill(night ? "#253f43" : (i%2 ? "#214d3d" : "#196744"),"M-3 0v-7h-13l9-13h-5l9-13h-4L0-50l9 18H5l9 12H9L18-7H4v7Z");
          fill(night ? "#9db6ba" : "#f3f1de","M0-50l4 14-4-3-4 3Z M-4-30l3 2 7-2 2 7-6-2-4 4-6-2Z M-9-17l6 3 6-4 8 4 3 5-7 1-4-4-7 4-8-4Z");
          ctx.restore();
        }
        fill(night ? "#9abac1" : "#f3f1de","M0 207q64-11 138-3t182-8v124H0Z");
        fill(night ? "#87abb6" : "#cddee0","M0 277q74-16 129-9t191-9v61H0Z");
        for (let i=0;i<13;i++) line(night ? "#b5cfd1" : "#f7f4e9",2,"M"+((i*57)%308)+" "+(235+(i*19)%70)+"l7 -1");
        if (bus) {
          fill("#4a4b43","M0 288q144 9 320-12v44H0Z");
          fill("#fcf8de","M0 278q111 8 320-10v9Q150 297 0 288Z");
          box("#6f6960",269,152,5,92);
          box("#f9ce48",252,137,40,25);
          box("#3d4039",255,140,34,19);
          box("#f9ce48",256,141,32,17);
          label("BUS",272,153,10,"#252724");
        }
      } else if (background === "lockers") {
        box("#547b71",0,16,320,5);
        for (let i=-1;i<5;i++) {
          const x=i*80+14;
          box("#6c9586",x,26,74,225); box("#b0c1a8",x+3,28,2,217);
          for (const y of [42,47,52,218,223]) box("#48665e",x+22,y,29,2.4);
          box("#d4c38e",x+9,106,7,23); box("#4a6259",x+11,111,3,11);
        }
        box("#4e6d65",0,253,320,7); box("#d1b995",0,260,320,60);
      } else if (background === "gym") {
        box("#ddd1ad",0,0,320,190); box("#2d6259",0,137,320,38); box("#ddad57",0,154,320,5);
        box("#85613e",0,192,320,4);
        for (const y of [214,250,302]) box("#8b6344",0,y,320,2);
        line(cream,3,"M0 224h320 M240 224q44 20 85 22 M68 196 26 320");
        fill("#923e39","M13 44 86 43 23 72Z"); label("SP",35,59,12,cream);
      } else {
        for (let i=0;i<9;i++) {
          const x=i*52-160;
          fill("#fff5d81c","M"+x+" 0h19l168 320h-19Z");
        }
        fill("#473a3512","M0 273q146-23 320-17v64H0Z");
      }
    }

    const bodyWidth = { classic: 1, round: 1.37, slim: .89, small: .87 }[build];
    const headWidth = { classic: 1.09, round: 1.28, slim: 1, small: .93 }[build];
    const bodyHeight = build === "round" ? .75 : .8;
    const body = () => {
      ctx.save();
      ctx.translate(160, 200);
      ctx.scale(bodyWidth, bodyHeight);
      ctx.translate(-160, -200);
    };
    const handColor = value("gloves");
    const mitts = handColor === "skin" ? skin : handColor === "auto" ? (coat === "parka" ? gold : skin) : handColor;
    body();
    if (background !== "transparent") oval("#332d352e",160,281,70,6);
    fill(pants,"M109 243q46-6 101 0l-1 35-43 1-6-10-4 10-46-1Z");
    fill(ink,"M111 267q20-5 41 2l4 10q-26 5-54-1 0-5 9-11Z M166 269q22-7 42-1 10 5 10 11-27 4-52 0Z");
    fill(color,"M113 181q-24 6-37 44-3 9 10 14l15-3 1 11q1 7 11 8 48 7 93-1 10-1 10-8l-1-12 15 5q16-2 12-14-13-34-37-43Z");
    if (coat === "varsity") {
      fill(cream,"M112 182q-24 7-36 43-3 9 10 14l15-3 11-29Z M207 183q22 6 35 42 4 12-12 14l-15-5-11-32Z");
      line(cream,2,"M158 196v53"); label("S",187,228,23,cream);
      line("#5b492d",3,"M82 220l17 10 M222 229l15-10");
      line(cream,3,"M111 244q47 10 96-1");
    } else if (coat === "sweater") {
      fill(cream,"M104 217q51 12 110 0l3 11q-61 13-115 0Z");
      fill("#202f4c","M104 232q53 10 110-1l2 5q-57 12-113 0Z");
    } else if (coat === "overalls") {
      fill("#37556b","M117 185l9-1 3 21h59l3-20 9 2-3 22 13 40q-56 12-103-1l13-38Z");
      line("#c7b992",1.3,"M144 215h29l-2 14q-12 8-25 0Z");
      oval(gold,126,207,2.4,2.4); oval(gold,193,207,2.4,2.4);
    } else {
      line("#251f2080",1.3,"M159 198v54");
      for (const y of [213,226,240]) oval(ink,164,y,1.8,1.8);
      if (coat === "parka") {
        fill("#382e382d","M115 226l25 1-2 14-22-2Z M178 227l24-2-2 14-21 2Z");
        line(cream,1,"M116 227l11 6 12-4 M179 228l12 4 10-6");
      }
      if (coat === "scarf") {
        fill("#e8b848","M113 188q44 12 95-1l-4 16q-40 11-87 1Z M177 201l17-4 13 44-17 4Z");
        line("#b95343",4,"M187 224l13-4 M190 235l13-4");
      }
    }
    oval(mitts,82,233,12,11,-.2); oval(mitts,92,230,5,6,.35);
    oval(mitts,236,233,12,11,.2); oval(mitts,226,230,5,6,-.35);
    ctx.restore();

    ctx.save();
    ctx.translate(160, 2);
    ctx.scale(headWidth, 1);
    ctx.translate(-160, 0);

    if (hat !== "hood") {
      if (hair === "bob") fill(hairColor,"M85 145q-7-78 74-82 83 2 77 84l7 32-22 12-7-32-109 4-4 26-23-8Z");
      if (hair === "long") fill(hairColor,"M74 202q12-42 10-83-2-52 57-63 87-9 94 71 0 52 15 80l-27-5-7 14-11-14-19 6-73-1-15 5Z");
      if (hair === "pigtails") {
        fill(hairColor,"M97 105q-32-27-50 13l-11 65 26-20 1 11 13-25 16-13Z M223 105q32-27 50 13l11 65-26-20-1 11-13-25-16-13Z");
        oval(trim("#d64753"),91,120,7,9); oval(trim("#d64753"),229,120,7,9);
      }
    }
    if (hat === "hood") {
      oval(hatColor,160,131,84,82);
      oval(trim("#54372a"),160,132,57,60);
      fill(skin,"M160 73Q128 94 115 131q8 35 45 60 37-25 45-60-13-37-45-58Z");
    } else {
      oval(skin,160,135,76,68);
    }
    if (hat !== "hood") {
      if (hair === "quiff") {
        fill(hairColor,"M87 129q0-61 62-65 25-13 53-7l-6 10 23 1-9 10q15 9 19 29l-14-6-5 14-13-25q-23 14-47 8l3 7-25-3 4 5-21 9-10-2-7 24Z");
      } else if (hair === "curls") {
        for (const [x,y,r] of [[95,114,12],[103,98,15],[115,84,17],[137,76,19],[158,75,20],[176,76,19],[196,83,17],[213,96,16],[223,110,12]]) oval(hairColor,x,y,r,r*.87);
      } else if (hair === "spikes") {
        fill(hairColor,"M88 128l1-32 10 2-2-24 14 7 3-24 17 15 17-28 10 26 22-19-1 18 27-10-6 18 22-2-9 13 19 9-6 30-12-19q-52-23-115 4Z");
      } else if (hair === "bob") {
        fill(hairColor,"M87 126q1-65 70-67 70-1 77 66l-17-10-8-19-4 13-29-8-7-18-1 16-60 12-10 14Z");
      } else if (hair === "tuft") {
        fill(hairColor,"M111 76l2-18-12 2 13-10-14-11 22 3-2-18 17 16 6-21 8 18 12-11 1 16 15-5-8 13 19 2-17 10 24 6-17 5 5 8-21-3-12 6-13-8-9 5-9-10Z");
      } else if (hair === "long" || hair === "pigtails") {
        fill(hairColor,"M83 146q-9-76 51-83 70-17 100 53l2 32-11-20q-36-12-55-39-29 28-53 34l-19 26 1-18Z");
      }
    }
    if (hat === "beanie" || hat === "cuff") {
      fill(hatColor,"M83 115Q87 59 147 61q61-7 83 48l6 14q-77-19-153 4Z");
      if (hat === "beanie") {
        fill(trim(gold),"M81 112q79-22 155 0l1 14q-77-18-155 3Z");
        fill(trim(gold),"M140 62l-8-4 7-4-7-7 8 1 1-10 7 6 4-9 5 9 7-6 3 9 7-3-1 8 6 3-6 4 5 5q-17 9-35 2Z");
      } else {
        fill(trim(gold),"M82 112q78-25 154 1l1 5q-75-22-155 0Z");
        fill(trim(gold),"M139 61q-4-6 7-9l7 2q6-10 14-1 10-1 12 8l-11 3-11-2-11 2Z");
      }
    } else if (hat === "earflaps") {
      fill(hatColor,"M84 121V74q1-12 13-13l124 1q12 0 14 11l1 51-23-3-3-11-104 1-7 23Z");
      fill(trim("#ffffff2b"),"M97 82q58-3 126 0l-2 27q-63-4-125 2Z");
      fill(hatColor,"M86 100l14 1q-2 29-8 49-6 11-16 7-11-4 2-37Z M222 101l13-1 12 31q9 24-1 26-9 4-16-7-8-20-8-49Z");
    } else if (hat === "cap") {
      fill(hatColor,"M89 111q4-46 56-55 54-7 80 50Z");
      fill(trim(dark),"M87 111q61-12 120-10 33-4 51 4-5 12-44 14-53-5-127 4Z");
      oval(cream,160,83,12,10); label("S",160,88,13,dark);
    } else if (hat === "crown") {
      fill(gold,"M95 101l-5-38 27 16 11-28 25 23 19-34 14 34 32-20-4 42Z");
      fill("#cc7f37","M94 97q47-12 120-7l-2 10q-66-3-116 8Z");
      oval("#a74b49",161,86,5,8); oval("#5d879a",119,92,3.8,5.5); oval("#5d879a",195,84,3.8,5.5);
    } else if (hat === "beret") {
      fill(hatColor,"M76 102q-8-16 14-23 13-28 68-23 43-3 66 22 27 5 23 22-4 12-37 7-52-11-112 3Z");
      fill(trim("#d55185"),"M82 104q70-17 150-3l-2 8q-79-11-146 4Z");
      line(hatColor,4,"M159 58l-5-11");
    }
    if (eyes === "closed") {
      line(ink,2,"M121 133q13-9 33-1 M166 132q17-9 33 0");
    } else {
      const ry = eyes === "wide" ? 26 : 22;
      const side = hat === "hood" ? 16.5 : 18.5;
      oval("#fffefa",160-side,132,18,ry,.34); oval("#fffefa",160+side,132,18,ry,-.34);
      oval(ink,160-side+4,133,2.4,2.4); oval(ink,160+side-4,133,2.4,2.4);
      if (eyes === "sly") {
        fill(skin,"M116 109l43 18 1-17-35-9Z M160 127l43-16-7-11-34 11Z");
        line(ink,2,"M126 116l29 10 M165 126l29-10");
      }
    }
    if (hat !== "hood") {
      if (mouth === "surprised") oval(ink,159,171,6.6,8.5);
      else if (mouth === "smile") {
        fill(ink,"M145 169q15-4 30 0-5 12-16 13-9-3-14-13Z");
        fill("#fffbeb","M149 170q14-3 22 0l-4 3-14-1Z");
      } else line(ink,1.8,mouth === "grumpy" ? "M150 176q9-9 20-4" : "M152 171q8 2 17 0");
    }
    if (build === "round" && hat !== "hood") line("#9b664c",1,"M108 170q49 56 105 0");
    if (hat === "hood") {
      line("#743f2c",1.4,"M104 108q-19 45 6 68t44 18 M216 108q15 43-5 62t-45 24 M158 194l-5 15 M164 194l4 12");
    }
    if (extra === "freckles") {
      for (const [x,y] of [[119,151],[126,154],[131,150],[186,151],[193,154],[199,149]]) oval("#a96648",x,y,1.8,1.5);
    } else if (extra === "glasses") {
      line(ink,3.7,"M102 129l15-1 2 15q8 11 27 6l7-16h12l6 16q17 5 27-7l3-15 17-2 M118 127q13-8 33-1l2 7 M165 133l2-7q18-6 33 0");
    } else if (extra === "mustache") {
      fill(hairColor,"M159 157q6-8 15-1l5 4q-12 5-20-1-9 7-20 1l8-5q7-4 12 2Z");
    } else if (extra === "patch") {
      fill("#e8ad7d","M190 154l16-10 7 9-17 11Z");
      line("#b77c57",1.5,"M198 153l4 5 M202 150l4 5");
    } else if (extra === "eyepatch") {
      line(ink,2.6,"M99 118l116 33"); oval(ink,179,135,17,14,-.2);
    }
    ctx.restore();
    if (prop !== "none") {
      body();
      ctx.save(); ctx.translate(237,235); ctx.rotate(.13);
      if (prop === "radio") {
        fill(ink,"M-9-14h20v35h-22v-33Z M2-14l1-21h4l-1 21Z");
        box("#8ea59a",-6,-10,13,9);
        for (const y of [3,7,11]) box("#72736b",-4,y,10,1.5);
      } else if (prop === "milk") {
        fill("#eedab2","M-13 14v-25l5-8h14l7 8v29h-26Z");
        fill("#82513b","M-13-10h26v6h-26Z M-13 10h26v7h-26Z");
        fill("#b67550","M5-18l8 7v29l-7-3Z"); line("#d4534e",2.5,"M0-15l2-12 6-2"); label("LAIT",-2,6,6,ink);
      } else if (prop === "ball") {
        oval("#c9733e",1,2,17,17);
        line("#634536",1.6,"M-15 0q16 4 33-3 M0-15q-4 16 4 34 M-12-9q16 5 23 22 M9-11Q-2-3-6 14");
      } else if (prop === "flag") {
        line("#614739",3.5,"M0 15l-1-57"); fill("#ae433d","M-1-42l30 8-30 13Z"); label("SP",9,-30,7,cream);
      } else if (prop === "wand") {
        line("#685245",3.5,"M-3 14l16-42");
        fill(gold,"M13-44l3 8 9 1-7 5 2 9-7-5-7 4 2-9-6-5 8-1Z");
      }
      oval(mitts,-8,2,4.6,5.5);
      ctx.restore();
      ctx.restore();
    }
    ctx.restore();
  }

  function avatarImage(design) {
    const state = normalizeDesign(design);
    const key = JSON.stringify(state);
    if (avatarCache.has(key)) return avatarCache.get(key);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 192;
    drawAvatar(canvas, state);
    const url = canvas.toDataURL("image/png");
    if (avatarCache.size >= 24) avatarCache.delete(avatarCache.keys().next().value);
    avatarCache.set(key, url);
    return url;
  }

  function initTown(api) {
    const dialog = $("#townDialog");
    const viewport = $("#townViewport");
    const scene = viewport.querySelector(".town-map");
    const markers = $("#townMarkers");
    const list = $("#townLandmarks");
    const pinsToggle = $("#townPinsToggle");
    const facade = $("#townFacade");
    const facadeImage = $("#townFacadeImage");
    const collection = $("#townCollection");
    const watch = $("#townWatch");
    const card = $("#townEpisodeCard");
    const poster = $("#townEpisodePoster");
    const action = $("#townAction");
    const hint = $("#townHint");
    const hintText = $("#townHintText");
    const title = $("#townDetailTitle");
    const screamer = $("#cartmanDialog");
    const cartman = $("#cartmanPortrait");
    const minus = $("#townZoomOut");
    const plus = $("#townZoomIn");
    const zoomSteps = [1, 1.4, 1.9, 2.6, 3.2];
    const actionLabels = {
      screamer: "Sonner · sursaut et son", mackey: "Écouter l’annonce", kenny: "Mettre le talkie en marche",
      randy: "Écouter la bande", random: "Zapper", night: "Basculer l’éclairage", radar: "Activer la balise"
    };
    const objects = {
      snack: ["#e28532","✦"], toque: ["#a14138","⌒"], note: ["#ece0ab","≡"], gnomes: ["#b66f84","▽"],
      towel: ["#89659e","≋"], mysterion: ["#625572","?"], ticket: ["#dfae38","★"], ball: ["#f3edda","⌁"],
      doorbell: ["#be8e42","•"], intercom: ["#77a4a2","≡"], "kenny-message": ["#c2834c","⌁"],
      "randy-radio": ["#9a7154","◉"], remote: ["#6e746c","⠿"], "night-switch": ["#c4c6a9","ϟ"], signal: ["#78ad82","⋄"]
    };
    const buttons = new Map();
    const points = [...places,...secrets];
    let activePoint;
    let activeEpisode;
    let episodeRequest = 0;
    let found = new Set();
    let profileId;
    let zoomIndex = 0;
    let mapDrawn = false;
    let clueMarker;
    let drag;

    function renderCollection() {
      $("#townProgress").textContent = found.size + " / " + secrets.length;
      hint.disabled = found.size === secrets.length;
      const entries = secrets.map((secret, i) => {
        const discovered = found.has(secret.id);
        const marker = buttons.get(secret.id);
        marker.dataset.found = String(discovered);
        marker.setAttribute("aria-label", discovered ? secret.name : "Examiner un objet. " + secret.hint);
        const item = document.createElement("li");
        item.dataset.found = String(discovered);
        if (discovered) {
          const button = document.createElement("button");
          button.type = "button";
          button.textContent = secret.name;
          button.addEventListener("click", () => { selectPoint(secret); locate(secret); });
          item.append(button);
        } else {
          item.textContent = String(i + 1).padStart(2,"0") + " · Inconnu";
        }
        return item;
      });
      collection.replaceChildren(...entries);
    }

    function showHint(copy) {
      hintText.textContent = copy;
      hintText.hidden = false;
    }

    async function showEpisode(reply) {
      const request = ++episodeRequest;
      activeEpisode = null;
      card.hidden = true;
      watch.hidden = true;
      let episode;
      try { episode = await reply; } catch { /* The same message covers a missing or unavailable episode. */ }
      if (!dialog.open || request !== episodeRequest) return;
      if (!episode) { showHint("Cet épisode est indisponible pour le moment."); return; }
      activeEpisode = episode;
      $("#townEpisodeCode").textContent = "S" + String(episode.season).padStart(2,"0") + " · E" + String(episode.episode).padStart(2,"0");
      $("#townEpisodeName").textContent = episode.title;
      poster.hidden = !episode.poster;
      if (episode.poster) poster.src = episode.poster;
      card.hidden = false;
      watch.hidden = false;
    }

    function clearClue() {
      hintText.hidden = true;
      clueMarker?.classList.remove("atlas-clue");
      clueMarker = undefined;
    }

    function selectPoint(point, fromMap = false) {
      const secret = Boolean(point.mark);
      if (secret && !found.has(point.id)) {
        found.add(point.id);
        try { localStorage.setItem("southtv.town.v1." + profileId, JSON.stringify([...found])); } catch {}
        renderCollection();
      }
      clearClue();
      activePoint = point;
      for (const [id, button] of buttons) button.setAttribute("aria-pressed", String(id === point.id));
      list.value = secret ? "" : point.id;
      $("#townDetailType").textContent = secret ? "Objet découvert" : point.district;
      title.textContent = point.name;
      $("#townDetailCopy").textContent = point.copy;
      facade.hidden = !point.still;
      if (point.still) {
        facadeImage.alt = "Décor de la série pour « " + point.name + " »";
        facadeImage.src = "assets/location-" + point.still + ".webp";
      } else {
        facadeImage.removeAttribute("src");
      }
      action.textContent = window.SouthTVTownGames?.label(point.id) || actionLabels[point.action] || "";
      action.hidden = !action.textContent;
      showEpisode(api.findEpisode(...point.episode));
      if (fromMap && matchMedia("(max-width: 760px)").matches) {
        title.focus({preventScroll:true});
        title.closest("section").scrollIntoView({block:"start"});
      }
    }

    function locate(point) {
      viewport.scrollLeft = scene.clientWidth * point.x / 100 - viewport.clientWidth / 2;
      viewport.scrollTop = scene.clientHeight * point.y / 100 - viewport.clientHeight / 2;
    }

    function zoomTo(index) {
      const centerX = (viewport.scrollLeft + viewport.clientWidth / 2) / Math.max(1,scene.offsetWidth);
      const centerY = (viewport.scrollTop + viewport.clientHeight / 2) / Math.max(1,scene.offsetHeight);
      zoomIndex = index;
      scene.style.width = zoomSteps[index] * 100 + "%";
      scene.classList.toggle("atlas-small", scene.offsetWidth < 590);
      viewport.scrollLeft = centerX * scene.offsetWidth - viewport.clientWidth / 2;
      viewport.scrollTop = centerY * scene.offsetHeight - viewport.clientHeight / 2;
      minus.disabled = index === 0;
      plus.disabled = index === zoomSteps.length - 1;
      $("#townScale").textContent = Math.round(100 * zoomSteps[index]) + "%";
    }

    const prompt = new Option("Choisir un lieu…","");
    prompt.disabled = true;
    list.add(prompt);
    const districts = new Map([...new Set(places.map((point) => point.district))].map((district) => {
      const group = document.createElement("optgroup");
      group.label = district;
      list.append(group);
      return [district, group];
    }));
    for (const point of points) {
      const secret = Boolean(point.mark);
      const marker = document.createElement("button");
      marker.type = "button";
      marker.className = secret ? "town-secret" : "town-pin";
      marker.style.left = point.x + "%";
      marker.style.top = point.y + "%";
      marker.dataset.id = point.id;
      if (secret) {
        const [color,glyph] = objects[point.id];
        marker.style.setProperty("--object-color",color);
        marker.textContent = glyph;
      } else {
        const number = places.indexOf(point) + 1;
        marker.textContent = number;
        marker.setAttribute("aria-label",point.name);
        marker.title = point.name;
        marker.dataset.name = point.name;
        districts.get(point.district).append(new Option(point.name, point.id));
      }
      marker.addEventListener("click",() => selectPoint(point,true));
      buttons.set(point.id,marker);
      markers.append(marker);
    }
    list.addEventListener("change",() => {
      const point = places.find(({id}) => id === list.value);
      if (point) { selectPoint(point); locate(point); }
    });
    minus.addEventListener("click",() => zoomTo(Math.max(0,zoomIndex-1)));
    plus.addEventListener("click",() => zoomTo(Math.min(zoomSteps.length-1,zoomIndex+1)));
    viewport.addEventListener("pointerdown",(event) => {
      if (event.pointerType !== "mouse" || event.button || event.target.closest("button")) return;
      drag = [event.clientX,event.clientY,viewport.scrollLeft,viewport.scrollTop];
      viewport.setPointerCapture(event.pointerId);
      viewport.classList.add("atlas-dragging");
    });
    viewport.addEventListener("pointermove",(event) => {
      if (!drag) return;
      viewport.scrollLeft = drag[2] + drag[0] - event.clientX;
      viewport.scrollTop = drag[3] + drag[1] - event.clientY;
    });
    viewport.addEventListener("lostpointercapture",() => { drag = undefined; viewport.classList.remove("atlas-dragging"); });
    $("#townBackToMap").addEventListener("click",() => {
      viewport.focus({preventScroll:true});
      viewport.scrollIntoView({block:"start"});
    });
    poster.addEventListener("error",() => { poster.hidden = true; });
    facadeImage.addEventListener("error", () => { facade.hidden = true; });
    pinsToggle.addEventListener("click", () => {
      const visible = pinsToggle.getAttribute("aria-pressed") !== "true";
      pinsToggle.setAttribute("aria-pressed", String(visible));
      scene.classList.toggle("atlas-hide-pins", !visible);
    });
    cartman.addEventListener("error",() => { cartman.hidden = true; });
    screamer.addEventListener("close", api.stopClip);

    document.addEventListener("click",event => {
      const opener = event.target.closest?.("[data-open-town]");
      if (!opener || dialog.open) return;
      profileId = api.activeProfile()?.id || "guest";
      try {
        const ids = JSON.parse(localStorage.getItem("southtv.town.v1." + profileId) || "[]");
        found = new Set(secrets.filter(({id}) => Array.isArray(ids) && ids.includes(id)).map(({id}) => id));
      } catch { found = new Set(); }
      renderCollection();
      if (!mapDrawn) {
        const ctx = $("#townCanvas").getContext("2d");
        if (ctx) drawTown(ctx);
        cartman.src = "assets/doorstep.webp";
        mapDrawn = true;
      }
      dialog.showModal();
      dialog.scrollTop = 0;
      zoomTo(viewport.clientWidth < 520 ? 2 : 0);
      const point = points.find(({id}) => id === opener.dataset.townPlace) || places[0];
      selectPoint(point);
      locate(point);
    });

    function giveHint() {
      clearClue();
      if (pinsToggle.getAttribute("aria-pressed") !== "true") pinsToggle.click();
      const nearby = secrets.filter(({id}) => !found.has(id)).sort((a,b) => {
        const dist = (p) => Math.hypot((p.x-activePoint.x)*1.8,p.y-activePoint.y);
        return dist(a)-dist(b);
      })[0];
      if (!nearby) { showHint("Tu as retrouvé tous les objets de la ville."); return; }
      showHint(nearby.hint);
      clueMarker = buttons.get(nearby.id);
      clueMarker.classList.add("atlas-clue");
      locate(nearby);
      clueMarker.focus({preventScroll:true});
    }
    hint.addEventListener("click",giveHint);
    action.addEventListener("click",() => {
      const point = activePoint;
      if (!point) return;
      if (window.SouthTVTownGames?.label(point.id)) {
        window.SouthTVTownGames.open(point.id,{
          profileId,
          watch: async () => {
            const episode = await api.findEpisode(...point.episode);
            if (!episode) return false;
            dialog.close();
            api.openEpisode(episode);
            return true;
          }
        });
        return;
      }
      switch(point.action) {
        case "screamer": screamer.showModal(); api.playClip("cartman"); break;
        case "random": showEpisode(api.randomEpisode(activeEpisode ? "s"+activeEpisode.season+"e"+activeEpisode.episode : "")); break;
        case "night": {
          const night = viewport.classList.toggle("town-night");
          action.textContent = night ? "Rallumer la ville" : "Éteindre les lumières";
          break;
        }
        case "radar": giveHint(); break;
        default: if (point.action) api.playClip(point.action);
      }
    });
    watch.addEventListener("click",() => {
      if (activeEpisode) { dialog.close(); api.openEpisode(activeEpisode); }
    });
    dialog.addEventListener("close",api.stopClip);
  }

  function initAvatar(api) {
    const dialog = $("#avatarDialog");
    const form = $("#avatarForm");
    const preview = $("#avatarPreview");
    const target = $("#avatarTarget");
    const name = $("#avatarName");
    const nameLabel = $("#avatarNameLabel");
    const message = $("#avatarMessage");
    const restore = $("#avatarRestore");
    const upload = $("#avatarImport");
    const uploaded = $("#avatarImported");
    const editorFields = $("#avatarFields");
    const shuffle = $("#avatarShuffle");
    const categoryBar = $("#avatarCategories");
    const tray = $("#avatarTray");
    const caption = $("#avatarCaption");
    const groups = [
      ["Modèles", ["build"]], ["Tenue", ["coat", "color", "pants", "gloves"]],
      ["Coiffure", ["hat", "hatColor", "trim", "hair", "hairColor"]],
      ["Visage", ["skin", "eyes", "mouth"]], ["Accessoires", ["extra", "prop"]], ["Décor", ["background"]]
    ];
    const crops = {
      build: [36,26,248,249], coat: [42,166,236,107], hat: [51,22,223,135], hair: [42,20,236,133],
      eyes: [102,104,116,60], mouth: [112,149,96,53], extra: [90,103,140,86],
      prop: [183,169,116,89], background: [0,0,320,275]
    };
    const paletteKeys = new Set(["skin", "color", "hairColor", "hatColor", "trim", "gloves", "pants"]);
    const tiles = [];
    const presetTiles = [];
    let category = 0;
    let design = { ...defaultDesign };
    let imported = null;
    let modified = false;
    let importJob = 0;
    let renderJob = 0;

    function readImage(source) {
      return new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = reject;
        image.src = source;
      });
    }

    function fitImage(canvas, image) {
      const ctx = canvas.getContext("2d");
      const ratio = Math.min(canvas.width / image.naturalWidth, canvas.height / image.naturalHeight);
      const width = Math.round(image.naturalWidth * ratio);
      const height = Math.round(image.naturalHeight * ratio);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(image, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
    }

    function updateCaption() {
      caption.textContent = target.value ? target.selectedOptions[0].textContent : name.value.trim() || "Ton personnage";
    }

    function paintTiles() {
      for (const {button, preset} of presetTiles) {
        const selected = Object.keys(defaultDesign).every((key) => key === "background" || design[key] === preset[key]);
        button.setAttribute("aria-pressed", String(selected));
      }
      for (const {key, index, button, canvas} of tiles) {
        button.setAttribute("aria-pressed", String(design[key] === index));
        if (!canvas) continue;
        const proposal = { ...design, [key]: index };
        if (key === "hair") proposal.hat = 0;
        if (key === "eyes") proposal.extra = 0;
        drawAvatar(canvas, proposal, crops[key], key !== "background");
      }
    }

    function modelChooser() {
      const field = document.createElement("fieldset");
      const legend = document.createElement("legend");
      legend.textContent = "Les élèves de South Park";
      const grid = document.createElement("div");
      grid.className = "studio-pieces studio-models";
      field.append(legend, grid);
      for (const {name: character, design: recipe} of avatarPresets) {
        const preset = normalizeDesign(recipe);
        const tile = document.createElement("button");
        tile.type = "button";
        const thumbnail = document.createElement("canvas");
        thumbnail.width = 160;
        thumbnail.height = 160;
        thumbnail.setAttribute("aria-hidden", "true");
        const label = document.createElement("span");
        label.textContent = character;
        tile.append(thumbnail, label);
        drawAvatar(thumbnail, preset, crops.build);
        tile.addEventListener("click", () => {
          design = { ...preset, background: design.background };
          modified = true;
          message.textContent = "";
          render();
        });
        grid.append(tile);
        presetTiles.push({button: tile, preset});
      }
      return field;
    }

    function showCategory(index) {
      category = index;
      [...categoryBar.children].forEach((tab, i) => tab.setAttribute("aria-pressed", String(i === category)));
      const fragment = document.createDocumentFragment();
      tiles.length = 0;
      presetTiles.length = 0;
      if (category === 0) fragment.append(modelChooser());
      for (const key of groups[category][1]) {
        const [title, options] = choices[key];
        const isPalette = paletteKeys.has(key);
        const group = document.createElement("fieldset");
        const legend = document.createElement("legend");
        legend.textContent = title;
        group.append(legend);
        const grid = document.createElement("div");
        grid.className = isPalette ? "studio-swatches" : "studio-pieces";
        group.append(grid);
        options.forEach(([text, value], i) => {
          const button = document.createElement("button");
          button.type = "button";
          button.title = text;
          button.setAttribute("aria-label", text);
          let canvas = null;
          if (isPalette) {
            button.style.setProperty("--swatch", value === "auto"
              ? "linear-gradient(135deg,#d86f46 0 33%,#f3c04b 33% 66%,#557a6a 66%)"
              : value === "skin" ? choices.skin[1][design.skin][1] : value);
          } else {
            canvas = document.createElement("canvas");
            canvas.width = 140;
            canvas.height = Math.round(140 * crops[key][3] / crops[key][2]);
            canvas.setAttribute("aria-hidden", "true");
            const label = document.createElement("span");
            label.textContent = text;
            button.append(canvas, label);
          }
          grid.append(button);
          tiles.push({ key, index: i, button, canvas });
          button.addEventListener("click", () => {
            design[key] = i;
            modified = true;
            message.textContent = "";
            render();
          });
        });
        fragment.append(group);
      }
      tray.replaceChildren(fragment);
      paintTiles();
    }

    for (const [i, [title]] of groups.entries()) {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.textContent = title;
      tab.addEventListener("click", () => showCategory(i));
      categoryBar.append(tab);
    }

    function render() {
      const job = ++renderJob;
      uploaded.hidden = !imported;
      editorFields.hidden = Boolean(imported);
      shuffle.hidden = Boolean(imported);
      if (imported) {
        readImage(imported).then((image) => {
          if (job === renderJob) fitImage(preview, image);
        }).catch(() => {
          if (job !== renderJob) return;
          imported = null;
          modified = false;
          render();
          message.textContent = "Le portrait importé n’a pas pu être affiché.";
        });
      } else {
        drawAvatar(preview, design);
        paintTiles();
      }
      updateCaption();
    }

    function loadTarget(keepDraft = false) {
      const profile = api.profiles().find(({ id }) => id === target.value);
      name.hidden = nameLabel.hidden = Boolean(profile);
      name.required = !profile;
      restore.hidden = !profile?.avatar || !(profile.avatarDesign || profile.avatarImport);
      message.textContent = "";
      if (!keepDraft) {
        design = normalizeDesign(profile?.avatarDesign || {
          hat: 1, hatColor: 5, trim: 2, hair: 1, coat: 3, color: 5, gloves: 3, background: 7
        });
        imported = profile?.avatarImport || null;
        modified = false;
      }
      render();
    }

    document.querySelectorAll("[data-open-avatar]").forEach((button) => button.addEventListener("click", () => {
      const active = api.activeProfile();
      ++importJob;
      target.replaceChildren(new Option("Nouveau profil", ""), ...api.profiles().map((profile) => new Option(profile.name, profile.id)));
      target.value = active?.id || "";
      name.value = "";
      loadTarget();
      showCategory(0);
      dialog.showModal();
      dialog.scrollTop = 0;
    }));

    name.addEventListener("input", updateCaption);
    target.addEventListener("change", () => {
      ++importJob;
      loadTarget(modified);
    });
    shuffle.addEventListener("click", () => {
      for (const [key, [, items]] of Object.entries(choices)) design[key] = Math.floor(Math.random() * items.length);
      modified = true;
      message.textContent = "";
      render();
    });

    upload.addEventListener("change", async () => {
      const file = upload.files[0];
      upload.value = "";
      if (!file) return;
      if (file.size > 12 * 1024 * 1024 || !["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
        message.textContent = "Choisis une image PNG, JPG ou WebP de moins de 12 Mo.";
        return;
      }
      const job = ++importJob;
      const objectUrl = URL.createObjectURL(file);
      try {
        const image = await readImage(objectUrl);
        if (job !== importJob || !dialog.open) return;
        if (!image.naturalWidth || !image.naturalHeight || image.naturalWidth * image.naturalHeight > 25000000) {
          throw new Error("Dimensions non prises en charge");
        }
        if (file.type === "image/png" && file.size <= 320000) {
          const png = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(file);
          });
          if (job !== importJob || !dialog.open) return;
          imported = png;
        } else {
          const canvas = document.createElement("canvas");
          canvas.width = canvas.height = 280;
          fitImage(canvas, image);
          imported = canvas.toDataURL("image/png");
        }
        modified = true;
        render();
        message.textContent = "Portrait importé. Choisis un profil puis enregistre-le.";
      } catch {
        if (job === importJob) message.textContent = "Cette image n’a pas pu être lue.";
      } finally {
        URL.revokeObjectURL(objectUrl);
      }
    });

    $("#avatarUseDrawing").addEventListener("click", () => {
      ++importJob;
      imported = null;
      modified = true;
      message.textContent = "";
      render();
    });

    $("#avatarDownload").addEventListener("click", () => {
      const link = document.createElement("a");
      link.href = imported || preview.toDataURL("image/png");
      link.download = "southtv-avatar.png";
      link.click();
    });

    restore.addEventListener("click", () => {
      try {
        api.saveAvatar(target.value, "", null);
        loadTarget();
        message.textContent = "Le portrait d’origine est rétabli.";
      } catch {
        message.textContent = "Impossible d’enregistrer le portrait sur cet appareil.";
      }
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!target.value && !name.value.trim()) {
        message.textContent = "Entre un nom pour créer le profil.";
        name.focus();
        return;
      }
      try {
        const profile = api.saveAvatar(target.value, name.value.trim(), { ...design }, imported);
        if (!target.value) {
          target.add(new Option(profile.name, profile.id));
          target.value = profile.id;
        }
        loadTarget();
        message.textContent = "Avatar enregistré sur le profil « " + profile.name + " ».";
      } catch {
        message.textContent = "Impossible d’enregistrer l’avatar sur cet appareil.";
      }
    });
  }

  function init(api) {
    document.querySelectorAll("[data-close-extra]").forEach((button) => {
      button.addEventListener("click", () => button.closest("dialog").close());
    });
    initTown(api);
    initAvatar(api);
  }

  window.SouthTVExtras = { init, avatarImage };
})();
