// js/engine.js File này đóng vai trò là "bộ não" xử lý logic toán học.
//  Bạn có thể mang file này sang bất cứ game nào khác.

/**
 * Kiểm tra va chạm giữa hình tròn và hình chữ nhật
 * @param {Object} circle - {x, y, radius}
 * @param {Object} rect - {x, y, w, h}
 */
export function isColliding(circle, rect) {
    let closestX = Math.max(rect.x, Math.min(circle.x, rect.x + rect.w));
    let closestY = Math.max(rect.y, Math.min(circle.y, rect.y + rect.h));

    let distanceX = circle.x - closestX;
    let distanceY = circle.y - closestY;
    let distanceSquared = (distanceX * distanceX) + (distanceY * distanceY);

    return distanceSquared < (circle.radius * circle.radius);
}


/**
 * Kiểm tra khoảng cách giữa 2 tâm vật thể
 */
export function isNear(obj1, obj2, range) {
    let dx = obj1.x - (obj2.x + (obj2.w / 2 || 0));
    let dy = obj1.y - (obj2.y + (obj2.h / 2 || 0));
    let distance = Math.sqrt(dx * dx + dy * dy);
    return distance < range;
}
/**
 * Vẽ lưới nền (Grid)
 */
export function drawGrid(ctx, worldWidth, worldHeight) {
    ctx.strokeStyle = "#444";
    ctx.lineWidth = 1;
    const gap = 100;

    for (let x = 0; x <= worldWidth; x += gap) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, worldHeight);
        ctx.stroke();
    }
    for (let y = 0; y <= worldHeight; y += gap) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(0, worldWidth); // Sửa lại thành worldWidth cho chuẩn
        ctx.moveTo(0, y);
        ctx.lineTo(worldWidth, y);
        ctx.stroke();
    }
}


