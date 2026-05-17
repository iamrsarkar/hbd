/**
 * Level 2: Journey to Saturn (Flappy Bird style)
 */

let rocket = {
    x: 100,
    y: 300,
    width: 60,
    height: 40,
    velocity: 0,
    gravity: 0.25,
    thrust: -6
};

let obstacles = [];
let obstacleTimer = 0;
let obstaclesPassed = 0;
let level2GameOver = false;
let level2Win = false;

function initLevel2() {
    rocket = {
        x: 100,
        y: 300,
        width: 60,
        height: 40,
        velocity: 0,
        gravity: 0.25,
        thrust: -6
    };
    obstacles = [];
    obstacleTimer = 0;
    obstaclesPassed = 0;
    level2GameOver = false;
    level2Win = false;
    scoreDisplay.innerText = '0';
}

function updateLevel2(keys) {
    if (level2GameOver) {
        if (keys['Space']) initLevel2();
        return;
    }

    if (level2Win) {
        rocket.x += 5;
        if (rocket.x > 850) {
            switchState(GameState.SATURN_TRANSITION);
        }
        return;
    }

    // Physics
    rocket.velocity += rocket.gravity;
    rocket.y += rocket.velocity;

    if (keys['Space'] || keys['ArrowUp']) {
        rocket.velocity = rocket.thrust;
    }

    // Bounds
    if (rocket.y < 0) {
        rocket.y = 0;
        rocket.velocity = 0;
    }
    if (rocket.y + rocket.height > 600) {
        level2GameOver = true;
    }

    // Obstacles
    obstacleTimer++;
    if (obstacleTimer > 100) {
        spawnObstacle();
        obstacleTimer = 0;
    }

    for (let i = obstacles.length - 1; i >= 0; i--) {
        let obs = obstacles[i];
        obs.x -= 3;

        // Collision
        if (
            rocket.x < obs.x + obs.width &&
            rocket.x + rocket.width > obs.x &&
            ((rocket.y < obs.topHeight) || (rocket.y + rocket.height > obs.bottomY))
        ) {
            level2GameOver = true;
        }

        // Score
        if (!obs.passed && obs.x + obs.width < rocket.x) {
            obs.passed = true;
            obstaclesPassed++;
            scoreDisplay.innerText = obstaclesPassed;
            if (obstaclesPassed >= 40) {
                level2Win = true;
            }
        }

        if (obs.x + obs.width < 0) {
            obstacles.splice(i, 1);
        }
    }
}

function spawnObstacle() {
    const gap = 180;
    const minHeight = 50;
    const topHeight = Math.random() * (600 - gap - 2 * minHeight) + minHeight;

    obstacles.push({
        x: 800,
        width: 60,
        topHeight: topHeight,
        bottomY: topHeight + gap,
        passed: false
    });
}

function drawLevel2(ctx, assets) {
    // Background stars
    ctx.fillStyle = '#111';
    ctx.fillRect(0, 0, 800, 600);
    for(let i=0; i<50; i++) {
        ctx.fillStyle = '#fff';
        ctx.fillRect((i*137)%800, (i*213)%600, 2, 2);
    }

    // Draw Obstacles (Asteroids/Pillars)
    ctx.fillStyle = '#888';
    obstacles.forEach(obs => {
        // Top pillar
        ctx.fillRect(obs.x, 0, obs.width, obs.topHeight);
        ctx.strokeStyle = '#aaa';
        ctx.strokeRect(obs.x, 0, obs.width, obs.topHeight);

        // Bottom pillar
        ctx.fillRect(obs.x, obs.bottomY, obs.width, 600 - obs.bottomY);
        ctx.strokeRect(obs.x, obs.bottomY, obs.width, 600 - obs.bottomY);
    });

    // Draw Rocket
    ctx.save();
    ctx.translate(rocket.x + rocket.width / 2, rocket.y + rocket.height / 2);
    let rotation = Math.min(Math.PI / 4, Math.max(-Math.PI / 4, rocket.velocity * 0.1));
    ctx.rotate(rotation);
    ctx.drawImage(assets.rocket, -rocket.width / 2, -rocket.height / 2, rocket.width, rocket.height);
    ctx.restore();

    if (level2GameOver) {
        ctx.fillStyle = 'rgba(0,0,0,0.7)';
        ctx.fillRect(0, 0, 800, 600);
        ctx.fillStyle = '#f00';
        ctx.font = '20px "Press Start 2P"';
        ctx.textAlign = 'center';
        ctx.fillText('CRASHED!', 400, 280);
        ctx.font = '10px "Press Start 2P"';
        ctx.fillText('Press SPACE to Restart', 400, 320);
        ctx.textAlign = 'left';
    }

    if (level2Win && !level2GameOver) {
        ctx.fillStyle = '#0f0';
        ctx.font = '20px "Press Start 2P"';
        ctx.textAlign = 'center';
        ctx.fillText('SATURN IN SIGHT!', 400, 300);
        ctx.textAlign = 'left';
    }
}
