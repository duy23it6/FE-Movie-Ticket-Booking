export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-links">
          <a href="#">Chính sách</a>
          <a href="#">Lịch chiếu</a>
          <a href="#">Tin tức</a>
          <a href="#">Giá vé</a>
          <a href="#">Hỏi đáp</a>
          <a href="#">Liên hệ</a>
        </div>

        <div className="social-icons">
          <img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Facebook" />
          <img src="./src/assets/zalo.png" alt="Zalo" />
          <img src="https://cdn-icons-png.flaticon.com/512/1384/1384060.png" alt="YouTube" />
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
            alt="Google Play"
            className="store"
          />
          <img
            src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
            alt="App Store"
            className="store"
          />
          <img src="/src/assets/logoBCT.png" alt="Đã thông báo Bộ Công Thương" className="gov" />
        </div>

        <div className="footer-info">
          <p>
            Cơ quan chủ quản: <strong>BỘ VĂN HÓA, THỂ THAO VÀ DU LỊCH</strong>
          </p>
          <p>Bản quyền thuộc Trung tâm Chiếu phim Quốc gia.</p>
          <p>
            Giấy phép số: 224/GP-TTĐT ngày 31/8/2010 - Chịu trách nhiệm:{" "}
            <strong>Vũ Đức Tùng – Giám đốc.</strong>
          </p>
          <p>
            Địa chỉ: 87 Láng Hạ, Quận Ba Đình, Tp. Hà Nội - Điện thoại:{" "}
            <strong>024.35141791</strong>
          </p>
          <p>© 2023 By NCC - All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}