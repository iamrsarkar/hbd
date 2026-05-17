/**
 * Level 3: Saturn Showdown (Space Invaders style)
 */

let boss = {
    x: 350,
    y: 50,
    width: 100,
    height: 100,
    health: 10,
    maxHealth: 10,
    direction: 1,
    speed: 3
};

let hero = {
    x: 375,
    y: 500,
    width: 50,
    height: 50,
    speed: 5
};

let bullets = [];
let bombs = [];
let lastShot = 0;
let lastBomb = 0;
let explosionTimer = 0;
let bossDead = false;
let savedRonu = false;
let ronuPos = { x: 400, y: -50 };

function initLevel3() {
    boss = {
        x: 350,
        y: 50,
        width: 100,
        height: 100,
        health: 10,
        maxHealth: 10,
        direction: 1,
        speed: 3
    };
    hero = {
        x: 375,
        y: 500,
        width: 50,
        height: 50,
        speed: 5
    };
    bullets = [];
    bombs = [];
    lastShot = 0;
    lastBomb = 0;
    explosionTimer = 0;
    bossDead = false;
    savedRonu = false;
    ronuPos = { x: 400, y: -50 };
    bossHealthFill.style.width = '100%';
}

function updateLevel3(keys) {
    if (savedRonu) return;

    if (bossDead) {
        explosionTimer++;
        if (explosionTimer > 60) {
            // Ronu drops
            ronuPos.y += 3;
            if (ronuPos.y > hero.y - 30) {
                savedRonu = true;
                setTimeout(() => switchState(GameState.FINALE), 1000);
            }
        }
        return;
    }

    // Hero movement
    if (keys['ArrowLeft'] || keys['KeyA']) hero.x -= hero.speed;
    if (keys['ArrowRight'] || keys['KeyD']) hero.x += hero.speed;
    hero.x = Math.max(0, Math.min(800 - hero.width, hero.x));

    // Shooting
    const now = Date.now();
    if (keys['Space'] && now - lastShot > 400) {
        bullets.push({ x: hero.x + hero.width / 2 - 2, y: hero.y, speed: 7 });
        lastShot = now;
    }

    // Boss movement
    boss.x += boss.speed * boss.direction;
    if (boss.x <= 0 || boss.x + boss.width >= 800) {
        boss.direction *= -1;
    }

    // Boss shooting
    if (now - lastBomb > 1000) {
        bombs.push({ x: boss.x + boss.width / 2, y: boss.y + boss.height, speed: 4 });
        lastBomb = now;
    }

    // Update Bullets
    for (let i = bullets.length - 1; i >= 0; i--) {
        let b = bullets[i];
        b.y -= b.speed;

        // Hit boss
        if (b.x > boss.x && b.x < boss.x + boss.width && b.y > boss.y && b.y < boss.y + boss.height) {
            boss.health--;
            bossHealthFill.style.width = (boss.health / boss.maxHealth * 100) + '%';
            bullets.splice(i, 1);
            if (boss.health <= 0) {
                bossDead = true;
                ronuPos.x = boss.x + boss.width / 2;
                ronuPos.y = boss.y + boss.height / 2;
            }
            continue;
        }

        if (b.y < 0) bullets.splice(i, 1);
    }

    // Update Bombs
    for (let i = bombs.length - 1; i >= 0; i--) {
        let b = bombs[i];
        b.y += b.speed;

        // Hit hero
        if (b.x > hero.x && b.x < hero.x + hero.width && b.y > hero.y && b.y < hero.y + hero.height) {
            initLevel3(); // Reset level on hit
            return;
        }

        if (b.y > 600) bombs.splice(i, 1);
    }
}

function drawLevel3(ctx, assets) {
    // Draw Hero (Rocket)
    ctx.drawImage(assets.rocket, hero.x, hero.y, hero.width, hero.height);

    if (!bossDead) {
        // Draw Boss
        ctx.drawImage(assets.monster, boss.x, boss.y, boss.width, boss.height);
    } else if (explosionTimer < 60) {
        // Draw Explosion
        ctx.fillStyle = explosionTimer % 2 === 0 ? '#ff0' : '#f00';
        ctx.beginPath();
        ctx.arc(boss.x + boss.width / 2, boss.y + boss.height / 2, explosionTimer * 2, 0, Math.PI * 2);
        ctx.fill();
    } else {
        // Draw falling Ronu
        ctx.drawImage(assets.ronu, ronuPos.x - 20, ronuPos.y, 40, 40);
    }

    // Draw Bullets
    ctx.fillStyle = '#0f0';
    bullets.forEach(b => ctx.fillRect(b.x, b.y, 4, 10));

    // Draw Bombs
    ctx.fillStyle = '#f00';
    bombs.forEach(b => {
        ctx.beginPath();
        ctx.arc(b.x, b.y, 5, 0, Math.PI * 2);
        ctx.fill();
    });
}
