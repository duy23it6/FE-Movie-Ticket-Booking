import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MovieDetail from "./pages/MovieDetail"
import ChooseSeat from "./pages/ChooseSeat";
import "./styles/style.css"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MovieDetail />} />
        <Route path="/choose-seat" element={<ChooseSeat />} />
      </Routes>
    </Router>
  );
}

export default App;
