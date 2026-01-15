import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Fruit from '../components/Fruits'
import Vegetables from '../components/Vegetables'
import Contact from '../components/Contact'
import Chatbot from '../components/Chatbot'

import { homeSection } from '../data/sections/HomeSection'
import { newsSection } from '../data/sections/NewsSection'
import { fruitsSection, fruitsList } from '../data/sections/FruitsSection'
import { vegetablesSection, vegetablesList } from '../data/sections/VegetablesSection'
import { contactSection } from '../data/sections/ContactSection'

import parse from 'html-react-parser'
import '../styles/Home.css'

function Home() {
    return (
        <>
            <Navbar />
            <div className='wrapper'>
                {/* home  */}
                <section id="home">
                    <img src={homeSection.image} />
                    <div className="kolom">
                        {parse(homeSection.content)}

                        {/* card konsultasi gejala tepat di bawah "Pelajari Lebih Lanjut" */}
                        <Chatbot />
                    </div>
                </section>
                {/* News*/}
                <section id="news">
                    <div className="kolom">
                        {parse(newsSection.content)}
                    </div>
                    <img src={newsSection.image} />
                </section>
                {/* Fruits */}
                <section id="fruits">
                    <div className="tengah">
                        <div className="kolom">
                            {parse(fruitsSection.content)}
                        </div>
                        <Fruit fruitsList={fruitsList} />
                    </div>
                </section>
                {/* Vegetables */}
                <section id="vegetables">
                    <div className="tengah">
                        <div className="kolom">
                            {parse(vegetablesSection.content)}
                        </div>
                        <Vegetables vegetablesList={vegetablesList} />
                    </div>
                </section>
            </div>
            <Contact contactSection={contactSection} />
            <Footer />
        </>
    )
}

export default Home