let diem = 0;
let thoiGian = 30;
let capDo = 1;
let dangChoi = false;

let demNguoc;
let diChuyen;

let diemCapDo = 0;
const diemToiDaMoiLevel = 10; // Hơn 2/3 của 10 là > 6.67 (từ 7 điểm/Level sẽ lên cấp)
const nguoiChoi = "241A010748";

const khuVuc = document.getElementById("arena");
const mucTieu = document.getElementById("target");

// Hiển thị mã sinh viên người chơi
function hienThiNguoiChoi() {
    document.getElementById("player").innerText = nguoiChoi;
}

// Đổi màu nền khu vực chơi ngẫu nhiên
function doiMau() {
    let mau = [
        "#dbeafe",
        "#dcfce7",
        "#fce7f3",
        "#fef3c7",
        "#e9d5ff",
        "#cffafe"
    ];

    let ngauNhien = Math.floor(Math.random() * mau.length);
    khuVuc.style.backgroundColor = mau[ngauNhien];
}

// Bắt đầu trò chơi
function batDau() {
    if (dangChoi) return;

    let nhapThoiGian = parseInt(document.getElementById("thoigian").value, 10);

    if (isNaN(nhapThoiGian) || nhapThoiGian < 1) {
        alert("Vui lòng nhập thời gian từ 1 giây trở lên!");
        return;
    }

    diem = 0;
    diemCapDo = 0;
    capDo = 1;
    thoiGian = nhapThoiGian;
    dangChoi = true;

    document.getElementById("thoigian").disabled = true;
    document.getElementById("btnStart").disabled = true;

    document.getElementById("score").innerText = diem;
    document.getElementById("time").innerText = thoiGian;
    document.getElementById("level").innerText = capDo;
    document.getElementById("ketqua").innerText = "";
    document.getElementById("thongbao").innerText =
        "Đang chơi Level " + capDo + " (đạt > " + Math.floor((diemToiDaMoiLevel * 2) / 3) + " điểm/Level để lên cấp)";

    mucTieu.style.display = "block";
    diChuyenMucTieu();

    clearInterval(demNguoc);
    clearInterval(diChuyen);

    demNguoc = setInterval(function () {
        thoiGian--;
        document.getElementById("time").innerText = thoiGian;

        if (thoiGian <= 0) {
            ketThuc();
        }
    }, 1000);

    batDauDiChuyen();
}

// Di chuyển mục tiêu ngẫu nhiên trong khu vực chơi
function diChuyenMucTieu() {
    let maxX = khuVuc.clientWidth - mucTieu.offsetWidth;
    let maxY = khuVuc.clientHeight - mucTieu.offsetHeight;

    let x = Math.floor(Math.random() * maxX);
    let y = Math.floor(Math.random() * maxY);

    mucTieu.style.left = x + "px";
    mucTieu.style.top = y + "px";
}

// Tốc độ theo từng Level
function batDauDiChuyen() {
    clearInterval(diChuyen);

    let tocDo;
    if (capDo === 1) {
        tocDo = 1000; // Chậm
    } else if (capDo === 2) {
        tocDo = 700;  // Trung bình
    } else {
        tocDo = 400;  // Nhanh
    }

    diChuyen = setInterval(function () {
        if (dangChoi) {
            diChuyenMucTieu();
        }
    }, tocDo);
}

// Tính điểm khi bấm mục tiêu
function tinhDiem() {
    if (!dangChoi) return;

    diem++;
    diemCapDo++;
    document.getElementById("score").innerText = diem;

    let nguongLenCap = (diemToiDaMoiLevel * 2) / 3;
    if (diemCapDo > nguongLenCap && capDo < 3) {
        capDo++;
        diemCapDo = 0;

        document.getElementById("level").innerText = capDo;
        document.getElementById("thongbao").innerText =
            "Đã lên Level " + capDo + "! Tiếp tục ghi điểm!";

        batDauDiChuyen();
        diChuyenMucTieu();
    } else {
        diChuyenMucTieu();
    }
}

// Kết thúc khi hết giờ
function ketThuc() {
    dangChoi = false;

    clearInterval(demNguoc);
    clearInterval(diChuyen);

    mucTieu.style.display = "none";

    document.getElementById("thongbao").innerText = "Hết giờ! Thao tác chơi đã được khóa.";
    document.getElementById("ketqua").innerText =
        "Trò chơi kết thúc! Tổng điểm đạt được: " + diem;

    document.getElementById("thoigian").disabled = false;
    document.getElementById("btnStart").disabled = false;

    luuKetQua();
}

// Lưu lại 5 kết quả cao nhất
function luuKetQua() {
    let bangDiem = JSON.parse(localStorage.getItem("bangDiem")) || [];
    let homNay = new Date().toLocaleDateString("vi-VN");

    bangDiem.push({
        ten: nguoiChoi,
        diem: diem,
        ngay: homNay
    });

    bangDiem.sort(function (a, b) {
        return b.diem - a.diem;
    });

    bangDiem = bangDiem.slice(0, 5);
    localStorage.setItem("bangDiem", JSON.stringify(bangDiem));

    hienThiBangDiem();
}

// Hiển thị bảng xếp hạng Top 5
function hienThiBangDiem() {
    let bangDiem = JSON.parse(localStorage.getItem("bangDiem")) || [];
    let noiDung = "";

    for (let i = 0; i < bangDiem.length; i++) {
        noiDung += "<tr>";
        noiDung += "<td>" + (i + 1) + "</td>";
        noiDung += "<td>" + bangDiem[i].ten + "</td>";
        noiDung += "<td>" + bangDiem[i].diem + "</td>";
        noiDung += "<td>" + (bangDiem[i].ngay || "-") + "</td>";
        noiDung += "</tr>";
    }

    let bang = document.getElementById("danhsach");
    if (bang) {
        bang.innerHTML = noiDung;
    }
}

hienThiBangDiem();