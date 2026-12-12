(() => {
  "use strict";

  const TOTAL_SEASONS = 29;
  const SOUTH_TV_ORIGIN = "https://southtv.fr";
  const PROFILE_KEY = "southtv.profiles.v1";
  const ACTIVE_PROFILE_KEY = "southtv.active-profile.v1";
  const STATE_KEY = "southtv.watch-state.v1";

  const avatarArt = {
    cartman: "https://static.tvmaze.com/uploads/images/medium_portrait/21/54631.jpg",
    kenny: "https://static.tvmaze.com/uploads/images/medium_portrait/0/1061.jpg",
    mackey: "https://static.tvmaze.com/uploads/images/medium_portrait/90/227348.jpg",
    butters: "https://static.tvmaze.com/uploads/images/medium_portrait/90/227355.jpg",
    stan: "https://static.tvmaze.com/uploads/images/medium_portrait/402/1006725.jpg",
    kyle: "https://static.tvmaze.com/uploads/images/medium_portrait/0/1060.jpg",
    randy: "https://static.tvmaze.com/uploads/images/medium_portrait/402/1006705.jpg",
  };

  const demoEpisodes = [
    { season: 29, episode: 6, title: "Extinction des feux", date: "25/11/2026", duration: "22 min", poster: "https://image.tmdb.org/t/p/w300/d7xoaHy1sCrZoaDkGO55NK1rLke.jpg", id: "7292380" },
    { season: 29, episode: 5, title: "Va y avoir du sport", date: "11/11/2026", duration: "22 min", poster: "https://image.tmdb.org/t/p/w300/x5bVJoepbExF9d9qWZKusyD4RtL.jpg", id: "7292379" },
    { season: 29, episode: 4, title: "Brochettes de cobaye", date: "28/10/2026", duration: "22 min", poster: "https://image.tmdb.org/t/p/w300/n3xEMWKPrQTF0psRiFEAxW999FX.jpg", id: "7292378" },
    { season: 29, episode: 3, title: "Dans ta face !", date: "14/10/2026", duration: "22 min", poster: "https://image.tmdb.org/t/p/w300/esj5Xi728wuj4Q40qkjj0xEu6F1.jpg", id: "7292377" },
    { season: 29, episode: 2, title: "SALUT LES MILLIARDAIRES", date: "30/09/2026", duration: "22 min", poster: "https://image.tmdb.org/t/p/w300/qz9ZGC1Ot7uY9tw45d77qrfxVL2.jpg", id: "7292376" },
    { season: 29, episode: 1, title: "Des gangs de deux-roues à South America", date: "16/09/2026", duration: "22 min", poster: "https://image.tmdb.org/t/p/w300/hV0Zvkc2uHTpznUs9tBv6QZCodI.jpg", id: "7292375" },
  ];

  const defaults = [
    { id: "cartman", name: "Cartman", character: "cartman", avatar: avatarArt.cartman },
    { id: "kenny", name: "Kenny", character: "kenny", avatar: avatarArt.kenny },
    { id: "mackey", name: "Mr Mackey", character: "mackey", avatar: avatarArt.mackey },
    { id: "butters", name: "Butters", character: "butters", avatar: avatarArt.butters },
    { id: "stan", name: "Stan", character: "stan", avatar: avatarArt.stan },
    { id: "kyle", name: "Kyle", character: "kyle", avatar: avatarArt.kyle },
    { id: "randy", name: "Randy", character: "randy", avatar: avatarArt.randy },
  ];

  const sourceOrigin = window.SOUTHTV_SOURCE_ORIGIN || (location.hostname.endsWith("southtv.fr") ? location.origin : SOUTH_TV_ORIGIN);

  const profileSoundUrls = new Map(defaults.map(({ character }) => [
    character, `assets/profile-audio/${character}.mp3?v=2`,
  ]));
  const profileSoundBuffers = new Map();
  const fallbackProfileSounds = new Map();
  let profileAudioContext = null;

  const $ = (selector) => document.querySelector(selector);
  const profilesScreen = $("#profilesScreen");
  const appShell = $("#appShell");
  const profilesGrid = $("#profilesGrid");
  const catalogStatus = $("#catalogStatus");
  const seasonSelect = $("#seasonSelect");
  const episodeRow = $("#episodeRow");
  const emptyState = $("#emptyState");
  const emptyMessage = $("#emptyMessage");
  const playerDialog = $("#playerDialog");
  const videoPlayer = $("#videoPlayer");
  const profileDialog = $("#profileDialog");

  const builtInProfileIds = new Set(defaults.map((profile) => profile.id));
  const savedProfiles = readJson(localStorage.getItem(PROFILE_KEY), []);
  const savedPortraits = new Map(Array.isArray(savedProfiles)
    ? savedProfiles.filter((profile) => profile?.avatarDesign || profile?.avatarImport).map((profile) => [profile.id, {
        avatarDesign: profile.avatarDesign,
        avatarImport: validImportedAvatar(profile.avatarImport),
      }])
    : []);
  const customProfiles = Array.isArray(savedProfiles)
    ? savedProfiles.filter((profile) => profile && !builtInProfileIds.has(profile.id))
    : [];
  const profiles = [
    ...defaults.map((profile) => ({ ...profile, ...savedPortraits.get(profile.id) })),
    ...customProfiles,
  ];
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profiles));

  let activeProfile = null;
  let activeSeason = 29;
  let favoritesMode = false;
  let allView = false;
  let currentEpisode = null;
  let visibleEpisodes = [...demoEpisodes];
  const allEpisodes = [];
  let catalogPromise = null;
  let saveTimer = 0;
  let searchTimer = 0;
  let lastProgressPersist = 0;
  let activeProfileSound = null;
  let pendingTownEpisode = null;

  function readJson(raw, fallback) {
    try { return raw ? JSON.parse(raw) : fallback; } catch { return fallback; }
  }

  function saveProfiles() {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profiles));
  }

  function avatarFor(profile) {
    const imported = validImportedAvatar(profile.avatarImport);
    if (imported) return imported;
    if (profile.avatarDesign && window.SouthTVExtras) {
      return window.SouthTVExtras.avatarImage(profile.avatarDesign);
    }
    return profile.avatar || avatarArt[profile.character] || avatarArt.cartman;
  }

  function validImportedAvatar(value) {
    return typeof value === "string" && value.length <= 450000
      && /^data:image\/(png|webp|jpeg);base64,[A-Za-z0-9+/=]+$/.test(value) ? value : undefined;
  }

  function saveAvatar(profileId, name, design, imported = null) {
    const avatarImport = validImportedAvatar(imported);
    if (imported && !avatarImport) throw new Error("Image non prise en charge");
    const avatarDesign = avatarImport ? undefined : design || undefined;
    let profile = profiles.find((item) => item.id === profileId);
    if (!profile) {
      if (profileId || !name) throw new Error("Profil indisponible");
      profile = { id: "profile-" + crypto.randomUUID(), name, character: "", avatarDesign, avatarImport };
      localStorage.setItem(PROFILE_KEY, JSON.stringify([...profiles, profile]));
      profiles.push(profile);
    } else {
      const next = profiles.map((item) => item === profile ? { ...item, avatarDesign, avatarImport } : item);
      localStorage.setItem(PROFILE_KEY, JSON.stringify(next));
      profile.avatarDesign = avatarDesign;
      profile.avatarImport = avatarImport;
    }
    renderProfiles();
    if (profile === activeProfile) updateActiveProfileButton(profile);
    return profile;
  }

  function episodeKey(episode) {
    return `s${episode.season}e${episode.episode}`;
  }

  function profileState(profileId = activeProfile?.id) {
    const state = readJson(localStorage.getItem(STATE_KEY), {});
    if (!profileId) return { progress: {}, favorites: [] };
    if (!state[profileId]) state[profileId] = { progress: {}, favorites: [] };
    return state[profileId];
  }

  function updateProfileState(nextState, profileId = activeProfile?.id) {
    if (!profileId) return;
    const state = readJson(localStorage.getItem(STATE_KEY), {});
    state[profileId] = nextState;
    localStorage.setItem(STATE_KEY, JSON.stringify(state));
  }

  function profileCard(profile) {
    const button = document.createElement("button");
    button.className = "profile-card";
    button.dataset.character = profile.character;
    button.type = "button";
    button.setAttribute("aria-label", profileSoundUrls.has(profile.character)
      ? `Continuer avec ${profile.name} et écouter sa réplique`
      : `Continuer avec ${profile.name}`);
    const avatar = document.createElement("span");
    avatar.className = "profile-avatar";
    const image = document.createElement("img");
    image.src = avatarFor(profile);
    image.alt = "";
    image.loading = "lazy";
    const initial = document.createElement("span");
    initial.className = "avatar-initial";
    initial.setAttribute("aria-hidden", "true");
    initial.textContent = profile.name.slice(0, 1).toUpperCase();
    image.addEventListener("error", () => { image.hidden = true; }, { once: true });
    avatar.append(initial, image);
    const label = document.createElement("span");
    label.className = "profile-name";
    label.textContent = profile.name;
    button.append(avatar, label);
    button.addEventListener("click", () => selectProfile(profile));
    return button;
  }

  function renderProfiles() {
    profilesGrid.replaceChildren(...profiles.map(profileCard));
  }

  function getFallbackProfileSound(character) {
    if (!fallbackProfileSounds.has(character)) {
      const media = new Audio(profileSoundUrls.get(character));
      media.preload = "auto";
      media.volume = 0.9;
      fallbackProfileSounds.set(character, media);
    }
    return fallbackProfileSounds.get(character);
  }

  function preloadProfileSounds() {
    if (location.protocol !== "file:" && window.AudioContext) {
      try { profileAudioContext = new AudioContext(); } catch { /* Use the media player below. */ }
    }
    for (const [character, url] of profileSoundUrls) {
      if (!profileAudioContext) {
        getFallbackProfileSound(character);
        continue;
      }
      const buffer = fetch(url)
        .then((response) => {
          if (!response.ok) throw new Error(`Son indisponible (${response.status})`);
          return response.arrayBuffer();
        })
        .then((bytes) => profileAudioContext.decodeAudioData(bytes))
        .catch(() => null);
      profileSoundBuffers.set(character, buffer);
    }
  }

  function stopProfileSound() {
    const sound = activeProfileSound;
    activeProfileSound = null;
    sound?.stop?.();
  }

  function playProfileSound(profile) {
    stopProfileSound();
    const character = profileSoundUrls.has(profile.character) ? profile.character : profile.id;
    if (!profileSoundUrls.has(character)) return;
    const sound = {};
    activeProfileSound = sound;

    function playFallback() {
      if (activeProfileSound !== sound) return;
      const media = getFallbackProfileSound(character);
      sound.stop = () => media.pause();
      media.currentTime = 0;
      media.play().catch(() => {
        if (activeProfileSound === sound) stopProfileSound();
      });
    }

    if (!profileAudioContext) {
      playFallback();
      return;
    }

    // Resume inside the click so browsers treat the clip as user-initiated audio.
    const ready = profileAudioContext.state === "running" ? Promise.resolve() : profileAudioContext.resume();
    Promise.all([ready, profileSoundBuffers.get(character)]).then(([, buffer]) => {
      if (activeProfileSound !== sound) return;
      if (!buffer) {
        playFallback();
        return;
      }
      const source = profileAudioContext.createBufferSource();
      source.buffer = buffer;
      source.connect(profileAudioContext.destination);
      sound.stop = () => source.stop();
      source.onended = () => {
        source.disconnect();
        if (activeProfileSound === sound) activeProfileSound = null;
      };
      source.start();
    }).catch(playFallback);
  }

  function selectProfile(profile) {
    playProfileSound(profile);
    activeProfile = profile;
    localStorage.setItem(ACTIVE_PROFILE_KEY, profile.id);
    profilesScreen.hidden = true;
    appShell.hidden = false;
    clearTimeout(searchTimer);
    $("#searchInput").value = "";
    $("#favoritesToggle").setAttribute("aria-pressed", "false");
    favoritesMode = false;
    allView = false;
    activeSeason = TOTAL_SEASONS;
    seasonSelect.value = String(activeSeason);
    window.scrollTo(0, 0);
    updateActiveProfileButton(profile);
    $("#pendingTownEpisode").hidden = true;
    if (pendingTownEpisode) {
      const episode = pendingTownEpisode;
      pendingTownEpisode = null;
      openPlayer(episode);
    }
    loadSeason(29).then((episodes) => {
      if (activeProfile !== profile) return;
      if (episodes.length) {
        const latest = episodes[episodes.length - 1];
        setHeroEpisode(latest);
        visibleEpisodes = [...episodes].reverse();
        renderEpisodeCards(visibleEpisodes);
        catalogStatus.textContent = `${episodes.length} épisodes · Saison 29`;
      } else {
        visibleEpisodes = [...demoEpisodes];
        renderEpisodeCards(visibleEpisodes);
        catalogStatus.textContent = "Le catalogue ne répond pas pour le moment. Les derniers épisodes restent accessibles.";
      }
      renderResume();
      if (profileState().favorites.length) loadAllSeasons().then(renderFavorites);
      else renderFavorites();
    });
  }

  function updateActiveProfileButton(profile) {
    const button = $("#activeProfileButton");
    const image = document.createElement("img");
    image.src = avatarFor(profile);
    image.alt = "";
    button.replaceChildren(image);
    button.setAttribute("aria-label", `Profil ${profile.name}. Changer de profil`);
  }

  function setHeroEpisode(episode) {
    if (!episode) return;
    $("#heroImage").src = episode.poster || demoEpisodes[0].poster;
    $("#heroEpisode").textContent = episode.title;
    $("#heroSeasonTag").textContent = `S${episode.season} · E${String(episode.episode).padStart(2, "0")}`;
    $("#heroPlayButton").onclick = () => openPlayer(episode);
  }

  async function loadAllSeasons() {
    if (!catalogPromise) {
      catalogPromise = fetch("./catalog.json", { cache: "no-cache" })
        .then((response) => {
          if (!response.ok) throw new Error(`Catalogue indisponible (${response.status})`);
          return response.json();
        })
        .then((catalog) => {
          if (!Array.isArray(catalog)) throw new Error("Format de catalogue invalide");
          allEpisodes.splice(0, allEpisodes.length, ...catalog);
          return allEpisodes;
        })
        .catch((error) => {
          console.error(error);
          return demoEpisodes;
        });
    }
    return [...await catalogPromise];
  }

  async function loadSeason(season) {
    const catalog = await loadAllSeasons();
    return catalog.filter((episode) => episode.season === Number(season));
  }

  function setSeasonOptions() {
    const options = [new Option("Toutes les saisons", "all")];
    for (let season = 1; season <= TOTAL_SEASONS; season += 1) options.push(new Option(`Saison ${season}`, String(season)));
    seasonSelect.replaceChildren(...options);
    seasonSelect.value = "29";
  }

  function formatEpisodeLabel(episode) {
    return `S${episode.season} · E${String(episode.episode).padStart(2, "0")}`;
  }

  function makeEpisodeCard(episode) {
    const card = document.createElement("article");
    card.className = "episode-card";
    const art = document.createElement("div");
    art.className = "episode-art";
    const image = document.createElement("img");
    image.src = episode.poster || demoEpisodes[0].poster;
    image.alt = "";
    image.loading = "lazy";
    image.onerror = () => { image.hidden = true; };
    const number = document.createElement("span");
    number.className = "episode-number";
    number.textContent = formatEpisodeLabel(episode);
    const playButton = document.createElement("button");
    playButton.className = "episode-play";
    playButton.type = "button";
    playButton.setAttribute("aria-label", `Lire ${formatEpisodeLabel(episode)}, ${episode.title}`);
    playButton.addEventListener("click", () => openPlayer(episode));
    const favorite = document.createElement("button");
    favorite.className = "favorite-button";
    favorite.type = "button";
    favorite.setAttribute("aria-label", "Ajouter aux favoris");
    const state = profileState();
    const isFavorite = state.favorites.includes(episodeKey(episode));
    favorite.setAttribute("aria-pressed", String(isFavorite));
    favorite.textContent = isFavorite ? "♥" : "♡";
    favorite.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleFavorite(episode);
    });
    art.append(image, number, playButton, favorite);

    const info = document.createElement("div");
    info.className = "episode-info";
    const title = document.createElement("button");
    title.className = "episode-title-button";
    title.type = "button";
    title.textContent = episode.title;
    title.setAttribute("aria-label", `Lire ${formatEpisodeLabel(episode)}, ${episode.title}`);
    title.addEventListener("click", () => openPlayer(episode));
    const meta = document.createElement("p");
    meta.textContent = [episode.date, episode.duration].filter(Boolean).join(" · ");
    info.append(title, meta);
    const progress = state.progress[episodeKey(episode)];
    if (progress?.duration > 0 && progress.current > 0 && progress.current < progress.duration - 15) {
      const track = document.createElement("div");
      track.className = "progress-track";
      const fill = document.createElement("span");
      fill.style.width = `${Math.min(100, Math.round((progress.current / progress.duration) * 100))}%`;
      track.append(fill);
      info.append(track);
    }
    card.append(art, info);
    return card;
  }

  function renderEpisodeCards(episodes, title = "Derniers épisodes", options = {}) {
    visibleEpisodes = episodes;
    $("#episodeSectionTitle").textContent = title;
    episodeRow.classList.toggle("episode-row-grid", Boolean(options.grid));
    const cards = episodes.map((episode) => makeEpisodeCard(episode));
    episodeRow.replaceChildren(...cards);
    emptyState.hidden = episodes.length > 0;
    if (!episodes.length) {
      emptyMessage.textContent = "Aucun épisode ne correspond à cette sélection.";
    }
  }

  function getKnownEpisode(season, episodeNumber) {
    return allEpisodes.find((episode) => episode.season === season && episode.episode === episodeNumber)
      || demoEpisodes.find((episode) => episode.season === season && episode.episode === episodeNumber)
      || null;
  }

  async function renderResume() {
    const state = profileState();
    const inProgress = Object.entries(state.progress || {})
      .filter(([, progress]) => progress?.current > 0 && progress?.duration > 0 && progress.current < progress.duration - 15)
      .sort((a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0));
    if (!inProgress.length) {
      $("#continueSection").hidden = true;
      return;
    }
    if (!getKnownEpisode(...inProgress[0][0].slice(1).split("e").map(Number))) await loadAllSeasons();
    const episodes = inProgress.map(([key]) => {
      const [season, episode] = key.slice(1).split("e").map(Number);
      return getKnownEpisode(season, episode);
    }).filter(Boolean).slice(0, 8);
    $("#continueSection").hidden = episodes.length === 0;
    $("#continueRow").replaceChildren(...episodes.map((episode) => makeEpisodeCard(episode)));
  }

  function renderFavorites() {
    const keys = new Set(profileState().favorites || []);
    const episodes = allEpisodes.filter((episode) => keys.has(episodeKey(episode)));
    $("#favoritesSection").hidden = episodes.length === 0;
    $("#favoritesRow").replaceChildren(...episodes.map((episode) => makeEpisodeCard(episode)));
  }

  async function toggleFavorite(episode) {
    const state = profileState();
    const key = episodeKey(episode);
    state.favorites = state.favorites || [];
    state.favorites = state.favorites.includes(key) ? state.favorites.filter((item) => item !== key) : [...state.favorites, key];
    updateProfileState(state);
    renderFavorites();
    if (favoritesMode) {
      await loadAllSeasons();
      const favoriteEpisodes = allEpisodes.filter((item) => state.favorites.includes(episodeKey(item)));
      renderEpisodeCards(favoriteEpisodes, "Mes favoris", { grid: true });
    } else {
      renderEpisodeCards(visibleEpisodes, $("#episodeSectionTitle").textContent, { grid: allView });
    }
  }

  function openPlayer(episode) {
    stopProfileSound();
    videoPlayer.pause();
    currentEpisode = episode;
    $("#playerEpisodeLabel").textContent = formatEpisodeLabel(episode);
    $("#playerTitle").textContent = episode.title;
    $("#playerMeta").textContent = [episode.date, episode.duration, `Profil ${activeProfile?.name || ""}`].filter(Boolean).join(" · ");
    $("#originalEpisodeLink").href = episode.detailUrl || `${sourceOrigin}/episode.php?id=${episode.id || ""}`;
    $("#videoError").hidden = true;
    $("#videoError strong").textContent = "La lecture n’a pas démarré.";
    $("#videoError span").textContent = "Vérifie que la source de cet épisode est toujours disponible.";
    videoPlayer.removeAttribute("src");
    videoPlayer.src = episode.streamUrl || `${sourceOrigin}/southpark/s${episode.season}e${episode.episode}.mp4`;
    videoPlayer.load();
    updateNextButton();
    if (!playerDialog.open) playerDialog.showModal();
    const playRequest = videoPlayer.play();
    if (playRequest?.catch) playRequest.catch(() => {});
  }

  function updateNextButton() {
    const button = $("#nextEpisodeButton");
    button.disabled = false;
    button.textContent = "Épisode suivant →";
  }

  async function playNextEpisode() {
    if (!currentEpisode) return;
    let seasonEpisodes = await loadSeason(currentEpisode.season);
    let next = seasonEpisodes.find((episode) => episode.episode === currentEpisode.episode + 1);
    if (!next && currentEpisode.season < TOTAL_SEASONS) {
      seasonEpisodes = await loadSeason(currentEpisode.season + 1);
      next = seasonEpisodes.find((episode) => episode.episode === 1);
    }
    if (!next) {
      $("#videoError").hidden = false;
      $("#videoError strong").textContent = "Fin de la saison";
      $("#videoError span").textContent = "Cet épisode était le dernier du catalogue affiché.";
      return;
    }
    openPlayer(next);
  }

  function closePlayer() {
    videoPlayer.pause();
    if (playerDialog.open) playerDialog.close();
  }

  async function onSeasonChange() {
    favoritesMode = false;
    $("#favoritesToggle").setAttribute("aria-pressed", "false");
    $("#searchInput").value = "";
    clearTimeout(searchTimer);
    const value = seasonSelect.value;
    if (value === "all") {
      allView = true;
      const episodes = await loadAllSeasons();
      catalogStatus.textContent = `${episodes.length} épisodes · ${TOTAL_SEASONS} saisons.`;
      renderEpisodeCards(episodes, "Tous les épisodes", { grid: true });
      return;
    }
    allView = false;
    activeSeason = Number(value);
    catalogStatus.textContent = `Chargement de la saison ${activeSeason}…`;
    const episodes = await loadSeason(activeSeason);
    const display = episodes.slice().reverse();
    catalogStatus.textContent = episodes.length
      ? `${episodes.length} épisodes dans la saison ${activeSeason}.`
      : `Aucun épisode trouvé pour la saison ${activeSeason}.`;
    renderEpisodeCards(display, `Saison ${activeSeason}`);
  }

  async function onSearch(value) {
    const query = value.trim().toLocaleLowerCase("fr");
    if (!query) {
      if (favoritesMode) {
        const favorites = allEpisodes.filter((episode) => profileState().favorites.includes(episodeKey(episode)));
        renderEpisodeCards(favorites, "Mes favoris", { grid: true });
      } else if (allView) {
        seasonSelect.value = "all";
        const episodes = allEpisodes.slice().sort((a, b) => a.season - b.season || a.episode - b.episode);
        renderEpisodeCards(episodes, "Tous les épisodes", { grid: true });
      } else {
        seasonSelect.value = String(activeSeason);
        const episodes = await loadSeason(activeSeason);
        renderEpisodeCards(episodes.slice().reverse(), activeSeason === 29 ? "Derniers épisodes" : `Saison ${activeSeason}`);
      }
      return;
    }
    if (query.length < 2) return;
    favoritesMode = false;
    $("#favoritesToggle").setAttribute("aria-pressed", "false");
    seasonSelect.value = "all";
    allView = true;
    catalogStatus.textContent = "Recherche dans les saisons…";
    const catalog = await loadAllSeasons();
    const results = catalog.filter((episode) => `${episode.title} s${episode.season} e${episode.episode}`.toLocaleLowerCase("fr").includes(query));
    catalogStatus.textContent = `${results.length} résultat${results.length === 1 ? "" : "s"}.`;
    renderEpisodeCards(results, `Résultats pour « ${value.trim()} »`, { grid: true });
  }

  function showProfilePicker() {
    closePlayer();
    stopProfileSound();
    appShell.hidden = true;
    profilesScreen.hidden = false;
    renderProfiles();
    window.scrollTo(0, 0);
    profilesGrid.querySelector("button")?.focus({ preventScroll: true });
  }

  function openTownEpisode(episode) {
    if (activeProfile && !appShell.hidden) {
      openPlayer(episode);
      return;
    }
    pendingTownEpisode = episode;
    const status = $("#pendingTownEpisode");
    status.textContent = `Choisis un profil pour lancer « ${episode.title} ».`;
    status.hidden = false;
    showProfilePicker();
  }

  function createProfile() {
    const name = $("#profileNameInput").value.trim();
    const character = $("#profileCharacterSelect").value;
    if (!name) return;
    const profile = { id: `profile-${Date.now()}`, name, character, avatar: avatarArt[character] || avatarArt.cartman };
    profiles.push(profile);
    saveProfiles();
    profileDialog.close();
    $("#profileNameInput").value = "";
    renderProfiles();
    selectProfile(profile);
  }

  function saveProgress(force = false) {
    if (!currentEpisode || !videoPlayer.duration || !Number.isFinite(videoPlayer.duration)) return;
    const now = Date.now();
    if (!force && now - lastProgressPersist < 8000) return;
    lastProgressPersist = now;
    const state = profileState();
    const key = episodeKey(currentEpisode);
    const current = videoPlayer.currentTime || 0;
    if (current > 0 && current < videoPlayer.duration - 15) {
      state.progress[key] = { current, duration: videoPlayer.duration, updatedAt: now };
    } else if (current >= videoPlayer.duration - 15) {
      delete state.progress[key];
    }
    updateProfileState(state);
    clearTimeout(saveTimer);
    saveTimer = window.setTimeout(() => {
      renderResume();
      renderFavorites();
      if (!favoritesMode) renderEpisodeCards(visibleEpisodes, $("#episodeSectionTitle").textContent, { grid: allView });
    }, 350);
  }

  videoPlayer.addEventListener("loadedmetadata", () => {
    if (!currentEpisode) return;
    const progress = profileState().progress[episodeKey(currentEpisode)];
    if (progress?.current > 10 && progress.current < videoPlayer.duration - 15) videoPlayer.currentTime = progress.current;
  });
  videoPlayer.addEventListener("timeupdate", () => saveProgress(false));
  videoPlayer.addEventListener("pause", () => saveProgress(true));
  videoPlayer.addEventListener("ended", () => {
    if (currentEpisode) {
      const state = profileState();
      delete state.progress[episodeKey(currentEpisode)];
      updateProfileState(state);
      playNextEpisode();
    }
  });
  videoPlayer.addEventListener("error", () => { $("#videoError").hidden = false; });

  $("#closePlayerButton").addEventListener("click", closePlayer);
  $("#nextEpisodeButton").addEventListener("click", playNextEpisode);
  $("#activeProfileButton").addEventListener("click", showProfilePicker);
  $("#addProfileButton").addEventListener("click", () => profileDialog.showModal());
  $("#profileForm").addEventListener("submit", (event) => { event.preventDefault(); createProfile(); });
  $("#closeProfileButton").addEventListener("click", () => profileDialog.close());
  seasonSelect.addEventListener("change", onSeasonChange);
  $("#loadAllButton").addEventListener("click", async () => {
    seasonSelect.value = "all";
    await onSeasonChange();
    $("#episodes").scrollIntoView({ behavior: "smooth" });
  });
  $("#favoritesToggle").addEventListener("click", async (event) => {
    clearTimeout(searchTimer);
    $("#searchInput").value = "";
    favoritesMode = !favoritesMode;
    event.currentTarget.setAttribute("aria-pressed", String(favoritesMode));
    if (favoritesMode) {
      seasonSelect.value = "all";
      const catalog = await loadAllSeasons();
      const favorites = catalog.filter((episode) => profileState().favorites.includes(episodeKey(episode)));
      catalogStatus.textContent = `${favorites.length} épisode${favorites.length === 1 ? "" : "s"} en favori${favorites.length === 1 ? "" : "s"}.`;
      allView = true;
      renderEpisodeCards(favorites, "Mes favoris", { grid: true });
      $("#episodes").scrollIntoView();
    } else {
      seasonSelect.value = String(activeSeason);
      allView = false;
      onSeasonChange();
    }
  });
  $("#searchInput").addEventListener("input", (event) => {
    clearTimeout(searchTimer);
    const value = event.currentTarget.value;
    searchTimer = window.setTimeout(() => {
      onSearch(value);
      if (value.trim().length >= 2) $("#episodes").scrollIntoView();
    }, 280);
  });
  playerDialog.addEventListener("click", (event) => {
    if (event.target === playerDialog) closePlayer();
  });
  playerDialog.addEventListener("close", () => { videoPlayer.pause(); });
  profileDialog.addEventListener("click", (event) => {
    if (event.target === profileDialog) profileDialog.close();
  });

  function init() {
    preloadProfileSounds();
    renderProfiles();
    setSeasonOptions();
    setHeroEpisode(demoEpisodes[0]);
    $("#catalogFooter").hidden = false;
    window.SouthTVExtras?.init({
      activeProfile: () => appShell.hidden ? null : activeProfile,
      profiles: () => profiles,
      saveAvatar,
      openEpisode: openTownEpisode,
      getPortrait: (character) => avatarArt[character],
      playClip: (character) => playProfileSound({ character, id: character }),
      stopClip: stopProfileSound,
      findEpisode: async (season, number) => {
        const catalog = await loadAllSeasons();
        return catalog.find((episode) => episode.season === season && episode.episode === number);
      },
      randomEpisode: async (exclude) => {
        const catalog = await loadAllSeasons();
        const options = catalog.filter((episode) => episodeKey(episode) !== exclude);
        return options[Math.floor(Math.random() * options.length)];
      },
    });
  }

  init();
})();

