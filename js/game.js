// 1. Cấu hình: Danh sách vật phẩm & Tỉ lệ rơi (Rate)
const ITEM_POOL = [
    { id: 'i1', name: "Wooden Sword", rarity: "Common", rate: 0.70, power: 10 },
    { id: 'i2', name: "Steel Blade", rarity: "Rare", rate: 0.25, power: 50 },
    { id: 'i3', name: "Dragon Slayer", rarity: "Legendary", rate: 0.05, power: 250 }
];

// 2. Khởi tạo trạng thái game từ LocalStorage (Bộ nhớ trình duyệt)
// Nếu chưa có dữ liệu thì mặc định là mảng rỗng []
let gachaHistory = JSON.parse(localStorage.getItem('gacha_history')) || [];

// Gọi hàm hiển thị lần đầu khi mở web
renderHistory();

// 3. Hàm Gacha chính - Xử lý quay vật phẩm
function pullGacha() {
    const randomNumber = Math.random(); // Tạo số ngẫu nhiên từ 0 đến 1
    let cumulativeRate = 0;
    let droppedItem = null;

    // Duyệt qua pool để tìm vật phẩm tương ứng với số ngẫu nhiên
    for (const item of ITEM_POOL) {
        cumulativeRate += item.rate;
        if (randomNumber <= cumulativeRate) {
            droppedItem = item;
            break;
        }
    }

    if (droppedItem) {
        addToHistory(droppedItem);
    }
}

// 4. Logic cập nhật lịch sử
function addToHistory(item) {
    const timestamp = new Date().toLocaleTimeString(); // Lấy giờ phút giây hiện tại
    
    const newEntry = {
        time: timestamp,
        name: item.name,
        rarity: item.rarity,
        power: item.power
    };

    // unshift: Thêm vào đầu danh sách (để hiện lên dòng đầu bảng)
    gachaHistory.unshift(newEntry);

    // Giới hạn lịch sử chỉ lưu tối đa 15 lần quay gần nhất
    if (gachaHistory.length > 15) {
        gachaHistory.pop(); // Xóa phần tử cũ nhất ở cuối mảng
    }

    // Lưu mảng lịch sử mới vào LocalStorage (phải chuyển sang dạng String)
    localStorage.setItem('gacha_history', JSON.stringify(gachaHistory));

    renderHistory(); // Cập nhật lại giao diện bảng
}

// 5. Logic hiển thị giao diện (UI)
function renderHistory() {
    const tableBody = document.getElementById('historyBody');
    tableBody.innerHTML = ''; // Xóa trắng bảng cũ trước khi vẽ lại

    gachaHistory.forEach(entry => {
        // Tạo chuỗi HTML cho mỗi hàng trong bảng
        const row = `
            <tr>
                <td>${entry.time}</td>
                <td>${entry.name}</td>
                <td class="${entry.rarity.toLowerCase()}">${entry.rarity}</td>
                <td>+${entry.power}</td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
}

// 6. Hàm Reset (Quyền Admin) - Xóa sạch mọi thứ
function clearHistory() {
    if (confirm("Are you sure you want to delete all gacha logs?")) {
        gachaHistory = []; // Xóa mảng trong bộ nhớ tạm
        localStorage.removeItem('gacha_history'); // Xóa hẳn trong bộ nhớ trình duyệt
        renderHistory(); // Vẽ lại bảng trống
    }
}

// 7. Lắng nghe sự kiện click từ các nút bấm trong HTML
document.getElementById('pullBtn').addEventListener('click', pullGacha);
document.getElementById('clearBtn').addEventListener('click', clearHistory);




/**
 * HÀM CHUYỂN MAP
 * @param {string} mapId - ID của khu vực muốn hiển thị
 */
function switchMap(mapId) {
    // 1. Lấy tất cả các thẻ có class là 'game-map'
    const allMaps = document.querySelectorAll('.game-map');
    
    // 2. Ẩn tất cả các map đi
    allMaps.forEach(map => {
        map.style.display = 'none';
    });

    // 3. Chỉ hiển thị map được chọn
    const activeMap = document.getElementById('map-' + mapId);
    if (activeMap) {
        activeMap.style.display = 'block';
    }
}