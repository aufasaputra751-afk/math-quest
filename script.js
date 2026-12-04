// ========================================
// MATH QUEST - COMPLETE SCRIPT
// SHOP + AVATARS + COINS + THEMES
// + ENDLESS, RANK MODE & COIN MODE
// + NON-MONOTONOUS LUXURY FRAMES UP TO 1,000,000 COINS
// ========================================

const defaultData = {
    name: "Player",
    totalXP: 0,
    coins: 0,
    totalCorrect: 0,
    totalAnswered: 0,
    bestScore: 0,
    gamesPlayed: 0,
    achievements: [],
    history: [],
    ownedItems: [
        "banner_default",
        "avatar_default",
        "color_default",
        "frame_default",
        "title_default"
    ],
    equipped: {
        banner: "banner_default",
        avatar: "avatar_default",
        color: "color_default",
        frame: "frame_default",
        title: "title_default"
    }
};

function loadData() {
    try {
        const saved = JSON.parse(localStorage.getItem("mathQuestData"));
        if (!saved || typeof saved !== "object") {
            return {
                ...defaultData,
                achievements: [],
                history: [],
                ownedItems: [...defaultData.ownedItems],
                equipped: { ...defaultData.equipped }
            };
        }
        const mergedOwned = Array.isArray(saved.ownedItems) ? [...saved.ownedItems] : [...defaultData.ownedItems];
        if (!mergedOwned.includes("banner_default")) {
            mergedOwned.push("banner_default");
        }
        return {
            ...defaultData,
            ...saved,
            totalXP: Number(saved.totalXP ?? saved.xp ?? 0),
            coins: Number(saved.coins ?? 0),
            achievements: Array.isArray(saved.achievements) ? saved.achievements : [],
            history: Array.isArray(saved.history) ? saved.history : [],
            ownedItems: mergedOwned,
            equipped: {
                ...defaultData.equipped,
                ...(saved.equipped || {})
            }
        };
    } catch (error) {
        return {
            ...defaultData,
            achievements: [],
            history: [],
            ownedItems: [...defaultData.ownedItems],
            equipped: { ...defaultData.equipped }
        };
    }
}

let player = loadData();

function saveData() {
    localStorage.setItem("mathQuestData", JSON.stringify(player));
}

const shopItems = [
    { id: "banner_default", type: "banner", name: "Classic Panel", bannerClass: "banner-default", price: 0, rarity: "Common", description: "Tampilan kartu profil standar." },
    { id: "banner_carbon", type: "banner", name: "Carbon Weave", bannerClass: "banner-carbon", price: 450, rarity: "Common", description: "Pola garis diagonal karbon minimalis." },
    { id: "banner_matrix", type: "banner", name: "Emerald Matrix", bannerClass: "banner-matrix", price: 1400, rarity: "Rare", description: "Grid matematika hijau dengan denyut sinar." },
    { id: "banner_ocean", type: "banner", name: "Ocean Tide", bannerClass: "banner-ocean", price: 2200, rarity: "Rare", description: "Aliran gradien samudra dengan gelombang cahaya." },
    { id: "banner_cyber", type: "banner", name: "Cyber Neon Grid", bannerClass: "banner-cyber", price: 4800, rarity: "Epic", description: "Grid futuristik neon dengan kilau cahaya berjalan." },
    { id: "banner_aurora", type: "banner", name: "Northern Aurora", bannerClass: "banner-aurora", price: 6500, rarity: "Epic", description: "Gelombang aurora magis yang mengalir lembut." },
    { id: "banner_cosmos", type: "banner", name: "Starlight Cosmos", bannerClass: "banner-cosmos", price: 14000, rarity: "Legendary", description: "Langit malam penuh bintang berkelap-kelip." },
    { id: "banner_royal_gold", type: "banner", name: "Royal Gold Shimmer", bannerClass: "banner-royal-gold", price: 22000, rarity: "Legendary", description: "Kemewahan emas kerajaan dengan sapuan kilau." },
    { id: "banner_crimson_eclipse", type: "banner", name: "Crimson Eclipse", bannerClass: "banner-crimson-eclipse", price: 45000, rarity: "Mythic", description: "Gerhana merah menyala dengan aura berdenyut." },
    { id: "banner_celestial_divine", type: "banner", name: "Celestial Sovereign", bannerClass: "banner-celestial-divine", price: 95000, rarity: "Divine", description: "Cahaya surgawi berputar dengan kilau bintang & hologram." },

    { id: "avatar_common_01", type: "avatar", name: "Novice", image: "avatars/common_01.png", price: 0, rarity: "Common", description: "Awal perjalanan seorang petualang." },
    { id: "avatar_common_02", type: "avatar", name: "Rookie", image: "avatars/common_02.png", price: 350, rarity: "Common", description: "Langkah pertama menuju kejayaan." },
    { id: "avatar_common_03", type: "avatar", name: "Wanderer", image: "avatars/common_03.png", price: 450, rarity: "Common", description: "Pengembara yang penuh rasa ingin tahu." },
    { id: "avatar_common_04", type: "avatar", name: "Dreamer", image: "avatars/common_04.png", price: 500, rarity: "Common", description: "Pemilik mimpi besar." },

    { id: "avatar_rare_01", type: "avatar", name: "Azure Knight", image: "avatars/rare_01.png", price: 1200, rarity: "Rare", description: "Ksatria dengan energi biru." },
    { id: "avatar_rare_02", type: "avatar", name: "Moonlight", image: "avatars/rare_02.png", price: 2500, rarity: "Rare", description: "Penjaga cahaya malam." },
    { id: "avatar_rare_03", type: "avatar", name: "Frostborn", image: "avatars/rare_03.png", price: 3800, rarity: "Rare", description: "Kekuatan kristal es." },
    { id: "avatar_rare_04", type: "avatar", name: "Cyber Pulse", image: "avatars/rare_04.png", price: 5000, rarity: "Rare", description: "Energi futuristik yang langka." },

    { id: "avatar_epic_01", type: "avatar", name: "Nightblade", image: "avatars/epic_01.png", price: 8000, rarity: "Epic", description: "Sosok misterius dengan kekuatan besar." },
    { id: "avatar_epic_02", type: "avatar", name: "Lunar Empress", image: "avatars/epic_02.png", price: 12000, rarity: "Epic", description: "Keanggunan cahaya bulan." },
    { id: "avatar_epic_03", type: "avatar", name: "Shadow Prince", image: "avatars/epic_03.png", price: 18000, rarity: "Epic", description: "Pangeran dari dunia bayangan." },
    { id: "avatar_epic_04", type: "avatar", name: "Crystal Rose", image: "avatars/epic_04.png", price: 25000, rarity: "Epic", description: "Keindahan kristal yang langka." },

    { id: "avatar_legendary_01", type: "avatar", name: "Dark Monarch", image: "avatars/legendary_01.png", price: 40000, rarity: "Legendary", description: "Penguasa dengan aura emas." },
    { id: "avatar_legendary_02", type: "avatar", name: "Golden Valkyrie", image: "avatars/legendary_02.png", price: 60000, rarity: "Legendary", description: "Sang pelindung kerajaan." },
    { id: "avatar_legendary_03", type: "avatar", name: "Royal Heir", image: "avatars/legendary_03.png", price: 80000, rarity: "Legendary", description: "Pewaris takhta legendaris." },
    { id: "avatar_legendary_04", type: "avatar", name: "Golden Grace", image: "avatars/legendary_04.png", price: 100000, rarity: "Legendary", description: "Kemewahan dalam kesempurnaan." },

    { id: "avatar_mythic_01", type: "avatar", name: "Crimson Reaper", image: "avatars/mythic_01.png", price: 150000, rarity: "Mythic", description: "Legenda dengan kekuatan crimson." },
    { id: "avatar_mythic_02", type: "avatar", name: "Scarlet Queen", image: "avatars/mythic_02.png", price: 220000, rarity: "Mythic", description: "Ratu dari dimensi merah." },
    { id: "avatar_mythic_03", type: "avatar", name: "Void Emperor", image: "avatars/mythic_03.png", price: 300000, rarity: "Mythic", description: "Penguasa dimensi kehampaan." },
    { id: "avatar_mythic_04", type: "avatar", name: "Blood Moon", image: "avatars/mythic_04.png", price: 400000, rarity: "Mythic", description: "Kekuatan bulan merah." },

    { id: "avatar_divine_01", type: "avatar", name: "Celestial King", image: "avatars/divine_01.png", price: 600000, rarity: "Divine", description: "Sang penguasa cahaya surgawi." },
    { id: "avatar_divine_02", type: "avatar", name: "Eternal Goddess", image: "avatars/divine_02.png", price: 750000, rarity: "Divine", description: "Keanggunan abadi." },
    { id: "avatar_divine_03", type: "avatar", name: "Solar Archon", image: "avatars/divine_03.png", price: 1000000, rarity: "Divine", description: "Penguasa kekuatan matahari." },
    { id: "avatar_divine_04", type: "avatar", name: "Divine Seraph", image: "avatars/divine_04.png", price: 1000000, rarity: "Divine", description: "Avatar dengan kemegahan tertinggi." },

    { id: "color_default", type: "color", name: "Classic White", value: "#f2f5ff", price: 0, rarity: "Common", description: "Warna putih klasik." },
    { id: "color_blue", type: "color", name: "Ocean Blue", value: "#448cff", price: 250, rarity: "Common", description: "Biru cerah seperti lautan." },
    { id: "color_cyan", type: "color", name: "Crystal Cyan", value: "#42d9f5", price: 400, rarity: "Common", description: "Cyan yang segar dan bercahaya." },
    { id: "color_green", type: "color", name: "Emerald Green", value: "#38d996", price: 550, rarity: "Rare", description: "Hijau zamrud yang elegan." },
    { id: "color_purple", type: "color", name: "Royal Purple", value: "#a78bfa", price: 750, rarity: "Rare", description: "Ungu kerajaan yang mewah." },
    { id: "color_red", type: "color", name: "Crimson Red", value: "#ff5b70", price: 950, rarity: "Rare", description: "Merah crimson yang berani." },
    { id: "color_gold", type: "color", name: "Golden Luxury", value: "linear-gradient(90deg, #f5c451, #fff0a6, #c58b24)", price: 1500, rarity: "Epic", description: "Kilau emas yang mewah." },
    { id: "color_royal", type: "color", name: "Royal Spectrum", value: "linear-gradient(90deg, #9b72ff, #448cff, #42d9f5)", price: 2500, rarity: "Legendary", description: "Perpaduan warna kerajaan." },

    { id: "frame_default", type: "frame", name: "No Frame", frame: "none", price: 0, rarity: "Common", description: "Tanpa bingkai." },
    { id: "frame_iron", type: "frame", name: "Iron Octagon", frame: "iron", price: 500, rarity: "Common", description: "Bingkai bersudut delapan kokoh." },
    { id: "frame_bronze", type: "frame", name: "Bronze Shield", frame: "bronze", price: 2500, rarity: "Common", description: "Bingkai berbentuk perisai perunggu." },
    { id: "frame_silver", type: "frame", name: "Silver Hex", frame: "silver", price: 10000, rarity: "Rare", description: "Bingkai segi enam perak mengkilap." },
    { id: "frame_frost", type: "frame", name: "Crystal Shard", frame: "frost", price: 25000, rarity: "Rare", description: "Bingkai kristal bergerigi es." },
    { id: "frame_emerald", type: "frame", name: "Emerald Crest", frame: "emerald", price: 50000, rarity: "Epic", description: "Bingkai zamrud berbentuk perisai bangsawan." },
    { id: "frame_royal", type: "frame", name: "Royal Starburst", frame: "royal", price: 100000, rarity: "Epic", description: "Bingkai emas bertepi bintang delapan." },
    { id: "frame_celestial", type: "frame", name: "Celestial Crown", frame: "celestial", price: 250000, rarity: "Legendary", description: "Bingkai mahkota bercahaya surgawi." },
    { id: "frame_platinum", type: "frame", name: "Platinum Phoenix", frame: "platinum", price: 400000, rarity: "Legendary", description: "Bingkai sayap platinum bersayap ganda." },
    { id: "frame_void", type: "frame", name: "Void Singularity", frame: "void", price: 600000, rarity: "Mythic", description: "Bingkai pusaran energi hitam-ungu berputar." },
    { id: "frame_imperial_eagle", type: "frame", name: "Imperial Shield", frame: "imperial-eagle", price: 800000, rarity: "Divine", description: "Bingkai perisai kekaisaran bersepuh emas murni." },
    { id: "frame_emperor_dragon", type: "frame", name: "Absolute Dragon", frame: "emperor-dragon", price: 1000000, rarity: "Absolute", description: "Bingkai pamungkas bersayap naga mutlak berharga 1.000.000 koin!" },

    { id: "title_default", type: "title", name: "No Title", value: "", price: 0, rarity: "Common", description: "Tanpa gelar." },
    { id: "title_genius", type: "title", name: "Math Genius", value: "MATH GENIUS", price: 450, rarity: "Common", description: "Untuk pemikir hebat." },
    { id: "title_streak", type: "title", name: "Streak Master", value: "STREAK MASTER", price: 700, rarity: "Rare", description: "Ahli streak." },
    { id: "title_calculator", type: "title", name: "The Calculator", value: "THE CALCULATOR", price: 950, rarity: "Rare", description: "Cepat dan teliti." },
    { id: "title_strategist", type: "title", name: "The Strategist", value: "THE STRATEGIST", price: 1300, rarity: "Epic", description: "Pemikir penuh strategi." },
    { id: "title_champion", type: "title", name: "Quest Champion", value: "QUEST CHAMPION", price: 1700, rarity: "Epic", description: "Sang juara tantangan." },
    { id: "title_legend", type: "title", name: "Math Legend", value: "MATH LEGEND", price: 2800, rarity: "Legendary", description: "Legenda Math Quest." },
    { id: "title_eternal", type: "title", name: "Eternal Mind", value: "ETERNAL MIND", price: 3800, rarity: "Legendary", description: "Pikiran tanpa batas." },
    { id: "title_sovereign", type: "title", name: "Void Sovereign", value: "VOID SOVEREIGN", price: 6000, rarity: "Mythic", description: "Gelar paling langka." }
];

function getShopItem(id) {
    return shopItems.find(item => item.id === id);
}

function isOwned(id) {
    return player.ownedItems.includes(id);
}

const ranks = [
    { name: "Bronze III", xp: 0 },
    { name: "Bronze II", xp: 2500 },
    { name: "Bronze I", xp: 5000 },
    { name: "Silver IV", xp: 7500 },
    { name: "Silver III", xp: 10000 },
    { name: "Silver II", xp: 13000 },
    { name: "Silver I", xp: 16000 },
    { name: "Gold IV", xp: 19000 },
    { name: "Gold III", xp: 22000 },
    { name: "Gold II", xp: 25000 },
    { name: "Gold I", xp: 28000 },
    { name: "Platinum V", xp: 29000 },
    { name: "Platinum IV", xp: 30000 },
    { name: "Platinum III", xp: 36000 },
    { name: "Platinum II", xp: 40000 },
    { name: "Platinum I", xp: 48000 },
    { name: "Emerald V", xp: 60000 },
    { name: "Emerald IV", xp: 67000 },
    { name: "Emerald III", xp: 75000 },
    { name: "Emerald II", xp: 84000 },
    { name: "Emerald I", xp: 94000 },
    { name: "Diamond V", xp: 105000 },
    { name: "Diamond IV", xp: 118000 },
    { name: "Diamond III", xp: 132000 },
    { name: "Diamond II", xp: 147000 },
    { name: "Diamond I", xp: 163000 },
    { name: "Master", xp: 185000 },
    { name: "Grandmaster", xp: 215000 },
    { name: "Mythic Legend", xp: 250000 },
    { name: "Immortal", xp: 320000 },
    { name: "Celestial", xp: 400000 },
    { name: "Divine Sovereign", xp: 500000 },
    { name: "Universal Mind", xp: 650000 },
    { name: "Infinity God", xp: 800000 },
    { name: "Math Quest Absolute", xp: 1000000 }
];

function getRank() {
    let current = ranks[0];
    for (const rank of ranks) {
        if (player.totalXP >= rank.xp) current = rank;
    }
    return current;
}

function getRankIndex() {
    return ranks.indexOf(getRank());
}

function getNextRank() {
    return ranks[getRankIndex() + 1] || null;
}

const achievements = [
    { id: "first", icon: "🎯", name: "First Step", description: "Jawab soal pertama dengan benar.", condition: () => player.totalCorrect >= 1 },
    { id: "streak", icon: "🔥", name: "Unstoppable", description: "Dapatkan 10 jawaban benar beruntun.", condition: () => game.bestStreak >= 10 },
    { id: "hundred", icon: "💯", name: "Century", description: "Kumpulkan 100 jawaban benar.", condition: () => player.totalCorrect >= 100 },
    { id: "speed", icon: "⚡", name: "Speedster", description: "Jawab soal benar dalam kurang dari 5 detik.", condition: () => game.fastAnswer },
    { id: "master", icon: "👑", name: "Math Master", description: "Capai 10.000 XP.", condition: () => player.totalXP >= 10000 },
    { id: "platinum", icon: "💎", name: "Platinum", description: "Capai rank Platinum V.", condition: () => player.totalXP >= 26000 },
    { id: "absolute", icon: "🌌", name: "Math Quest Absolute", description: "Capai rank tertinggi 1.000.000 XP dan raih hadiah 700.000 coins!", condition: () => {
        if (player.totalXP >= 1000000 && !player.absoluteRewardClaimed) {
            player.absoluteRewardClaimed = true;
            player.coins += 700000;
            alert("🌟 SELAMAT! Kamu mencapai rank tertinggi Math Quest Absolute (1.000.000 XP)!\n\n🎁 BONUS 700.000 COINS TELAH DITAMBAHKAN!");
            saveData();
        }
        return player.totalXP >= 1000000;
    }}
];

const MAX_TIME = 20;
const SPECIAL_MODE_QUESTIONS = 10;
let lastPlayedMode = "endless";
let game = {};

function resetGame() {
    if (game && game.timer) clearInterval(game.timer);
    game = {
        active: false,
        mode: "endless",
        score: 0,
        correct: 0,
        wrong: 0,
        answered: 0,
        streak: 0,
        bestStreak: 0,
        level: 1,
        timeLeft: MAX_TIME,
        question: null,
        timer: null,
        locked: false,
        fastAnswer: false,
        xpEarned: 0,
        coinsEarned: 0,
        questionStart: 0
    };
}

resetGame();

function showPage(pageId) {
    if (game.active && pageId !== "gamePage") {
        game.active = false;
        if (game.timer) clearInterval(game.timer);
    }
    document.querySelectorAll(".page").forEach(page => page.classList.remove("active"));
    const target = document.getElementById(pageId);
    if (!target) return;
    target.classList.add("active");
    if (pageId === "homePage") updateHome();
    if (pageId === "profilePage") {
        updateProfile();
        renderRanks();
    }
    if (pageId === "shopPage") renderShop();
    if (pageId === "achievementPage") renderAchievements();
    if (pageId === "historyPage") renderHistory();
}

function updateHome() {
    const rank = getRank();
    const next = getNextRank();
    
    const elHomeXP = document.getElementById("homeXP");
    if (elHomeXP) elHomeXP.textContent = player.totalXP.toLocaleString("id-ID") + " XP";

    const elHomeTotalXP = document.getElementById("homeTotalXP");
    if (elHomeTotalXP) elHomeTotalXP.textContent = player.totalXP.toLocaleString("id-ID");

    const elHomeBest = document.getElementById("homeBest");
    if (elHomeBest) elHomeBest.textContent = player.bestScore.toLocaleString("id-ID");

    const elHomeLevel = document.getElementById("homeLevel");
    if (elHomeLevel) elHomeLevel.textContent = Math.max(1, Math.floor(player.totalAnswered / 10) + 1);

    const elHeaderCoins = document.getElementById("headerCoins");
    if (elHeaderCoins) elHeaderCoins.textContent = player.coins.toLocaleString("id-ID");

    const elRankBadge = document.getElementById("rankBadge");
    if (elRankBadge) elRankBadge.textContent = rank.name.toUpperCase();

    const elHomeRank = document.getElementById("homeRank");
    if (elHomeRank) elHomeRank.textContent = rank.name.toUpperCase();

    const elProfileNameDisplay = document.getElementById("profileNameDisplay");
    if (elProfileNameDisplay) elProfileNameDisplay.textContent = player.name;

    if (next) {
        const progress = Math.max(0, Math.min(100, ((player.totalXP - rank.xp) / (next.xp - rank.xp)) * 100));
        const elBar = document.getElementById("homeRankBar");
        if (elBar) elBar.style.width = progress + "%";
        const elNext = document.getElementById("homeNextRank");
        if (elNext) elNext.textContent = "Next rank: " + next.name;
    } else {
        const elBar = document.getElementById("homeRankBar");
        if (elBar) elBar.style.width = "100%";
        const elNext = document.getElementById("homeNextRank");
        if (elNext) elNext.textContent = "MAXIMUM RANK REACHED!";
    }
}

function startMode(mode = "endless") {
    resetGame();
    game.active = true;
    game.mode = mode;
    lastPlayedMode = mode;
    showPage("gamePage");
    updateGameStats();
    generateQuestion();
}

function startGame() {
    startMode("endless");
}

function playAgain() {
    startMode(lastPlayedMode);
}

function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateQuestion() {
    if (!game.active) return;
    if (game.timer) clearInterval(game.timer);
    game.locked = false;
    game.timeLeft = MAX_TIME;
    game.level = Math.floor(game.answered / 10) + 1;
    const isHardMode = game.mode === "rank" || game.mode === "coin";
    const maxNumber = isHardMode ? 60 + (game.answered * 10) : Math.min(10 + game.level * 5, 1000);
    const operation = ["+", "-", "×", "÷"][randomNumber(0, 3)];
    let a, b, answer;
    if (operation === "+") {
        const minAdd = isHardMode ? 10 : 1;
        a = randomNumber(minAdd, maxNumber);
        b = randomNumber(minAdd, maxNumber);
        answer = a + b;
    } else if (operation === "-") {
        const minSub = isHardMode ? 15 : 1;
        a = randomNumber(minSub, maxNumber);
        b = randomNumber(minSub, maxNumber);
        if (a < b) [a, b] = [b, a];
        answer = a - b;
    } else if (operation === "×") {
        if (isHardMode) {
            a = randomNumber(3, 12 + Math.floor(game.answered / 2));
            b = randomNumber(2, 10);
        } else {
            const limit = Math.min(5 + game.level * 2, 100);
            a = randomNumber(1, limit);
            b = randomNumber(1, limit);
        }
        answer = a * b;
    } else {
        if (isHardMode) {
            b = randomNumber(2, 12);
            answer = randomNumber(3, 20 + game.answered);
        } else {
            b = randomNumber(1, Math.min(5 + game.level * 2, 100));
            answer = randomNumber(1, maxNumber);
        }
        a = b * answer;
    }
    game.question = { a, b, operation, answer };
    const names = { "+": "ADDITION", "-": "SUBTRACTION", "×": "MULTIPLICATION", "÷": "DIVISION" };
    const modeBadge = isHardMode ? "[" + game.mode.toUpperCase() + " MODE] " : "";
    
    const elOp = document.getElementById("operationLabel");
    if (elOp) elOp.textContent = modeBadge + names[operation];
    const elQText = document.getElementById("questionText");
    if (elQText) elQText.textContent = a + " " + operation + " " + b + " = ?";

    const feedback = document.getElementById("feedback");
    if (feedback) {
        feedback.textContent = "";
        feedback.className = "feedback-msg";
    }

    let options = [answer];
    while (options.length < 4) {
        const spread = isHardMode ? Math.max(6, Math.ceil(answer * 0.2)) : Math.max(10, Math.ceil(answer * 0.3));
        const offset = randomNumber(1, spread);
        const fake = answer + (Math.random() < 0.5 ? offset : -offset);
        if (fake >= 0 && !options.includes(fake)) options.push(fake);
    }
    for (let i = options.length - 1; i > 0; i--) {
        const j = randomNumber(0, i);
        [options[i], options[j]] = [options[j], options[i]];
    }
    options.forEach((value, index) => {
        const btn = document.getElementById("answer" + index);
        if (btn) {
            btn.textContent = value;
            btn.disabled = false;
            btn.className = "answer-btn";
        }
    });

    const elGameLevel = document.getElementById("gameLevel");
    const elQNum = document.getElementById("questionNumber");
    if (isHardMode) {
        if (elGameLevel) elGameLevel.textContent = game.mode.toUpperCase() + " MODE";
        if (elQNum) elQNum.textContent = "QUESTION " + (game.answered + 1) + " / " + SPECIAL_MODE_QUESTIONS;
    } else {
        if (elGameLevel) elGameLevel.textContent = "LEVEL " + game.level;
        if (elQNum) elQNum.textContent = "QUESTION " + (game.answered + 1);
    }
    game.questionStart = Date.now();
    updateGameStats();
    startTimer();
}

function startTimer() {
    updateTimer();
    game.timer = setInterval(() => {
        if (!game.active || game.locked) return;
        game.timeLeft--;
        updateTimer();
        if (game.timeLeft <= 0) timeOutQuestion();
    }, 1000);
}

function updateTimer() {
    const elTimerText = document.getElementById("timerText");
    if (elTimerText) elTimerText.textContent = game.timeLeft + "s";
    const elTimerBar = document.getElementById("timerBar");
    if (elTimerBar) elTimerBar.style.width = (game.timeLeft / MAX_TIME * 100) + "%";
}

function timeOutQuestion() {
    if (!game.active || game.locked) return;
    game.locked = true;
    if (game.timer) clearInterval(game.timer);
    game.wrong++;
    game.answered++;
    game.streak = 0;
    let penaltyText = "";
    if (game.mode === "rank") {
        player.totalXP = Math.max(0, player.totalXP - 50);
        game.xpEarned -= 50;
        penaltyText = " (-50 XP)";
    } else if (game.mode === "coin") {
        player.coins = Math.max(0, player.coins - 50);
        game.coinsEarned -= 50;
        penaltyText = " (-50 Coins)";
    }
    const feedback = document.getElementById("feedback");
    if (feedback) {
        feedback.textContent = "TIME'S UP! Answer: " + game.question.answer + penaltyText;
        feedback.className = "feedback-msg feedback-bad";
    }
    document.querySelectorAll(".answer-btn").forEach(btn => {
        btn.disabled = true;
        if (Number(btn.textContent) === game.question.answer) btn.classList.add("correct");
    });
    player.totalAnswered++;
    saveData();
    updateGameStats();
    updateLiveRank();
    updateHome();
    if ((game.mode === "rank" || game.mode === "coin") && game.answered >= SPECIAL_MODE_QUESTIONS) {
        setTimeout(finishGame, 1200);
        return;
    }
    setTimeout(nextQuestion, 1100);
}

function checkAnswer(index) {
    if (!game.active || game.locked) return;
    game.locked = true;
    if (game.timer) clearInterval(game.timer);
    const btn = document.getElementById("answer" + index);
    if (!btn) return;
    const selected = Number(btn.textContent);
    const answer = game.question.answer;
    const responseTime = (Date.now() - game.questionStart) / 1000;
    document.querySelectorAll(".answer-btn").forEach(button => button.disabled = true);
    game.answered++;
    player.totalAnswered++;
    const feedback = document.getElementById("feedback");
    if (selected === answer) {
        game.correct++;
        game.streak++;
        game.bestStreak = Math.max(game.bestStreak, game.streak);
        player.totalCorrect++;
        if (responseTime < 5) game.fastAnswer = true;
        btn.classList.add("correct");
        if (game.mode === "rank") {
            const earnedXP = 350;
            game.score += 350;
            game.xpEarned += earnedXP;
            player.totalXP += earnedXP;
            if (feedback) {
                feedback.textContent = "CORRECT! +350 XP";
                feedback.className = "feedback-msg feedback-good";
            }
        } else if (game.mode === "coin") {
            const earnedCoins = 350;
            game.score += 350;
            game.coinsEarned += earnedCoins;
            player.coins += earnedCoins;
            if (feedback) {
                feedback.textContent = "CORRECT! +350 Coins";
                feedback.className = "feedback-msg feedback-good";
            }
        } else {
            const earnedXP = 10 + game.level * 2;
            const earnedCoins = 10;
            game.score += 100 * game.level;
            game.xpEarned += earnedXP;
            game.coinsEarned += earnedCoins;
            player.totalXP += earnedXP;
            player.coins += earnedCoins;
            let rewardMessage = "";
            if (game.streak % 10 === 0) {
                const bonusXP = 350;
                const bonusCoins = 50;
                player.totalXP += bonusXP;
                player.coins += bonusCoins;
                game.xpEarned += bonusXP;
                game.coinsEarned += bonusCoins;
                rewardMessage = " 🔥 STREAK " + game.streak + "! BONUS +" + bonusXP + " XP & +" + bonusCoins + " COINS!";
            }
            if (feedback) {
                feedback.textContent = "CORRECT! +" + earnedXP + " XP, +" + earnedCoins + " Coins." + rewardMessage;
                feedback.className = "feedback-msg feedback-good";
            }
        }
    } else {
        game.wrong++;
        game.streak = 0;
        btn.classList.add("wrong");
        document.querySelectorAll(".answer-btn").forEach(button => {
            if (Number(button.textContent) === answer) button.classList.add("correct");
        });
        let penaltyText = "";
        if (game.mode === "rank") {
            player.totalXP = Math.max(0, player.totalXP - 50);
            game.xpEarned -= 50;
            penaltyText = " (-50 XP)";
        } else if (game.mode === "coin") {
            player.coins = Math.max(0, player.coins - 50);
            game.coinsEarned -= 50;
            penaltyText = " (-50 Coins)";
        }
        if (feedback) {
            feedback.textContent = "INCORRECT! Answer: " + answer + penaltyText;
            feedback.className = "feedback-msg feedback-bad";
        }
    }
    checkAchievements();
    saveData();
    updateGameStats();
    updateLiveRank();
    updateProfile();
    updateHome();
    if ((game.mode === "rank" || game.mode === "coin") && game.answered >= SPECIAL_MODE_QUESTIONS) {
        setTimeout(finishGame, 1500);
        return;
    }
    setTimeout(nextQuestion, 1500);
}

function nextQuestion() {
    if (!game.active) return;
    generateQuestion();
}

function updateGameStats() {
    const elScore = document.getElementById("gameScore");
    if (elScore) elScore.textContent = game.score.toLocaleString("id-ID");
    const elStreak = document.getElementById("streak");
    if (elStreak) elStreak.textContent = game.streak;
}

function updateLiveRank() {
    const elLiveRank = document.getElementById("liveRank");
    if (elLiveRank) elLiveRank.textContent = getRank().name.toUpperCase();
    updateHome();
}

function checkAchievements() {
    achievements.forEach(achievement => {
        const unlocked = player.achievements.includes(achievement.id);
        if (!unlocked && achievement.condition()) {
            player.achievements.push(achievement.id);
            alert("🏆 ACHIEVEMENT UNLOCKED!\n\n" + achievement.name);
        }
    });
}

function confirmExit() {
    if (!game.active) return;
    const leave = confirm("Stop permainan sekarang?\n\nHasil permainan akan disimpan.");
    if (leave) finishGame();
}

function finishGame() {
    if (!game.active) return;
    game.active = false;
    if (game.timer) clearInterval(game.timer);
    document.querySelectorAll(".answer-btn").forEach(btn => btn.disabled = true);
    const modeLabels = { endless: "Endless Mode", rank: "Rank Mode", coin: "Coin Mode" };
    if (game.answered > 0) {
        player.gamesPlayed++;
        if (game.mode === "endless") {
            player.bestScore = Math.max(player.bestScore, game.score);
        }
        player.history.unshift({
            mode: modeLabels[game.mode] || "Endless Mode",
            score: game.score,
            correct: game.correct,
            wrong: game.wrong,
            answered: game.answered,
            xp: game.xpEarned,
            coins: game.coinsEarned,
            totalXP: player.totalXP,
            level: game.level,
            date: new Date().toLocaleString("id-ID")
        });
        player.history = player.history.slice(0, 20);
    }
    checkAchievements();
    saveData();
    const perfect = game.answered > 0 && game.correct === game.answered;
    
    const elIcon = document.getElementById("resultIcon");
    if (elIcon) elIcon.textContent = perfect ? "🏆" : "🎯";
    const elEyebrow = document.getElementById("resultEyebrow");
    if (elEyebrow) elEyebrow.textContent = (modeLabels[game.mode] || "SESSION").toUpperCase() + " COMPLETED";
    const elTitle = document.getElementById("resultTitle");
    if (elTitle) elTitle.textContent = perfect ? "Perfect Session!" : "Quest Completed!";
    const elMsg = document.getElementById("resultMessage");
    if (elMsg) elMsg.textContent = game.answered === 0 ? "You stopped before answering any questions." : "Your session has been saved successfully!";
    const elFinalScore = document.getElementById("finalScore");
    if (elFinalScore) elFinalScore.textContent = game.score.toLocaleString("id-ID");
    const elResCorrect = document.getElementById("resultCorrect");
    if (elResCorrect) elResCorrect.textContent = game.correct;
    const elResWrong = document.getElementById("resultWrong");
    if (elResWrong) elResWrong.textContent = game.wrong;

    const xpSign = game.xpEarned > 0 ? "+" : "";
    const coinSign = game.coinsEarned > 0 ? "+" : "";
    const elResXP = document.getElementById("resultXP");
    if (elResXP) elResXP.textContent = xpSign + game.xpEarned + " XP";
    const elResCoins = document.getElementById("resultCoins");
    if (elResCoins) elResCoins.textContent = coinSign + game.coinsEarned + " Coins";
    const elResRank = document.getElementById("resultRank");
    if (elResRank) elResRank.textContent = "CURRENT RANK: " + getRank().name.toUpperCase() + " | TOTAL XP: " + player.totalXP.toLocaleString("id-ID");

    const playAgainBtn = document.getElementById("playAgainBtn");
    if (playAgainBtn) {
        playAgainBtn.textContent = "PLAY " + (modeLabels[game.mode] || "AGAIN").toUpperCase() + " AGAIN";
    }
    showPage("resultPage");
}

function saveName() {
    const input = document.getElementById("nameInput");
    if (!input) return;
    const name = input.value.trim();
    if (!name) {
        alert("Nama tidak boleh kosong!");
        return;
    }
    player.name = name.slice(0, 20);
    saveData();
    updateProfile();
    alert("Nama berhasil disimpan!");
}

function updateProfile() {
    const rank = getRank();
    const next = getNextRank();
    
    const elProfName = document.getElementById("profileName");
    if (elProfName) elProfName.textContent = player.name;
    const elProfRank = document.getElementById("profileRank");
    if (elProfRank) elProfRank.textContent = rank.name.toUpperCase();
    const elNameInput = document.getElementById("nameInput");
    if (elNameInput) elNameInput.value = player.name;
    const elProfGames = document.getElementById("profileGames");
    if (elProfGames) elProfGames.textContent = player.gamesPlayed;
    const elProfCorrect = document.getElementById("profileCorrect");
    if (elProfCorrect) elProfCorrect.textContent = player.totalCorrect;
    const elProfBest = document.getElementById("profileBest");
    if (elProfBest) elProfBest.textContent = player.bestScore;
    const elProfCoins = document.getElementById("profileCoins");
    if (elProfCoins) elProfCoins.textContent = player.coins.toLocaleString("id-ID");

    applyProfileAppearance();
}

function applyProfileAppearance() {
    const bannerItem = getShopItem(player.equipped.banner);
    const avatarItem = getShopItem(player.equipped.avatar);
    const colorItem = getShopItem(player.equipped.color);
    const frameItem = getShopItem(player.equipped.frame);
    const titleItem = getShopItem(player.equipped.title);
    
    const profileCard = document.getElementById("profileCard");
    const avatar = document.getElementById("profileAvatar");
    const name = document.getElementById("profileName");
    const title = document.getElementById("profileTitle");

    if (profileCard) {
        profileCard.className = "profile-card " + (bannerItem?.bannerClass || "banner-default");
    }
    if (avatar) {
        avatar.className = "avatar frame-" + (frameItem?.frame || "none");
        avatar.innerHTML = "";
        const img = document.createElement("img");
        img.src = avatarItem?.image || "avatars/common_01.png";
        img.alt = avatarItem?.name || "Avatar";
        img.style.width = "100%";
        img.style.height = "100%";
        img.style.objectFit = "cover";
        img.style.borderRadius = "50%";
        img.onerror = function() {
            this.onerror = null;
            this.src = "avatars/common_01.png";
        };
        avatar.appendChild(img);
    }
    const headerAvatarImg = document.getElementById("headerAvatarImg");
    if (headerAvatarImg) {
        headerAvatarImg.src = avatarItem?.image || "avatars/common_01.png";
        headerAvatarImg.onerror = function() {
            this.onerror = null;
            this.src = "avatars/common_01.png";
        };
    }
    if (name) {
        name.style.background = "none";
        name.style.backgroundImage = "none";
        name.style.backgroundClip = "initial";
        name.style.webkitBackgroundClip = "initial";
        name.style.webkitTextFillColor = "initial";
        name.style.color = "#f2f5ff";
        if (colorItem && colorItem.value) {
            if (colorItem.value.startsWith("linear-gradient")) {
                name.style.backgroundImage = colorItem.value;
                name.style.backgroundClip = "text";
                name.style.webkitBackgroundClip = "text";
                name.style.webkitTextFillColor = "transparent";
                name.style.color = "transparent";
            } else {
                name.style.color = colorItem.value;
            }
        }
    }
    if (title) {
        title.textContent = titleItem?.value || "";
    }
}

function renderRanks() {
    const container = document.getElementById("rankList");
    if (!container) return;
    container.innerHTML = "";
    ranks.forEach(rank => {
        const unlocked = player.totalXP >= rank.xp;
        const current = getRank().name === rank.name;
        const item = document.createElement("div");
        item.className = "rank-item " + (current ? "current " : "") + (unlocked ? "unlocked" : "");
        const name = document.createElement("strong");
        name.textContent = rank.name;
        const requirement = document.createElement("small");
        requirement.textContent = rank.xp.toLocaleString("id-ID") + " XP";
        const status = document.createElement("span");
        status.textContent = current ? "CURRENT" : unlocked ? "✓" : "🔒";
        item.append(name, requirement, status);
        container.appendChild(item);
    });
}

function renderShop() {
    const elShopCoins = document.getElementById("shopCoins");
    if (elShopCoins) elShopCoins.textContent = player.coins.toLocaleString("id-ID");
    renderShopCategory("banner", "bannerShop");
    renderShopCategory("avatar", "avatarShop");
    renderShopCategory("color", "colorShop");
    renderShopCategory("frame", "frameShop");
    renderShopCategory("title", "titleShop");
}

function renderShopCategory(type, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = "";
    shopItems.filter(item => item.type === type && !item.hidden).forEach(item => {
        const owned = isOwned(item.id);
        const equipped = player.equipped[type] === item.id;
        const card = document.createElement("div");
        card.className = "shop-item rarity-" + item.rarity.toLowerCase();
        const preview = document.createElement("div");
        preview.className = "shop-preview";

        if (type === "banner") {
            const bannerBox = document.createElement("div");
            bannerBox.className = "banner-shop-preview " + item.bannerClass;
            const fx = document.createElement("div");
            fx.className = "banner-fx-layer";
            const badge = document.createElement("span");
            badge.className = "banner-preview-badge";
            badge.textContent = "PREVIEW";
            bannerBox.append(fx, badge);
            preview.appendChild(bannerBox);
        } else if (type === "avatar") {
            const avatar = document.createElement("div");
            avatar.className = "shop-avatar";
            const img = document.createElement("img");
            img.src = item.image;
            img.alt = item.name;
            img.style.width = "100%";
            img.style.height = "100%";
            img.style.objectFit = "cover";
            img.style.borderRadius = "50%";
            img.onerror = function() {
                this.onerror = null;
                this.src = "avatars/common_01.png";
            };
            avatar.appendChild(img);
            preview.appendChild(avatar);
        } else if (type === "color") {
            const sample = document.createElement("span");
            sample.textContent = "Aa";
            sample.className = "color-preview";
            if (item.value.startsWith("linear-gradient")) {
                sample.style.backgroundImage = item.value;
                sample.style.backgroundClip = "text";
                sample.style.webkitBackgroundClip = "text";
                sample.style.webkitTextFillColor = "transparent";
                sample.style.color = "transparent";
            } else {
                sample.style.color = item.value;
            }
            preview.appendChild(sample);
        } else if (type === "frame") {
            const avatar = document.createElement("div");
            avatar.className = "shop-avatar frame-" + item.frame;
            const img = document.createElement("img");
            img.src = "avatars/common_01.png";
            img.alt = "Frame preview";
            img.style.width = "100%";
            img.style.height = "100%";
            img.style.objectFit = "cover";
            img.style.borderRadius = "50%";
            avatar.appendChild(img);
            preview.appendChild(avatar);
        } else {
            const sample = document.createElement("span");
            sample.textContent = item.value || "—";
            sample.className = "title-preview";
            preview.appendChild(sample);
        }

        const rarity = document.createElement("span");
        rarity.className = "rarity-label rarity-text-" + item.rarity.toLowerCase();
        rarity.textContent = item.rarity.toUpperCase();
        const name = document.createElement("h3");
        name.textContent = item.name;
        const description = document.createElement("p");
        description.textContent = item.description || "";
        const price = document.createElement("div");
        price.className = "shop-price";
        price.textContent = item.price === 0 ? "FREE" : "🪙 " + item.price.toLocaleString("id-ID") + " Coins";
        const button = document.createElement("button");
        if (equipped) {
            button.textContent = "EQUIPPED";
            button.className = "owned";
            button.disabled = true;
        } else if (owned) {
            button.textContent = "EQUIP";
            button.className = "owned";
            button.onclick = () => equipItem(item.id);
        } else {
            button.textContent = "BUY";
            button.disabled = player.coins < item.price;
            button.onclick = () => buyItem(item.id);
        }
        card.append(preview, rarity, name, description, price, button);
        container.appendChild(card);
    });
}

function buyItem(id) {
    const item = getShopItem(id);
    if (!item || isOwned(id)) return;
    if (player.coins < item.price) {
        alert("Coins kamu belum cukup!");
        return;
    }
    const confirmBuy = confirm("Beli " + item.name + " (" + item.rarity + ")\nHarga: " + item.price.toLocaleString("id-ID") + " Coins?");
    if (!confirmBuy) return;
    player.coins -= item.price;
    player.ownedItems.push(id);
    saveData();
    equipItem(id);
    alert(item.name + " berhasil dibeli dan langsung dipakai!");
}

function equipItem(id) {
    const item = getShopItem(id);
    if (!item || !isOwned(id)) return;
    player.equipped[item.type] = id;
    saveData();
    updateProfile();
    updateHome();
    renderShop();
}

function renderAchievements() {
    const container = document.getElementById("achievementList");
    if (!container) return;
    container.innerHTML = "";
    achievements.forEach(achievement => {
        const unlocked = player.achievements.includes(achievement.id);
        const item = document.createElement("div");
        item.className = "achievement-item " + (unlocked ? "" : "locked");
        const icon = document.createElement("div");
        icon.className = "achievement-icon";
        icon.textContent = unlocked ? achievement.icon : "🔒";
        const details = document.createElement("div");
        const title = document.createElement("h3");
        title.textContent = achievement.name;
        const description = document.createElement("p");
        description.textContent = achievement.description;
        const status = document.createElement("p");
        status.textContent = unlocked ? "✓ UNLOCKED" : "NOT UNLOCKED";
        details.append(title, description, status);
        item.append(icon, details);
        container.appendChild(item);
    });
}

function renderHistory() {
    const container = document.getElementById("historyList");
    if (!container) return;
    container.innerHTML = "";
    if (player.history.length === 0) {
        const empty = document.createElement("p");
        empty.textContent = "Belum ada riwayat permainan.";
        empty.style.color = "#8996ad";
        container.appendChild(empty);
        return;
    }
    player.history.forEach((record, index) => {
        const item = document.createElement("div");
        item.className = "history-item";
        const details = document.createElement("div");
        const title = document.createElement("h3");
        const modeTag = record.mode ? " · " + record.mode : "";
        title.textContent = "Session #" + (player.history.length - index) + modeTag;
        const date = document.createElement("p");
        date.textContent = record.date;
        const xpVal = record.xp || 0;
        const coinVal = record.coins || 0;
        const xpText = (xpVal > 0 ? "+" : "") + xpVal + " XP";
        const coinText = (coinVal > 0 ? "+" : "") + coinVal + " Coins";
        const stats = document.createElement("p");
        stats.textContent = record.correct + " correct · " + record.wrong + " wrong · " + record.answered + " questions · " + xpText + " · " + coinText;
        details.append(title, date, stats);
        const score = document.createElement("strong");
        score.textContent = record.score.toLocaleString("id-ID");
        item.append(details, score);
        container.appendChild(item);
    });
}

function initializeGame() {
    updateHome();
    updateProfile();
    renderRanks();
    renderAchievements();
    renderHistory();
    console.log("MATH QUEST READY!");
}

window.startGame = startGame;
window.startMode = startMode;
window.playAgain = playAgain;
window.showPage = showPage;
window.checkAnswer = checkAnswer;
window.confirmExit = confirmExit;
window.saveName = saveName;
window.buyItem = buyItem;
window.equipItem = equipItem;

initializeGame();