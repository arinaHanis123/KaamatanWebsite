import { BrowserRouter, Routes, Route } from "react-router-dom";
import BackgroundMusic from "./components/BackgroundMusic";
import Home from "./pages/home";
import Explore from "./pages/explore";
import Sulam from "./pages/sulam";
import Hum from "./pages/huminodun";
import Hinava from "./pages/hinava";
import Sumazau from "./pages/sumazau";
import Traditional from "./pages/traditional";

function App() {
  return (
    <BrowserRouter>
      <BackgroundMusic />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/sulam" element={<Sulam />} />
        <Route path="/huminodun" element={<Hum />} />
        <Route path="/hinava" element={<Hinava />} />
        <Route path="/sumazau" element={<Sumazau />} />
        <Route path="/traditional" element={<Traditional />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;