/**
 * Main Controller for Alien Rescue Game
 */

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Set canvas resolution
canvas.width = 800;
canvas.height = 600;

// Game State
const GameState = {
    PROLOGUE: 'PROLOGUE',
    LEVEL1: 'LEVEL1',
    LEVEL1_TRANSITION: 'LEVEL1_TRANSITION',
    LEVEL2: 'LEVEL2',
    SATURN_TRANSITION: 'SATURN_TRANSITION',
    LEVEL3: 'LEVEL3',
    FINALE: 'FINALE'
};

let currentState = GameState.PROLOGUE;

// Assets
const assets = {
    pupu: new Image(),
    ronu: new Image(),
    paputi: new Image(),
    rocket: new Image(),
    saturn: new Image(),
    monster: new Image()
};

const assetUrls = {
    pupu: 'https://img.icons8.com/fluency/96/girl.png',
    ronu: 'https://img.icons8.com/fluency/96/boy.png',
    paputi: 'https://img.icons8.com/fluency/96/dog.png',
    rocket: 'https://img.icons8.com/fluency/96/rocket.png',
    saturn: 'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?auto=format&fit=crop&w=1000&q=80',
    monster: 'https://img.icons8.com/color/96/monster-face.png'
};

let assetsLoaded = 0;
const totalAssets = Object.keys(assetUrls).length;

function loadAssets() {
    for (let key in assetUrls) {
        assets[key].src = assetUrls[key];
        assets[key].onload = () => {
            assetsLoaded++;
            if (assetsLoaded === totalAssets) {
                console.log('All assets loaded');
            }
        };
    }
}

// UI Elements
const screens = {
    prologue: document.getElementById('prologue-screen'),
    level1Transition: document.getElementById('level1-transition'),
    saturnArrival: document.getElementById('saturn-arrival'),
    finale: document.getElementById('finale-screen')
};

const hud = document.getElementById('hud');
const scoreDisplay = document.getElementById('score-display');
const currentLevelDisplay = document.getElementById('current-level-display');
const scoreInfo = document.getElementById('score-info');
const bossHealthContainer = document.getElementById('boss-health-container');
const bossHealthFill = document.getElementById('boss-health-fill');
const controls = document.getElementById('controls');

// Buttons
document.getElementById('start-button').addEventListener('click', () => switchState(GameState.LEVEL1));
document.getElementById('to-level2-button').addEventListener('click', () => switchState(GameState.LEVEL2));
document.getElementById('to-level3-button').addEventListener('click', () => switchState(GameState.LEVEL3));
document.getElementById('restart-button').addEventListener('click', () => location.reload());

function hideAllScreens() {
    for (let key in screens) {
        screens[key].classList.add('hidden');
    }
}

function switchState(newState) {
    currentState = newState;
    hideAllScreens();

    // Reset HUD
    hud.classList.add('hidden');
    scoreInfo.classList.add('hidden');
    bossHealthContainer.classList.add('hidden');
    controls.classList.add('hidden');

    switch (currentState) {
        case GameState.PROLOGUE:
            screens.prologue.classList.remove('hidden');
            break;
        case GameState.LEVEL1:
            hud.classList.remove('hidden');
            currentLevelDisplay.innerText = '1';
            controls.classList.remove('hidden');
            initLevel1();
            break;
        case GameState.LEVEL1_TRANSITION:
            screens.level1Transition.classList.remove('hidden');
            break;
        case GameState.LEVEL2:
            hud.classList.remove('hidden');
            scoreInfo.classList.remove('hidden');
            currentLevelDisplay.innerText = '2';
            controls.classList.remove('hidden');
            initLevel2();
            break;
        case GameState.SATURN_TRANSITION:
            screens.saturnArrival.classList.remove('hidden');
            screens.saturnArrival.classList.add('animate-saturn');
            break;
        case GameState.LEVEL3:
            hud.classList.remove('hidden');
            bossHealthContainer.classList.remove('hidden');
            currentLevelDisplay.innerText = '3';
            controls.classList.remove('hidden');
            initLevel3();
            break;
        case GameState.FINALE:
            screens.finale.classList.remove('hidden');
            break;
    }
}

// Input Handling
const keys = {};
window.addEventListener('keydown', e => keys[e.code] = true);
window.addEventListener('keyup', e => keys[e.code] = false);

// Mobile/Button Controls
const setupMobileButton = (id, keyCode) => {
    const btn = document.getElementById(id);
    btn.addEventListener('mousedown', () => keys[keyCode] = true);
    btn.addEventListener('mouseup', () => keys[keyCode] = false);
    btn.addEventListener('touchstart', (e) => { e.preventDefault(); keys[keyCode] = true; });
    btn.addEventListener('touchend', (e) => { e.preventDefault(); keys[keyCode] = false; });
};

setupMobileButton('up-btn', 'ArrowUp');
setupMobileButton('down-btn', 'ArrowDown');
setupMobileButton('left-btn', 'ArrowLeft');
setupMobileButton('right-btn', 'ArrowRight');
setupMobileButton('action-btn', 'Space');

// Main Game Loop
function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    switch (currentState) {
        case GameState.LEVEL1:
            updateLevel1(keys);
            drawLevel1(ctx, assets);
            break;
        case GameState.LEVEL2:
            updateLevel2(keys);
            drawLevel2(ctx, assets);
            break;
        case GameState.LEVEL3:
            updateLevel3(keys);
            drawLevel3(ctx, assets);
            break;
    }

    requestAnimationFrame(gameLoop);
}

// Initialize
loadAssets();
switchState(GameState.PROLOGUE);
gameLoop();
