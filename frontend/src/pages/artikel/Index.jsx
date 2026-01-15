import { Link } from 'react-router-dom'
import { articles } from '../../data/Artikel.js'

import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import Contact from '../../components/Contact'
import { contactSection } from '../../data/sections/ContactSection'

import '../../styles/Artikel.css'
import '../../styles/Home.css'

export default function ArtikelList() {
  return (
    <>
      <Navbar />

      {/* Wrapper supaya tidak mepet kiri kanan */}
      <div className="wrapper">
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((item) => (
            <div key={item.slug} className="artikel-card">
              <img src={item.thumbnail} alt={item.title} className="artikel-card-img" />
              <h3>{item.title}</h3>
              <p>{item.excerpt}</p>
              <Link to={`/artikel/${item.slug}`}>
                <button className="btn-artikel">Baca Selengkapnya</button>
              </Link>
            </div>
          ))}
        </div>
      </div>

      <Contact contactSection={contactSection} />
      <Footer />
    </>
  )
}
