import { useParams, useNavigate } from "react-router-dom";
import { articles } from "../../data/Artikel.js";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Contact from "../../components/Contact";
import { contactSection } from "../../data/sections/ContactSection";

import "../../styles/ArtikelDetail.css";
import "../../styles/Home.css";

export default function ArtikelDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const artikel = articles.find((a) => a.slug === slug);

  if (!artikel) return <p>Artikel tidak ditemukan.</p>;

  return (
    <>
      <Navbar />

      <div className="wrapper">
        <div className="detail-container">
          <div className="detail-card">
            {/* Judul utama */}
            <h1 className="detail-title">
              <img src={artikel.icon} alt="icon" className="detail-icon" />
              {artikel.title}
            </h1>

            <div className="detail-box">
              {/* Subtitle */}
              <h2 className="detail-subtitle">{artikel.subtitle}</h2>

              {/* Quote */}
              <div
                className="detail-quote"
                dangerouslySetInnerHTML={{ __html: artikel.quote }}
              />

              {/* Gambar */}
              <img
                src={artikel.detailImage}
                alt={artikel.title}
                className="detail-image"
              />

              <hr />

              {/* Konten utama */}
              <div
                className="detail-content"
                dangerouslySetInnerHTML={{ __html: artikel.content }}
              />

              {/* Tombol navigasi */}
              <div className="detail-buttons">
                <button onClick={() => navigate(-1)} className="btn btn-primary">
                  ⬅ Kembali ke Artikel
                </button>
                {artikel.source && (
                  <a
                    href={artikel.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-info"
                  >
                    Lihat Sumber Terpercaya
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Contact contactSection={contactSection} />
      <Footer />
    </>
  );
}
