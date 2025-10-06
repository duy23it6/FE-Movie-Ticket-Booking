export default function Header() {
  return (
    <header className="header">
      <div className="container header-content">
        <div className="logo">
          <img src="/src/assets/logo.png" alt="Logo NCC" />
        </div>
        <nav className="nav">
          <a href="#">Trang chủ</a>
          <a href="#">Lịch chiếu</a>
          <a href="#">Tin tức</a>
          <a href="#">Khuyến mãi</a>
          <a href="#">Giá vé</a>
          <a href="#">Liên hoan phim</a>
        </nav>
        <div className="auth">
          <button className="btn btn-outline">Đăng ký</button>
          <button className="btn btn-red">Đăng nhập</button>
        </div>
      </div>
    </header>
  );
}

