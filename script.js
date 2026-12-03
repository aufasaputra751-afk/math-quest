// ========================================
// MATH QUEST - SHOP + COINS + STREAK BONUS
// ========================================

// 1. PLAYER DATA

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
    ownedItems: ["avatar_default", "color_default", "frame_default", "title_default"],
    equipped: {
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
            return { ...defaultData };
        }

        return {
            ...defaultData,
            ...saved,
            totalXP: Number(saved.totalXP ?? saved.xp ?? 0),
            coins: Number(saved.coins ?? 0),
            achievements: Array.isArray(saved.achievements) ? saved.achievements : [],
            history: Array.isArray(saved.history) ? saved.history : [],
            ownedItems: Array.isArray(saved.ownedItems)
                ? saved.ownedItems
                : [...defaultData.ownedItems],
            equipped: {
                ...defaultData.equipped,
                ...(saved.equipped || {})
            }
        };
    } catch (error) {
        return { ...defaultData };
    }
}

let player = loadData();

function saveData() {
    localStorage.setItem("mathQuestData", JSON.stringify(player));
}


// 2. SHOP ITEMS - EXPANDED COLLECTION

const shopItems = [
    // AVATARS
    {id:"avatar_default",type:"avatar",name:"Classic",look:"classic",price:0,rarity:"Common",description:"Tampilan awal Math Quest."},
    {id:"avatar_sentinel",type:"avatar",name:"Sentinel",look:"sentinel",price:350,rarity:"Common",description:"Lambang penjaga."},
    {id:"avatar_ember",type:"avatar",name:"Ember",look:"ember",price:450,rarity:"Common",description:"Energi yang membara."},
    {id:"avatar_tide",type:"avatar",name:"Tide",look:"tide",price:700,rarity:"Rare",description:"Ketenangan samudra."},
    {id:"avatar_frost",type:"avatar",name:"Frost",look:"frost",price:850,rarity:"Rare",description:"Kristal es yang tajam."},
    {id:"avatar_neon",type:"avatar",name:"Neon Core",look:"neon",price:950,rarity:"Rare",description:"Inti energi futuristik."},
    {id:"avatar_emerald",type:"avatar",name:"Emerald",look:"emerald",price:1400,rarity:"Epic",description:"Permata hijau yang elegan."},
    {id:"avatar_celestial",type:"avatar",name:"Celestial",look:"celestial",price:1700,rarity:"Epic",description:"Keindahan langit malam."},
    {id:"avatar_royal",type:"avatar",name:"Royal Crest",look:"royal",price:1900,rarity:"Epic",description:"Lambang kerajaan."},
    {id:"avatar_phantom",type:"avatar",name:"Phantom",look:"phantom",price:2800,rarity:"Legendary",description:"Misterius dan berkelas."},
    {id:"avatar_platinum",type:"avatar",name:"Platinum Crown",look:"platinum",price:3500,rarity:"Legendary",description:"Mahkota platinum."},
    {id:"avatar_sovereign",type:"avatar",name:"Void Sovereign",look:"sovereign",price:5500,rarity:"Mythic",description:"Penguasa dimensi kehampaan."},

    // USERNAME COLORS
    {id:"color_default",type:"color",name:"Default White",value:"#f2f5ff",price:0,rarity:"Common",description:"Warna standar."},
    {id:"color_blue",type:"color",name:"Ocean Blue",value:"#62a8ff",price:300,rarity:"Common",description:"Biru samudra."},
    {id:"color_red",type:"color",name:"Ruby Red",value:"#ff7189",price:350,rarity:"Common",description:"Merah ruby."},
    {id:"color_green",type:"color",name:"Emerald",value:"#55e0a7",price:550,rarity:"Rare",description:"Hijau zamrud."},
    {id:"color_purple",type:"color",name:"Royal Purple",value:"#bb91ff",price:650,rarity:"Rare",description:"Ungu kerajaan."},
    {id:"color_cyan",type:"color",name:"Arctic Cyan",value:"#61efff",price:750,rarity:"Rare",description:"Biru es bercahaya."},
    {id:"color_gold",type:"color",name:"Luxury Gold",value:"#ffd477",price:1100,rarity:"Epic",description:"Emas mewah."},
    {id:"color_sunset",type:"color",name:"Sunset",value:"linear-gradient(90deg,#ff8a65,#ff4f91)",price:1400,rarity:"Epic",description:"Gradasi senja."},
    {id:"color_aurora",type:"color",name:"Aurora",value:"linear-gradient(90deg,#5fffd0,#6b9dff,#bd79ff)",price:1900,rarity:"Epic",description:"Gradasi cahaya aurora."},
    {id:"color_divine",type:"color",name:"Divine Light",value:"linear-gradient(90deg,#fff1a8,#ffbd55,#fff1d0)",price:2900,rarity:"Legendary",description:"Kilau cahaya keemasan."},
    {id:"color_cosmic",type:"color",name:"Cosmic",value:"linear-gradient(90deg,#8c72ff,#f17bff,#63dfff)",price:3600,rarity:"Legendary",description:"Warna kosmik."},
    {id:"color_abyss",type:"color",name:"Abyss",value:"linear-gradient(90deg,#65eaff,#7770ff,#d17cff)",price:5200,rarity:"Mythic",description:"Gradasi energi dimensi lain."},

    // FRAMES
    {id:"frame_default",type:"frame",name:"No Frame",frame:"none",price:0,rarity:"Common",description:"Tanpa bingkai."},
    {id:"frame_iron",type:"frame",name:"Iron Frame",frame:"iron",price:350,rarity:"Common",description:"Bingkai besi sederhana."},
    {id:"frame_bronze",type:"frame",name:"Bronze Frame",frame:"bronze",price:500,rarity:"Common",description:"Bingkai perunggu."},
    {id:"frame_silver",type:"frame",name:"Silver Frame",frame:"silver",price:800,rarity:"Rare",description:"Bingkai perak."},
    {id:"frame_frost",type:"frame",name:"Frost Frame",frame:"frost",price:950,rarity:"Rare",description:"Bingkai kristal es."},
    {id:"frame_emerald",type:"frame",name:"Emerald Frame",frame:"emerald",price:1300,rarity:"Epic",description:"Bingkai zamrud."},
    {id:"frame_royal",type:"frame",name:"Royal Gold",frame:"royal",price:1800,rarity:"Epic",description:"Bingkai kerajaan."},
    {id:"frame_celestial",type:"frame",name:"Celestial Halo",frame:"celestial",price:2800,rarity:"Legendary",description:"Lingkaran cahaya langit."},
    {id:"frame_platinum",type:"frame",name:"Platinum Frame",frame:"platinum",price:3600,rarity:"Legendary",description:"Bingkai platinum."},
    {id:"frame_void",type:"frame",name:"Void Sovereign",frame:"void",price:5800,rarity:"Mythic",description:"Bingkai energi kehampaan."},

    // PROFILE TITLES
    {id:"title_default",type:"title",name:"No Title",value:"",price:0,rarity:"Common",description:"Tanpa gelar."},
    {id:"title_genius",type:"title",name:"Math Genius",value:"MATH GENIUS",price:450,rarity:"Common",description:"Untuk pemikir hebat."},
    {id:"title_streak",type:"title",name:"Streak Master",value:"STREAK MASTER",price:700,rarity:"Rare",description:"Ahli streak."},
    {id:"title_calculator",type:"title",name:"The Calculator",value:"THE CALCULATOR",price:950,rarity:"Rare",description:"Cepat dan teliti."},
    {id:"title_strategist",type:"title",name:"The Strategist",value:"THE STRATEGIST",price:1300,rarity:"Epic",description:"Pemikir penuh strategi."},
    {id:"title_champion",type:"title",name:"Quest Champion",value:"QUEST CHAMPION",price:1700,rarity:"Epic",description:"Sang juara tantangan."},
    {id:"title_legend",type:"title",name:"Math Legend",value:"MATH LEGEND",price:2800,rarity:"Legendary",description:"Legenda Math Quest."},
    {id:"title_eternal",type:"title",name:"Eternal Mind",value:"ETERNAL MIND",price:3800,rarity:"Legendary",description:"Pikiran tanpa batas."},
    {id:"title_sovereign",type:"title",name:"Void Sovereign",value:"VOID SOVEREIGN",price:6000,rarity:"Mythic",description:"Gelar paling langka."}
];

function getShopItem(id) {
    return shopItems.find(item => item.id === id);
}

function isOwned(id) {
    return player.ownedItems.includes(id);
}

    

// 3. RANK SYSTEM

const ranks = [
    { name:"Bronze III", xp:0 },
    { name:"Bronze II", xp:3000 },
    { name:"Bronze I", xp:5500 },
    { name:"Silver IV", xp:6300 },
    { name:"Silver III", xp:7000 },
    { name:"Silver II", xp:8000 },
    { name:"Silver I", xp:8600 },
    { name:"Gold IV", xp:9000 },
    { name:"Gold III", xp:9300 },
    { name:"Gold II", xp:9600 },
    { name:"Gold I", xp:10000 },
    { name:"Platinum V", xp:26000 }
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


// 4. ACHIEVEMENTS

const achievements = [
    {
        id:"first", icon:"🎯", name:"First Step",
        description:"Jawab soal pertama dengan benar.",
        condition:() => player.totalCorrect >= 1
    },
    {
        id:"streak", icon:"🔥", name:"Unstoppable",
        description:"Dapatkan 10 jawaban benar beruntun.",
        condition:() => game.bestStreak >= 10
    },
    {
        id:"hundred", icon:"💯", name:"Century",
        description:"Kumpulkan 100 jawaban benar.",
        condition:() => player.totalCorrect >= 100
    },
    {
        id:"speed", icon:"⚡", name:"Speedster",
        description:"Jawab soal benar dalam kurang dari 5 detik.",
        condition:() => game.fastAnswer
    },
    {
        id:"master", icon:"👑", name:"Math Master",
        description:"Capai 10.000 XP.",
        condition:() => player.totalXP >= 10000
    },
    {
        id:"platinum", icon:"💎", name:"Platinum",
        description:"Capai rank Platinum V.",
        condition:() => player.totalXP >= 26000
    }
];


// 5. GAME VARIABLES

const MAX_TIME = 20;
let game = {};

function resetGame() {
    clearInterval(game.timer);

    game = {
        active:false,
        score:0,
        correct:0,
        wrong:0,
        answered:0,
        streak:0,
        bestStreak:0,
        level:1,
        timeLeft:MAX_TIME,
        question:null,
        timer:null,
        locked:false,
        fastAnswer:false,
        xpEarned:0,
        coinsEarned:0,
        questionStart:0
    };
}

resetGame();


// 6. PAGE NAVIGATION

function showPage(pageId) {
    if (game.active && pageId !== "gamePage") {
        game.active = false;
        clearInterval(game.timer);
    }

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const target = document.getElementById(pageId);
    if (!target) return;

    target.classList.add("active");

    if (pageId === "homePage") updateHome();
    if (pageId === "profilePage") updateProfile();
    if (pageId === "shopPage") renderShop();
    if (pageId === "achievementPage") renderAchievements();
    if (pageId === "historyPage") renderHistory();
}


// 7. UPDATE HOME

function updateHome() {
    const rank = getRank();
    const next = getNextRank();

    document.getElementById("homeXP").textContent =
        player.totalXP.toLocaleString("id-ID");

    document.getElementById("homeBest").textContent =
        player.bestScore.toLocaleString("id-ID");

    document.getElementById("homeLevel").textContent =
        Math.max(1, Math.floor(player.totalAnswered / 10) + 1);

    document.getElementById("headerXP").textContent =
        player.totalXP.toLocaleString("id-ID") + " XP";

    document.getElementById("headerCoins").textContent =
        player.coins.toLocaleString("id-ID");

    document.getElementById("rankBadge").textContent =
        rank.name.toUpperCase();

    document.getElementById("homeRank").textContent =
        rank.name.toUpperCase();

    if (next) {
        const progress = ((player.totalXP - rank.xp) / (next.xp - rank.xp)) * 100;
        document.getElementById("homeRankBar").style.width = progress + "%";
        document.getElementById("homeNextRank").textContent =
            "Next rank: " + next.name + " (" + next.xp.toLocaleString("id-ID") + " XP)";
    } else {
        document.getElementById("homeRankBar").style.width = "100%";
        document.getElementById("homeNextRank").textContent = "MAXIMUM RANK REACHED!";
    }
}


// 8. START GAME

function startGame() {
    resetGame();
    game.active = true;
    showPage("gamePage");
    updateGameStats();
    generateQuestion();
}


// 9. RANDOM NUMBER

function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


// 10. GENERATE QUESTION

function generateQuestion() {
    if (!game.active) return;

    clearInterval(game.timer);
    game.locked = false;
    game.timeLeft = MAX_TIME;
    game.level = Math.floor(game.answered / 10) + 1;

    const maxNumber = Math.min(10 + game.level * 5, 1000);
    const operation = ["+", "-", "×", "÷"][randomNumber(0, 3)];

    let a, b, answer;

    if (operation === "+") {
        a = randomNumber(1, maxNumber);
        b = randomNumber(1, maxNumber);
        answer = a + b;
    } else if (operation === "-") {
        a = randomNumber(1, maxNumber);
        b = randomNumber(1, maxNumber);
        if (a < b) [a, b] = [b, a];
        answer = a - b;
    } else if (operation === "×") {
        const limit = Math.min(5 + game.level * 2, 100);
        a = randomNumber(1, limit);
        b = randomNumber(1, limit);
        answer = a * b;
    } else {
        b = randomNumber(1, Math.min(5 + game.level * 2, 100));
        answer = randomNumber(1, maxNumber);
        a = b * answer;
    }

    game.question = { a, b, operation, answer };

    const names = {
        "+":"ADDITION",
        "-":"SUBTRACTION",
        "×":"MULTIPLICATION",
        "÷":"DIVISION"
    };

    document.getElementById("operationLabel").textContent = names[operation];
    document.getElementById("questionText").textContent = `${a} ${operation} ${b} = ?`;

    const feedback = document.getElementById("feedback");
    feedback.textContent = "";
    feedback.className = "";

    let options = [answer];

    while (options.length < 4) {
        const offset = randomNumber(1, Math.max(10, Math.ceil(answer * 0.3)));
        const fake = answer + (Math.random() < 0.5 ? offset : -offset);

        if (fake >= 0 && !options.includes(fake)) options.push(fake);
    }

    for (let i = options.length - 1; i > 0; i--) {
        const j = randomNumber(0, i);
        [options[i], options[j]] = [options[j], options[i]];
    }

    options.forEach((value, index) => {
        const btn = document.getElementById("answer" + index);
        btn.textContent = value;
        btn.disabled = false;
        btn.className = "answer-btn";
    });

    document.getElementById("gameLevel").textContent = "LEVEL " + game.level;
    document.getElementById("questionNumber").textContent = "QUESTION " + (game.answered + 1);

    game.questionStart = Date.now();
    updateGameStats();
    startTimer();
}


// 11. TIMER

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
    document.getElementById("timerText").textContent = game.timeLeft + "s";
    document.getElementById("timerBar").style.width =
        (game.timeLeft / MAX_TIME * 100) + "%";
}


// 12. TIME OUT

function timeOutQuestion() {
    if (!game.active || game.locked) return;

    game.locked = true;
    clearInterval(game.timer);
    game.wrong++;
    game.answered++;
    game.streak = 0;

    const feedback = document.getElementById("feedback");
    feedback.textContent = "TIME'S UP! Answer: " + game.question.answer;
    feedback.className = "feedback-bad";

    document.querySelectorAll(".answer-btn").forEach(btn => {
        btn.disabled = true;
        if (Number(btn.textContent) === game.question.answer) {
            btn.classList.add("correct");
        }
    });

    player.totalAnswered++;
    saveData();
    updateGameStats();
    updateHome();

    setTimeout(nextQuestion, 1100);
}


// 13. CHECK ANSWER

function checkAnswer(index) {
    if (!game.active || game.locked) return;

    game.locked = true;
    clearInterval(game.timer);

    const btn = document.getElementById("answer" + index);
    const selected = Number(btn.textContent);
    const answer = game.question.answer;
    const responseTime = (Date.now() - game.questionStart) / 1000;

    document.querySelectorAll(".answer-btn").forEach(button => {
        button.disabled = true;
    });

    game.answered++;
    player.totalAnswered++;

    const feedback = document.getElementById("feedback");

    if (selected === answer) {
        game.correct++;
        game.streak++;

        game.bestStreak = Math.max(game.bestStreak, game.streak);

        const earnedXP = 10 + game.level * 2;
        const earnedCoins = 10;

        game.score += 100 * game.level;
        game.xpEarned += earnedXP;
        game.coinsEarned += earnedCoins;

        player.totalXP += earnedXP;
        player.coins += earnedCoins;
        player.totalCorrect++;

        let rewardMessage = "";

        // BONUS SETIAP STREAK KELIPATAN 10
        if (game.streak % 10 === 0) {
            const bonusXP = 350;
            const bonusCoins = 50;

            player.totalXP += bonusXP;
            player.coins += bonusCoins;

            game.xpEarned += bonusXP;
            game.coinsEarned += bonusCoins;

            rewardMessage =
                " 🔥 STREAK " + game.streak +
                "! BONUS +" + bonusXP + " XP & +" +
                bonusCoins + " COINS!";
        }

        if (responseTime < 5) game.fastAnswer = true;

        btn.classList.add("correct");

        feedback.textContent =
            "CORRECT! +" + earnedXP + " XP, +" +
            earnedCoins + " Coins." + rewardMessage;

        feedback.className = "feedback-good";

    } else {
        game.wrong++;
        game.streak = 0;

        btn.classList.add("wrong");

        document.querySelectorAll(".answer-btn").forEach(button => {
            if (Number(button.textContent) === answer) {
                button.classList.add("correct");
            }
        });

        feedback.textContent = "INCORRECT! Answer: " + answer;
        feedback.className = "feedback-bad";
    }

    checkAchievements();
    saveData();

    updateGameStats();
    updateLiveRank();
    updateProfile();
    updateHome();

    setTimeout(nextQuestion, 1500);
}


// 14. NEXT QUESTION

function nextQuestion() {
    if (!game.active) return;
    generateQuestion();
}


// 15. UPDATE GAME STATS

function updateGameStats() {
    document.getElementById("gameScore").textContent =
        game.score.toLocaleString("id-ID");

    document.getElementById("streak").textContent = game.streak;
    document.getElementById("correctCount").textContent = game.correct;
    document.getElementById("totalQuestions").textContent = game.answered;
}


// 16. LIVE RANK

function updateLiveRank() {
    document.getElementById("liveRank").textContent = getRank().name.toUpperCase();
    updateHome();
}


// 17. ACHIEVEMENTS

function checkAchievements() {
    achievements.forEach(achievement => {
        const unlocked = player.achievements.includes(achievement.id);

        if (!unlocked && achievement.condition()) {
            player.achievements.push(achievement.id);
            alert("🏆 ACHIEVEMENT UNLOCKED!\n\n" + achievement.name);
        }
    });
}


// 18. FINISH GAME

function confirmExit() {
    if (!game.active) return;

    const leave = confirm("Stop permainan sekarang?\n\nHasil permainan akan disimpan.");

    if (leave) finishGame();
}

function finishGame() {
    if (!game.active) return;

    game.active = false;
    clearInterval(game.timer);

    document.querySelectorAll(".answer-btn").forEach(btn => {
        btn.disabled = true;
    });

    if (game.answered > 0) {
        player.gamesPlayed++;

        player.bestScore = Math.max(player.bestScore, game.score);

        player.history.unshift({
            score:game.score,
            correct:game.correct,
            wrong:game.wrong,
            answered:game.answered,
            xp:game.xpEarned,
            coins:game.coinsEarned,
            totalXP:player.totalXP,
            level:game.level,
            date:new Date().toLocaleString("id-ID")
        });

        player.history = player.history.slice(0, 20);
    }

    checkAchievements();
    saveData();

    const perfect = game.answered > 0 && game.correct === game.answered;

    document.getElementById("resultIcon").textContent = perfect ? "🏆" : "🎯";
    document.getElementById("resultEyebrow").textContent = "SESSION COMPLETED";
    document.getElementById("resultTitle").textContent =
        perfect ? "Perfect Session!" : "Quest Completed!";

    document.getElementById("resultMessage").textContent =
        game.answered === 0
        ? "You stopped before answering any questions."
        : "Your session has been saved successfully!";

    document.getElementById("finalScore").textContent =
        game.score.toLocaleString("id-ID");

    document.getElementById("resultCorrect").textContent = game.correct;
    document.getElementById("resultWrong").textContent = game.wrong;
    document.getElementById("resultXP").textContent = "+" + game.xpEarned;
    document.getElementById("resultCoins").textContent = game.coinsEarned;

    document.getElementById("resultRank").textContent =
        "CURRENT RANK: " + getRank().name.toUpperCase() +
        " | TOTAL XP: " + player.totalXP.toLocaleString("id-ID");

    showPage("resultPage");
}


// 19. PROFILE

function saveName() {
    const input = document.getElementById("nameInput");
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

    document.getElementById("profileName").textContent = player.name;
    document.getElementById("profileRank").textContent = rank.name.toUpperCase();
    document.getElementById("nameInput").value = player.name;

    document.getElementById("profileGames").textContent = player.gamesPlayed;
    document.getElementById("profileCorrect").textContent = player.totalCorrect;
    document.getElementById("profileBest").textContent = player.bestScore;
    document.getElementById("profileCoins").textContent = player.coins.toLocaleString("id-ID");

    applyProfileAppearance();

    if (next) {
        const progress = ((player.totalXP - rank.xp) / (next.xp - rank.xp)) * 100;

        document.getElementById("xpBar").style.width = progress + "%";
        document.getElementById("xpProgressText").textContent =
            player.totalXP.toLocaleString("id-ID") +
            " / " + next.xp.toLocaleString("id-ID") + " XP";

        document.getElementById("nextRank").textContent = "Next rank: " + next.name;
    } else {
        document.getElementById("xpBar").style.width = "100%";
        document.getElementById("xpProgressText").textContent =
            player.totalXP.toLocaleString("id-ID") + " XP";
        document.getElementById("nextRank").textContent = "MAXIMUM RANK REACHED!";
    }

    renderRanks();
}


// 20. APPLY PROFILE APPEARANCE

function applyProfileAppearance() {
    const avatarItem = getShopItem(player.equipped.avatar);
    const colorItem = getShopItem(player.equipped.color);
    const frameItem = getShopItem(player.equipped.frame);
    const titleItem = getShopItem(player.equipped.title);

    const avatar = document.getElementById("profileAvatar");
    const name = document.getElementById("profileName");
    const title = document.getElementById("profileTitle");

    const look = avatarItem?.look || "classic";
    const frame = frameItem?.frame || "none";

    avatar.className = "avatar look-" + look + " frame-" + frame;
    avatar.innerHTML = '<span class="avatar-mark"></span>';

    if (colorItem?.value?.startsWith("linear-gradient")) {
        name.style.backgroundImage = colorItem.value;
        name.style.backgroundClip = "text";
        name.style.webkitBackgroundClip = "text";
        name.style.webkitTextFillColor = "transparent";
        name.style.color = "transparent";
    } else {
        name.style.backgroundImage = "none";
        name.style.webkitTextFillColor = "initial";
        name.style.color = colorItem?.value || "#f2f5ff";
    }

    title.textContent = titleItem?.value || "";
}

// 21. RANK LIST

function renderRanks() {
    const container = document.getElementById("rankList");
    container.innerHTML = "";

    ranks.forEach(rank => {
        const unlocked = player.totalXP >= rank.xp;
        const current = getRank().name === rank.name;

        const item = document.createElement("div");
        item.className = "rank-item " +
            (current ? "current " : "") +
            (unlocked ? "unlocked" : "");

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


// 22. SHOP

function renderShop() {
    document.getElementById("shopCoins").textContent =
        player.coins.toLocaleString("id-ID");

    renderShopCategory("avatar", "avatarShop");
    renderShopCategory("color", "colorShop");
    renderShopCategory("frame", "frameShop");
    renderShopCategory("title", "titleShop");
}

function renderShopCategory(type, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = "";

    shopItems.filter(item => item.type === type).forEach(item => {
        const owned = isOwned(item.id);
        const equipped = player.equipped[type] === item.id;

        const card = document.createElement("div");
        card.className = "shop-item rarity-" + item.rarity.toLowerCase();

        const preview = document.createElement("div");
        preview.className = "shop-preview";

        if (type === "avatar") {
            const avatar = document.createElement("div");
            avatar.className = "shop-avatar look-" + item.look;
            avatar.innerHTML = '<span class="avatar-mark"></span>';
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
            } else {
                sample.style.color = item.value;
            }

            preview.appendChild(sample);

        } else if (type === "frame") {
            const avatar = document.createElement("div");
            avatar.className = "shop-avatar look-classic frame-" + item.frame;
            avatar.innerHTML = '<span class="avatar-mark"></span>';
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
        description.textContent = item.description;

        const price = document.createElement("div");
        price.className = "shop-price";
        price.textContent = item.price === 0
            ? "FREE"
            : "🪙 " + item.price.toLocaleString("id-ID") + " Coins";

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

    const confirmBuy = confirm(
        "Beli " + item.name + " (" + item.rarity + ")\n" +
        "Harga: " + item.price.toLocaleString("id-ID") + " Coins?"
    );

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

// 23. ACHIEVEMENT PAGE

function renderAchievements() {
    const container = document.getElementById("achievementList");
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


// 24. HISTORY PAGE

function renderHistory() {
    const container = document.getElementById("historyList");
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
        title.textContent = "Session #" + (player.history.length - index);

        const date = document.createElement("p");
        date.textContent = record.date;

        const stats = document.createElement("p");
        stats.textContent =
            record.correct + " correct · " +
            record.wrong + " wrong · " +
            record.answered + " questions · +" +
            record.xp + " XP · +" +
            (record.coins || 0) + " Coins";

        details.append(title, date, stats);

        const score = document.createElement("strong");
        score.textContent = record.score.toLocaleString("id-ID");

        item.append(details, score);
        container.appendChild(item);
    });
}


// 25. INITIALIZE

function initializeGame() {
    updateHome();
    updateProfile();
    renderAchievements();
    renderHistory();
    console.log("MATH QUEST SHOP READY!");
}


// 26. GLOBAL FUNCTIONS

window.startGame = startGame;
window.showPage = showPage;
window.checkAnswer = checkAnswer;
window.confirmExit = confirmExit;
window.saveName = saveName;
window.buyItem = buyItem;
window.equipItem = equipItem;


// START APPLICATION

initializeGame();

/* =====================================
   MATH QUEST - THEME COLLECTION SYSTEM
===================================== */

// 1. DATA TEMA

const themeItems = [
    {
        id: "obsidian",
        name: "Obsidian Gold",
        description: "Hitam elegan dengan aksen emas mewah.",
        price: 0,
        className: "obsidian"
    },
    {
        id: "burgundy",
        name: "Burgundy Luxe",
        description: "Burgundy klasik dengan sentuhan champagne gold.",
        price: 3200,
        className: "burgundy"
    }
];

// Pastikan data tema pemain tersedia.
// Data pemain lama tetap dipertahankan.
if (!Array.isArray(player.ownedThemes)) {
    player.ownedThemes = ["obsidian"];
}

if (!player.ownedThemes.includes("obsidian")) {
    player.ownedThemes.push("obsidian");
}

if (!player.activeTheme) {
    player.activeTheme = "obsidian";
}

// 2. TERAPKAN TEMA

function applyActiveTheme() {
    const validTheme = themeItems.some(
        theme => theme.id === player.activeTheme
    );

    if (!validTheme) {
        player.activeTheme = "obsidian";
    }

    document.body.dataset.theme = player.activeTheme;
    saveData();
}

// 3. BUAT HALAMAN THEME COLLECTION

function createThemePage() {
    if (document.getElementById("themePage")) return;

    const app = document.querySelector(".app");
    if (!app) return;

    const page = document.createElement("section");
    page.id = "themePage";
    page.className = "page";

    page.innerHTML = `
        <button class="theme-back-btn"
            onclick="showPage('homePage')">
            ← BACK
        </button>

        <div class="page-header">
            <h2>Theme Collection</h2>
            <p class="theme-intro">
                Pilih tampilan yang mencerminkan gaya Math Quest-mu.
                Tema yang sudah dibeli bisa digunakan kapan saja.
            </p>
        </div>

        <div id="themeBalance"
            class="theme-intro">
        </div>

        <div id="themeList"></div>
    `;

    app.appendChild(page);
}

// 4. TOMBOL MENU TEMA DI HALAMAN HOME

function createThemeMenuButton() {
    if (document.getElementById("openThemeButton")) return;

    const home = document.getElementById("homePage");
    if (!home) return;

    const button = document.createElement("button");
    button.id = "openThemeButton";
    button.className = "theme-menu-button";

    button.innerHTML = `
        <span>🎨</span>
        <span>
            THEME COLLECTION
            <small style="display:block;color:var(--muted);font-weight:500;margin-top:4px">
                Ubah tampilan Math Quest
            </small>
        </span>
    `;

    button.onclick = () => window.showPage("themePage");

    const menu = home.querySelector(".menu-grid");

    if (menu) {
        menu.appendChild(button);
    } else {
        home.appendChild(button);
    }
}

// 5. TAMPILKAN DAFTAR TEMA

function renderThemeCollection() {
    const container = document.getElementById("themeList");
    const balance = document.getElementById("themeBalance");

    if (!container || !balance) return;

    balance.textContent =
        "🪙 Coins kamu: " +
        player.coins.toLocaleString("id-ID");

    container.innerHTML = "";

    themeItems.forEach(theme => {
        const owned = player.ownedThemes.includes(theme.id);
        const equipped = player.activeTheme === theme.id;

        const card = document.createElement("div");
        card.className = "theme-card";

        const preview = document.createElement("div");
        preview.className =
            "theme-preview " + theme.className;

        preview.innerHTML = `
            <div class="theme-preview-top">
                <span class="theme-preview-logo">MATH QUEST</span>
                <div class="theme-preview-dots">
                    <span></span><span></span><span></span>
                </div>
            </div>
            <div class="theme-preview-bar"></div>
        `;

        const name = document.createElement("h3");
        name.textContent = theme.name;

        const description = document.createElement("p");
        description.textContent = theme.description;

        const price = document.createElement("div");
        price.className = "theme-price";
        price.textContent = theme.price === 0
            ? "FREE"
            : "🪙 " + theme.price.toLocaleString("id-ID") + " Coins";

        const button = document.createElement("button");

        if (equipped) {
            button.textContent = "✓ CURRENT THEME";
            button.disabled = true;
        } else if (owned) {
            button.textContent = "EQUIP THEME";
            button.onclick = () => equipTheme(theme.id);
        } else {
            button.textContent = "BUY THEME";
            button.disabled = player.coins < theme.price;
            button.onclick = () => buyTheme(theme.id);
        }

        card.append(
            preview,
            name,
            description,
            price,
            button
        );

        container.appendChild(card);
    });
}

// 6. BELI TEMA

function buyTheme(id) {
    const theme = themeItems.find(item => item.id === id);

    if (!theme || player.ownedThemes.includes(id)) return;

    if (player.coins < theme.price) {
        alert("Coins kamu belum cukup!");
        return;
    }

    const confirmed = confirm(
        "Beli tema " + theme.name +
        " seharga " +
        theme.price.toLocaleString("id-ID") +
        " Coins?"
    );

    if (!confirmed) return;

    player.coins -= theme.price;
    player.ownedThemes.push(id);

    saveData();

    equipTheme(id);

    alert("Tema " + theme.name + " berhasil dibeli!");
}

// 7. GANTI TEMA

function equipTheme(id) {
    if (!player.ownedThemes.includes(id)) return;

    const theme = themeItems.find(item => item.id === id);
    if (!theme) return;

    player.activeTheme = id;

    applyActiveTheme();
    updateHome();
    updateProfile();
    renderThemeCollection();
}

// 8. HUBUNGKAN DENGAN NAVIGASI LAMA

const originalShowPage = window.showPage;

window.showPage = function(pageId) {
    originalShowPage(pageId);

    if (pageId === "themePage") {
        renderThemeCollection();
    }
};

// 9. JALANKAN FITUR TEMA

createThemePage();
createThemeMenuButton();
applyActiveTheme();

console.log("THEME COLLECTION READY!");
