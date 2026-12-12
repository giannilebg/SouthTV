(() => {
  "use strict";

  const places = [
    { id: "bus", name: "Arrêt de bus", x: 13, y: 38, episode: [1, 1], copy: "Le début de bien des histoires. Aujourd’hui, le bus est en retard et Cartman a quelque chose d’étrange à raconter." },
    { id: "school", name: "École", x: 38, y: 36, episode: [14, 10], copy: "Le bureau de Mr Mackey est au bout du couloir. On y parle de casiers encombrés et de rêves un peu trop réalistes, m’voyez." },
    { id: "marsh", name: "Chez les Marsh", x: 24, y: 24, episode: [10, 8], copy: "Stan a laissé son ordinateur allumé. Randy est sur le point de découvrir qu’un jeu en ligne exige parfois une discipline de fer." },
    { id: "kyle", name: "Chez Kyle", x: 52, y: 34, episode: [6, 13], copy: "La bande a promis de rapporter un DVD. Ça devait être un simple aller-retour au vidéoclub." },
    { id: "cartman", name: "Chez Cartman", x: 67, y: 37, episode: [3, 7], copy: "Eric est rentré à sa maison. Si le chat file vers la cuisine, mieux vaut surveiller les Cheesy Poofs." },
    { id: "planetarium", name: "Planétarium", x: 87, y: 37, episode: [2, 11], copy: "Une projection d’étoiles, un fauteuil confortable et une irrépressible envie de revenir demain." },
    { id: "tweek", name: "Tweek Bros.", x: 13, y: 70, episode: [2, 17], copy: "Un café bien serré chez les parents de Tweek. Le service de nuit attire des clients qui ont un drôle de plan en trois phases." },
    { id: "wok", name: "City Wok", x: 30, y: 69, episode: [6, 11], copy: "Le restaurant est ouvert. Pour les questions de muraille, demande directement à M. Lu Kim." },
    { id: "casa", name: "Casa Bonita", x: 50, y: 71, episode: [7, 11], copy: "Des grottes, des plongeurs et des sopapillas. Cartman ferait vraiment beaucoup de choses pour avoir une invitation." },
    { id: "townhall", name: "Mairie", x: 64, y: 67, episode: [25, 3], copy: "La ville passe au journal du soir. Aujourd’hui, on débat de réputation, de déménagement et d’image publique." },
    { id: "pond", name: "Étang de Stark", x: 72, y: 84, episode: [1, 9], copy: "La glace recouvre l’étang. En hiver, les garçons s’y retrouvent et la ville prépare ses chants de Noël." },
    { id: "farm", name: "Ferme Tégrité", x: 89, y: 70, episode: [22, 4], copy: "Randy a troqué la ville pour la campagne. Son idée de la vie tranquille n’a pas duré très longtemps." },
    { id: "pitch", name: "Terrain de baseball", x: 11, y: 94, episode: [9, 5], copy: "Les enfants veulent perdre pour profiter de leurs vacances. Sur les gradins, Randy a une stratégie très différente." },
    { id: "center", name: "Salle polyvalente", x: 43, y: 91, episode: [16, 8], copy: "Une réunion publique sur le sport tourne à la démonstration de Sarcastaball. Ça va forcément très bien se passer." },
  ];

  const secrets = [
    { id: "snack", name: "Paquet de Cheesy Poofs", x: 61, y: 43, color: "#e18b3b", mark: "◆", hint: "Inspecte le bord de l’allée près de chez Cartman.", episode: [2, 11], copy: "Le goûter préféré de Cartman. Sur le paquet, un casting pour la prochaine publicité." },
    { id: "toque", name: "Toque de laine", x: 7, y: 29, color: "#d85c41", mark: "●", hint: "Quelqu’un a laissé tomber quelque chose près du banc de l’arrêt de bus.", episode: [1, 1], copy: "Une petite toque abandonnée. Avec le froid du Colorado, son propriétaire ne devrait pas tarder à revenir." },
    { id: "note", name: "Note de Mr Mackey", x: 43, y: 46, color: "#fff1bd", mark: "▣", hint: "Cherche un papier près des marches de l’école.", episode: [14, 10], copy: "Sur ce petit papier, on lit seulement « M’voyez ». Pas besoin de signature." },
    { id: "gnomes", name: "Plan des gnomes", x: 20, y: 61, color: "#d99ec2", mark: "▤", hint: "Regarde derrière le marchand de café.", episode: [2, 17], copy: "Phase 1 : récupérer les slips. Phase 2 : … Le plan s’arrête pile là où ça devient intéressant." },
    { id: "towel", name: "Serviette mauve", x: 76, y: 72, color: "#bca2e1", mark: "▰", hint: "Un objet mauve traîne sur le chemin au nord de l’étang.", episode: [5, 8], copy: "Une serviette que tu pourrais emporter partout. Curieusement, elle a l’air de très bien s’en sortir toute seule." },
    { id: "mysterion", name: "Badge de Mystérion", x: 80, y: 44, color: "#918bd7", mark: "?", hint: "Scrute l’ombre entre la maison et le planétarium.", episode: [13, 2], copy: "Un point d’interrogation violet. Le nom de son propriétaire reste un mystère… pour presque tout le monde." },
    { id: "ticket", name: "Ticket de la grotte", x: 57, y: 64, color: "#f5c46a", mark: "★", hint: "Fouille la neige à droite de Casa Bonita.", episode: [7, 11], copy: "Un ticket donne accès à la grotte. Les sopapillas se demandent séparément." },
    { id: "ball", name: "Balle de baseball", x: 19, y: 84, color: "#fff5db", mark: "●", hint: "Une balle a dépassé la clôture du terrain.", episode: [9, 5], copy: "Un souvenir du championnat. Elle a sans doute volé plus loin que prévu." },
    { id: "doorbell", name: "Sonnette de Cartman", x: 71, y: 42, color: "#e18365", mark: "!", hint: "Regarde à droite de la porte de Cartman.", episode: [3, 7], copy: "Une sonnette bricolée. Elle conduit à un screamer avec la voix VF de Cartman quand tu l’actives.", action: "screamer" },
    { id: "intercom", name: "Interphone de l’école", x: 34, y: 44, color: "#8fc5cf", mark: "▣", hint: "Cherche un petit boîtier à gauche des marches de l’école.", episode: [14, 10], copy: "Le micro du bureau de Mr Mackey est resté branché. Il reste une annonce à écouter.", action: "mackey" },
    { id: "kenny-message", name: "Talkie-walkie de Kenny", x: 8, y: 46, color: "#f0a255", mark: "◉", hint: "Un talkie-walkie orange traîne sous la pancarte de l’arrêt de bus.", episode: [1, 1], copy: "La réception est mauvaise, mais tu reconnaîtras ce rire sans difficulté.", action: "kenny" },
    { id: "randy-radio", name: "Radio du terrain", x: 10, y: 83, color: "#d5a5a9", mark: "♪", hint: "Fouille au bord du terrain de baseball, côté rue.", episode: [9, 5], copy: "L’arbitre a rayé la dernière annonce. Randy a laissé sa version de l’incident sur la bande.", action: "randy" },
    { id: "remote", name: "Télécommande perdue", x: 55, y: 48, color: "#d9c3a3", mark: "▤", hint: "Cherche une télécommande sur le trottoir entre les maisons et le centre-ville.", episode: [6, 13], copy: "Cette télécommande capte toutes les saisons. Chaque pression propose un autre épisode du catalogue.", action: "random" },
    { id: "night-switch", name: "Interrupteur municipal", x: 90, y: 83, color: "#bac5e3", mark: "☾", hint: "Une borne près de la ferme contrôle l’éclairage de la ville.", episode: [9, 8], copy: "Personne n’a expliqué pourquoi cet interrupteur agit sur tout le Colorado. Il est toujours sous tension.", action: "night" },
    { id: "signal", name: "Balise inconnue", x: 53, y: 19, color: "#a7cf91", mark: "◈", hint: "Au-dessus de la maison de Kyle, un point vert clignote dans la neige.", episode: [1, 1], copy: "Elle capte un signal bizarre venu de la ville. Son radar peut te donner un autre indice.", action: "radar" },
  ];

  const choices = {
    background: ["Décor", [["Rue enneigée", "snow"], ["Nuit au Colorado", "night"], ["Fond rose", "pink"], ["Fond menthe", "mint"], ["Fond jaune", "yellow"]]],
    skin: ["Carnation", [["Beige clair", "#ffdcc1"], ["Beige doré", "#edbc8e"], ["Miel", "#c98c5f"], ["Brun", "#a7654a"], ["Brun foncé", "#724934"]]],
    hair: ["Coiffure", [["Mèche", "quiff"], ["Boucles", "curls"], ["Carré", "bob"], ["Pointes", "spikes"], ["Rasée", "none"]]],
    hairColor: ["Couleur des cheveux", [["Châtain", "#593424"], ["Noir", "#263041"], ["Blond", "#efbd58"], ["Roux", "#ae5533"], ["Prune", "#64356e"]]],
    hat: ["Couvre-chef", [["Aucun", "none"], ["Bonnet", "beanie"], ["Capuche", "hood"], ["Casquette", "cap"], ["Chapka", "earflaps"]]],
    eyes: ["Yeux", [["Classiques", "classic"], ["Surpris", "wide"], ["Malicieux", "sly"], ["Fermés", "closed"]]],
    mouth: ["Expression", [["Sourire", "smile"], ["Neutre", "neutral"], ["Surpris", "surprised"], ["Boudeur", "grumpy"]]],
    coat: ["Tenue", [["Manteau", "coat"], ["Parka", "parka"], ["Sweat", "sweater"], ["Écharpe", "scarf"]]],
    color: ["Couleur de la tenue", [["Rouge", "#c74339"], ["Orange", "#e98730"], ["Bleu", "#4875ae"], ["Vert", "#54946b"], ["Violet", "#895099"], ["Turquoise", "#2f9295"]]],
    extra: ["Accessoire", [["Aucun", "none"], ["Lunettes", "glasses"], ["Taches de rousseur", "freckles"], ["Moustache", "mustache"], ["Pansement", "patch"], ["Cache-œil", "eyepatch"]]],
  };
  const defaultDesign = Object.fromEntries(Object.keys(choices).map((key) => [key, 0]));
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

  function house(ctx, x, y, w, h, color, roof, kind = "roof") {
    ellipse(ctx, "#abc6cc", x + w * .5, y + h, w * .64, h * .12);
    rect(ctx, color, x, y + h * .27, w, h * .73);
    rect(ctx, "#5d7281", x + w * .44, y + h * .61, w * .15, h * .39);
    for (const windowX of [.13, .69]) {
      rect(ctx, "#f5dfa4", x + w * windowX, y + h * .49, w * .18, h * .25);
      rect(ctx, "#879d9c", x + w * (windowX + .078), y + h * .49, w * .018, h * .25);
    }
    if (kind === "roof") {
      polygon(ctx, roof, [x - 8, y + h * .33], [x + w * .5, y - 4], [x + w + 8, y + h * .33]);
      polygon(ctx, "#f7fbf6", [x - 9, y + h * .3], [x + w * .5, y - 7], [x + w + 9, y + h * .3],
        [x + w * .77, y + h * .21], [x + w * .54, y + h * .06], [x + w * .3, y + h * .2]);
    } else {
      rect(ctx, roof, x - 5, y + h * .21, w + 10, h * .24);
      rect(ctx, "#f6fbf3", x - 5, y + h * .2, w + 10, h * .08);
    }
    polygon(ctx, "#e3eeee", [x - 6, y + h], [x + w * .3, y + h - 4], [x + w * .72, y + h + 2], [x + w + 8, y + h - 2], [x + w, y + h + 6], [x, y + h + 6]);
  }

  function drawTown(ctx) {
    rect(ctx, "#b2dde6", 0, 0, 1000, 552);
    ellipse(ctx, "#fff2cf", 846, 61, 43, 43);
    polygon(ctx, "#a2b9cb", [0, 131], [117, 48], [177, 82], [252, 22], [351, 117], [457, 52], [499, 88],
      [649, 37], [711, 93], [788, 41], [907, 125], [1000, 59], [1000, 214], [0, 214]);
    polygon(ctx, "#dce9ec", [32, 113], [117, 48], [177, 82], [252, 22], [316, 82], [265, 55], [244, 67],
      [230, 57], [178, 101], [116, 68], [85, 99]);
    polygon(ctx, "#e5f2f1", [554, 72], [649, 37], [711, 93], [788, 41], [858, 92], [795, 62], [778, 74],
      [763, 70], [723, 111], [679, 73], [644, 54]);
    polygon(ctx, "#91b8bd", [0, 154], [128, 117], [210, 135], [336, 125], [493, 144], [573, 110],
      [694, 146], [825, 116], [1000, 128], [1000, 225], [0, 225]);
    polygon(ctx, "#edf5f2", [0, 179], [131, 146], [264, 176], [387, 145], [558, 174], [696, 149],
      [803, 158], [1000, 130], [1000, 552], [0, 552]);
    polygon(ctx, "#d9e8e7", [0, 433], [93, 419], [202, 454], [359, 419], [488, 441], [610, 415], [773, 434], [1000, 387], [1000, 552], [0, 552]);
    [[33,179,45],[55,169,32],[172,163,36],[201,181,54],[259,176,35],[517,168,45],[555,183,60],
      [595,178,38],[747,174,52],[778,171,37],[940,147,36],[973,168,58],[992,161,39],
      [32,404,58],[51,414,33],[582,429,48],[608,419,41],[956,486,65],[990,479,43]]
      .forEach(([x,y,size]) => tree(ctx,x,y,size));

    polygon(ctx, "#cedadf", [0, 241], [132, 229], [300, 240], [515, 241], [726, 231], [1000, 215],
      [1000, 295], [724, 301], [518, 311], [302, 307], [131, 298], [0, 308]);
    polygon(ctx, "#687e8b", [0, 249], [132, 236], [300, 248], [515, 249], [725, 238], [1000, 224],
      [1000, 284], [727, 291], [519, 301], [302, 297], [132, 289], [0, 299]);
    polygon(ctx, "#677e8b", [591, 272], [638, 270], [828, 370], [1000, 386], [1000, 428], [815, 412], [761, 389]);
    for (let x = 14; x < 980; x += 54) {
      rect(ctx, "#f3d880", x, 274 - Math.round(x / 54), 25, 3);
    }
    polygon(ctx, "#a9c5cb", [102, 207], [158, 200], [190, 208], [182, 221], [92, 224]);
    rect(ctx, "#3b5967", 108, 169, 5, 49);
    rect(ctx, "#3b5967", 153, 170, 5, 48);
    polygon(ctx, "#477482", [101, 173], [107, 159], [154, 156], [165, 171]);
    rect(ctx, "#997855", 114, 198, 36, 5);
    rect(ctx, "#ad543e", 171, 178, 5, 40);
    rect(ctx, "#eebd4c", 164, 173, 21, 12);

    house(ctx, 310, 135, 142, 81, "#b96e5c", "#763e35", "flat");
    rect(ctx, "#e9c868", 361, 156, 43, 12);
    house(ctx, 618, 138, 106, 79, "#d7a862", "#884943");
    house(ctx, 205, 87, 67, 55, "#799caa", "#635169");
    house(ctx, 482, 133, 87, 67, "#a9ae74", "#667a5b");
    house(ctx, 818, 151, 110, 67, "#8eacbf", "#587486", "flat");
    ellipse(ctx, "#597d99", 873, 163, 46, 37);
    polygon(ctx, "#e3eeee", [830, 155], [846, 134], [873, 126], [902, 134], [918, 151], [889, 140], [861, 139]);

    house(ctx, 80, 321, 99, 73, "#76997a", "#34564e", "flat");
    for (let x = 81; x < 172; x += 13) rect(ctx, x % 2 ? "#f5ede2" : "#b74b4b", x, 350, 8, 8);
    house(ctx, 246, 317, 103, 73, "#cd8057", "#934544", "flat");
    rect(ctx, "#f3d57d", 274, 340, 46, 9);
    house(ctx, 451, 320, 99, 75, "#e08368", "#b25349", "flat");
    rect(ctx, "#e9b46b", 523, 292, 27, 86);
    polygon(ctx, "#a84d4f", [520, 301], [536, 278], [553, 301]);
    house(ctx, 605, 311, 100, 61, "#b5b79e", "#6a8495");
    for (let x = 618; x < 691; x += 16) rect(ctx, "#eef0db", x, 342, 4, 25);
    house(ctx, 388, 446, 90, 62, "#81a7a5", "#5b687c", "flat");
    house(ctx, 838, 322, 106, 65, "#ad594b", "#714238");
    rect(ctx, "#e4caa2", 876, 351, 25, 5);
    for (let x = 833; x < 944; x += 19) rect(ctx, "#a78a6f", x, 407, 4, 17);
    rect(ctx, "#a78a6f", 831, 411, 113, 3);

    ellipse(ctx, "#adcdd0", 716, 469, 99, 45, -.1);
    ellipse(ctx, "#8dbbc7", 720, 467, 83, 33, -.1);
    polygon(ctx, "#c2dae0", [646, 467], [682, 453], [721, 455], [736, 446], [800, 454], [813, 467], [770, 462], [716, 472]);
    polygon(ctx, "#8c9f81", [15, 454], [112, 440], [201, 467], [173, 524], [62, 543]);
    polygon(ctx, "#b99373", [80, 498], [110, 467], [145, 486], [115, 519]);
    polygon(ctx, "#eee1b0", [77, 498], [111, 465], [148, 486], [114, 521], [110, 518], [141, 487], [111, 472], [84, 498], [113, 516]);
    [[248,506,46],[284,492,38],[325,520,59],[556,514,59],[593,518,45],[882,519,52]].forEach(([x,y,size]) => tree(ctx,x,y,size));
    for (const [x, y] of [[219,215],[232,218],[246,222],[575,231],[585,225],[595,219],[410,371],[424,375],[438,377],[789,475],[806,482]]) {
      ellipse(ctx, "#c9dade", x, y, 4, 2, -.25);
    }
  }

  function drawAvatar(canvas, design) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const values = Object.fromEntries(Object.entries(choices).map(([key, [, items]]) => [key, items[design[key]][1]]));
    const { background, skin, hair, hairColor, hat, eyes, mouth, coat, color, extra } = values;
    const night = background === "night";
    const scene = background === "snow" || night;
    const ink = "#2c2833";
    const accent = night ? "#edbe66" : "#f1cf69";
    ctx.save();
    ctx.scale(canvas.width / 320, canvas.height / 320);
    const palette = { snow: "#abdde6", night: "#2b3c67", pink: "#eca9b1", mint: "#aad6bc", yellow: "#f8db82" };
    rect(ctx, palette[background], 0, 0, 320, 320);
    if (scene) {
      ellipse(ctx, night ? "#fff0c1" : "#f9f0cf", 251, 57, 27, 27);
      polygon(ctx, night ? "#56668b" : "#88aabc", [0, 132], [66, 54], [130, 113], [210, 78], [280, 129], [320, 86], [320, 239], [0, 239]);
      polygon(ctx, night ? "#9ba9c0" : "#e7f3f0", [26, 101], [66, 54], [104, 89], [68, 72], [55, 85]);
      polygon(ctx, night ? "#bac9db" : "#edf5f2", [0, 227], [108, 203], [184, 225], [320, 199], [320, 320], [0, 320]);
      tree(ctx, 52, 237, 72, night);
      tree(ctx, 264, 231, 91, night);
    } else {
      polygon(ctx, "#ffffff3b", [0, 274], [320, 206], [320, 320], [0, 320]);
      for (const [x,y] of [[42,52],[76,78],[255,65],[279,112],[35,143],[270,187]]) ellipse(ctx, "#ffffff7a", x, y, 4, 4);
    }
    ellipse(ctx, "#31465736", 160, 281, 81, 11);
    ellipse(ctx, ink, 130, 273, 34, 13);
    ellipse(ctx, ink, 188, 273, 34, 13);
    polygon(ctx, ink, [112, 186], [205, 184], [237, 253], [210, 273], [110, 272], [80, 252]);
    polygon(ctx, color, [114, 188], [203, 187], [234, 250], [208, 269], [112, 268], [84, 250]);
    ellipse(ctx, coat === "parka" ? accent : skin, 91, 248, 15, 14);
    ellipse(ctx, coat === "parka" ? accent : skin, 227, 248, 15, 14);
    if (coat === "sweater") {
      polygon(ctx, "#ffffff52", [97, 234], [220, 234], [227, 247], [90, 247]);
      polygon(ctx, "#ffffff30", [103, 220], [213, 220], [218, 228], [100, 228]);
    } else {
      rect(ctx, "#362c394d", 158, 202, 3, 66);
      for (const y of [216, 233, 250]) ellipse(ctx, ink, 166, y, 2.5, 2.5);
      if (coat === "parka") polygon(ctx, "#ffffff63", [108, 231], [139, 231], [138, 248], [110, 249]);
    }
    if (coat === "scarf") {
      polygon(ctx, accent, [108, 188], [208, 186], [201, 209], [116, 215]);
      polygon(ctx, accent, [176, 202], [200, 201], [212, 247], [190, 250]);
    }
    if (hat === "hood") {
      ellipse(ctx, ink, 160, 143, 82, 85);
      ellipse(ctx, color, 160, 143, 79, 81);
      ellipse(ctx, "#352c3c", 160, 148, 68, 67);
    } else if (hair === "bob") {
      ellipse(ctx, hairColor, 160, 145, 76, 80);
    }
    ellipse(ctx, skin, 160, 141, 65, 66);
    if (hat !== "hood" && hair !== "none") {
      if (hair === "curls") {
        [[109,105,19],[127,88,23],[152,80,23],[177,84,24],[201,93,22],[215,109,14]]
          .forEach(([x,y,r]) => ellipse(ctx, hairColor, x, y, r, r * .8));
      } else if (hair === "spikes") {
        polygon(ctx, hairColor, [97, 116], [103, 83], [112, 91], [129, 64], [138, 80], [158, 60], [170, 76], [194, 66],
          [195, 86], [217, 81], [224, 114], [202, 107], [177, 101], [139, 104], [113, 115]);
      } else {
        ellipse(ctx, hairColor, 158, 97, 52, 26, -.13);
        polygon(ctx, hairColor, [100, 114], [111, 91], [158, 98], [140, 113], [124, 109], [101, 130]);
      }
    }
    if (hat === "beanie" || hat === "earflaps") {
      polygon(ctx, color, [94, 115], [101, 86], [124, 68], [159, 61], [190, 68], [214, 87], [225, 116]);
      rect(ctx, accent, 96, 103, 128, 14);
      if (hat === "beanie") ellipse(ctx, accent, 156, 61, 15, 12);
      else {
        polygon(ctx, color, [96, 110], [116, 114], [116, 151], [96, 142]);
        polygon(ctx, color, [204, 112], [223, 108], [225, 140], [206, 153]);
      }
    }
    if (hat === "cap") {
      polygon(ctx, color, [97, 114], [110, 83], [139, 72], [182, 70], [213, 91], [223, 113]);
      polygon(ctx, accent, [96, 108], [214, 105], [245, 112], [240, 121], [104, 118]);
      ellipse(ctx, "#fff4d8", 160, 90, 10, 7);
    }
    if (eyes === "closed") {
      polygon(ctx, ink, [124, 139], [139, 134], [151, 139], [138, 138]);
      polygon(ctx, ink, [167, 139], [181, 134], [194, 139], [180, 138]);
    } else {
      const eyeHeight = eyes === "wide" ? 22 : 18;
      ellipse(ctx, "#fffdf2", 140, 140, 17, eyeHeight, -.19);
      ellipse(ctx, "#fffdf2", 179, 140, 17, eyeHeight, .19);
      ellipse(ctx, ink, 146, 141, 3.2, 3.9);
      ellipse(ctx, ink, 174, 141, 3.2, 3.9);
      if (eyes === "sly") {
        polygon(ctx, skin, [120, 122], [158, 132], [157, 121], [127, 116]);
        polygon(ctx, skin, [162, 132], [201, 122], [193, 116], [168, 121]);
      }
    }
    if (mouth === "surprised") ellipse(ctx, ink, 160, 173, 7, 9);
    else {
      const mood = { smile: 9, neutral: 0, grumpy: -5 }[mouth];
      ctx.beginPath();
      ctx.moveTo(148, 170);
      ctx.quadraticCurveTo(160, 170 + mood, 173, 170);
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
    if (extra === "freckles") {
      [[124,157],[132,159],[137,155],[182,156],[189,159],[194,155]].forEach(([x,y]) => ellipse(ctx, "#a1614c",x,y,1.8,1.6));
    } else if (extra === "glasses") {
      ctx.strokeStyle = ink;
      ctx.lineWidth = 3;
      ctx.strokeRect(119, 124, 37, 30);
      ctx.strokeRect(164, 124, 37, 30);
      rect(ctx, ink, 156, 135, 8, 3);
    } else if (extra === "mustache") {
      ellipse(ctx, hairColor, 151, 164, 12, 4, -.28);
      ellipse(ctx, hairColor, 169, 164, 12, 4, .28);
    } else if (extra === "patch") {
      polygon(ctx, "#f5c999", [189, 154], [199, 157], [195, 171], [185, 168]);
      rect(ctx, "#d69777", 190, 160, 5, 4);
    } else if (extra === "eyepatch") {
      polygon(ctx, ink, [207, 123], [207, 126], [158, 152], [156, 149]);
      ellipse(ctx, ink, 180, 140, 13, 11, -.24);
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
    const markers = $("#townMarkers");
    const list = $("#townLandmarks");
    const collection = $("#townCollection");
    const watch = $("#townWatch");
    const episodeCard = $("#townEpisodeCard");
    const poster = $("#townEpisodePoster");
    const action = $("#townAction");
    const hint = $("#townHint");
    const hintText = $("#townHintText");
    const screamer = $("#cartmanDialog");
    const cartman = $("#cartmanPortrait");
    const actionLabels = {
      screamer: "Sonner · sursaut et son",
      mackey: "Écouter l’annonce",
      kenny: "Mettre le talkie en marche",
      randy: "Écouter la bande",
      random: "Zapper",
      night: "Basculer l’éclairage",
      radar: "Activer la balise",
    };
    const foundButtons = new Map();
    const placeButtons = [];
    let activePoint = null;
    let activeEpisode = null;
    let episodeRequest = 0;
    let storageKey;
    let found = new Set();
    let mapDrawn = false;

    function renderCollection() {
      $("#townProgress").textContent = found.size + " / " + secrets.length + " objets";
      hint.disabled = found.size === secrets.length;
      const items = secrets.map((secret) => {
        const discovered = found.has(secret.id);
        const marker = foundButtons.get(secret.id);
        marker.dataset.found = String(discovered);
        marker.setAttribute("aria-label", discovered ? secret.name : "Inspecter un indice. " + secret.hint);
        const item = document.createElement("li");
        item.textContent = discovered ? secret.name : "Objet à découvrir";
        item.dataset.found = String(discovered);
        return item;
      });
      collection.replaceChildren(...items);
    }

    function showHint(copy) {
      hintText.textContent = copy;
      hintText.hidden = false;
    }

    async function showEpisode(reply) {
      const request = ++episodeRequest;
      activeEpisode = null;
      episodeCard.hidden = true;
      watch.hidden = true;
      const episode = await reply;
      if (!dialog.open || request !== episodeRequest) return;
      if (!episode) {
        showHint("Cet épisode est indisponible pour le moment.");
        return;
      }
      activeEpisode = episode;
      $("#townEpisodeCode").textContent = "Saison " + episode.season + " · Épisode " + episode.episode;
      $("#townEpisodeName").textContent = episode.title;
      poster.hidden = !episode.poster;
      if (episode.poster) poster.src = episode.poster;
      episodeCard.hidden = false;
      watch.hidden = false;
    }

    function selectPoint(point, secret) {
      if (secret) {
        found.add(point.id);
        try { localStorage.setItem(storageKey, JSON.stringify([...found])); } catch { /* Still keep this visit's discoveries. */ }
        renderCollection();
      }
      hintText.hidden = true;
      activePoint = point;
      for (const [button, id] of placeButtons) button.setAttribute("aria-pressed", String(id === point.id));
      $("#townDetailType").textContent = secret ? "Objet découvert" : "Lieu";
      $("#townDetailTitle").textContent = point.name;
      $("#townDetailCopy").textContent = point.copy;
      action.hidden = !point.action;
      action.textContent = actionLabels[point.action] || "";
      showEpisode(api.findEpisode(...point.episode));
      $("#townDetailTitle").focus();
    }

    for (const point of [...places, ...secrets]) {
      const secret = Boolean(point.mark);
      const marker = document.createElement("button");
      marker.type = "button";
      marker.className = secret ? "town-secret" : "town-pin";
      marker.style.left = point.x + "%";
      marker.style.top = point.y + "%";
      marker.textContent = secret ? point.mark : point.name;
      if (secret) {
        marker.style.setProperty("--secret-color", point.color);
        marker.setAttribute("aria-label", "Inspecter un indice");
        foundButtons.set(point.id, marker);
      } else {
        const link = document.createElement("button");
        link.type = "button";
        link.textContent = point.name;
        link.addEventListener("click", () => selectPoint(point, false));
        list.append(link);
        placeButtons.push([link, point.id], [marker, point.id]);
      }
      marker.addEventListener("click", () => selectPoint(point, secret));
      markers.append(marker);
    }

    poster.addEventListener("error", () => { poster.hidden = true; });
    cartman.addEventListener("error", () => { cartman.hidden = true; });
    screamer.addEventListener("close", api.stopClip);

    document.querySelectorAll("[data-open-town]").forEach((button) => button.addEventListener("click", () => {
      storageKey = "southtv.town.v1." + (api.activeProfile()?.id || "guest");
      try {
        const ids = JSON.parse(localStorage.getItem(storageKey) || "[]");
        found = new Set(secrets.filter(({ id }) => Array.isArray(ids) && ids.includes(id)).map(({ id }) => id));
      } catch {
        found = new Set();
      }
      activePoint = null;
      activeEpisode = null;
      ++episodeRequest;
      hintText.hidden = true;
      watch.hidden = true;
      action.hidden = true;
      episodeCard.hidden = true;
      for (const [pin] of placeButtons) pin.setAttribute("aria-pressed", "false");
      $("#townDetailType").textContent = "Explorer";
      $("#townDetailTitle").textContent = "Bienvenue en ville";
      $("#townDetailCopy").textContent = "Choisis un lieu sur la carte ou dans la liste.";
      renderCollection();
      if (!mapDrawn) {
        const ctx = $("#townCanvas").getContext("2d");
        if (ctx) drawTown(ctx);
        cartman.src = api.getPortrait("cartman");
        mapDrawn = true;
      }
      dialog.showModal();
      viewport.scrollLeft = 0;
    }));

    function giveHint() {
      const remaining = secrets.find(({ id }) => !found.has(id));
      showHint(remaining?.hint || "Tous les objets ont été trouvés.");
    }
    hint.addEventListener("click", giveHint);

    action.addEventListener("click", () => {
      const effect = activePoint?.action;
      if (effect === "screamer") {
        screamer.showModal();
        api.playClip("cartman");
      } else if (effect === "random") {
        const current = activeEpisode;
        showEpisode(api.randomEpisode(current ? "s" + current.season + "e" + current.episode : ""));
      } else if (effect === "night") {
        const night = viewport.classList.toggle("town-night");
        action.textContent = night ? "Rallumer la ville" : "Éteindre les lumières";
      } else if (effect === "radar") {
        giveHint();
      } else if (effect) {
        api.playClip(effect);
      }
    });

    watch.addEventListener("click", () => {
      if (!activeEpisode) return;
      dialog.close();
      api.openEpisode(activeEpisode);
    });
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
    const fields = new Map();
    let design = { ...defaultDesign };
    let imported = null;
    let importedDraft = false;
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
          importedDraft = false;
          render();
          message.textContent = "Le portrait importé n’a pas pu être affiché.";
        });
      } else {
        drawAvatar(preview, design);
      }
      for (const [key, field] of fields) field.value = String(design[key]);
    }

    function loadTarget(keepImported = false) {
      const profile = api.profiles().find(({ id }) => id === target.value);
      name.hidden = nameLabel.hidden = Boolean(profile);
      name.required = !profile;
      restore.hidden = !profile?.avatar || !(profile.avatarDesign || profile.avatarImport);
      message.textContent = "";
      if (!keepImported) {
        design = normalizeDesign(profile?.avatarDesign);
        imported = profile?.avatarImport || null;
        importedDraft = false;
      }
      render();
    }

    for (const [key, [title, options]] of Object.entries(choices)) {
      const label = document.createElement("label");
      const field = document.createElement("select");
      label.textContent = title;
      field.name = key;
      field.replaceChildren(...options.map(([caption], index) => new Option(caption, String(index))));
      label.append(field);
      editorFields.append(label);
      fields.set(key, field);
      field.addEventListener("change", () => {
        design[key] = Number(field.value);
        message.textContent = "";
        render();
      });
    }

    document.querySelectorAll("[data-open-avatar]").forEach((button) => button.addEventListener("click", () => {
      const active = api.activeProfile();
      ++importJob;
      target.replaceChildren(new Option("Nouveau profil", ""), ...api.profiles().map((profile) => new Option(profile.name, profile.id)));
      target.value = active?.id || "";
      name.value = "";
      loadTarget();
      dialog.showModal();
    }));

    target.addEventListener("change", () => loadTarget(importedDraft));
    shuffle.addEventListener("click", () => {
      for (const [key, [, items]] of Object.entries(choices)) design[key] = Math.floor(Math.random() * items.length);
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
        importedDraft = true;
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
      importedDraft = false;
      message.textContent = "";
      render();
    });

    $("#avatarDownload").addEventListener("click", () => {
      const link = document.createElement("a");
      link.href = preview.toDataURL("image/png");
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
