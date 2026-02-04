let phones = [];
let cart = [];
let n = +prompt("Nhập số lượng điện thoại ban đầu trong cửa hàng:");
for (let i = 0; i < n; i++) {
    let id = +prompt("Nhập ID điện thoại:");
    let name = prompt("Nhập tên điện thoại:");
    let price = +prompt("Nhập giá điện thoại:");
    let quantity = +prompt("Nhập số lượng:");
    let company = prompt("Nhập hãng điện thoại:");

    phones.push({
        id: id,
        name: name,
        price: price,
        quantity: quantity,
        company: company
    });
}
let choice;
do {
    choice = +prompt(
        "===== QUẢN LÝ CỬA HÀNG ĐIỆN THOẠI =====\n" +
        "1. Hiển thị điện thoại theo hãng\n" +
        "2. Thêm điện thoại mới\n" +
        "3. Tìm kiếm điện thoại theo tên hoặc ID\n" +
        "4. Mua điện thoại\n" +
        "5. Thanh toán giỏ hàng\n" +
        "6. Sắp xếp điện thoại theo giá\n" +
        "7. Hiển thị tổng tiền điện thoại trong kho\n" +
        "8. Hiển thị tổng số lượng theo hãng\n" +
        "9. Thoát\n" +
        "Nhập lựa chọn:"
    );

    switch (choice) {

        /* ===== 1. HIỂN THỊ THEO HÃNG ===== */
        case 1: {
            let brand = prompt("Nhập hãng điện thoại cần xem:");
            let found = false;

            phones.forEach(p => {
                if (p.company.toLowerCase() === brand.toLowerCase()) {
                    console.log(p);
                    found = true;
                }
            });

            if (!found) alert("Không có điện thoại thuộc hãng này!");
            break;
        }

        /* ===== 2. THÊM ĐIỆN THOẠI ===== */
        case 2: {
            let id = +prompt("Nhập ID:");
            let name = prompt("Nhập tên:");
            let price = +prompt("Nhập giá:");
            let quantity = +prompt("Nhập số lượng:");
            let company = prompt("Nhập hãng:");

            phones.push({ id, name, price, quantity, company });
            alert("Thêm điện thoại thành công!");
            break;
        }

        /* ===== 3. TÌM KIẾM ===== */
        case 3: {
            let key = prompt("Nhập tên hoặc ID:");
            let result = phones.find(p => p.id == key || p.name === key);

            if (result) console.log(result);
            else alert("Không tìm thấy điện thoại!");
            break;
        }

        /* ===== 4. MUA ĐIỆN THOẠI ===== */
        case 4: {
            let buyId = +prompt("Nhập ID điện thoại muốn mua:");
            let buyQty = +prompt("Nhập số lượng:");

            let phone = phones.find(p => p.id === buyId);

            if (!phone) {
                alert("Không tìm thấy điện thoại!");
            } else if (phone.quantity < buyQty) {
                alert("Không đủ số lượng trong kho!");
            } else {
                phone.quantity -= buyQty;

                cart.push({
                    id: phone.id,
                    name: phone.name,
                    price: phone.price,
                    quantity: buyQty
                });

                alert("Đã thêm vào giỏ hàng!");
            }
            break;
        }

        /* ===== 5. THANH TOÁN ===== */
        case 5: {
            let total = 0;
            cart.forEach(item => {
                total += item.price * item.quantity;
            });

            alert("Thanh toán thành công!\nTổng tiền: " + total);
            cart = [];
            break;
        }

        /* ===== 6. SẮP XẾP THEO GIÁ ===== */
        case 6: {
            let sortChoice = +prompt(
                "1. Tăng dần\n2. Giảm dần\nChọn:"
            );

            if (sortChoice === 1) {
                phones.sort((a, b) => a.price - b.price);
            } else if (sortChoice === 2) {
                phones.sort((a, b) => b.price - a.price);
            }

            console.log(phones);
            break;
        }

        /* ===== 7. TỔNG TIỀN TRONG KHO ===== */
        case 7: {
            let totalMoney = 0;
            phones.forEach(p => {
                totalMoney += p.price * p.quantity;
            });

            console.log("Tổng tiền điện thoại trong kho:", totalMoney);
            break;
        }

        /* ===== 8. TỔNG SỐ LƯỢNG THEO HÃNG ===== */
        case 8: {
            let brandCount = {};

            phones.forEach(p => {
                if (!brandCount[p.company]) {
                    brandCount[p.company] = 0;
                }
                brandCount[p.company] += p.quantity;
            });

            console.log("Số lượng theo hãng:", brandCount);
            break;
        }

        case 9:
            alert("Thoát chương trình!");
            break;

        default:
            alert("Lựa chọn không hợp lệ!");
    }

} while (choice !== 9);
