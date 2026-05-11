import './Mujer.css'

function Mujer() {
    return (

        <main className="mujer">

            <section className="mujer__hero">

                <span className="mujer__subtitle">
                    Colección femenina
                </span>

                <h1 className="mujer__title">
                    Elegancia y estilo moderno
                </h1>

                <p className="mujer__description">
                    Descubre diseños exclusivos, accesorios modernos
                    y prendas sofisticadas con acabados premium.
                </p>

            </section>

            <section className="mujer__products">

                <article className="mujer__card">

                    <div className="mujer__glow"></div>

                    <span className="mujer__category">
                        Premium
                    </span>

                    <h2 className="mujer__product-name">
                        Bolso Luxury Pink
                    </h2>

                    <p className="mujer__product-description">
                        Diseño elegante con acabados modernos
                        y estilo minimalista.
                    </p>

                    <button className="mujer__button">
                        Comprar ahora
                    </button>

                </article>

                <article className="mujer__card">

                    <div className="mujer__glow"></div>

                    <span className="mujer__category">
                        Tendencia
                    </span>

                    <h2 className="mujer__product-name">
                        Vestido Moon Light
                    </h2>

                    <p className="mujer__product-description">
                        Diseño moderno y sofisticado ideal
                        para ocasiones especiales.
                    </p>

                    <button className="mujer__button">
                        Comprar ahora
                    </button>

                </article>

            </section>

        </main>
    )
}

export default Mujer