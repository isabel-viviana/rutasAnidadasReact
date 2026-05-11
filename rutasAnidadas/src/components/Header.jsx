import './Header.css'

function Header() {
    return (

        <header className="header">

            <div className="header__overlay"></div>

                <div className="header__content">

                    <span className="header__subtitle">
                        Nueva colección 2026
                    </span>

                    <h1 className="header__title">
                        Encuentra tu estilo perfecto
                    </h1>

                    <p className="header__text">
                        Descubre ropa moderna, accesorios premium y
                        tendencias exclusivas para hombre y mujer
                        en una experiencia visual moderna.
                    </p>

                    <div className="header__buttons">

                    <button className="header__button header__button--primary">
                        Explorar productos
                    </button>

                    <button className="header__button header__button--secondary">
                        Ver colección
                    </button>

                </div>

            </div>

            <div className="header__glow header__glow--one"></div>
            <div className="header__glow header__glow--two"></div>
        </header>
    )
}

export default Header