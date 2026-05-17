/**
 * Level 1: Maze
 */

let player = { x: 1, y: 1, size: 30 };
let paputiPos = { x: 18, y: 13, found: false };
let rocketPos = { x: 18, y: 1 };
const tileSize = 40;

const maze = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1],
    [1,0,1,0,1,0,1,1,1,1,0,1,0,1,1,1,1,1,0,1],
    [1,0,1,0,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,1],
    [1,0,1,1,1,1,1,1,0,1,1,1,1,1,0,1,1,1,1,1],
    [1,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1],
    [1,1,1,1,1,1,0,1,1,1,1,1,0,1,1,1,1,1,0,1],
    [1,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1,0,1],
    [1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,1,0,1,0,1],
    [1,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,1],
    [1,1,0,1,1,1,1,1,0,1,1,1,1,1,0,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],
    [1,0,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];

function initLevel1() {
    player = { x: 1, y: 1, size: 30 };
    paputiPos = { x: 18, y: 13, found: false };
    rocketPos = { x: 18, y: 1 };
}

let lastMoveTime = 0;
const moveDelay = 150; // ms between grid moves

function updateLevel1(keys) {
    const now = Date.now();
    if (now - lastMoveTime < moveDelay) return;

    let dx = 0;
    let dy = 0;

    if (keys['ArrowUp'] || keys['KeyW']) dy = -1;
    else if (keys['ArrowDown'] || keys['KeyS']) dy = 1;
    else if (keys['ArrowLeft'] || keys['KeyA']) dx = -1;
    else if (keys['ArrowRight'] || keys['KeyD']) dx = 1;

    if (dx !== 0 || dy !== 0) {
        const nextX = player.x + dx;
        const nextY = player.y + dy;

        if (maze[nextY][nextX] === 0) {
            player.x = nextX;
            player.y = nextY;
            lastMoveTime = now;
        }
    }

    // Check goals
    if (!paputiPos.found && player.x === paputiPos.x && player.y === paputiPos.y) {
        paputiPos.found = true;
        console.log("Found Paputi!");
    }

    if (paputiPos.found && player.x === rocketPos.x && player.y === rocketPos.y) {
        switchState(GameState.LEVEL1_TRANSITION);
    }
}

function drawLevel1(ctx, assets) {
    // Draw Maze
    for (let y = 0; y < maze.length; y++) {
        for (let x = 0; x < maze[y].length; x++) {
            if (maze[y][x] === 1) {
                ctx.fillStyle = '#333';
                ctx.fillRect(x * tileSize, y * tileSize, tileSize, tileSize);
                ctx.strokeStyle = '#555';
                ctx.strokeRect(x * tileSize, y * tileSize, tileSize, tileSize);
            }
        }
    }

    // Draw Rocket
    ctx.drawImage(assets.rocket, rocketPos.x * tileSize + 5, rocketPos.y * tileSize + 5, tileSize - 10, tileSize - 10);

    // Draw Paputi (if not found)
    if (!paputiPos.found) {
        ctx.drawImage(assets.paputi, paputiPos.x * tileSize + 5, paputiPos.y * tileSize + 5, tileSize - 10, tileSize - 10);
    }

    // Draw Pupu
    ctx.drawImage(assets.pupu, player.x * tileSize + 5, player.y * tileSize + 5, tileSize - 10, tileSize - 10);

    // Draw Paputi following Pupu
    if (paputiPos.found) {
        ctx.drawImage(assets.paputi, player.x * tileSize + 15, player.y * tileSize + 15, (tileSize - 10)/2, (tileSize - 10)/2);
    }

    // UI Hint
    ctx.fillStyle = '#fff';
    ctx.font = '10px "Press Start 2P"';
    if (!paputiPos.found) {
        ctx.fillText('Find Paputi!', 10, 580);
    } else {
        ctx.fillText('Go to the Rocket!', 10, 580);
    }
}
