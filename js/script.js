// 1. DỮ LIỆU SẢN PHẨM
const productList = [
    { id: "1", name: "iPhone 15 Pro Max", price: 29990000, image: "../assets/images/dt1.jpg", desc: "Flagship cao cấp nhất của Apple với khung viền Titan.", specs: { "CPU": "A17 Pro", "RAM": "8GB", "Camera": "48MP", "Pin": "4422mAh" } },
    { id: "2", name: "Samsung Galaxy S24 Ultra", price: 27990000, image: "../assets/images/dt2.jpg", desc: "Đỉnh cao Android với bút S-Pen và AI thông minh.", specs: { "CPU": "Snapdragon 8 Gen 3", "RAM": "12GB", "Camera": "200MP", "Pin": "5000mAh" } },
    { id: "3", name: "Xiaomi 14 Ultra", price: 22990000, image: "../assets/images/dt3.jpg", desc: "Camera Leica đỉnh cao cho nhiếp ảnh gia.", specs: { "CPU": "Snapdragon 8 Gen 3", "RAM": "16GB", "Camera": "50MP", "Pin": "5000mAh" } },
    { id: "4", name: "iPhone 13", price: 14990000, image: "../assets/images/dt4.jpg", desc: "Lựa chọn quốc dân, ổn định và bền bỉ.", specs: { "CPU": "A15 Bionic", "RAM": "4GB", "Camera": "12MP", "Pin": "3227mAh" } },
    { id: "5", name: "Samsung Galaxy Z Fold5", price: 32990000, image: "../assets/images/dt5.jpg", desc: "Điện thoại màn hình gập cao cấp, đa nhiệm tuyệt vời.", specs: { "CPU": "Snapdragon 8 Gen 2", "RAM": "12GB", "Camera": "50MP", "Pin": "4400mAh" } },
    { id: "6", name: "OPPO Reno11 5G", price: 9990000, image: "../assets/images/dt7.jpg", desc: "Thiết kế thời thượng, chụp chân dung xuất sắc.", specs: { "CPU": "Dimensity 7050", "RAM": "8GB", "Camera": "50MP", "Pin": "5000mAh" } },
    { id: "7", name: "Vivo V30 5G", price: 8990000, image: "../assets/images/dt9.jpg", desc: "Chuyên gia selfie với thiết kế mỏng nhẹ.", specs: { "CPU": "Snapdragon 7 Gen 3", "RAM": "8GB", "Camera": "50MP", "Pin": "5000mAh" } },
    { id: "8", name: "Realme 12 Pro+", price: 7990000, image: "../assets/images/dt10.jpg", desc: "Camera tele tiềm vọng tầm trung đầu tiên.", specs: { "CPU": "Snapdragon 7s Gen 2", "RAM": "8GB", "Camera": "64MP", "Pin": "5000mAh" } }
];

function renderProducts() {
    const listEl = document.getElementById('product-list');
    if (!listEl) return;
    listEl.innerHTML = productList.map(p => `
        <div class="col-md-3 mb-4">
            <div class="card h-100 p-3 shadow-sm">
                <img src="${p.image}" class="card-img-top" style="height: 150px; object-fit: contain;">
                <div class="card-body">
                    <h5 class="fs-6 fw-bold">${p.name}</h5>
                    <p class="text-danger fw-bold">${p.price.toLocaleString('vi-VN')}đ</p>
                    <a href="chi-tiet.html?id=${p.id}" class="btn btn-outline-primary w-100">Chi tiết</a>
                </div>
            </div>
        </div>
    `).join('');
}

window.renderDetail = function() {
    const detailEl = document.getElementById('product-detail');
    if (!detailEl) return;
    
    const urlParams = new URLSearchParams(window.location.search);
    const product = productList.find(p => p.id === urlParams.get('id'));

    if (product) {
        // Tạo các dòng thông số từ object 'specs'
        let specsRows = Object.entries(product.specs).map(([key, value]) => `
            <tr>
                <th class="bg-light" style="width: 40%;">${key}</th>
                <td>${value}</td>
            </tr>
        `).join('');

        detailEl.innerHTML = `
            <div class="col-md-5"><img src="${product.image}" class="img-fluid rounded border p-3"></div>
            <div class="col-md-7">
                <h1 class="fw-bold">${product.name}</h1>
                <h3 class="text-danger my-3">${product.price.toLocaleString('vi-VN')}đ</h3>
                <p class="text-muted">${product.desc}</p>
                <button class="btn btn-primary btn-lg mb-4" onclick="addToCart('${product.id}')">Thêm vào giỏ</button>
                
                <h5 class="mt-4">Thông số kỹ thuật</h5>
                <table class="table table-bordered">
                    <tbody>
                        ${specsRows}
                    </tbody>
                </table>
            </div>
        `;
    }
};

window.renderCart = function() {
    const cartEl = document.getElementById('cart-content');
    if (!cartEl) return;
    if (cart.length === 0) {
        cartEl.innerHTML = `<h5 class="text-muted">Giỏ hàng của bạn đang trống</h5>`;
        return;
    }
    let total = cart.reduce((sum, item) => sum + item.price, 0);
    cartEl.innerHTML = `
        <table class="table">
            ${cart.map((item, index) => `
                <tr>
                    <td>${item.name}</td>
                    <td>${item.price.toLocaleString('vi-VN')}đ</td>
                    <td><button class="btn btn-danger btn-sm" onclick="removeFromCart(${index})">Xóa</button></td>
                </tr>
            `).join('')}
        </table>
        <h4>Tổng cộng: ${total.toLocaleString('vi-VN')}đ</h4>
        <button id="btn-checkout" class="btn btn-success" onclick="showPaymentMethods()">Tiến hành thanh toán</button>
        <div id="payment-methods" class="mt-4" style="display: none;">
            <h5>Chọn phương thức thanh toán:</h5>
            <button class="btn btn-primary" onclick="confirmOrder('COD')">Giao hàng trực tiếp (COD)</button>
            <button class="btn btn-warning" onclick="confirmOrder('QR')">Quét mã QR</button>
        </div>
    `;
};

// 4. CÁC HÀM XỬ LÝ SỰ KIỆN
window.addToCart = function(id) {
    const product = productList.find(p => p.id === id);
    cart.push(product);
    updateCartUI();
    alert("Đã thêm " + product.name + " vào giỏ!");
};

window.removeFromCart = function(index) {
    cart.splice(index, 1);
    updateCartUI();
    renderCart();
};

window.showPaymentMethods = function() {
    document.getElementById('btn-checkout').style.display = 'none';
    document.getElementById('payment-methods').style.display = 'block';
};

window.confirmOrder = function(method) {
    if (method === 'QR') {
        // Tìm thẻ chứa phương thức thanh toán để chèn ảnh vào
        const paymentContainer = document.getElementById('payment-methods');
        
        paymentContainer.innerHTML = `
            <div class="text-center mt-3">
                <h5>Vui lòng quét mã QR để thanh toán:</h5>
                <img src="../assets/images/qr.jpg" alt="Mã QR" style="width: 250px; border: 2px solid #ddd; border-radius: 10px;">
                <p class="mt-2 text-muted">Số tiền cần thanh toán sẽ hiển thị trên ứng dụng ngân hàng của bạn.</p>
                
            </div>
        `;
    } else {
        alert("Đặt hàng thành công bằng COD! Chúng tôi sẽ liên hệ với bạn sớm nhất.");
        cart = [];
        updateCartUI();
        renderCart();
    }
};

// 5. KHỞI CHẠY DUY NHẤT MỘT LẦN
document.addEventListener('DOMContentLoaded', () => {
    updateCartUI();
    renderProducts();
    renderDetail();
    renderCart();
});