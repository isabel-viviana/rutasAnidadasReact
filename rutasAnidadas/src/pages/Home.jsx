import { Link } from 'react-router-dom'

import './Home.css'

function Home() {
    return (

        <main className="home">

            <section className="home__top">

                <div className="home__top-content">

                    <span className="home__subtitle">
                        Tendencias exclusivas
                    </span>

                    <h1 className="home__title">
                        Descubre una nueva experiencia de moda
                    </h1>

                    <p className="home__description">
                        Encuentra productos modernos, estilos únicos y
                        accesorios premium con una experiencia visual
                        dinámica y elegante.
                    </p>

                </div>

            </section>

            <section className="home__categories">

                <h2 className="home__section-title">
                    Categorías principales
                </h2>

                <div className="home__cards">

                    <article className="home__card">

                        <div className="home__card-glow"></div>

                        <h3 className="home__card-title">
                            Hombre
                        </h3>

                        <p className="home__card-text">
                            Descubre ropa masculina moderna,
                            elegante y urbana.
                        </p>

                        <Link to="/productos/hombre" className="home__card-button">
                            Explorar
                        </Link>

                    </article>

                    <article className="home__card">

                        <div className="home__card-glow"></div>

                        <h3 className="home__card-title">
                            Mujer
                        </h3>

                        <p className="home__card-text">
                            Moda femenina con diseños exclusivos,
                            modernos y sofisticados.
                        </p>

                        <Link to="/productos/mujer" className="home__card-button">
                            Explorar
                        </Link>

                    </article>

                </div>

            </section>

            <section className="home__features">

                <div className="home__feature">

                    <h3 className="home__feature-number">
                        +500
                    </h3>

                    <p className="home__feature-text">
                        Productos modernos disponibles
                    </p>

                </div>

                <div className="home__feature">

                    <h3 className="home__feature-number">
                        24/7
                    </h3>

                    <p className="home__feature-text">
                        Atención personalizada
                    </p>

                </div>

                <div className="home__feature">

                    <h3 className="home__feature-number">
                        +10K
                    </h3>

                    <p className="home__feature-text">
                        Clientes satisfechos
                    </p>

                </div>

            </section>

        </main>
    )
}

export default Home