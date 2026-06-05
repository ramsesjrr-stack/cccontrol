import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">

      {/* Encabezado */}
      <header className="bg-amber-700 text-white">
        <div className="max-w-6xl mx-auto p-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold">C&C Muebles</h1>

          <nav className="space-x-6">
            <a href="#inicio">Inicio</a>
            <a href="#nosotros">Nosotros</a>
            <a href="#productos">Tocadores</a>
            <a href="#contacto">Contacto</a>
          </nav>
        </div>
      </header>

      {/* Banner Principal */}
<section
  id="inicio"
  className="bg-amber-600 text-white text-center py-20"
>
  <Image
    src="/logo.png"
    alt="C&C Muebles"
    width={250}
    height={250}
    className="mx-auto mb-6"
  />

  <h2 className="text-5xl font-bold mb-4">
    Tocadores Modernos Hechos en Querétaro
  </h2>
  <p className="text-xl">
  Fabricamos y vendemos tocadores con diseño, calidad y estilo.
</p>
      </section>

      {/* Nosotros */}
      <section
        id="nosotros"
        className="max-w-5xl mx-auto p-10"
      >
        <h2 className="text-4xl font-bold text-center mb-6">
          ¿Quiénes somos?
        </h2>

        <p className="text-lg text-center">
          En C&C Muebles fabricamos y vendemos tocadores modernos,
          elegantes y funcionales. Cada pieza es elaborada con atención
          al detalle para ofrecer calidad, estilo y durabilidad.
          Realizamos entregas en todo Querétaro y trabajamos para que
          cada cliente encuentre el tocador ideal para su espacio.
        </p>
      </section>

      {/* Tocadores */}
      <section
        id="productos"
        className="max-w-6xl mx-auto p-10"
      >
        <h2 className="text-4xl font-bold text-center mb-10">
          Nuestros Tocadores
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-xl shadow text-center">
            ✨
            <h3 className="font-bold mt-3">
              Tocadores Modernos
            </h3>
          </div>

          <div className="bg-white p-6 rounded-xl shadow text-center">
            💄
            <h3 className="font-bold mt-3">
              Tocadores con Espejo
            </h3>
          </div>

          <div className="bg-white p-6 rounded-xl shadow text-center">
            💡
            <h3 className="font-bold mt-3">
              Tocadores con Luces LED
            </h3>
          </div>

          <div className="bg-white p-6 rounded-xl shadow text-center">
            🪵
            <h3 className="font-bold mt-3">
              Tocadores Personalizados
            </h3>
          </div>
        </div>
      </section>

      {/* Ventajas */}
      <section className="bg-amber-50 p-10">
        <h2 className="text-3xl font-bold text-center mb-6">
          ¿Por qué elegirnos?
        </h2>

        <div className="grid md:grid-cols-3 gap-6 text-center">
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-bold mb-2">
              🛠️ Fabricación Propia
            </h3>

            <p>
              Diseñamos y fabricamos nuestros propios tocadores.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-bold mb-2">
              🚚 Entregas en Querétaro
            </h3>

            <p>
              Llevamos tu tocador hasta tu domicilio.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-bold mb-2">
              ✨ Diseños Modernos
            </h3>

            <p>
              Tocadores elegantes y funcionales para cualquier espacio.
            </p>
          </div>
        </div>
      </section>

      {/* Horario */}
      <section className="bg-white p-10">
        <h2 className="text-3xl font-bold text-center mb-4">
          Horario de Atención
        </h2>

        <p className="text-center">
          Lunes a Sábado: 9:00 AM - 7:00 PM
        </p>
      </section>

      {/* Cotización */}
      <section className="p-10 text-center bg-gray-50">
        <h2 className="text-4xl font-bold mb-4">
          Solicita tu Cotización
        </h2>

        <p className="mb-6">
          Contáctanos por WhatsApp y con gusto te atenderemos.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/524425928583"
            target="_blank"
            className="bg-green-600 text-white px-6 py-4 rounded-lg"
          >
            WhatsApp 442 592 8583
          </a>

          <a
            href="https://wa.me/524427182379"
            target="_blank"
            className="bg-green-600 text-white px-6 py-4 rounded-lg"
          >
            WhatsApp 442 718 2379
          </a>
        </div>
      </section>

      {/* Contacto */}
      <section
        id="contacto"
        className="p-10 text-center"
      >
        <h2 className="text-4xl font-bold mb-4">
          Contacto
        </h2>

        <p className="mb-2">
          📍 Calle Acamapichtli, Querétaro
        </p>

        <p className="mb-2">
          📞 442 592 8583
        </p>

        <p>
          📞 442 718 2379
        </p>
      </section>

      {/* Botón flotante */}
      <a
        href="https://wa.me/524425928583"
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 text-white px-5 py-4 rounded-full shadow-lg"
      >
        WhatsApp
      </a>

      {/* Pie */}
      <footer className="bg-gray-900 text-white text-center p-6">
        © 2026 C&C Muebles - Fabricación y venta de tocadores en Querétaro
      </footer>

    </main>
  );
}