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
    background: ["Décor", [["Montagnes", "snow"], ["Nuit étoilée", "night"], ["Rose", "pink"], ["Menthe", "mint"], ["Tournesol", "yellow"], ["Casiers", "lockers"], ["Gymnase", "gym"]]],
    skin: ["Carnation", [["Beige clair", "#ffdcc1"], ["Beige doré", "#edbc8e"], ["Miel", "#c98c5f"], ["Brun", "#a7654a"], ["Brun foncé", "#724934"]]],
    hair: ["Coiffure", [["Mèche", "quiff"], ["Boucles", "curls"], ["Carré", "bob"], ["Pointes", "spikes"], ["Rasée", "none"]]],
    hairColor: ["Couleur des cheveux", [["Châtain", "#593424"], ["Noir", "#263041"], ["Blond", "#efbd58"], ["Roux", "#ae5533"], ["Prune", "#64356e"]]],
    hat: ["Couvre-chef", [["Aucun", "none"], ["Bonnet", "beanie"], ["Capuche", "hood"], ["Casquette", "cap"], ["Chapka", "earflaps"], ["Couronne", "crown"]]],
    eyes: ["Yeux", [["Classiques", "classic"], ["Surpris", "wide"], ["Malicieux", "sly"], ["Fermés", "closed"]]],
    mouth: ["Expression", [["Sourire", "smile"], ["Neutre", "neutral"], ["Surpris", "surprised"], ["Boudeur", "grumpy"]]],
    coat: ["Tenue", [["Manteau", "coat"], ["Parka", "parka"], ["Pull rayé", "sweater"], ["Écharpe", "scarf"], ["Blouson", "varsity"], ["Salopette", "overalls"]]],
    color: ["Couleur de la tenue", [["Rouge", "#c74339"], ["Orange", "#e98730"], ["Bleu", "#4875ae"], ["Vert", "#54946b"], ["Violet", "#895099"], ["Turquoise", "#2f9295"]]],
    extra: ["Accessoire", [["Aucun", "none"], ["Lunettes", "glasses"], ["Taches de rousseur", "freckles"], ["Moustache", "mustache"], ["Pansement", "patch"], ["Cache-œil", "eyepatch"]]],
    prop: ["À la main", [["Rien", "none"], ["Talkie-walkie", "radio"], ["Lait chocolaté", "milk"], ["Ballon", "ball"], ["Drapeau", "flag"], ["Baguette", "wand"]]],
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

  function drawTown(ctx) {
    const ink = "#2b3935";
    const snow = "#fff4d8";
    const green = "#346552";
    const tile = "#b24a3b";
    const gold = "#ebb24c";
    const sky = "#90bdad";
    ctx.save();
    ctx.setTransform(ctx.canvas.width / 1000, 0, 0, ctx.canvas.height / 552, 0, 0);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    function shape(d, fill, stroke = null, width = 1.4) {
      const path = new Path2D(d);
      if (fill) { ctx.fillStyle = fill; ctx.fill(path); }
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(path); }
    }

    function label(value, x, y, size, color = ink, angle = 0, align = "center") {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.textAlign = align;
      ctx.fillStyle = color;
      ctx.font = "900 " + size + "px 'Arial Narrow', Arial, sans-serif";
      ctx.fillText(value, 0, 0);
      ctx.restore();
    }

    function at(x, y, scale, draw) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      draw();
      ctx.restore();
    }

    function fir(x, y, size, tone = green) {
      at(x, y, size, () => {
        shape("M-2 0 L6 -2 L13 1 L0 4Z", "#bbccba");
        rect(ctx, "#654d39", -1.6, -6, 3.2, 8);
        shape("M0 -32 L8 -19 L5 -20 L13 -7 L8 -8 L15 -2 L0 0 L-13 -2 L-9 -9 L-12 -8 L-5 -19 L-8 -18Z", tone);
        shape("M0 -32 L7 -21 L3 -23 L1 -22 L-1 -26 L-5 -22Z M-8 -12 L-4 -14 L-2 -12 L1 -13 L-2 -10 L-9 -8Z", snow);
      });
    }

    function road(path, width) {
      shape(path, null, "#8b9b89", width + 5);
      shape(path, null, "#d5c4a0", width + 2);
      shape(path, null, "#718478", width);
      ctx.setLineDash([12, 12]);
      shape(path, null, "#ecddb0", 1.8);
      ctx.setLineDash([]);
    }

    function windows(x, y, count, panes = "#d4e4cb", span = 15) {
      for (let i = 0; i < count; i++) {
        const left = x + i * span;
        rect(ctx, ink, left, y, 10, 11);
        rect(ctx, panes, left + 1.5, y + 1.5, 7, 7);
        rect(ctx, "#8d9f90", left + 4.7, y + 1.5, 1, 7);
        rect(ctx, snow, left - 1, y + 10, 12, 1.8);
      }
    }

    function sign(title, left, top, width, color = snow, lettering = ink) {
      rect(ctx, ink, left, top, width, 11);
      rect(ctx, color, left + 1, top + 1, width - 2, 8.5);
      label(title, left + width / 2, top + 7.7, Math.min(7.5, width / (title.length * .62)), lettering);
    }

    function home(body, roof, garage, trim) {
      shape("M-51 -6 L28 -11 L63 -3 L51 3 L-42 6Z", "#bbc6ad");
      shape("M-36 -37 L14 -37 L14 -2 L-36 0Z", body, ink);
      shape("M14 -37 L32 -46 L32 -9 L14 -2Z", trim, ink);
      shape("M-45 -35 L-16 -57 L22 -37 L15 -32 L-15 -46 L-38 -31Z", roof, ink);
      shape("M-16 -57 L6 -63 L40 -45 L22 -37Z", roof, ink);
      shape("M-44 -37 L-17 -59 L5 -65 L42 -47 L34 -46 L8 -58 L-14 -53 L-36 -37Z", snow);
      rect(ctx, "#a85c45", -5, -63, 6, 12);
      rect(ctx, snow, -7, -65, 10, 3);
      windows(-30, -27, 1);
      windows(-1, -28, 1);
      rect(ctx, ink, -17, -19, 10, 18);
      rect(ctx, roof, -15.5, -17, 7, 16);
      rect(ctx, gold, -10.6, -10, 1.1, 1.5);
      if (garage) {
        shape("M21 -22 L50 -22 L50 -2 L21 -1Z", body, ink);
        shape("M17 -22 L31 -33 L55 -27 L53 -21Z", roof, ink);
        shape("M17 -23 L30 -35 L56 -28 L52 -26 L31 -31 L22 -23Z", snow);
        rect(ctx, "#d8d1b3", 25, -17, 21, 14);
        for (const y of [-14,-11,-8]) rect(ctx, "#adac92", 26, y, 19, .8);
      }
    }

    rect(ctx, sky, 0, 0, 1000, 552);
    ellipse(ctx, "#f7e5b3", 786, 32, 23, 23);
    const mountain = "M-12 73 L56 21 L77 41 L124 2 L171 57 L202 34 L246 67 L310 8 L352 55 L393 15 L439 62 L497 24 L531 55 L598 1 L654 57 L705 20 L740 48 L791 3 L852 50 L899 14 L959 61 L998 21 L1012 34 L1012 127 L-12 127Z";
    shape(mountain, "#668778");
    shape("M16 53 L56 21 L77 41 L124 2 L155 39 L132 22 L124 26 L116 19 L80 51 L59 34 L49 39 L47 36Z M270 47 L310 8 L344 46 L318 28 L311 32 L305 24Z M353 54 L393 15 L429 51 L401 32 L394 38 L390 30Z M549 45 L598 1 L642 45 L607 18 L600 25 L593 16Z M754 37 L791 3 L836 39 L801 19 L791 25 L785 17Z M862 43 L899 14 L941 47 L901 27 L894 31 L889 27Z", snow);
    shape("M0 81 Q107 52 165 79 T330 81 Q465 42 580 77 Q691 99 783 62 Q865 53 1000 67 L1000 130 L0 140Z", "#9cad90");
    for (let i = 0; i < 111; i++) {
      const x = i * 9.4;
      fir(x, 101 + 7 * Math.sin(i / 6), .38 + (i * 13 % 15) / 70, "#527765");
    }
    shape("M0 112 Q65 83 145 102 T320 106 Q420 89 498 108 T704 108 Q816 78 892 94 T1000 84 L1000 552 L0 552Z", "#e4e6c9");
    shape("M0 153 Q99 117 181 139 T408 137 Q522 114 642 147 T849 127 Q924 108 1000 116 L1000 234 Q872 216 781 232 T540 221 Q284 195 0 241Z", "#efebd1");
    shape("M0 306 Q122 269 271 289 T539 292 Q680 268 807 287 T1000 275 L1000 393 Q816 433 667 398 T398 408 Q203 385 0 414Z", "#f3ecd1");
    shape("M0 460 Q107 417 185 447 T401 442 Q542 418 664 447 T832 449 Q934 436 1000 415 L1000 552 L0 552Z", "#d4dec3");
    // Field contours and paths retain a paper-map feel as the viewer zooms in.
    for (const d of [
      "M0 146 Q117 115 189 132 T304 133", "M0 150 Q102 122 182 136", "M727 126 Q851 83 1000 105",
      "M0 333 Q71 299 135 298", "M4 341 Q83 303 112 308", "M752 315 Q846 276 986 299", "M784 318 Q860 286 999 306",
      "M211 471 Q268 437 331 449 T432 452", "M222 480 Q294 449 355 459", "M856 489 Q926 461 1000 458", "M866 498 Q934 471 1000 467"
    ]) shape(d, null, "#c2cfb4", 1.1);
    const rows = [
      [18,157,.9],[42,151,.73],[63,156,1.05],[169,125,.78],[191,121,.68],[290,121,.8],[308,123,.62],
      [574,151,.83],[602,144,.93],[740,150,.8],[768,151,.95],[790,141,.62],[958,127,.77],[979,139,.97],
      [16,246,.83],[46,234,.6],[270,209,.95],[291,202,.65],[566,218,.7],[781,217,.78],[956,205,.7],[978,211,.84],
      [35,385,1.1],[55,395,.76],[197,371,.69],[206,359,.88],[362,391,.73],[378,377,.64],[560,369,.73],[772,369,.85],[985,367,1.02],
      [236,492,1],[259,496,.8],[277,485,.65],[285,512,1.02],[305,516,.8],[338,522,.8],[559,489,.9],[582,498,.8],[600,485,.75],
      [845,510,.8],[863,516,1],[886,518,.73],[920,487,.95],[944,484,.72],[975,496,1.05]
    ];
    for (const [x,y,size] of rows) fir(x,y,size);
    shape("M812 551 Q851 527 818 509 T788 475 Q799 454 765 449", null, "#8eb7ab", 12);
    shape("M812 551 Q851 527 818 509 T788 475 Q799 454 765 449", null, "#c3d8c6", 3);
    road("M-20 274 Q119 243 234 258 T440 263 Q571 246 712 261 T1020 230", 24);
    road("M-20 438 Q154 396 298 414 T535 418 Q707 392 840 414 T1020 382", 17);
    road("M223 115 Q190 164 207 199 T224 254 Q258 289 228 332 T212 414 Q226 440 192 473 T168 561", 10);
    road("M735 112 Q748 158 755 187 T745 260 Q704 299 728 341 T756 411", 10);
    label("PARK AVENUE", 418, 266, 7.5, "#f9edc9", -.026);
    label("MAIN STREET", 373, 421, 7.5, "#f9edc9", .032);
    for (let i = 0; i < 6; i++) {
      rect(ctx, "#f0edd4", 251, 245 + i * 4.6, 8, 2.5);
      rect(ctx, "#f0edd4", 711, 248 + i * 4.6, 8, 2.5);
    }

    at(117, 207, .95, () => {
      shape("M-39 0 Q0 -8 48 -2 L46 2 L-40 5Z", "#b8c2ad");
      rect(ctx, "#7b623e", -23, -35, 4, 36);
      rect(ctx, "#7b623e", 27, -35, 4, 36);
      shape("M-29 -48 L36 -48 L35 -29 L-29 -28Z", "#854835", ink);
      label("SOUTH PARK", 3, -36, 8.3, "#ffdf80");
      for (const [i,coat,hat] of [[0,"#915238","#466b92"],[1,"#e78631","#438552"],[2,"#b64f43","#4a9eae"],[3,"#d47a31","#da8031"]]) {
        const x = -17 + i * 13;
        ellipse(ctx, ink, x, .5, 6, 2.4);
        shape("M" + (x-4) + " -9 l8 0 2 9 -12 0Z", coat, ink, .6);
        ellipse(ctx, coat, x, -12, 6.3, 6);
        ellipse(ctx, "#e5ba8e", x, -12, 4.5, 4);
        shape("M" + (x-6) + " -13 q0 -11 12 -2 l0 1Z", hat);
      }
      rect(ctx, ink, 42, -41, 2, 40);
      shape("M43 -49 l8 7 -8 7 -8 -7Z", gold, ink);
    });
    at(244, 128, .73, () => home("#9aa58d", "#774c43", true, "#757d6a"));
    at(518, 185, .91, () => home("#b5b283", "#78694c", true, "#98956b"));
    at(667, 200, 1.02, () => home("#7ab4ad", "#a14c3f", true, "#579589"));
    at(375, 196, 1, () => {
      shape("M-69 1 L50 -7 L79 -1 L60 3 L-60 6Z", "#adbea8");
      shape("M-63 -35 L60 -35 L60 -2 L-63 0Z", "#b46850", ink);
      shape("M60 -35 L69 -41 L69 -9 L60 -2Z", "#90533f", ink);
      shape("M-67 -36 L-58 -43 L70 -43 L63 -34Z", snow, ink);
      windows(-55,-26,3); windows(15,-26,3);
      rect(ctx, ink, -12, -32, 23, 31); rect(ctx,"#609187",-10,-25,19,23);
      rect(ctx, ink, -1.4,-24,1.5,22);
      sign("SOUTH PARK ELEMENTARY", -51,-46,103, "#eaca79");
      rect(ctx, ink, -60,-70,1.4,29);
      shape("M-59 -70 q7 -3 13 0 t9 0 v8 q-5 2 -12 -1 t-10 0Z", tile);
    });
    at(869, 200, 1, () => {
      shape("M-42 -23 L41 -23 L41 -2 L-42 -2Z","#b6ba98",ink);
      shape("M-36 -25 A37 34 0 0 1 36 -25Z","#718f86",ink);
      shape("M-19 -25 Q-17 -54 0 -59 Q14 -55 18 -25 M-33 -34 Q-4 -43 34 -34",null,"#cad3b6",1.3);
      rect(ctx,ink,-10,-15,21,13); sign("PLANETARIUM",-32,-26,64);
      shape("M12 -51 l22 -19 5 5 -23 18Z","#516761",ink);
    });
    at(130,382,.97,() => {
      shape("M-45 -41h83v38h-83Z", "#9d7654", ink);
      shape("M38 -41 l10 -5 v36 l-10 7Z","#75583e",ink);
      shape("M-48 -42 l11 -8 h85 l-10 9Z",snow,ink);
      rect(ctx,green,-41,-21,74,16); windows(-34,-18,2); windows(11,-18,1);
      sign("TWEEK BROS.",-43,-42,78, "#44715d",snow);
      shape("M-43 -27h78 l5 8h-87Z",snow,ink);
      for(let x=-38;x<35;x+=14) shape("M"+x+" -27 h6 l3 8 h-8Z",green);
      shape("M16 -50 l-2 -11 h16 l-2 11Z",snow,ink);
      shape("M30 -60 q9 0 3 6 l-4 1",null,ink,1.6);
    });
    at(301,376,1,() => {
      shape("M-44 -36h81v33h-81Z","#cf9e68",ink);
      shape("M-52 -34 Q-40 -35 -38 -48 L30 -48 Q33 -38 47 -36 L42 -31H-45Z",tile,ink);
      shape("M-42 -44 l5 -7 h66 l7 7 -10 -3 h-59Z",snow);
      sign("CITY WOK",-31,-37,58, "#f1cf77","#742e27");
      windows(-33,-21,2); rect(ctx,ink,10,-22,14,18);
      for (const x of [-43,37]) {rect(ctx,ink,x,-31,1,5);ellipse(ctx,tile,x,-22,4.4,5.3);rect(ctx,gold,x-1,-18,2,4);}
      shape("M-10 -52 l-13 -17 M-6 -52 l-5 -20",null,"#986646",2);
      shape("M-27 -57 h30 q-2 12 -14 12 t-16 -12Z",snow,ink);
    });
    at(503,391,1.04,() => {
      shape("M-49 -34 H16 V-3 H-49Z","#dd9a85",ink);
      shape("M9 -56h24v53H9Z","#d8806c",ink);
      shape("M8 -56h26l-2 -12h-2v-8h-4v7h-5v-8h-4v10h-5Z","#e3aa84",ink);
      shape("M14 -69 Q21 -84 28 -69Z",tile);
      rect(ctx,ink,20,-82,1,10);
      shape("M4 -57 h34 l-3 5H8Z",snow,ink);
      shape("M-52 -34 h62v5h-62Z",snow,ink);
      for (let x = -42; x < 3; x += 15) {shape("M"+x+" -3v-14 q4 -9 9 0 v14Z","#694c42");}
      shape("M15 -4v-21 q5 -11 11 0 v21Z","#795347");
      windows(15,-46,1); sign("CASA BONITA",-48,-36,53,"#e9af8a","#823e34");
    });
    at(643,365,.9,() => {
      shape("M-38 -30h80v28h-80Z","#d7c7a2",ink);
      windows(-33,-22,5); rect(ctx,ink,-7,-22,15,20);
      for(const x of [-25,-12,10,23]) {rect(ctx,snow,x,-31,4,29);rect(ctx,ink,x+4,-28,1,26);}
      shape("M-49 -30 L0 -53 L49 -30Z", "#b9986c",ink);
      shape("M-49 -33 L0 -55 L51 -32 L46 -31 L0 -51 L-41 -31Z",snow,ink);
      ellipse(ctx,snow,0,-40,4,4);
      rect(ctx,ink,-39,-3,81,3);
    });
    at(883,383,1,() => {
      shape("M-43 -40 L-18 -62 L6 -53 L19 -37 V-3H-43Z","#b36149",ink);
      shape("M-48 -37 L-39 -54 L-18 -65 L7 -56 L23 -38 L16 -36 L3 -50 L-17 -58 L-34 -49 L-41 -36Z","#795a49",ink);
      shape("M-46 -41 L-38 -56 L-18 -67 L9 -57 L20 -43 L9 -49 L-18 -61 L-32 -54Z",snow);
      rect(ctx,"#f1d6ad",-27,-26,28,24);rect(ctx,tile,-25,-24,24,21);
      shape("M-24 -23 l22 19 M-2 -23 l-22 19",null,snow,2);
      ellipse(ctx,"#bdbda2",40,-49,10,7);rect(ctx,"#a4a991",30,-48,20,45);
      shape("M30 -38h20 M30 -26h20 M30 -13h20",null,"#758477",1.6);
      sign("TEGRIDY FARMS",-40,-37,51, "#e1c98b");
    });
    at(707,467,1,() => {
      shape("M-57 -14 Q-36 -35 10 -30 Q58 -39 83 -18 Q100 1 52 15 Q24 30 -28 19 Q-80 17 -70 2Z","#a6c8bc","#839e90",2);
      shape("M-52 -10 l24 -6 21 3 10 -5 -12 9 -20 -3Z M16 9 l23 -7 17 2 14 -5 -11 9 -19 -2Z",snow);
      for(const [x,y] of [[-60,4],[-57,1],[66,-18],[69,-19]]) {shape("M"+x+" "+y+"v-9",null,"#876c46",1.2);}
    });
    at(112,504,.97,() => {
      shape("M0 15 Q-39 1 -62 -22 Q-44 -58 12 -59 Q44 -58 65 -34Z","#94aa83",ink);
      shape("M0 11 l-25 -20 26 -18 27 16Z","#b5976c",snow,1.8);
      shape("M-59 -22 Q-42 -55 11 -55 Q40 -55 63 -33",null,"#6b806b",2);
      for(const [x,y] of [[-57,-24],[-42,-39],[-20,-51],[6,-54],[29,-51],[52,-41]]) rect(ctx,"#617763",x,y-8,1.5,10);
      rect(ctx,ink,-42,-51,2,19);rect(ctx,ink,-18,-51,2,14);
      sign("HOME  0", -48,-58,37,green,snow);
    });
    at(431,498,.96,() => {
      shape("M-48 -27 L0 -48 L48 -28 V-2 H-48Z","#b0bba4",ink);
      shape("M-53 -27 L-4 -53 L54 -29 L48 -25 L-4 -44 L-47 -24Z", "#668581",ink);
      shape("M-54 -29 L-4 -55 L54 -31 L49 -29 L-5 -50 L-46 -28Z", snow);
      windows(-36,-20,2);windows(23,-20,1);
      rect(ctx,ink,-2,-23,18,21);sign("COMMUNITY HALL",-31,-36,61);
    });
    // Small local details form the visual clues for their adjacent interactive targets.
    for(const [x,y] of [[188,213],[577,225],[790,236],[225,378],[602,385],[819,388]]) {
      rect(ctx,"#735e42",x,y-15,2,16);
      shape("M"+(x-5)+" "+(y-18)+" h12 l3 4v5h-15Z", "#a55742",ink,.8);
    }
    // Light stippling and folds apply to the print itself, behind every interactive control.
    let seed = 43;
    for(let i=0;i<6000;i++) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const x = seed % 1000;
      seed = (seed * 1664525 + 1013904223) >>> 0;
      rect(ctx,i % 3 ? "#304c3912" : "#fff8d72a",x,seed % 552,1.1,.9);
    }
    for(const x of [248,505,754]) {
      const fold = ctx.createLinearGradient(x-6,0,x+6,0);
      fold.addColorStop(0,"#46533c00"); fold.addColorStop(.55,"#46533c19"); fold.addColorStop(.57,"#fffde377"); fold.addColorStop(1,"#fffde300");
      rect(ctx,fold,x-6,0,12,552);
    }
    at(951,56,1,() => {
      ellipse(ctx,"#f9edca",0,0,18,18);
      shape("M0 -13 L6 9 L0 5 L-6 9Z", green,ink,1);
      shape("M0 -13 L0 5 L-6 9Z",tile);
      label("N",0,-21,9,ink);
    });
    ctx.restore();
  }

  function drawAvatar(canvas, design, crop = null, plain = false) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const value = (key) => choices[key][1][design[key]][1];
    const background = value("background"), skin = value("skin"), hair = value("hair"), hairColor = value("hairColor");
    const hat = value("hat"), eyes = value("eyes"), mouth = value("mouth"), coat = value("coat");
    const color = value("color"), extra = value("extra"), prop = value("prop");
    const ink = "#2c2528", cream = "#fff1c8", dark = "#42363d", gold = "#f3bb47";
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
    ctx.save();
    ctx.scale(canvas.width / frame[2], canvas.height / frame[3]);
    ctx.translate(-frame[0], -frame[1]);
    const skies = {snow:"#93c9cb",night:"#253855",pink:"#db9b9f",mint:"#91bda5",yellow:"#e2b55b",lockers:"#8caa9f",gym:"#ab754f"};
    box(plain ? "#ebe4d6" : skies[background],0,0,320,320);
    if (!plain) {
      if (background === "snow" || background === "night") {
        const night = background === "night";
        oval(night ? "#ffe7a2" : "#f7e8ba",250,52,22,22);
        if (night) {
          oval(skies.night,259,45,19,19);
          for (let i=0; i<32; i++) oval("#fff4d2", (i*81+13)%320,(i*31+17)%125,1.1,1.1);
        } else {
          fill("#d6e8df","M-10 48q15-9 27-4 9-16 24-5 15 0 18 9Z M200 30q12-8 22-4 8-13 22-4 12 0 18 9Z");
        }
        fill(night ? "#445471" : "#658f9e","M0 128 51 84 80 110 133 42 204 117 248 69 320 123V250H0Z");
        fill(night ? "#b3c9ce" : "#f2f1e4","M19 111 51 84 67 99 53 94 48 101 40 99Z M93 94 133 42 172 83 152 71 145 77 131 60 124 72 118 68Z M227 92 248 69 276 91 250 81 244 86 241 81Z");
        fill(night ? "#334e58" : "#527f74","M0 161Q50 131 100 149T194 148Q257 127 320 133V238H0Z");
        for (let i=0; i<17; i++) {
          const x=i*21-4, base=185+(i*19)%28, h=24+(i*17)%47;
          ctx.save(); ctx.translate(x,base); ctx.scale(h/50,h/50);
          fill(night ? "#253f43" : (i%2 ? "#365f54" : "#427363"),"M-3 0v-7h-13l9-13h-5l9-13h-4L0-50l9 18H5l9 12H9L18-7H4v7Z");
          ctx.restore();
        }
        fill(night ? "#9abac1" : "#e4ece1","M0 207q64-11 138-3t182-8v124H0Z");
        fill(night ? "#87abb6" : "#cddee0","M0 277q74-16 129-9t191-9v61H0Z");
        for (let i=0;i<13;i++) line(night ? "#b5cfd1" : "#f7f4e9",2,"M"+((i*57)%308)+" "+(235+(i*19)%70)+"l7 -1");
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

    oval("#332d352e",160,280,72,8);
    fill("#354053","M111 241q48-7 98 0l-2 37-41 1-6-16-5 16-43-1Z");
    fill(ink,"M111 267q20-5 41 2l4 10q-26 5-54-1 0-5 9-11Z M166 269q22-7 42-1 10 5 10 11-27 4-52 0Z");
    fill(color,"M113 181q-19 6-37 47l17 12 14-13-3 21q55 15 112-1l-5-21 17 12 15-12q-19-36-38-44Z");
    fill("#24242b24","M105 214l-10 25-16-9 14 2Z M217 215l14 15 9-5-9 13Z M104 244q57 10 110-2l2 5q-49 14-112 1Z");
    if (coat === "varsity") {
      fill(cream,"M112 182q-18 6-37 45l18 11 19-31Z M207 183q18 5 37 43l-16 12-24-36Z");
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
      line("#382e3880",2,"M158 196v55");
      for (const y of [213,226,240]) oval(ink,165,y,2,2);
      if (coat === "parka") {
        fill("#382e382d","M115 226l25 1-2 14-22-2Z M178 227l24-2-2 14-21 2Z");
        line(cream,1,"M116 227l11 6 12-4 M179 228l12 4 10-6");
      }
      if (coat === "scarf") {
        fill("#e8b848","M113 188q44 12 95-1l-4 16q-40 11-87 1Z M177 201l17-4 13 44-17 4Z");
        line("#b95343",4,"M187 224l13-4 M190 235l13-4");
      }
    }
    const mitts = coat === "parka" ? gold : skin;
    oval(mitts,83,234,12,12,-.2); oval(mitts,93,231,5,7,.35);
    oval(mitts,235,234,12,12,.2); oval(mitts,226,231,5,7,-.35);

    if (hair === "bob" && hat !== "hood") {
      fill(hairColor,"M85 145q-7-78 74-82 83 2 77 84l7 32-22 12-7-32-109 4-4 26-23-8Z");
    }
    if (hat === "hood") {
      oval(color,160,135,86,83);
      oval("#513c35",160,139,71,68);
    }
    oval(skin,160,135,72,68);
    if (hat !== "hood") {
      if (hair === "quiff") {
        fill(hairColor,"M87 129q0-61 62-65 25-13 53-7l-6 10 23 1-9 10q15 9 19 29l-14-6-5 14-13-25q-23 14-47 8l3 7-25-3 4 5-21 9-10-2-7 24Z");
      } else if (hair === "curls") {
        for (const [x,y,r] of [[95,114,12],[103,98,15],[115,84,17],[137,76,19],[158,75,20],[176,76,19],[196,83,17],[213,96,16],[223,110,12]]) oval(hairColor,x,y,r,r*.87);
      } else if (hair === "spikes") {
        fill(hairColor,"M88 128l1-32 10 2-2-24 14 7 3-24 17 15 17-28 10 26 22-19-1 18 27-10-6 18 22-2-9 13 19 9-6 30-12-19q-52-23-115 4Z");
      } else if (hair === "bob") {
        fill(hairColor,"M87 126q1-65 70-67 70-1 77 66l-17-10-8-19-4 13-29-8-7-18-1 16-60 12-10 14Z");
      }
    }
    if (hat === "beanie") {
      fill(color,"M83 115Q87 59 147 55q61-7 83 54l2 10q-73-19-149 4Z");
      fill(gold,"M81 112q79-22 151-3l1 14q-76-17-151 6Z");
      fill(gold,"M136 57l-6-4 5-3-3-6 7 1 4-7 4 4 5-7 3 7 7-3v7l6 1-4 5 4 4q-16 8-32 1Z");
    } else if (hat === "earflaps") {
      fill(color,"M83 118l1-41q4-11 24-12l98-2q22 1 26 16l2 40-17 3-6-13-103 2-11 22Z");
      fill("#ffffff2b","M92 80q59-14 129-4l-2 23q-62-9-124 2Z");
      fill(color,"M84 105l17-2 3 46-19 8-7-5Z M218 105l15 3 8 45-6 5-18-9Z");
    } else if (hat === "cap") {
      fill(color,"M89 111q4-46 56-55 54-7 80 50Z");
      fill(dark,"M87 111q61-12 120-10 33-4 51 4-5 12-44 14-53-5-127 4Z");
      oval(cream,160,83,12,10); label("S",160,88,13,dark);
    } else if (hat === "crown") {
      fill(gold,"M95 101l-5-38 27 16 11-28 25 23 19-34 14 34 32-20-4 42Z");
      fill("#cc7f37","M94 97q47-12 120-7l-2 10q-66-3-116 8Z");
      oval("#a74b49",161,86,5,8); oval("#5d879a",119,92,3.8,5.5); oval("#5d879a",195,84,3.8,5.5);
    }
    if (eyes === "closed") {
      line(ink,2.5,"M123 138q10-11 25-1 M170 137q13-10 25 0");
    } else {
      const ry=eyes === "wide" ? 27 : 23;
      oval("#fffdf4",141,133,19,ry,.35); oval("#fffdf4",178,133,19,ry,-.35);
      oval(ink,147,134,3.2,3.2); oval(ink,172,134,3.2,3.2);
      if (eyes === "sly") {
        fill(skin,"M116 109l43 18 1-17-35-9Z M160 127l43-16-7-11-34 11Z");
        line(ink,2,"M126 116l29 10 M165 126l29-10");
      }
    }
    if (mouth === "surprised") oval(ink,159,165,7.3,9);
    else if (mouth === "smile") {
      fill(ink,"M146 162q13 4 29-1-12 18-29 1Z");
      fill("#fffbeb","M150 164q11 1 20-1l-3 3-14 1Z");
    } else line(ink,2.1,mouth === "grumpy" ? "M148 168q10-9 22-3" : "M150 164q9 2 20-1");
    if (hat === "hood") {
      line("#714c37",2,"M103 106q-20 45 7 66t48 18 M218 107q15 43-6 61t-46 22 M158 189l-5 14 M164 189l4 14");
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
    if (prop !== "none") {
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
      const number = places.indexOf(point) + 1;
      list.value = secret ? "" : point.id;
      $("#townDetailType").textContent = secret ? "Objet découvert" : "Lieu " + String(number).padStart(2,"0") + " / " + places.length;
      title.textContent = point.name;
      $("#townDetailCopy").textContent = point.copy;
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
        list.add(new Option(String(number).padStart(2,"0") + " · " + point.name,point.id));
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
      ["Tenue", ["coat", "color"]], ["Coiffure", ["hat", "hair", "hairColor"]],
      ["Visage", ["skin", "eyes", "mouth"]], ["Accessoires", ["extra", "prop"]], ["Décor", ["background"]]
    ];
    const crops = {
      coat: [74,166,171,105], hat: [66,27,191,126], hair: [69,39,180,118],
      eyes: [106,101,107,66], mouth: [118,137,84,53], extra: [95,103,127,82],
      prop: [198,178,78,78], background: [0,0,320,262]
    };
    const tiles = [];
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
      for (const {key, index, button, canvas} of tiles) {
        button.setAttribute("aria-pressed", String(design[key] === index));
        if (!canvas) continue;
        const proposal = { ...design, [key]: index };
        if (key === "hair") proposal.hat = 0;
        if (key === "eyes") proposal.extra = 0;
        drawAvatar(canvas, proposal, crops[key], key !== "background");
      }
    }

    function showCategory(index) {
      category = index;
      [...categoryBar.children].forEach((tab, i) => tab.setAttribute("aria-pressed", String(i === category)));
      const fragment = document.createDocumentFragment();
      tiles.length = 0;
      for (const key of groups[category][1]) {
        const [title, options] = choices[key];
        const isPalette = ["skin", "color", "hairColor"].includes(key);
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
            button.style.setProperty("--swatch", value);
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
        design = normalizeDesign(profile?.avatarDesign || { hat: 1, coat: 4, color: 2 });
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
