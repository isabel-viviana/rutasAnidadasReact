import './Footer.css'

function Footer() {
    return (

        <footer className="footer">

            <div className="footer__container">

                <div className="footer__brand">

                <h2 className="footer__logo">
                    StyleStore
                </h2>

                <p className="footer__description">
                    Plataforma moderna desarrollada con React,
                    Vite y React Router DOM utilizando rutas
                    dinámicas y diseño responsive.
                </p>

                </div>

                <div className="footer__section">

                    <h3 className="footer__title">
                        Navegación
                    </h3>

                    <ul className="footer__list">

                        <li className="footer__item">
                            Inicio
                        </li>

                        <li className="footer__item">
                            Productos 
                        </li>

                        <li className="footer__item">
                            Contacto
                        </li>
                    </ul>
                </div>

                <div className="footer__section">

                    <h3 className="footer__title">
                        Contacto
                    </h3>

                    <ul className="footer__list">

                        <li className="footer__item">
                            soporte@stylestore.com
                        </li>

                        <li className="footer__item">
                            +57 300 000 0000
                        </li>

                        <li className="footer__item">
                            Colombia
                        </li>
                    </ul>

                </div>

            </div>

            <div className="footer__bottom">

                <p className="footer__copy">
                    © 2026 StyleStore | React Router DOM
                </p>

            </div>

        </footer>
    )
}

export default Footer