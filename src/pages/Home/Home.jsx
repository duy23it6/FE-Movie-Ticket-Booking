import React from "react";
import "./Home.css";
import Header from "../../components/Header/Header";
import Banner from "../../components/Banner/Banner";
import FilmList from "../../components/FilmList/FilmList";
import Promo from "../../components/Promotion/Promo";
import Event from "../../components/Event/Event";
import Footer from "../../components/Footer/Footer";
import Space from "../../components/Space/Space"
import { nav, nowShowing, comingSoon, promos, events } from "../../data/filmData";

export default function Home() {
  return (
    <div>
      <Header nav={nav} />
      <Banner banner={"/src/assets/banner.jpg"} />
      <div className="content">
        <div className="left">
          <FilmList title="Phim đang chiếu" films={nowShowing} />
          <Space />
          <FilmList title="Phim sắp chiếu" films={comingSoon} />
        </div>
        <div className="right">
          <Promo promos={promos} />
          <Event events={events} />
        </div>
      </div>
      <Footer />
    </div>
  );
}
