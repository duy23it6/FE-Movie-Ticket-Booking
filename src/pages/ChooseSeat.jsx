import { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function ChooseSeat() {
  const [selected, setSelected] = useState([]);
  const [showtime, setShowtime] = useState("18:00");
  const seatPrice = 90000;

  useEffect(() => {
    const savedTime = localStorage.getItem("selectedTime");
    if (savedTime) setShowtime(savedTime);
  }, []);

  const toggleSeat = (seat) => {
    setSelected((prev) =>
      prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat]
    );
  };

  const seats = [];
  for (let row = 65; row <= 75; row++) {
    const rowSeats = [];
    for (let i = 1; i <= 15; i++) {
      const seatCode = String.fromCharCode(row) + i;
      const booked = Math.random() < 0.1;
      rowSeats.push({ seatCode, booked });
    }
    seats.push(rowSeats);
  }

  return (
    <>
      <Header />
      <section className="hero">
        <div className="overlay"></div>
        <div className="container hero-content">
          <div className="poster">
            <img
              src="/src/assets/cuoixuyenbiengioi.png"
              alt="Cười Xuyên Biên Giới"
            />
          </div>
          <div className="movie-info">
            <h1>
              CƯỜI XUYÊN BIÊN GIỚI - T13 <span className="tag">2D</span>
            </h1>
            <p className="meta">
              Hài &nbsp; | &nbsp; Hàn Quốc &nbsp; | &nbsp; 113 phút
              &nbsp;&nbsp;&nbsp; Đạo diễn: <strong>KIM Chang-ju</strong>
            </p>
            <p className="cast">
              Diễn viên: Ryu Seung-ryong, Jin Sun-kyu, Igor Rafael PEDROSO, Luan
              B RUM DE ABREU E LIMA, JB João Batista GOMES DE OLIVEIRA, Yeom
              Hye-ran và Go Kyoung-pyo, Lee Soon-won
            </p>
            <p>Khởi chiếu: 15/11/2024</p>
            <p className="desc">
              Cười Xuyên Biên Giới kể về hành trình của Jin-bong (Ryu
              Seung-ryong) - cựu vô địch bắn cung quốc gia, sau khi nghỉ hưu,
              anh đã trở thành một nhân viên văn phòng bình thường. Đứng trước
              nguy cơ bị sa thải, Jin-bong phải nhận một nhiệm vụ bất khả thi là
              bay đến nửa kia của trái đất trong nỗ lực tuyệt vọng để sinh tồn.
            </p>
            <p className="rating">
              <span className="highlight">
                Kiểm duyệt: T13 - PHIM ĐƯỢC PHỔ BIẾN ĐẾN NGƯỜI XEM TỪ ĐỦ 13 TUỔI
                TRỞ LÊN (13+)
              </span>
            </p>
            <div className="actions">
              <button className="btn btn-outline">Chi tiết nội dung</button>
              <button className="btn btn-yellow">Xem trailer</button>
            </div>
          </div>
        </div>
      </section>
      <section className="seat-section">
        <div className="container">
          <div className="seat-header">
            <h2>Phòng chiếu số 2</h2>
            <p>
              Giờ chiếu: <strong>{showtime}</strong>
            </p>
          </div>

          <div className="screen"></div>

          <div className="seat-grid">
            {seats.map((row, idx) => (
              <div className="seat-row" key={idx}>
                {row.map(({ seatCode, booked }) => (
                  <button
                    key={seatCode}
                    className={`seat ${booked ? "booked" : "normal"} ${
                      selected.includes(seatCode) ? "selected" : ""
                    }`}
                    onClick={() => !booked && toggleSeat(seatCode)}
                  >
                    {seatCode}
                  </button>
                ))}
              </div>
            ))}
          </div>

          <div className="legend">
            <div>
              <span className="seat booked"></span> Đã đặt
            </div>
            <div>
              <span className="seat selected"></span> Ghế bạn chọn
            </div>
            <div>
              <span className="seat normal"></span> Ghế thường
            </div>
            <div>
              <span className="seat vip"></span> Ghế VIP
            </div>
            <div>
              <span className="seat double"></span> Ghế đôi
            </div>
          </div>

          <div className="summary">
            <p>
              Ghế đã chọn: <span>{selected.join(", ") || "Chưa chọn"}</span>
            </p>
            <p>
              Tổng tiền:{" "}
              <span>
                {(selected.length * seatPrice).toLocaleString("vi-VN")}đ
              </span>
            </p>
          </div>

          <div className="actions">
            <button className="btn btn-outline" onClick={() => history.back()}>
              Quay lại
            </button>
            <button className="btn btn-red">Thanh toán</button>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
