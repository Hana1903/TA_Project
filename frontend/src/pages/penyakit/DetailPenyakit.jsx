import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import penyakitData from "../../data/penyakit_final.json";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import "../../styles/DetailPenyakit.css";

const renderSection = (section) => {
  if (!section) return null;

  return (
    <>
      {section.paragraphs?.map((p, i) => (
        <p key={`p-${i}`}>{p}</p>
      ))}

      {section.items?.length > 0 && (
        <ul>
          {section.items.map((item, i) => (
            <li key={`i-${i}`}>{item}</li>
          ))}
        </ul>
      )}
    </>
  );
};

function DetailPenyakit() {
  const { slug } = useParams();
  const [sources, setSources] = useState([]);

  const penyakit = penyakitData.find((p) => p.slug === slug);

  useEffect(() => {
    fetch("/seeds.txt")
      .then((res) => res.text())
      .then((text) => {
        const slugKey = slug.replace("-", " "); // abses-paru → abses paru
        const mainWord = slugKey.split(" ")[0]; // ambil kata utama

        const urls = text
          .split("\n")
          .map((x) => x.trim())
          .filter((url) => url !== "")
          .filter((url) => url.toLowerCase().includes(mainWord));

        setSources(urls.slice(0, 5));
      });
  }, [slug]);

  if (!penyakit) {
    return (
      <>
        <Navbar />
        <p style={{ padding: 40, textAlign: "center" }}>
          Data penyakit tidak ditemukan
        </p>
        <Footer />
      </>
    );
  }

  const { sections } = penyakit;

  return (
    <>
      <Navbar />

      <div className="article-wrapper">
        <h1 className="disease-title">
          {penyakit.name.split(" - ")[0]}
        </h1>

        <div className="disease-subtitle">
          Gejala, Penyebab, Diagnosis, Pengobatan & Pencegahan
        </div>

        <h3>Pengertian</h3>
        {renderSection(sections.pengertian)}

        <h3>Gejala</h3>
        {renderSection(sections.gejala)}

        <h3>Penyebab</h3>
        {renderSection(sections.penyebab)}

        <h3>Diagnosis</h3>
        {renderSection(sections.diagnosis)}

        <h3>Pengobatan</h3>
        {renderSection(sections.pengobatan)}

        <h3>Pencegahan</h3>
        {renderSection(sections.pencegahan)}

        {sources.length > 0 && (
          <div className="article-source">
            <h4>Sumber Referensi</h4>
            <ul>
              {sources.map((s, i) => (
                <li key={i}>
                  <a href={s} target="_blank" rel="noopener noreferrer">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}

export default DetailPenyakit;
