import { Link } from "react-router-dom";
import '../styles/Navbar.css'

function Navbar() {
    return (
        <nav>
            <div className="wrapper">
                <div className="logo"><Link to="/">MedicalChat</Link></div>
                <div className="menu">
                    <ul>
                        <li><Link to="/">Beranda</Link></li>
                        <li><a href="#news">Berita</a></li>
                        <li><a href="#fruits">Info Buah</a></li>
                        <li><a href="#vegetables">Info Sayuran</a></li>
                        <li><a href="#contact">Contact</a></li>
                        <li><a href="" className="tbl-biru">Login/Daftar</a></li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
