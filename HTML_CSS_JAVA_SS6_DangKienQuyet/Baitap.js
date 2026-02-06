let attempts = 0;
let isAuthenticated = false;

while (attempts < 3) {
    let username = prompt(`Tên đăng nhập:`);
    let password = prompt(`Mật khẩu:`);

    if (username === "admin" && password === "12345") {
        alert("Đăng nhập thành công!");
        isAuthenticated = true;
        break;
    } else {
        attempts++;
        if (username !== "admin" && password !== "12345") {
            alert(`Sai cả tài khoản và mật khẩu - Còn ${3 - attempts} lượt`);
        } else if (username !== "admin") {
            alert(`Sai tài khoản - Còn ${3 - attempts} lượt`);
        } else {
            alert(`Sai mật khẩu - Còn ${3 - attempts} lượt`);
        }
    }
}

if (isAuthenticated === false) {
    alert("Tài khoản đã bị khóa!");
} else {
    let library = ["Toán", "Văn", "Anh"];
    let choice;

    do {
        choice = +prompt(`
        --- HỆ THỐNG QUẢN TRỊ THƯ VIỆN 4.0 ---
            1. Nhập thêm lô sách mới
            2. Hiển thị danh sách sách
            3. Tìm kiếm sách
            4. Cập nhật tên sách
            5. Đảo ngược thứ tự kệ sách
            6. Nhập kho từ nguồn khác
            7. Thoát chương trình
            Vui lòng chọn (1-7):
        `);

        switch (choice) {
            case 1:
                let inputData = prompt("Nhập danh sách tên sách (cách nhau bởi dấu phẩy):");

                if (inputData) {
                    let newBooks = inputData.split(",");
                    let count = 0;

                    for (let i = 0; i < newBooks.length; i++) {
                        let bookTitle = newBooks[i].trim();

                        if (bookTitle !== "") {
                            library.push(bookTitle);
                            count++;
                        }
                    }
                    alert(`Đã thêm thành công ${count} cuốn sách mới.`);
                }
                break;

            case 2:
                console.log("--- DANH SÁCH SÁCH HIỆN CÓ ---");

                if (library.length === 0) {
                    console.log("Thư viện trống.");
                } else {
                    let stt = 1;
                    for (let book of library) {
                        console.log(`${stt}. ${book}`);
                        stt++;
                    }
                }
                alert("Danh sách đã được in ra console (F12).");
                break;

            case 3:
                let searchTitle = prompt("Nhập tên cuốn sách cần tìm:");

                if (library.includes(searchTitle)) {
                    let position = library.indexOf(searchTitle);
                    alert(`Sách "${searchTitle}" được tìm thấy tại vị trí số ${position} trong mảng.`);
                } else {
                    alert(`Không tìm thấy sách "${searchTitle}" trong kho.`);
                }
                break;

            case 4:
                let oldTitle = prompt("Nhập tên sách cần sửa:");
                let foundIndex = library.indexOf(oldTitle);

                if (foundIndex !== -1) {
                    let newTitle = prompt(`Tìm thấy sách "${oldTitle}". Nhập tên mới:`);

                    if (newTitle) {
                        library[foundIndex] = newTitle;
                        alert("Cập nhật thành công!");
                    }
                } else {
                    alert("Sách không tồn tại để sửa.");
                }
                break;

            case 5:
                library.reverse();
                console.log("--- KỆ SÁCH SAU KHI ĐẢO NGƯỢC ---");

                for (let idx in library) {
                    console.log(`Vị trí index [${idx}]: ${library[idx]}`);
                }
                alert("Thứ tự trên kệ đã thay đổi. Kiểm tra console.");
                break;

            case 6:
                let externalStock = ["Sách Kỹ Năng", "Truyện Tranh"];
                library = library.concat(externalStock);
                alert("Đã gộp kho sách từ chi nhánh khác thành công.");
                break;

            case 7:
                alert("Hẹn gặp lại!");
                break;

            default:
                alert("Lựa chọn không hợp lệ!");
                break;
        }
    } while (choice !== 7);
}