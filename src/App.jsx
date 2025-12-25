import React, { useState, useEffect } from "react";
import { Globe, Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";
import imagenHero from "../imagenes/fondo.jpg";

const LaLloviznaHotel = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-black text-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-sm border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Botón Reservar */}
            <button className="border-2 border-white px-6 py-2 text-sm font-light tracking-wider hover:bg-white hover:text-slate-900 transition-all duration-300">
              RESERVAR
            </button>

            {/* Logo Central */}
            <div className="text-center">
              <h1 className="text-3xl font-serif tracking-widest text-white">
                LA LLOVIZNA
              </h1>
              <p className="text-xs tracking-widest text-amber-100/90 mt-1">
                HOTEL & CASINO
              </p>
            </div>

            {/* Selector de Idioma */}
            <div className="flex items-center gap-2 text-sm">
              <Globe size={18} />
              <span>Español</span>
            </div>
          </div>

          {/* Menú de Navegación */}
          <div className="flex justify-center gap-8 mt-6 text-sm tracking-wide">
            <a
              href="#inicio"
              className="hover:text-amber-200 transition-colors"
            >
              INICIO
            </a>
            <a
              href="#espacios"
              className="hover:text-amber-200 transition-colors"
            >
              NUESTROS ESPACIOS
            </a>
            <a
              href="#hospedaje"
              className="hover:text-amber-200 transition-colors"
            >
              HOSPEDAJE
            </a>
            <a
              href="#comedor"
              className="hover:text-amber-200 transition-colors"
            >
              WHITE COMEDOR
            </a>
            <a
              href="#contacto"
              className="hover:text-amber-200 transition-colors"
            >
              CONTÁCTANOS
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section con Parallax */}
      <section id="inicio" className="relative h-screen overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${imagenHero})`,
            transform: `translateY(${scrollY * 0.5}px)`,
            filter: "brightness(0.6)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 to-black/60" />
        <div className="relative h-full flex items-center justify-center">
          <h2 className="text-6xl md:text-7xl font-serif italic text-white text-center px-4">
            Confort a orillas del caroní
          </h2>
        </div>
      </section>

      {/* Sección Bienvenida */}
      <section className="bg-black py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80"
              alt="Lobby"
              className="rounded-3xl shadow-2xl"
            />
          </div>
          <div>
            <h3 className="text-5xl font-serif mb-4">BIENVENIDO</h3>
            <div className="w-32 h-1 bg-amber-200 mb-6"></div>
            <p className="text-gray-300 leading-relaxed text-lg">
              Reinaugurado el 01 de Julio del 2023, La Llovizna Hotel & Casino
              abre sus puertas para brindar una experiencia extraordinaria.
              Ubicados a orillas del majestuoso río Caroní, ofrecemos una
              combinación perfecta de lujo, naturaleza y entretenimiento.
              Nuestras instalaciones renovadas incluyen habitaciones de primera
              clase, restaurante gourmet, casino de última generación y espacios
              únicos para eventos memorables.
            </p>
          </div>
        </div>
      </section>

      {/* Sección Destacados Circulares */}
      <section className="bg-slate-800 py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">
          {[
            {
              img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80",
              title: "ESPACIOS",
              link: "#espacios",
            },
            {
              img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
              title: "COMEDOR",
              link: "#comedor",
            },
            {
              img: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&q=80",
              title: "CONTÁCTANOS",
              link: "#contacto",
            },
          ].map((item, idx) => (
            <a
              href={item.link}
              key={idx}
              className="text-center group cursor-pointer"
            >
              <div className="w-64 h-64 mx-auto rounded-full overflow-hidden mb-6 transform transition-transform duration-500 group-hover:scale-110 group-hover:shadow-2xl">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="text-2xl font-light tracking-widest">
                {item.title}
              </h4>
            </a>
          ))}
        </div>
      </section>

      {/* Sección Habitaciones y Suites */}
      <section
        id="hospedaje"
        className="bg-gradient-to-b from-slate-900 to-black py-20 px-6"
      >
        <div className="max-w-6xl mx-auto">
          <h3 className="text-5xl font-serif text-center mb-4">
            Nuestras Suites
          </h3>
          <div className="w-32 h-1 bg-amber-200 mx-auto mb-12"></div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Suite Matrimonial",
                img: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&q=80",
                desc: "Elegancia y confort para dos",
              },
              {
                name: "Doble Deluxe",
                img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80",
                desc: "Amplitud y sofisticación",
              },
              {
                name: "Suite Presidencial",
                img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80",
                desc: "Lujo incomparable",
              },
            ].map((suite, idx) => (
              <div
                key={idx}
                className="bg-slate-800/50 rounded-lg overflow-hidden border border-slate-700/50 hover:border-amber-200/50 transition-all duration-300 group"
              >
                <div className="overflow-hidden">
                  <img
                    src={suite.img}
                    alt={suite.name}
                    className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-2xl font-light mb-2">{suite.name}</h4>
                  <p className="text-gray-400 mb-4">{suite.desc}</p>
                  <button className="border border-amber-200 text-amber-200 px-6 py-2 text-sm hover:bg-amber-200 hover:text-slate-900 transition-all duration-300">
                    Ver detalles
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sección Casino */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-slate-900/95 to-black" />
        <div className="relative max-w-4xl mx-auto text-center">
          <h3 className="text-6xl font-serif mb-6 text-amber-100">
            Casino & Entretenimiento
          </h3>
          <div className="w-32 h-1 bg-amber-200 mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 leading-relaxed mb-8">
            Experimente la emoción de nuestro casino de clase mundial. Disfrute
            de mesas de juego profesionales, máquinas de última generación y un
            ambiente exclusivo que combina elegancia con diversión. Nuestro
            equipo profesional está listo para brindarle una experiencia de
            entretenimiento inolvidable.
          </p>
          <button className="bg-amber-200 text-slate-900 px-10 py-4 text-lg font-medium hover:bg-amber-300 transition-all duration-300 shadow-lg">
            Descubrir más
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-slate-800 py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-12">
          {/* Columna 1: Logo y Descripción */}
          <div>
            <h4 className="text-2xl font-serif mb-2">LA LLOVIZNA</h4>
            <p className="text-xs text-amber-100/80 mb-4">HOTEL & CASINO</p>
            <p className="text-gray-400 text-sm">
              Lujo y confort a orillas del Caroní. Una experiencia inolvidable
              en el corazón de Puerto Ordaz.
            </p>
          </div>

          {/* Columna 2: Enlaces Rápidos */}
          <div>
            <h5 className="text-lg font-light mb-4 text-amber-200">
              Enlaces Rápidos
            </h5>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a
                  href="#inicio"
                  className="hover:text-amber-200 transition-colors"
                >
                  Inicio
                </a>
              </li>
              <li>
                <a
                  href="#hospedaje"
                  className="hover:text-amber-200 transition-colors"
                >
                  Habitaciones
                </a>
              </li>
              <li>
                <a
                  href="#casino"
                  className="hover:text-amber-200 transition-colors"
                >
                  Casino
                </a>
              </li>
              <li>
                <a
                  href="#comedor"
                  className="hover:text-amber-200 transition-colors"
                >
                  Restaurante
                </a>
              </li>
              <li>
                <a
                  href="#eventos"
                  className="hover:text-amber-200 transition-colors"
                >
                  Eventos
                </a>
              </li>
            </ul>
          </div>

          {/* Columna 3: Contacto */}
          <div>
            <h5 className="text-lg font-light mb-4 text-amber-200">Contacto</h5>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span>
                  Av. La Llovizna, Sector San Félix, Puerto Ordaz, Estado
                  Bolívar, Venezuela
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} />
                <span>+58 286 962-8800</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} />
                <span>info@lalloviznahotel.com</span>
              </li>
            </ul>
          </div>

          {/* Columna 4: Social y Newsletter */}
          <div>
            <h5 className="text-lg font-light mb-4 text-amber-200">Síguenos</h5>
            <div className="flex gap-4 mb-6">
              <a
                href="#"
                className="bg-slate-800 p-3 rounded-full hover:bg-amber-200 hover:text-slate-900 transition-all duration-300"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="bg-slate-800 p-3 rounded-full hover:bg-amber-200 hover:text-slate-900 transition-all duration-300"
              >
                <Facebook size={20} />
              </a>
            </div>
            <h6 className="text-sm mb-2 text-gray-300">Newsletter</h6>
            <div className="flex">
              <input
                type="email"
                placeholder="Tu email"
                className="bg-slate-800 px-4 py-2 text-sm flex-1 focus:outline-none focus:ring-1 focus:ring-amber-200"
              />
              <button className="bg-amber-200 text-slate-900 px-4 py-2 text-sm hover:bg-amber-300 transition-colors">
                →
              </button>
            </div>
          </div>
        </div>

        {/* Barra Copyright */}
        <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-slate-800 text-center text-sm text-gray-500">
          © 2024 La Llovizna Hotel & Casino. Todos los derechos reservados.
        </div>
      </footer>
    </div>
  );
};

export default LaLloviznaHotel;
