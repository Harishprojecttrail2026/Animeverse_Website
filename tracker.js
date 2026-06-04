/**
 * AnimeVerse Episode & Filler Tracker - Script Logic
 * Coordinates persistent databases, statistics, filters, search engines, 
 * interactive progress updates, and the bulk importer system.
 */

// 1. Initial High-Fidelity Demo Database
const INITIAL_DEMO_DATABASE = [
    {
        id: "naruto-classic",
        title: "Naruto (Classic)",
        genre: "Shonen, Action, Fantasy",
        studio: "Studio Pierrot",
        rating: 4.8,
        poster: "https://lh3.googleusercontent.com/aida-public/AB6AXuAJfrfR_lUtAEf-5gpOUGBjysaktY4YKpRLrQv30KqCsUK9Sl5j5YQJ2it6ulNIJojA1Vych7cXsBGjmEChS8u2gW0DqbEzog8lc6nrFW3OJo4t29PnBKNtWMBhUb7Xs6yVhpnfYM0Fc3kt6gao9YxOES3EYJF-0KVYZUPrQN4DlrM7NkvypIPuAGGwjkXdjasc3wOBjaLfp9dJG4WBGy7SqERCtSauxrrOYz-ll-TPiKBzpNHZ5g8uh38zcI52NJhrGVlzpcQPAw",
        episodes: [
            { number: 1, name: "Enter: Naruto Uzumaki!", type: "CANON" },
            { number: 2, name: "My Name is Konohamaru!", type: "CANON" },
            { number: 3, name: "Sasuke and Sakura: Friends or Foes?", type: "CANON" },
            { number: 4, name: "Pass or Fail: Survival Test", type: "MIXED" },
            { number: 5, name: "You Failed! Kakashi's Final Decision", type: "CANON" },
            { number: 6, name: "Dangerous Mission! Journey to the Land of Waves!", type: "CANON" },
            { number: 7, name: "The Assassin of the Mist!", type: "CANON" },
            { number: 8, name: "The Oath of Pain", type: "CANON" },
            { number: 9, name: "Kakashi: Sharingan Warrior!", type: "CANON" },
            { number: 10, name: "The Forest of Chakra", type: "CANON" },
            { number: 11, name: "The Land of a Hero", type: "CANON" },
            { number: 12, name: "Battle on the Bridge! Zabuza Returns!", type: "CANON" },
            { number: 13, name: "Haku's Secret Jutsu: Crystal Ice Mirrors", type: "CANON" },
            { number: 14, name: "The Number One Hyperactive, Knucklehead Ninja Joins the Fight!", type: "CANON" },
            { number: 15, name: "Zero Visibility: The Sharingan Shatters", type: "CANON" },
            { number: 16, name: "The Broken Seal", type: "CANON" },
            { number: 17, name: "White Past: Hidden Ambition", type: "CANON" },
            { number: 18, name: "The Weapons Known as Shinobi", type: "CANON" },
            { number: 19, name: "The Demon in the Snow", type: "CANON" },
            { number: 20, name: "A New Chapter Begins: The Chunin Exam!", type: "MIXED" },
            { number: 21, name: "Identify Yourself: Powerful New Rivals", type: "CANON" },
            { number: 22, name: "Chunin Challenge: Rock Lee vs. Sasuke!", type: "CANON" },
            { number: 23, name: "Genin Takedown! All Nine Rookies Face Off!", type: "CANON" },
            { number: 24, name: "Start Your Engines: The Chunin Exam Begins!", type: "CANON" },
            { number: 25, name: "The Tenth Question: All or Nothing!", type: "CANON" },
            { number: 26, name: "Special Report: Live from the Forest of Death!", type: "FILLER" },
            { number: 97, name: "Kidnapped! Naruto's Hot Spring Adventure!", type: "FILLER" },
            { number: 101, name: "Gotta See! Gotta Know! Kakashi-Sensei's True Face!", type: "FILLER" }
        ]
    },
    {
        id: "demon-slayer",
        title: "Demon Slayer: Kimetsu no Yaiba",
        genre: "Shonen, Action, Fantasy, Historical",
        studio: "Ufotable",
        rating: 4.9,
        poster: "https://lh3.googleusercontent.com/aida-public/AB6AXuBK8yGOt2lybFhbrHkPnlHa2-4qH7wne-GMOP9xL81k34wtfQk0CIBV9MBjd4vKaw02GUvzi0A5Yh5GtuQeeWf_hWxXcJOH56QprekmYudWRfY78xj3-6iUBc_b-aOX4LNxkmj_3ZKfbf-LGx3j35s3H7245sybAwIwMWjI0aPnHjkomdplw1gHGgPWNWpWXu_xm-iHmgsZhbxWAWEZlzKUUsbxLZFmFEBGN13XYQ0MRRB2NQa4PB7W6-HcZG2x0M3NB1OoA7U63Q",
        episodes: [
            { number: 1, name: "Cruelty", type: "CANON" },
            { number: 2, name: "Trainer Sakonji Urokodaki", type: "CANON" },
            { number: 3, name: "Sabito and Makomo", type: "CANON" },
            { number: 4, name: "Final Selection", type: "CANON" },
            { number: 5, name: "My Own Steel", type: "CANON" },
            { number: 6, name: "Swordsman Accompanying a Demon", type: "CANON" },
            { number: 7, name: "Muzan Kibutsuji", type: "CANON" },
            { number: 8, name: "The Smell of Enchanting Blood", type: "CANON" },
            { number: 9, name: "Temari Demon and Arrow Demon", type: "CANON" },
            { number: 10, name: "Together Forever", type: "CANON" },
            { number: 11, name: "Tsuzumi Mansion", type: "CANON" },
            { number: 12, name: "The Boar Bares Its Fangs, Zenitsu Sleeps", type: "CANON" },
            { number: 13, name: "Something More Important Than Life", type: "CANON" },
            { number: 14, name: "The House with the Wisteria Family Crest", type: "CANON" },
            { number: 15, name: "Mount Natagumo", type: "CANON" },
            { number: 16, name: "Letting Someone Else Go First", type: "CANON" },
            { number: 17, name: "You Must Master a Single Thing", type: "CANON" },
            { number: 18, name: "A Forged Bond", type: "CANON" },
            { number: 19, name: "Hinokami", type: "CANON" },
            { number: 20, name: "Pretend Family", type: "CANON" },
            { number: 21, name: "Against Corps Rules", type: "CANON" },
            { number: 22, name: "Master of the Mansion", type: "CANON" },
            { number: 23, name: "Hashira Meeting", type: "CANON" },
            { number: 24, name: "Rehabilitation Training", type: "MIXED" },
            { number: 25, name: "Inherent Selector", type: "CANON" },
            { number: 26, name: "New Mission", type: "CANON" }
        ]
    },
    {
        id: "one-piece-classic",
        title: "One Piece (East Blue)",
        genre: "Shonen, Adventure, Action, Comedy",
        studio: "Toei Animation",
        rating: 4.9,
        poster: "https://lh3.googleusercontent.com/aida-public/AB6AXuCfBNK6Kd1F6wvnifQg0JYVbZ4CB5n3FK95-A2FDZNJRCQvMa139Qg0XlBJ9ztCWC4FIGXNNHr9TQKrwQb4TJrkFG64vXn8KIr3iLA2eHhEDTY_nU9KzEIBIKzSFKT4snRKwMLlfpjgyx3okxSuVf5WWgIa6WbRDlTV7WVzqtv8X2XARtKRPfBfLrg_D3ksT36PETEcu4S43Pmu8NE6N3WquFSPxrw3pixuR_U__LdjFirx-hBgkKvWt4SkyOAmFMfB4IPoACxExA",
        episodes: [
            { number: 1, name: "I'm Luffy! The Man Who'll Become the Pirate King!", type: "CANON" },
            { number: 2, name: "The Great Swordsman Appears! Pirate Hunter Roronoa Zoro", type: "CANON" },
            { number: 3, name: "Morgan vs. Luffy! Who's This Beautiful Young Girl?", type: "CANON" },
            { number: 4, name: "Luffy's Past! The Red-Haired Shanks Appears", type: "CANON" },
            { number: 5, name: "Fear, Mysterious Power! Pirate Clown Captain Buggy!", type: "CANON" },
            { number: 6, name: "Desperate Situation! Beast Tamer Mohji vs. Luffy!", type: "MIXED" },
            { number: 7, name: "Epic Showdown! Swordsman Zoro vs. Cabaji the Acrobat!", type: "CANON" },
            { number: 8, name: "Who Will Win? Showdown Between the True Powers of Devil Fruits!", type: "CANON" },
            { number: 9, name: "Honorable Liar? Captain Usopp", type: "CANON" },
            { number: 50, name: "Luffy's Chase! Adventure at Loguetown!", type: "FILLER" },
            { number: 54, name: "Precursor to a New Adventure! Apis, a Mysterious Girl", type: "FILLER" },
            { number: 55, name: "The Miraculous Creature! Apis' Secret and the Legendary Island", type: "FILLER" }
        ]
    }
];

// 2. State Variables
let animeCollection = [];
let activeAnimeId = "";
let searchQuery = "";
let activeFilter = "all"; // "all", "canon", "mixed", "filler", "watched"
let watchedState = {}; // { animeId: { episodeNum: true } }

// DOM Cache
const collectionContainer = document.getElementById("collectionContainer");
const collectionCount = document.getElementById("collectionCount");

const statsBannerBg = document.getElementById("statsBannerBg");
const radialProgressCircle = document.getElementById("radialProgressCircle");
const txtRadialPercent = document.getElementById("txtRadialPercent");
const lblActiveGenre = document.getElementById("lblActiveGenre");
const lblActiveTitle = document.getElementById("lblActiveTitle");
const txtActiveRating = document.querySelector("#txtActiveRating span:not(.material-symbols-outlined)");
const txtActiveStudio = document.getElementById("txtActiveStudio");
const txtActiveTotalEp = document.getElementById("txtActiveTotalEp");

const barCanon = document.getElementById("barCanon");
const barMixed = document.getElementById("barMixed");
const barFiller = document.getElementById("barFiller");
const txtFillerRatioText = document.getElementById("txtFillerRatioText");

const cntCanonVal = document.getElementById("cntCanonVal");
const cntMixedVal = document.getElementById("cntMixedVal");
const cntFillerVal = document.getElementById("cntFillerVal");

const txtEpisodeSearch = document.getElementById("txtEpisodeSearch");
const chipFilters = document.querySelectorAll(".chip-filter");
const txtFilteredStats = document.getElementById("txtFilteredStats");
const episodeGridContainer = document.getElementById("episodeGridContainer");

const btnMarkAllCanonWatched = document.getElementById("btnMarkAllCanonWatched");
const btnResetAnimeWatched = document.getElementById("btnResetAnimeWatched");
const btnResetDatabase = document.getElementById("btnResetDatabase");

// Importer Drawer Cache
const btnOpenImporter = document.getElementById("btnOpenImporter");
const importerModal = document.getElementById("importerModal");
const btnImporterClose = document.getElementById("btnImporterClose");
const btnImporterCancel = document.getElementById("btnImporterCancel");
const importerForm = document.getElementById("importerForm");
const btnLoadImporterSample = document.getElementById("btnLoadImporterSample");
const impAnimeTitle = document.getElementById("impAnimeTitle");
const impAnimeGenre = document.getElementById("impAnimeGenre");
const impAnimeStudio = document.getElementById("impAnimeStudio");
const impAnimePoster = document.getElementById("impAnimePoster");
const impEpisodesRaw = document.getElementById("impEpisodesRaw");

// 3. Application Initialization
function initTracker() {
    loadDatabase();
    
    // Default active selection
    if (animeCollection.length > 0) {
        activeAnimeId = animeCollection[0].id;
    }
    
    // Set up core DOM event handlers
    setupEventHandlers();
    
    // Initial Render
    renderSidebar();
    renderActiveAnime();
}

// 4. Persistence Operations
function loadDatabase() {
    // Check if tracker DB already exists in localStorage
    const savedDB = localStorage.getItem("animeverse_tracker_db");
    const savedWatched = localStorage.getItem("animeverse_watched_state");
    
    if (savedDB) {
        animeCollection = JSON.parse(savedDB);
    } else {
        // Fallback to our initial demo collection
        animeCollection = [...INITIAL_DEMO_DATABASE];
        localStorage.setItem("animeverse_tracker_db", JSON.stringify(animeCollection));
    }
    
    if (savedWatched) {
        watchedState = JSON.parse(savedWatched);
    } else {
        watchedState = {};
        // Pre-populate some watched episodes for visual effect
        watchedState["naruto-classic"] = { "1": true, "2": true, "3": true, "5": true, "6": true };
        watchedState["demon-slayer"] = { "1": true, "2": true, "3": true, "4": true };
        localStorage.setItem("animeverse_watched_state", JSON.stringify(watchedState));
    }
}

function saveDatabase() {
    localStorage.setItem("animeverse_tracker_db", JSON.stringify(animeCollection));
}

function saveWatchedState() {
    localStorage.setItem("animeverse_watched_state", JSON.stringify(watchedState));
}

// 5. Sidebar Collection Renderer
function renderSidebar() {
    collectionContainer.innerHTML = "";
    collectionCount.textContent = animeCollection.length;
    
    if (animeCollection.length === 0) {
        collectionContainer.innerHTML = `
            <div class="text-center py-6 text-on-surface-variant text-body-sm opacity-60">
                No series added. Let's import one above!
            </div>
        `;
        return;
    }
    
    animeCollection.forEach(anime => {
        const isActive = anime.id === activeAnimeId;
        const total = anime.episodes.length;
        
        // Calculate current watched percentage
        const watchedMap = watchedState[anime.id] || {};
        const watchedCount = Object.keys(watchedMap).filter(k => watchedMap[k]).length;
        const percent = total > 0 ? Math.round((watchedCount / total) * 100) : 0;
        
        // Calculate Filler percentage
        const fillerCount = anime.episodes.filter(e => e.type === "FILLER").length;
        const fillerRatio = total > 0 ? Math.round((fillerCount / total) * 100) : 0;
        
        const card = document.createElement("div");
        card.className = `flex gap-4 p-3 rounded-lg border border-white/5 bg-surface-container-high/40 hover:bg-surface-container-high/80 transition-all duration-300 cursor-pointer relative group ${isActive ? 'active-anime-card' : ''}`;
        card.setAttribute("data-id", anime.id);
        
        card.innerHTML = `
            <img src="${anime.poster || 'https://lh3.googleusercontent.com/aida-public/AB6AXuC7hTziPGHxlnHg4vnEYzRjdAKRB-AXTHk1Hvv6O9ufKWSv2adpXWcxB0fZiA_DWStaipwwkHqCFpyEPa7XwJfms4YYsVsqHkdrPZ66rM2rI96YXF46juuDaoH-Z72d2D--lf6yGvkatIwNfHUx3K3Z7eTwVoV8n87_WMWUZV2gZ1ZgEWWH8pgtMGpMRL3H4B8QqS1q9LxSXWB9gxskcAaDxEjhjSImjl1heHpNP-p3xx1dkmN9GfLsyzjkImXUyHuwoR0TrTLaQQ'}" alt="${anime.title}" class="w-10 h-14 object-cover rounded border border-white/5 flex-shrink-0">
            <div class="flex-grow min-w-0 flex flex-col justify-between">
                <h4 class="font-headline-sm text-body-sm text-on-surface truncate group-hover:text-primary transition-colors font-bold">${anime.title}</h4>
                <div class="text-[11px] text-on-surface-variant font-semibold mt-1">
                    <span>${watchedCount}/${total} Ep Watched</span>
                    <span class="mx-1.5">•</span>
                    <span class="text-red-500">${fillerRatio}% Filler</span>
                </div>
                <!-- Small progress indicator -->
                <div class="w-full bg-white/5 rounded-full h-1 mt-1 overflow-hidden">
                    <div class="bg-primary h-full transition-all duration-500" style="width: ${percent}%"></div>
                </div>
            </div>
            <!-- Delete button overlay for custom collections -->
            <button class="btn-delete-anime absolute top-2 right-2 text-on-surface-variant hover:text-error opacity-0 group-hover:opacity-100 p-1 rounded-full hover:bg-white/5 transition-all duration-200" data-id="${anime.id}" title="Remove Anime">
                <span class="material-symbols-outlined text-[16px]">close</span>
            </button>
        `;
        
        card.addEventListener("click", (e) => {
            if (e.target.closest(".btn-delete-anime")) return;
            selectAnime(anime.id);
        });
        
        const deleteBtn = card.querySelector(".btn-delete-anime");
        deleteBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            removeAnime(anime.id);
        });
        
        collectionContainer.appendChild(card);
    });
}

// 6. Active Anime Main Area Renderer
function renderActiveAnime() {
    const anime = animeCollection.find(a => a.id === activeAnimeId);
    
    if (!anime) {
        // Render Empty state if no anime is active
        renderEmptyState();
        return;
    }
    
    // Title, Studio, Poster backgrounds
    lblActiveTitle.textContent = anime.title;
    lblActiveGenre.textContent = anime.genre;
    txtActiveRating.textContent = anime.rating;
    txtActiveStudio.textContent = anime.studio || "Unknown Studio";
    txtActiveTotalEp.textContent = `${anime.episodes.length} Episodes`;
    statsBannerBg.src = anime.poster || "";
    
    // Calculate counters
    const total = anime.episodes.length;
    const canons = anime.episodes.filter(e => e.type === "CANON");
    const mixeds = anime.episodes.filter(e => e.type === "MIXED");
    const fillers = anime.episodes.filter(e => e.type === "FILLER");
    
    cntCanonVal.textContent = canons.length;
    cntMixedVal.textContent = mixeds.length;
    cntFillerVal.textContent = fillers.length;
    
    // Percent ratios
    const canonPercent = total > 0 ? (canons.length / total) * 100 : 0;
    const mixedPercent = total > 0 ? (mixeds.length / total) * 100 : 0;
    const fillerPercent = total > 0 ? (fillers.length / total) * 100 : 0;
    
    barCanon.style.width = `${canonPercent}%`;
    barMixed.style.width = `${mixedPercent}%`;
    barFiller.style.width = `${fillerPercent}%`;
    
    txtFillerRatioText.textContent = `${Math.round(fillerPercent)}%`;
    
    // Watched statistics updates
    updateWatchedProgressMetrics(anime);
    
    // Filter and Render episode list
    renderEpisodeGrid(anime);
}

function updateWatchedProgressMetrics(anime) {
    const total = anime.episodes.length;
    const watchedMap = watchedState[anime.id] || {};
    const watchedCount = Object.keys(watchedMap).filter(k => watchedMap[k]).length;
    const percent = total > 0 ? Math.round((watchedCount / total) * 100) : 0;
    
    txtRadialPercent.textContent = `${percent}%`;
    
    // Animate SVG Radial ring offset
    // Circumference of our r=58 circle is 2 * Math.PI * 58 = 364.42
    const circumference = 364.42;
    const offset = circumference - (percent / 100) * circumference;
    radialProgressCircle.style.strokeDashoffset = offset;
}

function renderEpisodeGrid(anime) {
    episodeGridContainer.innerHTML = "";
    
    // Filter episodes based on searchQuery & activeFilter
    const filteredEpisodes = anime.episodes.filter(ep => {
        const watchedMap = watchedState[anime.id] || {};
        const isWatched = !!watchedMap[ep.number];
        
        // Search filter matching number or title
        const matchesSearch = ep.name.toLowerCase().includes(searchQuery) ||
                              ep.number.toString().includes(searchQuery);
        
        // Type filter matching
        let matchesType = false;
        if (activeFilter === "all") matchesType = true;
        else if (activeFilter === "canon" && ep.type === "CANON") matchesType = true;
        else if (activeFilter === "mixed" && ep.type === "MIXED") matchesType = true;
        else if (activeFilter === "filler" && ep.type === "FILLER") matchesType = true;
        else if (activeFilter === "watched" && isWatched) matchesType = true;
        
        return matchesSearch && matchesType;
    });
    
    txtFilteredStats.textContent = `Showing ${filteredEpisodes.length} of ${anime.episodes.length} Episodes`;
    
    if (filteredEpisodes.length === 0) {
        episodeGridContainer.innerHTML = `
            <div class="text-center py-16 px-4 bg-surface-container/30 rounded-lg border border-white/5 text-on-surface-variant col-span-full">
                <span class="material-symbols-outlined text-[40px] text-primary mb-2">search_off</span>
                <h4 class="font-headline-sm text-body-lg text-on-background mb-1">No Matching Episodes</h4>
                <p class="text-body-sm text-on-surface-variant">Try refining your search or changing the filter chip.</p>
            </div>
        `;
        return;
    }
    
    filteredEpisodes.forEach(ep => {
        const watchedMap = watchedState[anime.id] || {};
        const isWatched = !!watchedMap[ep.number];
        
        let wrapperClass = "glow-canon";
        let typeBadgeClass = "bg-green-950/40 text-green-500 border-green-800/30";
        let actionTip = "Must Watch - Integral to Main Story";
        
        if (ep.type === "MIXED") {
            wrapperClass = "glow-mixed";
            typeBadgeClass = "bg-orange-950/40 text-orange-500 border-orange-800/30";
            actionTip = "Optional - Mixed Manga/Anime Content";
        } else if (ep.type === "FILLER") {
            wrapperClass = "glow-filler";
            typeBadgeClass = "bg-red-950/40 text-red-500 border-red-800/30";
            actionTip = "Skip Plot - Standalone filler story";
        }
        
        const row = document.createElement("div");
        row.className = `episode-row flex items-center gap-4 p-4 rounded-lg border text-body-md transition-all duration-300 ${wrapperClass} ${isWatched ? 'episode-watched' : ''}`;
        row.setAttribute("data-number", ep.number);
        
        row.innerHTML = `
            <!-- Checkbox wrapper -->
            <button class="btn-check-episode flex-shrink-0 w-8 h-8 rounded-full border border-white/10 hover:border-primary flex items-center justify-center transition-all bg-black/30 text-transparent ${isWatched ? 'text-primary border-primary bg-primary/10 shadow-[0_0_10px_rgba(255,181,160,0.2)]' : ''}" title="Mark Watched">
                <span class="material-symbols-outlined text-[18px]" style="font-variation-settings: 'FILL' 1;">check</span>
            </button>
            
            <!-- Details -->
            <div class="flex-grow min-w-0">
                <div class="flex flex-col sm:flex-row sm:items-center gap-2">
                    <span class="font-headline-sm text-body-sm text-primary font-bold">Episode ${ep.number}</span>
                    <span class="hidden sm:inline text-white/20">•</span>
                    <h3 class="font-headline-sm text-on-surface truncate font-semibold text-body-md ${isWatched ? 'line-through opacity-80' : ''}">${ep.name}</h3>
                </div>
                <span class="text-[11px] text-on-surface-variant font-medium mt-0.5 block">${actionTip}</span>
            </div>
            
            <!-- Type Pill -->
            <div class="flex-shrink-0">
                <span class="border rounded-full px-3 py-1 font-label-md uppercase tracking-wider text-[11px] ${typeBadgeClass}">
                    ${ep.type === 'MIXED' ? 'Mixed' : ep.type}
                </span>
            </div>
        `;
        
        // Add click listener on checkmark button
        row.querySelector(".btn-check-episode").addEventListener("click", () => {
            toggleEpisodeWatched(anime.id, ep.number);
        });
        
        episodeGridContainer.appendChild(row);
    });
}

function renderEmptyState() {
    lblActiveTitle.textContent = "Your Collection is Empty";
    lblActiveGenre.textContent = "NO SELECTION";
    txtActiveRating.textContent = "-";
    txtActiveStudio.textContent = "-";
    txtActiveTotalEp.textContent = "0 Episodes";
    statsBannerBg.src = "";
    
    cntCanonVal.textContent = "0";
    cntMixedVal.textContent = "0";
    cntFillerVal.textContent = "0";
    
    barCanon.style.width = "0%";
    barMixed.style.width = "0%";
    barFiller.style.width = "0%";
    
    txtFillerRatioText.textContent = "0%";
    txtRadialPercent.textContent = "0%";
    radialProgressCircle.style.strokeDashoffset = 364.42;
    
    episodeGridContainer.innerHTML = `
        <div class="text-center py-16 px-4 bg-surface-container/30 rounded-lg border border-white/5 text-on-surface-variant">
            <span class="material-symbols-outlined text-[48px] text-primary mb-2">playlist_add</span>
            <h4 class="font-headline-sm text-body-lg text-on-background mb-1">Unleash Your Tracker</h4>
            <p class="text-body-sm text-on-surface-variant mb-4">You don't have any series loaded. Click the button to add a custom anime or reset database.</p>
            <button id="btnEmptyStateImporter" class="bg-primary text-on-primary font-label-lg px-6 py-2.5 rounded-full hover:scale-105 transition-all">Import List Now</button>
        </div>
    `;
    
    const btnEmptyStateImporter = document.getElementById("btnEmptyStateImporter");
    if (btnEmptyStateImporter) {
        btnEmptyStateImporter.addEventListener("click", openImporter);
    }
}

// 7. Watch State Toggles
function toggleEpisodeWatched(animeId, epNumber) {
    if (!watchedState[animeId]) {
        watchedState[animeId] = {};
    }
    
    watchedState[animeId][epNumber] = !watchedState[animeId][epNumber];
    saveWatchedState();
    
    // Dynamic updates without full redrawing for extra smooth micro-interactions
    const anime = animeCollection.find(a => a.id === animeId);
    updateWatchedProgressMetrics(anime);
    renderSidebar(); // Update sidebar counters
    
    const row = document.querySelector(`.episode-row[data-number="${epNumber}"]`);
    if (row) {
        const isWatched = !!watchedState[animeId][epNumber];
        const checkBtn = row.querySelector(".btn-check-episode");
        const titleText = row.querySelector("h3");
        
        if (isWatched) {
            row.classList.add("episode-watched");
            checkBtn.classList.add("text-primary", "border-primary", "bg-primary/10", "shadow-[0_0_10px_rgba(255,181,160,0.2)]");
            titleText.classList.add("line-through", "opacity-80");
        } else {
            row.classList.remove("episode-watched");
            checkBtn.classList.remove("text-primary", "border-primary", "bg-primary/10", "shadow-[0_0_10px_rgba(255,181,160,0.2)]");
            titleText.classList.remove("line-through", "opacity-80");
        }
    }
    
    // Trigger local updates for stats list in case filter is set to watched/unwatched
    if (activeFilter === "watched") {
        renderEpisodeGrid(anime);
    }
}

// 8. Event Handlers setup
function setupEventHandlers() {
    // Search typing listener
    txtEpisodeSearch.addEventListener("input", (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        const activeAnime = animeCollection.find(a => a.id === activeAnimeId);
        if (activeAnime) {
            renderEpisodeGrid(activeAnime);
        }
    });
    
    // Filter chip clicks
    chipFilters.forEach(chip => {
        chip.addEventListener("click", () => {
            chipFilters.forEach(c => c.classList.remove("chip-active"));
            chip.classList.add("chip-active");
            activeFilter = chip.getAttribute("data-filter");
            
            const activeAnime = animeCollection.find(a => a.id === activeAnimeId);
            if (activeAnime) {
                renderEpisodeGrid(activeAnime);
            }
        });
    });
    
    // Watchlist Action shortcuts
    btnMarkAllCanonWatched.addEventListener("click", () => {
        const anime = animeCollection.find(a => a.id === activeAnimeId);
        if (!anime) return;
        
        if (!watchedState[anime.id]) {
            watchedState[anime.id] = {};
        }
        
        anime.episodes.forEach(ep => {
            if (ep.type === "CANON") {
                watchedState[anime.id][ep.number] = true;
            }
        });
        
        saveWatchedState();
        showToast("Success", "Marked all Canon episodes as watched!");
        renderSidebar();
        renderActiveAnime();
    });
    
    btnResetAnimeWatched.addEventListener("click", () => {
        const anime = animeCollection.find(a => a.id === activeAnimeId);
        if (!anime) return;
        
        watchedState[anime.id] = {};
        saveWatchedState();
        showToast("Reset Watched", "Cleared watched tracking history for this series.");
        renderSidebar();
        renderActiveAnime();
    });
    
    // Database reset to defaults
    btnResetDatabase.addEventListener("click", () => {
        if (confirm("Are you sure you want to reset the database? This will restore original Naruto, One Piece, and Demon Slayer demo sets and overwrite custom added trackers.")) {
            localStorage.removeItem("animeverse_tracker_db");
            localStorage.removeItem("animeverse_watched_state");
            loadDatabase();
            if (animeCollection.length > 0) {
                activeAnimeId = animeCollection[0].id;
            }
            showToast("Database Reset", "Default database successfully restored.");
            renderSidebar();
            renderActiveAnime();
        }
    });
    
    // Importer Modal Triggers
    btnOpenImporter.addEventListener("click", openImporter);
    btnImporterClose.addEventListener("click", closeImporter);
    btnImporterCancel.addEventListener("click", closeImporter);
    
    // Close modal on background click
    importerModal.addEventListener("click", (e) => {
        if (e.target === importerModal) closeImporter();
    });
    
    // Form submit for Importer
    importerForm.addEventListener("submit", handleImportSubmit);
    
    // Sample Data Loader
    btnLoadImporterSample.addEventListener("click", loadSampleImportData);
}

// 9. Sidebar Selectors
function selectAnime(id) {
    activeAnimeId = id;
    renderSidebar();
    renderActiveAnime();
}

function removeAnime(id) {
    if (confirm("Are you sure you want to delete this series from your tracker collection?")) {
        animeCollection = animeCollection.filter(a => a.id !== id);
        delete watchedState[id];
        saveDatabase();
        saveWatchedState();
        
        if (activeAnimeId === id) {
            activeAnimeId = animeCollection.length > 0 ? animeCollection[0].id : "";
        }
        
        showToast("Deleted", "Series removed from collection.");
        renderSidebar();
        renderActiveAnime();
    }
}

// 10. Importer Panel Logic
function openImporter() {
    importerModal.classList.add("open");
    document.body.classList.add("modal-open");
}

function closeImporter() {
    importerModal.classList.remove("open");
    document.body.classList.remove("modal-open");
    importerForm.reset();
}

function loadSampleImportData() {
    impAnimeTitle.value = "Naruto Shippuden (Chunin Exam Intro)";
    impAnimeGenre.value = "Shonen, Action, Drama, Martial Arts";
    impAnimeStudio.value = "Studio Pierrot";
    impAnimePoster.value = "https://lh3.googleusercontent.com/aida-public/AB6AXuAJfrfR_lUtAEf-5gpOUGBjysaktY4YKpRLrQv30KqCsUK9Sl5j5YQJ2it6ulNIJojA1Vych7cXsBGjmEChS8u2gW0DqbEzog8lc6nrFW3OJo4t29PnBKNtWMBhUb7Xs6yVhpnfYM0Fc3kt6gao9YxOES3EYJF-0KVYZUPrQN4DlrM7NkvypIPuAGGwjkXdjasc3wOBjaLfp9dJG4WBGy7SqERCtSauxrrOYz-ll-TPiKBzpNHZ5g8uh38zcI52NJhrGVlzpcQPAw";
    
    impEpisodesRaw.value = `1 | Homecoming | CANON
2 | The Akatsuki Makes Its Move | CANON
3 | The Results of Training | CANON
4 | The Jinchuriki of the Sand | CANON
5 | The Kazekage Stands Tall | MIXED
6 | Mission Cleared | CANON
24 | The Third Kazekage | FILLER
25 | Three Minutes of Life and Death | CANON
28 | Beast Unleashed | FILLER`;
}

function handleImportSubmit(e) {
    e.preventDefault();
    
    const titleVal = impAnimeTitle.value.trim();
    const genreVal = impAnimeGenre.value.trim();
    const studioVal = impAnimeStudio.value.trim();
    const posterVal = impAnimePoster.value.trim();
    const rawVal = impEpisodesRaw.value.trim();
    
    if (!titleVal || !rawVal) return;
    
    const parsedEpisodes = [];
    const lines = rawVal.split("\n");
    
    lines.forEach((line, index) => {
        const cleanLine = line.trim();
        if (!cleanLine) return; // skip empty lines
        
        // Flexible parsing by pipe |, dash -, or comma
        let parts = [];
        if (cleanLine.includes("|")) {
            parts = cleanLine.split("|");
        } else if (cleanLine.includes("-")) {
            parts = cleanLine.split("-");
        } else {
            parts = [cleanLine];
        }
        
        parts = parts.map(p => p.trim());
        
        let epNum = index + 1;
        let epName = "";
        let epType = "CANON";
        
        // If we successfully split parts
        if (parts.length >= 1) {
            // First chunk can be number, or title
            const numParse = parseInt(parts[0]);
            if (!isNaN(numParse)) {
                epNum = numParse;
                
                // If there's a middle title
                if (parts.length >= 2) {
                    epName = parts[1];
                } else {
                    epName = `Episode ${numParse}`;
                }
                
                // If there's a third chunk for type
                if (parts.length >= 3) {
                    const parsedType = parts[2].toUpperCase();
                    if (parsedType.includes("FILLER")) epType = "FILLER";
                    else if (parsedType.includes("MIXED") || parsedType.includes("DECIDE")) epType = "MIXED";
                }
            } else {
                // If first chunk is not a number, treat entire first chunk as name
                epName = parts[0];
                if (parts.length >= 2) {
                    const parsedType = parts[1].toUpperCase();
                    if (parsedType.includes("FILLER")) epType = "FILLER";
                    else if (parsedType.includes("MIXED")) epType = "MIXED";
                }
            }
        }
        
        // Clean name
        if (!epName) epName = `Episode ${epNum}`;
        
        parsedEpisodes.push({
            number: epNum,
            name: epName,
            type: epType
        });
    });
    
    if (parsedEpisodes.length === 0) {
        showToast("Error Parsing", "Could not parse any episodes from raw data. Please check format.", "error", true);
        return;
    }
    
    // Sort parsed episodes by number
    parsedEpisodes.sort((a, b) => a.number - b.number);
    
    const newAnimeId = "custom-" + Date.now();
    const newAnime = {
        id: newAnimeId,
        title: titleVal,
        genre: genreVal || "Action, Adventure",
        studio: studioVal || "Self Published",
        rating: 4.5,
        poster: posterVal || "https://lh3.googleusercontent.com/aida-public/AB6AXuC7hTziPGHxlnHg4vnEYzRjdAKRB-AXTHk1Hvv6O9ufKWSv2adpXWcxB0fZiA_DWStaipwwkHqCFpyEPa7XwJfms4YYsVsqHkdrPZ66rM2rI96YXF46juuDaoH-Z72d2D--lf6yGvkatIwNfHUx3K3Z7eTwVoV8n87_WMWUZV2gZ1ZgEWWH8pgtMGpMRL3H4B8QqS1q9LxSXWB9gxskcAaDxEjhjSImjl1heHpNP-p3xx1dkmN9GfLsyzjkImXUyHuwoR0TrTLaQQ",
        episodes: parsedEpisodes
    };
    
    // Save to collection
    animeCollection.unshift(newAnime);
    activeAnimeId = newAnimeId;
    
    saveDatabase();
    closeImporter();
    showToast("Import Success", `Loaded ${parsedEpisodes.length} episodes for ${titleVal}!`);
    
    // Refresh UI
    renderSidebar();
    renderActiveAnime();
}

// 11. Toast System
function showToast(title, message, iconName = 'check_circle', isError = false) {
    const toast = document.getElementById("trackerToast");
    const toastTitle = document.getElementById("toastTitle");
    const toastMsg = document.getElementById("toastMessage");
    const toastIcon = document.getElementById("toastIcon");

    toastTitle.textContent = title;
    toastMsg.textContent = message;
    toastIcon.textContent = iconName;

    if (isError) {
        toast.classList.add("border-error/30");
        toastIcon.classList.add("text-error");
        toastIcon.classList.remove("text-primary");
    } else {
        toast.classList.remove("border-error/30");
        toastIcon.classList.remove("text-error");
        toastIcon.classList.add("text-primary");
    }

    toast.classList.remove("translate-y-24", "opacity-0");
    
    setTimeout(() => {
        toast.classList.add("translate-y-24", "opacity-0");
    }, 3500);
}

// Initialize Application
document.addEventListener("DOMContentLoaded", initTracker);
