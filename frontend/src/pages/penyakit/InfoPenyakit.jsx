import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import penyakitData from "../../data/penyakit_final.json";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

import "../../styles/InfoPenyakit.css";

const cleanDiseaseName = (name = "") => {
  return name
    // hapus "Apa itu / Apa Itu" di awal
    .replace(/^Apa\s+itu\s+/i, "")
    .replace(/^Apa\s+Itu\s+/i, "")

    // hapus "Pengertian" di awal
    .replace(/^Pengertian\s+/i, "")

    // hapus "Penyakit" di awal
    .replace(/^Penyakit\s+/i, "")

    // hapus setelah tanda tanya
    .replace(/\?.*$/, "")

    // hapus setelah :, -, |
    .replace(/[:\-|].*$/, "")

    .trim();
};

function InfoPenyakit() {
  const [search, setSearch] = useState("");
  const [selectedLetter, setSelectedLetter] = useState("");

  const filteredData = useMemo(() => {
    let data = penyakitData;

    if (selectedLetter) {
      data = data.filter((p) =>
        // p.name?.toUpperCase().startsWith(selectedLetter)
      cleanDiseaseName(p.name)
        .toUpperCase()
        .startsWith(selectedLetter)
      );
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      data = data.filter((p) =>
        // p.name?.toLowerCase().includes(q)
      cleanDiseaseName(p.name)
        .toLowerCase()
        .includes(q)
      );
    }

    return data;
  }, [search, selectedLetter]);

  return (
    <>
      <Navbar />

      <div className="info-wrapper">
        <h1>Info Penyakit</h1>
        <p>Temukan informasi penyakit dengan mudah dan cepat.</p>

        {/* Search */}
        <div className="search-box">
          <input
            type="text"
            placeholder="Cari info penyakit..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Alphabet */}
        <div className="alphabet-nav">
          {"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((letter) => (
            <button
              key={letter}
              onClick={() =>
                setSelectedLetter(
                  selectedLetter === letter ? "" : letter
                )
              }
              className={selectedLetter === letter ? "active" : ""}
            >
              {letter}
            </button>
          ))}
        </div>

        {/* List */}
        <div className="penyakit-list">
          {filteredData.length > 0 ? (
            filteredData.map((p) => (
              <div key={p.slug} className="penyakit-item">
                <Link to={`/info-penyakit/${p.slug}`}>
                  <h3>{cleanDiseaseName(p.name)}</h3>
                  {/* <p>{p.short_desc}</p> */}
                </Link>
              </div>
            ))
          ) : (
            <p>Tidak ada data</p>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default InfoPenyakit;
