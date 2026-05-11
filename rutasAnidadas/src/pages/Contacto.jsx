import './Contacto.css'

function Contacto() {
    return (

        <main className="contacto">

            <section className="contacto__hero">

                <span className="contacto__subtitle">
                    Atención personalizada
                </span>

                <h1 className="contacto__title">
                    Contáctanos
                </h1>

                <p className="contacto__description">
                    Nuestro equipo está disponible para ayudarte,
                    resolver dudas y brindarte información sobre
                    nuestros productos y servicios.
                </p>

            </section>

            <section className="contacto__container">

                <form className="contacto__form">

                    <div className="contacto__group">

                        <label className="contacto__label">
                        Nombre completo
                        </label>

                        <input 
                        type="text"
                        placeholder="Ingresa tu nombre"
                        className="contacto__input"
                        />

                    </div>

                    <div className="contacto__group">

                        <label className="contacto__label">
                            Correo electrónico
                        </label>

                        <input
                        type="email"
                        placeholder="Ingresa tu correo"
                        className="contacto__input"
                        />

                    </div>

                    <div className="contacto__group">

                        <label className="contacto__label">
                            Mensaje
                        </label>

                        <textarea
                        placeholder="Escribe tu mensaje"
                        className="contacto__textarea"
                        ></textarea>

                    </div>

                    <button className="contacto__button">
                        Enviar mensaje
                    </button>

                </form>

            </section>

        </main>
    )
}

export default Contacto