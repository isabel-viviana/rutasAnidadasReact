import { Link } from 'react-router-dom'

import './Navbar.css'

function Navbar() {

    return (

        <nav className="navbar">

            <div className="navbar__logo">

                <div className="navbar__circle"></div>

                <h2 className="navbar__title">
                    StyleStore
                </h2>

            </div>

            <ul className="navbar__menu">

                <li className="navbar__item">

                    <Link to="/" className="navbar__link">
                        Inicio
                    </Link>

                </li>

                <li className="navbar__item">

                    <Link to="/productos" className="navbar__link">
                        Productos
                    </Link>

                </li>

                <li className="navbar__item">

                    <Link to="/contacto" className="navbar__link">
                        Contacto
                    </Link>

                </li>
            </ul>
        </nav>
    )

}

export default Navbar