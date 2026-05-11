import { Link, Outlet } from 'react-router-dom'

import './Productos.css'

function Productos() {

    return (

        <main className="productos">

            <section className="productos__hero">

                <span className="productos__subtitle">
                    Catálogo premium
                </span>

                <h1 className="productos__title">
                    Explora nuestros productos
                </h1>

                <p className="productos__description">
                    Descubre categorías modernas con estilos únicos
                    y productos diseñados para una experiencia visual
                    elegante y dinámica.
                </p>

            </section>

            <section className="productos__categories">

                <article className="productos__card">

                    <div className="productos__card-glow"></div>

                    <span className="productos__tag">
                        Hombre
                    </span>

                    <h2 className="productos__card-title">
                        Moda Masculina
                    </h2>

                    <p className="productos__card-text">
                        Camisas oversize, relojes minimalistas,
                        tenis urbanos y accesorios modernos.
                    </p>

                    <Link to="/productos/hombre" className="productos__button">
                        Ver colección
                    </Link>

                </article>

                <article className="productos__card">

                    <div className="productos__card-glow"></div>

                    <span className="productos__tag">
                        Mujer
                    </span>

                    <h2 className="productos__card-title">
                        Moda Femenina
                    </h2>

                    <p className="productos__card-text">
                        Vestidos elegantes, bolsos premium,
                        accesorios modernos y diseños exclusivos.
                    </p>

                    <Link to="/productos/mujer" className="productos__button">
                        Ver colección
                    </Link>

                </article>

            </section>

            <section className="productos__nested">

                <Outlet />

            </section>

        </main>
    )
}

export default Productos