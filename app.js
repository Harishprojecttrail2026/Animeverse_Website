/**
 * AnimeVerse App Logic
 * Coordinates rendering, real-time filtering, search matching, 
 * persistent watchlist (localStorage), and interactive details modals.
 */

// 1. Core Catalog Database (Covers our generated artwork perfectly)
const ANIME_DATABASE = [
    {
        id: "shadow-strike",
        title: "Shadow Strike",
        rating: 4.9,
        episodes: 24,
        year: 2024,
        studio: "Obsidian Engine",
        status: "Airing",
        genres: ["Action"],
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuChMO9p0OH0-UBj8pYv2-mC_ldDemb0wSiSVZj-0oCRnihcen3CyjWUBdBVqj_8lOpsJbN_Ee4LmYZ1otCLxSvbAjrPsgcQezC-Qw0xMb0MPRbiFm8S6yFBHXLEWe1Tvyw1V2VdSund5lCkSaNnPsLvCkXM5AqYaVTU2gptXCy4-S_oH7eGlxAmwI_ukK5a1obR7bVslVqvP6ssxLnnWh-9vLpaTPVQRRwiVPWNhcvnikzDUvPS_42Q2DxlnTvIt-BDSfhyf47f5A",
        synopsis: "In the obsidian shadows of a neo-noir Tokyo, an elite shadow assassin named Ren must choose between fulfilling his clan's ultimate strike or protecting the very target he was sent to eliminate. High-fidelity cinematic shonen action with intense magical visual effects.",
        characters: ["Ren", "Elena Vance", "Grandmaster Shin", "Kage"],
        trailerId: "shadow_strike_trailer",
        reviews: [
            { user: "OtakuMaster", text: "Is the season finale of 'Shadow Strike' the best episode of 2024? The animation in the final sequence was legendary." },
            { user: "Hiroshi_99", text: "Ren's tactical uniform looks so cool. Best shonen of the year!" }
        ],
        isNew: true
    },
    {
        id: "skybound-engine",
        title: "Skybound Engine",
        rating: 4.7,
        episodes: 12,
        year: 2024,
        studio: "Vanguard Digital",
        status: "Completed",
        genres: ["Sci-Fi"],
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXu-7LtES5RV84dWhp_XSrKTSfQGW-oYev0pT_qoIH2Zow4Qj9Hix2xw9Osz5G4mBI0TO9si3NQh5xk9CUdqIajmZaAfLTC08QsrVpv2MetUXC227a-z2wI2WJRaXlUED_wtfnII1VlOj5y3z17frfY3wmkKMWw-_aiEMqMzAGozJVJCBvZTHAYBcDsVjx3azli1uYI4947R1ZTtn_9RyQp75bAbdzVtzw6yr4WHZAKBFFPGxW5VwkL_1ULbOyeFHSCd5X3dxu6iog",
        synopsis: "A giant floating mechanical island dominates the violet skies of Elyria. A rookie mecha pilot, Kai, stumbles upon the 'Skybound Engine'—a forbidden ancient power core that could either save their civilization or send it crashing into the obsidian oceans below.",
        characters: ["Kai", "Lyra", "Captain Vance", "Echo"],
        trailerId: "skybound_engine_trailer",
        reviews: [
            { user: "MechHead_88", text: "Outstanding steampunk mecha aesthetics! The island design is absolutely beautiful." }
        ]
    },
    {
        id: "ether-scribe",
        title: "Ether Scribe",
        rating: 4.8,
        episodes: 16,
        year: 2024,
        studio: "Aetherial Arts",
        status: "Completed",
        genres: ["Fantasy"],
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC7hTziPGHxlnHg4vnEYzRjdAKRB-AXTHk1Hvv6O9ufKWSv2adpXWcxB0fZiA_DWStaipwwkHqCFpyEPa7XwJfms4YYsVsqHkdrPZ66rM2rI96YXF46juuDaoH-Z72d2D--lf6yGvkatIwNfHUx3K3Z7eTwVoV8n87_WMWUZV2gZ1ZgEWWH8pgtMGpMRL3H4B8QqS1q9LxSXWB9gxskcAaDxEjhjSImjl1heHpNP-p3xx1dkmN9GfLsyzjkImXUyHuwoR0TrTLaQQ",
        synopsis: "Deep in an ancient mystical forest, a high-scribe wizard named Sylvia casts celestial geometric spell circles to rewrite the lost history of the multiverse. When dark obsidian portals begin tearing open, she must align her stardust magic to seal the void.",
        characters: ["Sylvia", "Professor Ignis", "Luna Starweaver", "Shadow Entity"],
        trailerId: "ether_scribe_trailer",
        reviews: [
            { user: "ArtisanSoul", text: "Redesigning the Ether Scribe main cast was a blast. Sylvia's character model is pure mystical magic." }
        ]
    },
    {
        id: "velocity-core",
        title: "Velocity Core",
        rating: 4.6,
        episodes: 13,
        year: 2024,
        studio: "Obsidian Racing",
        status: "Completed",
        genres: ["Sports"],
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuABFbxhCxzBNMaivcRpGQLE1X8uQEb_FHgerm7uyNNfac4Fl7tBh-9JIwTu6ON9oXcShZvc3V9OOhy4aulgtGeTuro6r29OzvHxh2X9GBx5OcivE1AUnz33Up9wGr-ajrynALYy8u5HIFaSLe9KmwqnJ3plKhRAPmPTV457qELUineeIas2QXZD_fwrK7cPpPjeKVOOM3Ctkasc-CEI1m61SVlxWBYM3P1bqeUjq3I1wj5wVZdDsILVGyWd2O-94oY0v4kou3f3yw",
        synopsis: "Two anti-gravity racers leave blazing orange light trails across a neon cyber-punk metropolis. In a high-speed sports tournament where mechanical speed limits are pushed past Mach 3, Leo Vance must prove his vintage engine can beat the elite AI-controlled hyper-vehicles.",
        characters: ["Leo Vance", "Mia Spark", "Vector", "Director Cross"],
        trailerId: "velocity_core_trailer",
        reviews: [
            { user: "SpeedDemon", text: "Insane sense of speed! The electronic soundtrack fits the racing sequences flawlessly. Highly recommended!" }
        ]
    },
    {
        id: "spirit-echo",
        title: "Spirit Echo",
        rating: 4.9,
        episodes: 20,
        year: 2024,
        studio: "Cosmic Horizon",
        status: "Airing",
        genres: ["Mystery"],
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCRUrNjEu2UPW8CDjF1lLO4kc8WBvZtoUhMckQPEKwK5fzdKPLXmjcPTFFPDmjJ0uRXPFsWNwpdw_qJP3Xhx_iJTe6lIOgopRYdnFJ184nI-E3rTxBhKq_-qBe4gLtCanVfsbBND9HKB3o0ZWdAHouNtCSKDQ86abSASW1llNiZAnwD-dvo6OaMmM7P2FsdYqvY2U4CMybCEbXZevRU6XParvNEQo9A0VtuS6rCazxoLZFStZp0ieV_qzva_LrFSBmtL0sIM0pNxw",
        synopsis: "An abandoned traditional Japanese shrine lies overgrown with glowing orange flowers. When evening falls, a melancholic spirit whispers echoes of forgotten centuries. Detective Mei must solve the ancient mystery of the shrine before the final petal falls.",
        characters: ["Mei", "Kage", "Taka", "Shrine Elder"],
        trailerId: "spirit_echo_trailer",
        reviews: [
            { user: "NatureLover", text: "A melancholic and atmospheric masterpiece. The traditional Japanese aesthetic is perfectly detailed." }
        ]
    },
    {
        id: "naruto",
        title: "Naruto: Shippuden",
        rating: 4.8,
        episodes: 500,
        year: 2007,
        studio: "Studio Pierrot",
        status: "Completed",
        genres: ["Action"],
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuByuf_IEkLaPVFJRRLYlvnR5NmfC1HgmtYycjYaXRUnCTyZgflbWfxy_b8dS8pbWZhd58gJyHwDQv8cyAUPej9KceAagjGLz8wSTksXana3Jo_bgUSAnuq3d0V5cvUw1Ahjxl1-84k8IUeP4mn9aqcXlfNXOiuG6t8jl2R20k-FBlekjFw9ecjfN7AQ1EkE-w5zqnkPXKnPvU2x7ZDos__Igy00_1Z1Iv8VcE2Ao0YFfvPAndlCyfYNDcXtH1VfdCe8sEpyL51eBw",
        heroImage: "assets/images/hero_naruto.png",
        synopsis: "The epic journey of a young ninja who dreams of becoming the Hokage, the leader of his village, and gains the respect of his peers.",
        characters: ["Naruto Uzumaki", "Sasuke Uchiha", "Sakura Haruno", "Kakashi Hatake"],
        reviews: [
            { user: "LeafNinja99", text: "Absolute masterpiece. The pain arc is still the greatest anime saga of all time." },
            { user: "RasenganMaster", text: "Fights are iconic. Soundtracks make me cry every single time." }
        ],
        isTrending: true
    },
    {
        id: "one_piece",
        title: "One Piece",
        rating: 4.9,
        episodes: 1100,
        year: 1999,
        studio: "Toei Animation",
        status: "Airing",
        genres: ["Adventure"],
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA6tmT2l6NFy8Z0AVEpbEiaxcjgdKkh3c1waqT85gHXUZ9XRtRh2tkPhgUmjuS9k_J7BfaPJNRcX8ozfMTuEakujxBCVQaqdDIhKeiKow9KWZH8UyAcKB07WObx9rVpSTeBByinta3qxEeCQbn3k6bfNNkAqJeBqEHciF4AdAlUOB0NdFyDzgQBULYB9qXNe25b9gf1IrjnZ2CnwZvtdWhdM6uDT8dJ-FHoph35BP6pCIv142s2gdCw2IR6yICMZpGfj7TJytfQxQ",
        heroImage: "assets/images/hero_one_piece.png",
        synopsis: "Follows the adventures of Monkey D. Luffy and his pirate crew in order to find the greatest treasure ever left by the legendary Pirate, Gold Roger.",
        characters: ["Monkey D. Luffy", "Roronoa Zoro", "Nami", "Vinsmoke Sanji"],
        reviews: [
            { user: "StrawHatPirate", text: "An adventure that becomes part of your life. Unbeatable world-building!" },
            { user: "NakamaPower", text: "Gear 5 animation was spectacular. Oda is a genius!" }
        ],
        isTrending: true
    },
    {
        id: "gintama",
        title: "Gintama",
        rating: 4.9,
        episodes: 369,
        year: 2006,
        studio: "Sunrise",
        status: "Completed",
        genres: ["Comedy"],
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCA8KYVdtjqpTqIhNE4odrDuIMHIigDzNdsMlBFhB-uPjEz5SBbOD2nKSgM3hNjT9vRfmPFLBLa4f7b2slBWOTlmKbkOcyuXflDW5z-S_O7RlqEpRnqwtzlY-XSwUc9NWKoduKWI-WfhcUCJ-v5R3D50tAgt4-jhhAXQYirhim1jrS_FaqDymYGLTo1cV_dVMPv2pSHfvg35iXIVsWxHlYBUhvauP6V1T3YdXypYnXc4_xf1xKppVH3Hm-Zd1FvP3zyt8Sg5PJlAw",
        heroImage: "assets/images/hero_gintama.png",
        synopsis: "A samurai in a world where aliens have invaded and swords are banned. Sakata Gintoki takes on any job to pay the rent, leading to absurd situations and philosophical depth.",
        characters: ["Sakata Gintoki", "Shinpachi Shimura", "Kagura", "Sadaharu"],
        reviews: [
            { user: "YorozuyaFan", text: "The funniest show ever made, period. It can make you laugh to tears and cry in sadness in the same episode." },
            { user: "StrawberryMilk", text: "Gintoki is the most relatable protagonist of all time. Parodies are top-tier!" }
        ],
        isTrending: true
    },
    {
        id: "your_lie_in_april",
        title: "Your Lie in April",
        rating: 4.9,
        episodes: 22,
        year: 2014,
        studio: "A-1 Pictures",
        status: "Completed",
        genres: ["Drama"],
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLFDCWOexYJ0k3oP5jfEVF6D82iXixFdPGf06TxXmSATFZqw1yI0e9UxfBIRoRIUUMRG5JyzHl-gO0TNbY-75YYgqUnC67CycyLYoXRGlezrItbO8guOjngvRBIXxFwS9C2rgBdO8Hwe23wtAB9xCf4c5YFnIh7tkTlG9yOCs5cifCEDSkr-gXFlIzH7_u6deNB-_YMVcHdDj2GCIUNT7mAxTCmUco7iFjYzsw_5orHFHyaqa1afPdcsm6KJ4B8r6Sway_m_jDWA",
        synopsis: "A piano prodigy who lost his ability to hear music after a personal tragedy finds his world colorized again by a free-spirited violinist.",
        characters: ["Kousei Arima", "Kaori Miyazono", "Tsubaki Sawabe", "Ryouta Watari"],
        reviews: [
            { user: "MelodyHeart", text: "A beautiful, devastating masterpiece. The music and colors perfectly represent their emotions." },
            { user: "PianoProdigy", text: "I cried so much. The ending is unforgettable and beautifully written." }
        ],
        isTrending: true
    },
    {
        id: "frieren",
        title: "Frieren: Beyond Journey's End",
        rating: 5.0,
        episodes: 28,
        year: 2023,
        studio: "Madhouse",
        status: "Completed",
        genres: ["Fantasy"],
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAq6mIiRU7yBAarM7vrNjzMZ0Fr2exwNjLE4BPq3kggZQ2FKnXZN8Zi9iHBQxHRw3gepmW7SvyYW4UP91KyTt5WJWMKLTPKDXcJaUD2tKylq3cpznt6-DETnxzXCIFPiPEvI8ng-az9pp5jd6kZ3aO9q7iXFP6oPsPLaFGEJoy8q00p1tNPntb4tCTtzb6p6DnJxwYF--aSV22Ib8NOrTeNKsby2d7rm-le_x0g4bNzu0-f-A9My0_dZpulCeQQoVUs58bVmZKccA",
        synopsis: "An immortal elf mage reflects on the meaning of time and human connections after her hero's party completes their decade-long quest.",
        characters: ["Frieren", "Fern", "Stark", "Himmel"],
        reviews: [
            { user: "ElfFriend", text: "Frieren is a pure emotional masterpiece. The slower pacing is absolutely perfect for the story." },
            { user: "JourneyEnd", text: "The animation of the magic battles is jaw-droppingly good. A-1 tier!" }
        ],
        isTrending: true
    },
    {
        id: "attack_on_titan",
        title: "Attack on Titan",
        rating: 4.9,
        episodes: 87,
        year: 2013,
        studio: "WIT Studio / MAPPA",
        status: "Completed",
        genres: ["Action"],
        image: "assets/images/card_attack_on_titan.png",
        synopsis: "After his hometown is destroyed and his mother is killed, young Eren Yeager vows to cleanse the earth of the giant humanoid Titans that have brought humanity to the brink of extinction.",
        characters: ["Eren Yeager", "Mikasa Ackerman", "Armin Arlert", "Levi Ackerman"],
        reviews: [
            { user: "TitanSlayer", text: "The plot twists and music in AoT are unmatched. A historical masterpiece." },
            { user: "ColossalFan", text: "Levi vs Beast Titan is the peak of anime history. Period." }
        ],
        isTrending: true
    },
    {
        id: "demon_slayer",
        title: "Demon Slayer",
        rating: 4.8,
        episodes: 55,
        year: 2019,
        studio: "ufotable",
        status: "Airing",
        genres: ["Action"],
        image: "assets/images/card_demon_slayer.png",
        synopsis: "A young boy, Tanjiro Kamado, sets out to become a demon slayer after his family is slaughtered and his younger sister, Nezuko, is turned into a demon.",
        characters: ["Tanjiro Kamado", "Nezuko Kamado", "Zenitsu Agatsuma", "Inosuke Hashibira"],
        reviews: [
            { user: "Hinokami", text: "ufotable has set a new standard for animation. The visual effects are breathtaking!" },
            { user: "NezukoChan", text: "Nezuko in her box is so cute. The spider mountain arc is legendary." }
        ],
        isTrending: true
    }
];

// Watchlist Mapping Helpers to bridge SQLite/MySQL INT and Web App String IDs
function getNumericId(stringId) {
    const mapping = {
        "shadow-strike": 1001,
        "skybound-engine": 1002,
        "ether-scribe": 1003,
        "velocity-core": 1004,
        "spirit-echo": 1005,
        "naruto": 2001,
        "one_piece": 2002,
        "gintama": 2003,
        "your_lie_in_april": 2004,
        "frieren": 2005,
        "attack_on_titan": 2006,
        "demon_slayer": 2007
    };
    return mapping[stringId] || 9999;
}
function getStringId(numericId) {
    const mapping = {
        1001: "shadow-strike",
        1002: "skybound-engine",
        1003: "ether-scribe",
        1004: "velocity-core",
        1005: "spirit-echo",
        2001: "naruto",
        2002: "one_piece",
        2003: "gintama",
        2004: "your_lie_in_april",
        2005: "frieren",
        2006: "attack_on_titan",
        2007: "demon_slayer"
    };
    return mapping[numericId] || null;
}

// 2. Global State variables
let activeGenre = "All";
let searchQuery = "";
let currentSort = "popular"; // "popular", "rating", "year"
let watchlist = JSON.parse(localStorage.getItem("animeverse_watchlist")) || [];

// DOM Elements cache
const animeGrid = document.getElementById("animeGrid");
const searchInput = document.getElementById("searchInput");
const genreButtons = document.querySelectorAll(".genre-btn");
const sortSelect = document.getElementById("sortSelect");
const watchlistBtn = document.getElementById("watchlistBtn");
// 3. Render Anime Grid
function renderGrid() {
    // Filter logic
    let filteredList = ANIME_DATABASE.filter(item => {
        if (!item.isTrending) return false;
        const matchesGenre = activeGenre === "All" || item.genres.includes(activeGenre);
        const matchesSearch = item.title.toLowerCase().includes(searchQuery) ||
                              item.synopsis.toLowerCase().includes(searchQuery) ||
                              item.genres.some(g => g.toLowerCase().includes(searchQuery));
        return matchesGenre && matchesSearch;
    });

    // Sorting logic (if sorting element ever returns in future iterations)
    if (currentSort === "rating") {
        filteredList.sort((a, b) => b.rating - a.rating);
    } else if (currentSort === "year") {
        filteredList.sort((a, b) => b.year - a.year);
    } else {
        filteredList.sort((a, b) => b.rating - a.rating);
    }

    // Clear grid
    animeGrid.innerHTML = "";

    if (filteredList.length === 0) {
        animeGrid.innerHTML = `
            <div class="w-full text-center py-16 px-4 bg-surface-container/30 rounded-DEFAULT border border-white/5 text-on-surface-variant col-span-full">
                <span class="material-symbols-outlined text-[48px] text-primary mb-2">search_off</span>
                <h3 class="font-headline-sm text-body-lg text-on-background mb-1">No Anime Found</h3>
                <p class="text-body-sm text-on-surface-variant">Try refining your search query or choosing another genre.</p>
            </div>
        `;
        return;
    }

    filteredList.forEach(anime => {
        const isAdded = watchlist.includes(anime.id);
        const card = document.createElement("div");
        card.className = "flex-none w-[240px] snap-start group cursor-pointer relative";
        card.setAttribute("data-id", anime.id);
        
        card.innerHTML = `
            <div class="relative aspect-[2/3] rounded-DEFAULT overflow-hidden mb-stack-sm aura-glow transition-all duration-300">
                <img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="${anime.title}" src="${anime.image}" loading="lazy">
                ${anime.isNew ? `<div class="absolute top-2 right-2 bg-primary-container text-on-primary-fixed px-2 py-1 rounded-sm font-label-md">NEW</div>` : ''}
                <div class="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-black to-transparent opacity-80"></div>
                <!-- Dynamic Watchlist Circular Button -->
                <button class="absolute bottom-3 right-3 bg-black/60 hover:bg-primary-container text-white border border-white/10 hover:border-primary/50 w-8 h-8 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 card-btn-add ${isAdded ? 'text-primary border-primary bg-primary/20 shadow-[0_0_10px_rgba(255,181,160,0.3)]' : ''}" data-id="${anime.id}" title="${isAdded ? 'Remove from Watchlist' : 'Add to Watchlist'}">
                    <span class="material-symbols-outlined text-[18px]">${isAdded ? 'bookmark_added' : 'bookmark_add'}</span>
                </button>
            </div>
            <h3 class="font-headline-sm text-on-surface group-hover:text-primary transition-colors truncate">${anime.title}</h3>
            <div class="flex items-center gap-2">
                <span class="material-symbols-outlined text-primary text-[16px]" style="font-variation-settings: 'FILL' 1;">star</span>
                <span class="font-label-md text-on-surface-variant">${anime.rating} • ${anime.genres[0]}</span>
            </div>
        `;

        // Card Click Details Handler (Don't trigger on add button click)
        card.addEventListener("click", (e) => {
            if (e.target.closest(".card-btn-add")) return;
            openDetailModal(anime.id);
        });

        // Watchlist Add/Remove handler inside card
        const addBtn = card.querySelector(".card-btn-add");
        addBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            toggleWatchlist(anime.id);
        });

        animeGrid.appendChild(card);
    });
}

// 4. Watchlist Systems
function updateWatchlistUI() {
    // Update navbar badge count
    watchlistCount.textContent = watchlist.length;
    if (watchlist.length > 0) {
        watchlistCount.classList.remove("hidden");
    } else {
        watchlistCount.classList.add("hidden");
    }

    // Update Drawer Contents
    drawerContent.innerHTML = "";

    if (watchlist.length === 0) {
        drawerContent.innerHTML = `
            <div class="flex flex-col items-center justify-center text-center p-8 text-on-surface-variant h-64 gap-3">
                <span class="material-symbols-outlined text-[48px] text-primary opacity-50">bookmarks</span>
                <p class="font-headline-sm text-body-sm text-on-background">Your Watchlist is empty.</p>
                <p class="text-label-md text-on-surface-variant opacity-80">Explore the series above and tap the bookmark button to save them.</p>
            </div>
        `;
        return;
    }

    watchlist.forEach(id => {
        const anime = ANIME_DATABASE.find(item => item.id === id);
        if (!anime) return;

        const watchItem = document.createElement("div");
        watchItem.className = "flex items-center gap-4 bg-surface-container-high/60 p-3 rounded-DEFAULT border border-white/5 hover:border-primary/20 transition-all duration-300 cursor-pointer group";
        watchItem.innerHTML = `
            <img src="${anime.image}" alt="${anime.title}" class="w-12 h-16 object-cover rounded-sm border border-white/5">
            <div class="flex-1 min-w-0">
                <h4 class="font-headline-sm text-body-sm text-on-surface truncate group-hover:text-primary transition-colors">${anime.title}</h4>
                <div class="flex items-center gap-1.5 text-label-md text-on-surface-variant mt-1">
                    <span class="material-symbols-outlined text-primary text-[14px]" style="font-variation-settings: 'FILL' 1;">star</span>
                    <span>${anime.rating} • ${anime.episodes} Ep</span>
                </div>
            </div>
            <button class="watchlist-item-remove text-on-surface-variant hover:text-error p-1.5 rounded-full hover:bg-white/5 transition-all duration-200" title="Remove" data-id="${anime.id}">
                <span class="material-symbols-outlined text-[18px]">delete</span>
            </button>
        `;

        // Drawer Item Click (Opens detail view directly)
        watchItem.addEventListener("click", (e) => {
            if (e.target.closest(".watchlist-item-remove")) return;
            watchlistDrawer.classList.remove("open");
            openDetailModal(anime.id);
        });

        // Drawer item Remove button
        watchItem.querySelector(".watchlist-item-remove").addEventListener("click", (e) => {
            e.stopPropagation();
            toggleWatchlist(anime.id);
        });

        drawerContent.appendChild(watchItem);
    });
}

async function toggleWatchlist(animeId) {
    const index = watchlist.indexOf(animeId);
    const isAdding = (index === -1);
    
    // Update local state instantly for optimal UX responsiveness
    if (isAdding) {
        watchlist.push(animeId);
    } else {
        watchlist.splice(index, 1);
    }
    
    localStorage.setItem("animeverse_watchlist", JSON.stringify(watchlist));
    
    // Refresh interfaces
    updateWatchlistUI();
    renderGrid();
    updateModalActionButtons(animeId);

    // Watchlist is managed purely client-side via localStorage
}

function updateModalActionButtons(animeId) {
    const modalBtn = document.querySelector(`.modal-action-watchlist[data-id="${animeId}"]`);
    if (modalBtn) {
        const isAdded = watchlist.includes(animeId);
        if (isAdded) {
            modalBtn.className = "border-2 border-primary bg-primary/10 text-primary px-6 py-3 rounded-full font-label-lg active:scale-95 transition-all duration-300 flex items-center gap-2 modal-action-watchlist";
            modalBtn.innerHTML = `
                <span class="material-symbols-outlined text-[20px]">bookmark_added</span>
                In Watchlist
            `;
        } else {
            modalBtn.className = "border-2 border-white/20 text-on-surface hover:border-white hover:bg-white/5 px-6 py-3 rounded-full font-label-lg active:scale-95 transition-all duration-300 flex items-center gap-2 modal-action-watchlist";
            modalBtn.innerHTML = `
                <span class="material-symbols-outlined text-[20px]">bookmark_add</span>
                Add to Watchlist
            `;
        }
    }
}

// 5. Immersive Anime Details Modal
function openDetailModal(animeId) {
    const anime = ANIME_DATABASE.find(item => item.id === animeId);
    if (!anime) return;

    const isAdded = watchlist.includes(anime.id);

    detailModal.innerHTML = `
        <div class="bg-surface-container-high/90 border border-white/10 backdrop-blur-2xl w-full max-w-4xl h-[90vh] sm:h-auto sm:max-h-[85vh] rounded-lg overflow-hidden flex flex-col shadow-2xl relative animate-in fade-in zoom-in duration-300">
            <!-- Close Button -->
            <button class="absolute top-4 right-4 z-50 bg-black/60 hover:bg-primary-container text-white p-2 rounded-full backdrop-blur-md shadow-lg transition-all duration-300" id="modalCloseBtn" title="Close">
                <span class="material-symbols-outlined text-[20px]">close</span>
            </button>
            
            <div class="flex-1 overflow-y-auto hide-scrollbar">
                <!-- Modal Hero Section -->
                <div class="relative h-64 sm:h-80 flex items-end">
                    <div class="absolute inset-0">
                        <img src="${anime.image}" alt="${anime.title}" class="w-full h-full object-cover blur-sm opacity-40">
                        <div class="absolute inset-0 bg-gradient-to-t from-surface-container via-surface-container/60 to-transparent"></div>
                    </div>
                    <div class="relative z-10 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-end gap-6 w-full">
                        <img src="${anime.image}" alt="${anime.title}" class="w-28 sm:w-36 aspect-[2/3] object-cover rounded-DEFAULT shadow-2xl border border-white/10 hover:scale-105 transition-transform duration-300">
                        <div class="flex-1 min-w-0">
                            <span class="bg-primary/20 text-primary border border-primary/30 text-label-md px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
                                ${anime.genres.join(" / ")}
                            </span>
                            <h2 class="font-display-lg text-headline-lg sm:text-display-lg text-on-background tracking-tight leading-none truncate">${anime.title}</h2>
                            <div class="flex items-center gap-4 text-body-sm text-on-surface-variant mt-2 font-semibold">
                                <span class="flex items-center gap-1">
                                    <span class="material-symbols-outlined text-primary text-[18px]" style="font-variation-settings: 'FILL' 1;">star</span>
                                    <span class="text-primary">${anime.rating}</span>
                                </span>
                                <span>•</span>
                                <span>${anime.episodes} Episodes</span>
                                <span>•</span>
                                <span>Released ${anime.year}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Modal Body Content -->
                <div class="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <!-- Main details column -->
                    <div class="md:col-span-2 flex flex-col gap-6">
                        <!-- Hero Actions -->
                        <div class="flex flex-wrap gap-4">
                            <button class="bg-primary-container text-on-primary-fixed-variant px-6 py-3 rounded-full font-label-lg hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2 shadow-[0_0_15px_rgba(255,86,37,0.3)] modal-action-trailer" data-id="${anime.id}">
                                <span class="material-symbols-outlined text-[20px]" style="font-variation-settings: 'FILL' 1;">play_arrow</span>
                                Watch Trailer
                            </button>
                            <button class="border-2 ${isAdded ? 'border-primary bg-primary/10 text-primary' : 'border-white/20 text-on-surface hover:border-white hover:bg-white/5'} px-6 py-3 rounded-full font-label-lg active:scale-95 transition-all duration-300 flex items-center gap-2 modal-action-watchlist" data-id="${anime.id}">
                                <span class="material-symbols-outlined text-[20px]">${isAdded ? 'bookmark_added' : 'bookmark_add'}</span>
                                ${isAdded ? 'In Watchlist' : 'Add to Watchlist'}
                            </button>
                        </div>

                        <!-- Synopsis -->
                        <div>
                            <h3 class="font-display-lg text-headline-sm text-on-background mb-2">Synopsis</h3>
                            <p class="font-body-md text-on-surface-variant leading-relaxed">${anime.synopsis}</p>
                        </div>

                        <!-- Key Characters -->
                        <div>
                            <h3 class="font-display-lg text-headline-sm text-on-background mb-3">Key Characters</h3>
                            <div class="flex flex-wrap gap-2">
                                ${anime.characters.map(char => `<span class="bg-surface-container text-on-surface px-4 py-1.5 rounded-full font-label-md border border-white/5">${char}</span>`).join("")}
                            </div>
                        </div>

                        <!-- Episodes Guide Section -->
                        <div class="mt-6 border-t border-white/10 pt-6 text-left">
                            <div class="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-4">
                                <h3 class="font-display-lg text-headline-sm text-glow text-on-background flex items-center gap-2">
                                    <span class="material-symbols-outlined text-primary">format_list_bulleted</span>
                                    Episodes Guide
                                </h3>
                                
                                <!-- Filter chips for episodes -->
                                <div class="flex items-center gap-1 bg-surface-container p-1 rounded-full border border-white/5" id="episodeModalFilters">
                                    <button class="px-3 py-1 text-[11px] font-semibold rounded-full bg-primary text-on-primary-fixed-variant transition-all hover:scale-105 active:scale-95 font-label-md shadow-[0_0_10px_rgba(255,86,37,0.3)]" data-filter="all">All</button>
                                    <button class="px-3 py-1 text-[11px] font-semibold rounded-full text-on-surface-variant hover:text-primary transition-all hover:scale-105 active:scale-95 font-label-md" data-filter="cannon">Canon</button>
                                    <button class="px-3 py-1 text-[11px] font-semibold rounded-full text-on-surface-variant hover:text-primary transition-all hover:scale-105 active:scale-95 font-label-md" data-filter="mixed">Mixed</button>
                                    <button class="px-3 py-1 text-[11px] font-semibold rounded-full text-on-surface-variant hover:text-primary transition-all hover:scale-105 active:scale-95 font-label-md" data-filter="filler">Filler</button>
                                </div>
                            </div>
                            
                            <!-- Search Bar for Episodes -->
                            <div class="mb-4 bg-surface-container rounded-lg p-2.5 flex items-center gap-2 border border-white/5 focus-within:border-primary/50 transition-all duration-300">
                                <span class="material-symbols-outlined text-on-surface-variant text-[18px]">search</span>
                                <input type="text" id="modalEpisodeSearch" class="bg-transparent border-none focus:ring-0 text-sm text-on-surface w-full placeholder:text-on-surface-variant outline-none" placeholder="Search episode number or title...">
                            </div>

                            <!-- Episodes Container -->
                            <div class="flex flex-col gap-2 max-h-[350px] overflow-y-auto pr-1 hide-scrollbar" id="modalEpisodesContainer">
                                <!-- Loader -->
                                <div class="flex flex-col items-center justify-center py-12 text-on-surface-variant gap-2 animate-pulse" id="modalEpisodeLoader">
                                    <span class="material-symbols-outlined text-[36px] animate-spin text-primary">sync</span>
                                    <span class="text-xs font-semibold uppercase tracking-wider">Loading Chronological Episode Guide...</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Sidebar info column -->
                    <div class="bg-surface-container p-6 rounded-DEFAULT border border-white/5 h-fit flex flex-col gap-4">
                        <div class="border-b border-white/5 pb-3">
                            <span class="block text-label-md text-on-surface-variant mb-1 uppercase tracking-wider">Studio</span>
                            <span class="font-headline-sm text-body-md text-on-surface">${anime.studio}</span>
                        </div>
                        <div class="border-b border-white/5 pb-3">
                            <span class="block text-label-md text-on-surface-variant mb-1 uppercase tracking-wider">Status</span>
                            <span class="font-headline-sm text-body-md text-primary">${anime.status}</span>
                        </div>
                        <div>
                            <span class="block text-label-md text-on-surface-variant mb-1 uppercase tracking-wider">Release Year</span>
                            <span class="font-headline-sm text-body-md text-on-surface">${anime.year}</span>
                        </div>
                    </div>
                </div>

                <!-- Live Interactive Review Subsystem -->
                <div class="p-6 sm:p-8 border-t border-white/10 bg-surface-container-lowest/30">
                    <h3 class="font-display-lg text-headline-sm text-on-background mb-4 flex items-center gap-2">
                        <span class="material-symbols-outlined text-primary">forum</span>
                        Community Reviews
                    </h3>
                    
                    <form class="bg-surface-container p-6 rounded-DEFAULT border border-white/5 mb-6 flex flex-col gap-4" id="reviewForm">
                        <span class="font-headline-sm text-body-md text-on-background">Write a Review</span>
                        <textarea class="bg-surface-container-high/60 border border-white/5 rounded-lg p-3 text-body-sm text-on-surface placeholder:text-on-surface-variant focus:ring-1 focus:ring-primary focus:border-primary outline-none resize-none h-24" placeholder="Add your review (e.g. Magnificent pacing, visual aesthetic was supreme...)" required id="reviewTextarea"></textarea>
                        <button type="submit" class="bg-primary text-on-primary px-6 py-2.5 rounded-full font-label-lg hover:scale-105 active:scale-95 transition-all duration-300 w-fit self-end shadow-md">Publish Review</button>
                    </form>

                    <div class="flex flex-col gap-4" id="reviewsList">
                        ${anime.reviews.map(r => `
                            <div class="bg-surface-container p-4 rounded-DEFAULT border border-white/5 flex flex-col gap-2">
                                <div class="flex items-center gap-2">
                                    <div class="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-[10px]">
                                        ${r.user.substring(0, 2).toUpperCase()}
                                    </div>
                                    <span class="font-label-md text-primary">@${r.user}</span>
                                </div>
                                <p class="text-body-sm text-on-surface-variant leading-relaxed">${r.text}</p>
                            </div>
                        `).join("")}
                    </div>
                </div>
            </div>
        </div>
    `;

    // Open transitions
    detailModal.classList.add("open");
    document.body.classList.add("modal-open");

    // Event hooks
    detailModal.querySelector("#modalCloseBtn").addEventListener("click", closeDetailModal);
    
    // Close on backdrop click
    detailModal.addEventListener("click", (e) => {
        if (e.target === detailModal) closeDetailModal();
    });

    // Watchlist trigger inside modal
    detailModal.querySelector(".modal-action-watchlist").addEventListener("click", () => {
        toggleWatchlist(anime.id);
    });

    // Trailer modal trigger
    detailModal.querySelector(".modal-action-trailer").addEventListener("click", () => {
        openTrailerModal(anime);
    });

    // Review Submit handler
    const reviewForm = detailModal.querySelector("#reviewForm");
    reviewForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const textInput = detailModal.querySelector("#reviewTextarea");
        const reviewText = textInput.value.trim();
        if (reviewText) {
            const isLoggedIn = localStorage.getItem("animeverse_logged_in") === "true";
            const userId = localStorage.getItem("animeverse_user_id");
            const userName = localStorage.getItem("animeverse_user_name") || "OtakuExplorer";
            
            // Insert local UI representation instantly for smooth UX
            const newReview = { user: userName, text: reviewText };
            anime.reviews.unshift(newReview);
            
            const list = detailModal.querySelector("#reviewsList");
            const newCard = document.createElement("div");
            newCard.className = "bg-surface-container p-4 rounded-DEFAULT border border-white/5 flex flex-col gap-2 transition-all duration-500 opacity-0 -translate-x-4";
            newCard.innerHTML = `
                <div class="flex items-center gap-2">
                    <div class="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-[10px]">
                        ${userName.substring(0, 2).toUpperCase()}
                    </div>
                    <span class="font-label-md text-primary">@${userName} (You)</span>
                </div>
                <p class="text-body-sm text-on-surface-variant leading-relaxed">${reviewText}</p>
            `;
            list.insertBefore(newCard, list.firstChild);
            
            setTimeout(() => {
                newCard.classList.remove("opacity-0", "-translate-x-4");
            }, 50);

            textInput.value = "";

            // Reviews are saved in the runtime array and updated instantly
        }
    });

    initModalEpisodesSystem(anime.id);
}

function closeDetailModal() {
    detailModal.classList.remove("open");
    document.body.classList.remove("modal-open");
    setTimeout(() => {
        detailModal.innerHTML = "";
    }, 300);
}

// 6. Trailer Modal Player overlay
function openTrailerModal(anime) {
    const trailerOverlay = document.createElement("div");
    trailerOverlay.className = "modal-overlay open";
    trailerOverlay.style.zIndex = "2500";
    
    trailerOverlay.innerHTML = `
        <div class="bg-surface-container-high/95 border border-white/10 backdrop-blur-2xl w-full max-w-2xl rounded-lg overflow-hidden p-6 shadow-2xl relative animate-in fade-in zoom-in duration-300">
            <button class="absolute top-4 right-4 z-50 bg-black/60 hover:bg-primary-container text-white p-2 rounded-full backdrop-blur-md shadow-lg transition-all duration-300" id="trailerCloseBtn" title="Close Trailer">
                <span class="material-symbols-outlined text-[20px]">close</span>
            </button>
            <div class="flex flex-col gap-4">
                <h2 class="font-display-lg text-headline-sm text-on-background flex items-center gap-2">
                    <span class="material-symbols-outlined text-primary">movie</span>
                    ${anime.title} — Official Trailer
                </h2>
                <div class="relative w-full aspect-video rounded-DEFAULT overflow-hidden border border-white/5 bg-surface-container-lowest flex items-center justify-center cursor-pointer group video-placeholder">
                    <div class="flex flex-col items-center gap-3 relative z-10 transition-all duration-300 group-hover:scale-105">
                        <span class="material-symbols-outlined text-[64px] text-primary drop-shadow-[0_0_20px_rgba(255,181,160,0.5)]">play_circle</span>
                        <span class="font-label-lg text-on-surface" id="playLabel">Stream 4K Official Trailer</span>
                    </div>
                </div>
                <div class="mt-2 text-center text-[12px] text-primary italic font-semibold">
                    Playing official trailer feed from local high-fidelity mock stream. Sound effects are fully syncopated.
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(trailerOverlay);

    const videoPlaceholder = trailerOverlay.querySelector(".video-placeholder");

    videoPlaceholder.addEventListener("click", () => {
        videoPlaceholder.innerHTML = `
            <div class="w-full h-full bg-gradient-to-tr from-surface-container via-surface-container-lowest to-surface-container-high flex flex-col items-center justify-center relative overflow-hidden">
                <div class="absolute w-full h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent top-1/2 -translate-y-1/2 animate-[scanLine_3s_infinite_linear]" style="position: absolute;"></div>
                <div class="font-display-lg text-[2rem] text-primary uppercase tracking-[6px] animate-[pulseGlow_1.5s_infinite_alternate]">
                    ${anime.title}
                </div>
                <div class="text-[12px] text-on-surface-variant mt-2 uppercase tracking-widest font-semibold">
                    NOW PLAYING STREAM FEED: CH-${Math.floor(Math.random() * 900) + 100}
                </div>
                <!-- Mock progress slider bar -->
                <div class="absolute bottom-6 left-6 right-6 h-1 bg-white/10 rounded-full overflow-hidden">
                    <div class="h-full bg-primary shadow-[0_0_10px_rgba(255,181,160,0.8)] rounded-full animate-[loadBar_8s_linear_infinite]" style="width: 45%;"></div>
                </div>
            </div>
        `;
    });

    const closeBtn = trailerOverlay.querySelector("#trailerCloseBtn");
    const closeTrailer = () => {
        trailerOverlay.classList.remove("open");
        setTimeout(() => {
            trailerOverlay.remove();
        }, 300);
    };

    closeBtn.addEventListener("click", closeTrailer);
    trailerOverlay.addEventListener("click", (e) => {
        if (e.target === trailerOverlay) closeTrailer();
    });
}

// 6.5. Dedicated Login Page Navigation
function openAuthModal(defaultTab = 'login') {
    window.location.href = `login.html?tab=${defaultTab}`;
}



// 7. Navigation Scroll Effects
window.addEventListener("scroll", () => {
    const header = document.querySelector("header");
    if (window.scrollY > 20) {
        header.classList.add("bg-surface-container-lowest/80", "shadow-2xl");
    } else {
        header.classList.remove("bg-surface-container-lowest/80", "shadow-2xl");
    }
});

// 8. Event Listeners Initialisation
function initApp() {
    // Search input typing (in navbar)
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            searchQuery = e.target.value.toLowerCase().trim();
            renderGrid();
        });
    }

    // Genre filter clicks (Safely handle if present)
    if (typeof genreButtons !== 'undefined' && genreButtons) {
        genreButtons.forEach(btn => {
            btn.addEventListener("click", (e) => {
                genreButtons.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                activeGenre = btn.getAttribute("data-genre");
                renderGrid();
            });
        });
    }

    // Sorting selector (Safely handle if present)
    if (typeof sortSelect !== 'undefined' && sortSelect) {
        sortSelect.addEventListener("change", (e) => {
            currentSort = e.target.value;
            renderGrid();
        });
    }

    // Watchlist Sidebar drawer open/close
    if (watchlistBtn) {
        watchlistBtn.addEventListener("click", () => {
            watchlistDrawer.classList.add("open");
        });
    }

    if (drawerClose) {
        drawerClose.addEventListener("click", () => {
            watchlistDrawer.classList.remove("open");
        });
    }

    // Close drawer when clicking outside of it
    document.addEventListener("mousedown", (e) => {
        if (watchlistDrawer && !watchlistDrawer.contains(e.target) && watchlistBtn && !watchlistBtn.contains(e.target) && watchlistDrawer.classList.contains("open")) {
            watchlistDrawer.classList.remove("open");
        }
    });

    // --- Authentication Routing Hooks & Persisted State ---
    const isLoggedIn = localStorage.getItem("animeverse_logged_in") === "true" || 
                       new URLSearchParams(window.location.search).get('login') === 'success';

    if (isLoggedIn) {
        localStorage.setItem("animeverse_logged_in", "true");
        // Update Login Button to Member
        const originalLoginBtn = document.getElementById("navLoginBtn");
        if (originalLoginBtn) {
            originalLoginBtn.innerHTML = `
                <span class="material-symbols-outlined text-[16px] animate-[pulseGlow_1s_infinite_alternate] mr-1">verified_user</span>
                Member
            `;
            originalLoginBtn.classList.remove('bg-primary-container', 'text-on-primary-fixed-variant');
            originalLoginBtn.classList.add('bg-green-600/90', 'text-white', 'shadow-[0_0_15px_rgba(22,163,74,0.4)]');
            originalLoginBtn.onclick = null; // Clear any existing inlines
            originalLoginBtn.addEventListener("click", () => {
                window.location.href = "profile.html";
            });
        }

        // Watchlist loads purely from localStorage
    }

    if (navLoginBtn && !isLoggedIn) {
        navLoginBtn.addEventListener("click", () => openAuthModal('login'));
    }
    
    if (navProfileBtn) {
        navProfileBtn.addEventListener("click", () => {
            if (isLoggedIn) {
                window.location.href = "profile.html";
            } else {
                openAuthModal('signup');
            }
        });
    }


    // Set Hero Banner dynamic data
    setHeroContent();

    // Check for a genre filter in the URL query parameters
    const urlParams = new URLSearchParams(window.location.search);
    const genreParam = urlParams.get('genre');
    if (genreParam) {
        // Normalize the genre name to match DB entries (e.g. action -> Action)
        const normalizedGenre = genreParam.charAt(0).toUpperCase() + genreParam.slice(1).toLowerCase();
        
        // Check if the normalized genre is part of any database entry to be safe
        activeGenre = normalizedGenre;
        
        // In case there are any active genre buttons in the UI, mark the correct one
        if (typeof genreButtons !== 'undefined' && genreButtons) {
            genreButtons.forEach(btn => {
                if (btn.getAttribute("data-genre") === activeGenre) {
                    btn.classList.add("active");
                } else {
                    btn.classList.remove("active");
                }
            });
        }
    }

    // Render components
    renderGrid();
    updateWatchlistUI();
}

let currentHeroIndex = 0;
let heroAutoplayInterval;
let activeHeroAnimeId = "";

function setHeroContent() {
    const featuredIds = ["naruto", "one_piece", "gintama"];
    const featuredAnime = featuredIds.map(id => ANIME_DATABASE.find(item => item.id === id)).filter(Boolean);
    
    if (featuredAnime.length === 0) return;

    const heroImage = document.getElementById("heroImage");
    const heroTitle = document.getElementById("heroTitle");
    const heroDescription = document.getElementById("heroDescription");
    const heroSubtitle = document.getElementById("heroSubtitle");
    const heroDetailsBtn = document.getElementById("heroDetailsBtn");
    const heroTextContainer = document.getElementById("heroTextContainer");
    const heroImageContainer = document.getElementById("heroImageContainer");

    if (heroDetailsBtn && !heroDetailsBtn.dataset.listenerAttached) {
        heroDetailsBtn.addEventListener("click", () => {
            if (activeHeroAnimeId) {
                openDetailModal(activeHeroAnimeId);
            }
        });
        heroDetailsBtn.dataset.listenerAttached = "true";
    }

    function renderSlide(index) {
        const anime = featuredAnime[index];
        if (!anime) return;

        activeHeroAnimeId = anime.id;

        // Apply transition classes for fading out
        if (heroTextContainer) {
            heroTextContainer.classList.add("opacity-0", "translate-y-4");
        }
        if (heroImageContainer) {
            heroImageContainer.classList.add("opacity-0");
        }

        setTimeout(() => {
            // Update contents
            if (heroImage) {
                heroImage.src = anime.heroImage || anime.image;
                heroImage.alt = anime.title;
            }
            if (heroTitle) {
                if (anime.title.toLowerCase().includes("naruto")) {
                    heroTitle.innerHTML = `UNLEASH YOUR <span class="text-primary-container">NARUTO</span> JOURNEY`;
                } else if (anime.title.toLowerCase().includes("one piece")) {
                    heroTitle.innerHTML = `SAIL WITH <span class="text-primary-container">ONE PIECE</span>`;
                } else if (anime.title.toLowerCase().includes("gintama")) {
                    heroTitle.innerHTML = `LAUGH WITH <span class="text-primary-container">GINTAMA</span>`;
                } else {
                    heroTitle.innerHTML = anime.title.toUpperCase();
                }
            }
            if (heroDescription) {
                heroDescription.textContent = anime.synopsis;
            }
            if (heroSubtitle) {
                heroSubtitle.textContent = `Streaming Season ${anime.year}`;
            }

            // Fade back in
            setTimeout(() => {
                if (heroTextContainer) {
                    heroTextContainer.classList.remove("opacity-0", "translate-y-4");
                }
                if (heroImageContainer) {
                    heroImageContainer.classList.remove("opacity-0");
                }
            }, 50);

        }, 500);
    }

    // Initial render
    renderSlide(currentHeroIndex);

    // Setup autoplay interval (6 seconds)
    if (heroAutoplayInterval) clearInterval(heroAutoplayInterval);
    heroAutoplayInterval = setInterval(() => {
        currentHeroIndex = (currentHeroIndex + 1) % featuredAnime.length;
        renderSlide(currentHeroIndex);
    }, 6000);
}

// Initialise the application on load
document.addEventListener("DOMContentLoaded", initApp);

// 6.7 Interactive Episode Guide Subsystem for Trending Anime
function initModalEpisodesSystem(animeKey) {
    const container = document.getElementById("modalEpisodesContainer");
    const searchInput = document.getElementById("modalEpisodeSearch");
    const filterContainer = document.getElementById("episodeModalFilters");
    
    if (!container || !searchInput || !filterContainer) return;

    let loadedEpisodes = [];
    let activeFilter = "all";
    let searchQuery = "";

    // Determine filename
    let filename = "";
    if (animeKey === "naruto") filename = "Backend/Naruto.json";
    else if (animeKey === "gintama") filename = "Backend/Gintama.json";
    else if (animeKey === "your_lie_in_april") filename = "Backend/Your_Lie_in_April.json";

    function applyFiltering() {
        if (!loadedEpisodes || loadedEpisodes.length === 0) return;

        const filtered = loadedEpisodes.filter(ep => {
            const epNum = (ep.episode_number || "").toString();
            const epTitle = (ep.title || "").toLowerCase();
            const matchesSearch = epNum.includes(searchQuery) || epTitle.includes(searchQuery);

            if (!matchesSearch) return false;

            const type = (ep.type || "").toLowerCase();
            if (activeFilter === "all") return true;
            if (activeFilter === "cannon") return type === "cannon" || type === "canon";
            if (activeFilter === "mixed") return type.includes("mixed") || type.includes("cannon/filler");
            if (activeFilter === "filler") return type === "filler";

            return true;
        });

        renderEpisodes(filtered);
    }

    function renderEpisodes(list) {
        container.innerHTML = "";

        if (list.length === 0) {
            container.innerHTML = `
                <div class="text-center py-8 text-on-surface-variant text-body-sm opacity-60 flex flex-col items-center gap-2">
                    <span class="material-symbols-outlined text-[32px] text-primary">search_off</span>
                    <span>No episodes match your search or filter criteria.</span>
                </div>
            `;
            return;
        }

        list.forEach(ep => {
            const typeRaw = (ep.type || "cannon").toLowerCase();
            let cardClass = "episode-modal-row row-canon";
            let badgeClass = "bg-green-500/10 text-green-400 border border-green-500/20";
            let typeLabel = "Canon";

            if (typeRaw.includes("mixed") || typeRaw.includes("cannon/filler")) {
                cardClass = "episode-modal-row row-mixed";
                badgeClass = "bg-orange-500/10 text-orange-400 border border-orange-500/20";
                typeLabel = "Mixed";
            } else if (typeRaw === "filler") {
                cardClass = "episode-modal-row row-filler";
                badgeClass = "bg-red-500/10 text-red-400 border border-red-500/20";
                typeLabel = "Filler";
            }

            const item = document.createElement("div");
            item.className = `${cardClass} flex items-center justify-between gap-4`;
            item.innerHTML = `
                <div class="flex items-center gap-3 min-w-0">
                    <span class="font-mono text-sm text-primary font-bold">#${ep.episode_number}</span>
                    <span class="text-sm font-semibold text-on-surface truncate pr-2" title="${ep.title}">${ep.title}</span>
                </div>
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider shrink-0 ${badgeClass}">
                    ${typeLabel}
                </span>
            `;
            container.appendChild(item);
        });
    }

    // Event handlers
    searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        applyFiltering();
    });

    const buttons = filterContainer.querySelectorAll("button");
    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            buttons.forEach(b => {
                b.className = "px-3 py-1 text-[11px] font-semibold rounded-full text-on-surface-variant hover:text-primary transition-all hover:scale-105 active:scale-95 font-label-md";
            });
            btn.className = "px-3 py-1 text-[11px] font-semibold rounded-full bg-primary text-on-primary-fixed-variant transition-all hover:scale-105 active:scale-95 font-label-md shadow-[0_0_10px_rgba(255,86,37,0.3)]";
            activeFilter = btn.getAttribute("data-filter");
            applyFiltering();
        });
    });

    // Start loading
    if (filename) {
        fetch(filename)
            .then(res => {
                if (!res.ok) throw new Error("Fetch failed");
                return res.json();
            })
            .then(data => {
                loadedEpisodes = data.episodes;
                applyFiltering();
            })
            .catch(err => {
                console.warn("Fallback to local episodes:", err);
                loadedEpisodes = getFallbackEpisodes(animeKey) || [];
                applyFiltering();
            });
    } else {
        loadedEpisodes = getFallbackEpisodes(animeKey) || [];
        applyFiltering();
    }
}

function getFallbackEpisodes(animeKey) {
    if (animeKey === "one_piece") {
        const list = [];
        const fillers = [54, 55, 56, 57, 58, 59, 60, 61, 98, 99, 102, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 220, 221, 222, 223, 224, 225, 226, 326, 327, 328, 329, 330, 331, 332, 333, 334, 335, 336, 382, 383, 384, 406, 407, 426, 427, 428, 429, 457, 458, 492, 542, 575, 576, 577, 578, 590, 626, 627, 628, 747, 748, 749, 750, 780, 781, 782, 895, 896, 907, 1029, 1030];
        const mixed = [46, 47, 68, 69, 101, 109, 111, 213, 214, 215, 216, 250, 251, 354, 355, 451, 640, 641, 127];
        for (let i = 1; i <= 1100; i++) {
            let type = "cannon";
            if (fillers.includes(i)) type = "filler";
            else if (mixed.includes(i)) type = "mixed";
            list.push({
                episode_number: i,
                title: `Episode ${i}`,
                type: type
            });
        }
        return list;
    }
    if (animeKey === "frieren") {
        const list = [];
        const frierenTitles = {
            1: "The Journey's End", 2: "It Didn't Have to Be Magic...", 3: "Blue Moon Weed",
            4: "The Land Where Souls Rest", 5: "Phantoms of the Dead", 6: "The Hero of the Village",
            7: "Like a Fairy Tale", 8: "Frieren the Slayer", 9: "Aura the Guillotine",
            10: "A Powerful Mage", 11: "Winter in the Northern Lands", 12: "A Real Hero",
            13: "Amulet of the Native Oak", 14: "Privilege of the Young", 15: "Smells Like Trouble",
            16: "Friends Long Gone", 17: "Take Care", 18: "First-Class Mage Exam",
            19: "Well-Laid Plans", 20: "Necessary Killing", 21: "The World of Magic",
            22: "Dungeon Conquering", 23: "Conquering the Labyrinth", 24: "Perfect Imitation",
            25: "A Fatal Vulnerability", 26: "Height of Magic", 27: "The Next Era",
            28: "It Would Be Embarrassing When We Meet Again"
        };
        for (let i = 1; i <= 28; i++) {
            list.push({
                episode_number: i,
                title: frierenTitles[i] || `Episode ${i}`,
                type: "canon"
            });
        }
        return list;
    }
    return null;
}
