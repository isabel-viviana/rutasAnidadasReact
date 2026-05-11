import './Hombre.css'

function Hombre() {
    return (

        <main className="hombre">

            <section className="hombre__hero">

                <span className="hombre__subtitle">
                    Colección masculina
                </span>

                <h1 className="hombre__title">
                    Moda moderna para hombre
                </h1>

                <p className="hombre__description">
                    Explora productos urbanos, minimalistas y elegantes
                    con diseños modernos y materiales premium.
                </p>

            </section>

            <section className="hombre__products">

                <article className="hombre__card">

                    <div className="hombre__glow"></div>

                    <span className="hombre__category">
                        Oversize
                    </span>

                    <h2 className="hombre__product-name">
                        Camisa Urban Black
                    </h2>

                    <p className="hombre__product-description">
                        Diseño moderno con ajuste oversize y
                        acabado premium.
                    </p>

                    <button className="hombre__button">
                        Comprar ahora
                    </button>

                </article>

                <article className="hombre__card">

                    <div className="hombre__glow"></div>

                    <span className="hombre__category">
                        Minimalista
                    </span>

                    <h2 className="hombre__product-name">
                        Reloj Silver Pro
                    </h2>

                    <p className="hombre__product-description">
                        Accesorio elegante con diseño moderno
                        y acabado metálico.
                    </p>

                    <button className="hombre__button">
                        Comprar ahora
                    </button>

                </article>

            </section>

        </main>
    )
}

export default Hombre