import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import ArtikelList from "./pages/artikel/Index.jsx";
import ArtikelDetail from "./pages/artikel/Detail.jsx";
import InfoPenyakit from "./pages/penyakit/InfoPenyakit.jsx";
import DetailPenyakit from "./pages/penyakit/DetailPenyakit.jsx";

import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/artikel" element={<ArtikelList />} />
      <Route path="/artikel/:slug" element={<ArtikelDetail />} />
      <Route path="/info-penyakit" element={<InfoPenyakit />} />
      <Route path="/info-penyakit/:slug" element={<DetailPenyakit />} />
    </Routes>
  );
}

export default App;
