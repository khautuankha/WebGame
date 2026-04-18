// main.js file tổng hợp mọi thứ lại với nhau.
import { isColliding, drawGrid, isNear } from './engine.js';
import { Player } from './player.js';
import { pullOne, getGachaHistory } from './gacha.js';


const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");




// --- CẤU HÌNH ---
const worldWidth = 2000;
const worldHeight = 2000;
const screenWidth = canvas.width;
const screenHeight = canvas.height;

const player = new Player(1000, 1000, 15, "#3498db", 1.5);
const camera = { x: 0, y: 0 };
const obstacles = [
    { x: 500, y: 500, w: 100, h: 100 },
    { x: 800, y: 200, w: 50, h: 300 },
    { x: 200, y: 800, w: 400, h: 40 }
];

const keys = {};
window.addEventListener("keydown", (e) => keys[e.key] = true);
window.addEventListener("keyup", (e) => keys[e.key] = false);


function drawUI() {
    ctx.fillStyle = "white";
    ctx.font = "16px Arial";
    // Hiển thị tọa độ hiện tại của nhân vật
    ctx.fillText(`Player Position: X: ${Math.floor(player.x)}, Y: ${Math.floor(player.y)}`, 20, 30);
    ctx.fillText(`Camera: X: ${Math.floor(camera.x)}, Y: ${Math.floor(camera.y)}`, 20, 55);
}


// --- THÊM CẤU HÌNH NPC ---
const npc = { x: 400, y: 300, w: 50, h: 50, color: "#f1c40f", name: "Gacha Master" };
let isGachaOpen = false;
let tPressTimer = 0; // Biến đếm thời gian nhấn giữ
const TIME_TO_GACHA = 60; // Khoảng 1 giây (nếu game chạy 60fps)

// Lấy các phần tử DOM
const overlay = document.getElementById('gachaOverlay');
const historyBody = document.getElementById('historyBody');

// --- LOGIC ---
function update() {

    if (isGachaOpen) return;



    let oldX = player.x;
    let oldY = player.y;

    if (keys["w"] || keys["ArrowUp"]) player.y -= player.speed;
    if (keys["s"] || keys["ArrowDown"]) player.y += player.speed;
    for (let wall of obstacles) {
        if (isColliding(player, wall)) { player.y = oldY; break; }
    }

    if (keys["a"] || keys["ArrowLeft"]) player.x -= player.speed;
    if (keys["d"] || keys["ArrowRight"]) player.x += player.speed;
    for (let wall of obstacles) {
        if (isColliding(player, wall)) { player.x = oldX; break; }
    }

    // Border limit
    if (player.x < player.radius) player.x = player.radius;
    if (player.x > worldWidth - player.radius) player.x = worldWidth - player.radius;
    if (player.y < player.radius) player.y = player.radius;
    if (player.y > worldHeight - player.radius) player.y = worldHeight - player.radius;

    // Camera follow
    camera.x = player.x - screenWidth / 2;
    camera.y = player.y - screenHeight / 2;
    if (camera.x < 0) camera.x = 0;
    if (camera.y < 0) camera.y = 0;
    if (camera.x > worldWidth - screenWidth) camera.x = worldWidth - screenWidth;
    if (camera.y > worldHeight - screenHeight) camera.y = worldHeight - screenHeight;

    // --- LOGIC TƯƠNG TÁC NPC ---
   if (isNear(player, npc, 80)) { // Khoảng cách 80px
        if (keys["t"] || keys["T"]) {
            tPressTimer++;
            if (tPressTimer >= TIME_TO_GACHA) {
                openGachaMenu();
                tPressTimer = 0;
            }
        } else {
            tPressTimer = 0;
        }
    } else {
        tPressTimer = 0;
    }
}
function openGachaMenu() {
    isGachaOpen = true;
    overlay.style.display = 'block';
    renderHistory();
}

// Hàm render lịch sử (Tận dụng lại logic cũ của bạn)
function renderHistory() {
    const history = getGachaHistory();
    historyBody.innerHTML = history.map(item => `
        <tr>
            <td>${item.time}</td>
            <td>${item.name}</td>
            <td class="${item.rarity.toLowerCase()}">${item.rarity}</td>
            <td>+${item.power}</td>
        </tr>
    `).join('');
}

// Xử lý nút bấm trong Gacha
document.getElementById('pullBtn').onclick = () => {
    const newItem = pullOne();
    const history = getGachaHistory();
    const entry = { ...newItem, time: new Date().toLocaleTimeString() };
    
    history.unshift(entry);
    localStorage.setItem('gacha_history', JSON.stringify(history.slice(0, 10)));
    renderHistory();
};

document.getElementById('closeGacha').onclick = () => {
    isGachaOpen = false;
    overlay.style.display = 'none';
};

document.getElementById('clearBtn').onclick = () => {
    if(confirm("Wipe history?")) {
        localStorage.removeItem('gacha_history');
        renderHistory();
    }
};

function draw() {
    ctx.clearRect(0, 0, screenWidth, screenHeight);
    ctx.save();
    ctx.translate(-camera.x, -camera.y);

    drawGrid(ctx, worldWidth, worldHeight);

    ctx.fillStyle = "#e74c3c";
    obstacles.forEach(wall => {
        ctx.fillRect(wall.x, wall.y, wall.w, wall.h);
        ctx.strokeRect(wall.x, wall.y, wall.w, wall.h);
    });

    // Vẽ NPC
    ctx.fillStyle = npc.color;
    ctx.fillRect(npc.x, npc.y, npc.w, npc.h);

    // Vẽ thanh tiến trình (Loading bar) khi đang nhấn giữ T
    if (tPressTimer > 0) {
        ctx.fillStyle = "white";
        ctx.fillRect(player.x - 25, player.y - 40, 50, 10);
        ctx.fillStyle = "#2ecc71";
        ctx.fillRect(player.x - 25, player.y - 40, (tPressTimer / TIME_TO_GACHA) * 50, 10);
    }

    // Gợi ý nhấn phím
    if (isNear(player, npc, 80)) {
        ctx.fillStyle = "white";
        ctx.fillText("Hold [T] to talk", npc.x, npc.y - 10);
    }

    player.draw(ctx);
    ctx.restore();

   drawUI();
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();


