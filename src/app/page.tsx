import Image from "next/image";
import Header from "@/components/Header";
import Carousel from "@/components/Carousel";
import ProjectShowcase from "@/components/ProjectShowcase";

export default function Home() {
  return (
    <>
      <Header />

      {/* Hero */}
      <section
        id="inicio"
        className="relative flex min-h-screen items-center justify-center"
      >
        <Image
          src="/hero.png"
          alt="Construcción de casa de madera en Oxapampa"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 px-6 text-center text-white">
          <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Casas de madera en Oxapampa, construidas con tradición y calidad
            artesanal
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80">
            Diseñamos y construimos casas, cabañas y estructuras de madera a
            medida. Más de 35 años de experiencia trabajando la madera en
            Oxapampa.
          </p>
          <a
            href="#contacto"
            className="mt-8 inline-block rounded-full bg-white px-8 py-3 text-sm font-medium text-foreground transition-colors hover:bg-white/90"
          >
            Contáctanos
          </a>
        </div>
      </section>

      <ProjectShowcase />

      {/* Servicios */}
      <section className="bg-background px-6 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          {/* Intro + Cards en grid de 2 columnas */}
          <div className="grid md:grid-cols-[1fr_1.6fr] md:gap-20">
            {/* Columna izquierda: solo el texto pequeño */}
            <p className="text-[15px] leading-relaxed text-muted">
              Diseñamos y construimos casas a tu medida en Oxapampa.
            </p>

            {/* Columna derecha: texto grande + cards */}
            <div>
              <p className="font-serif text-[1.55rem] leading-[1.5] md:text-[1.75rem] lg:text-[2rem]">
                Ya sea una casa familiar, una cabaña o una vivienda moderna de
                madera, te ayudamos a hacerla realidad.{" "} Combinamos materiales
                sostenibles, diseño personalizado y experiencia artesanal para
                crear espacios únicos y en armonía con la naturaleza.
              </p>

              {/* Cards de servicios */}
              <div className="mt-14 grid grid-cols-2 gap-12">
                {/* Card 1 */}
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-beige">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-5 w-5 text-foreground"
                    >
                      <path d="M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.689Z" />
                      <path d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625A1.875 1.875 0 0 1 3.75 19.875v-6.198a.75.75 0 0 1 .091-.086L12 5.432Z" />
                    </svg>
                  </div>
                  <h3 className="mt-5 text-base font-semibold">
                    Casas tradicionales de madera
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    Inspiradas en la arquitectura alpina de Oxapampa, con
                    acabados artesanales y un encanto rústico inigualable.
                  </p>
                </div>

                {/* Card 2 */}
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-beige">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-5 w-5 text-foreground"
                    >
                      <path d="M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.689Z" />
                      <path d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625A1.875 1.875 0 0 1 3.75 19.875v-6.198a.75.75 0 0 1 .091-.086L12 5.432Z" />
                    </svg>
                  </div>
                  <h3 className="mt-5 text-base font-semibold">
                    Casas modernas sostenibles
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    Diseños contemporáneos que combinan madera, cemento y vidrio,
                    pensados para confort, durabilidad y conexión con el entorno.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Galería de proyectos */}
      <section className="bg-background px-6 pb-6">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-[1.6fr_1fr]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="/proyecto1.png"
              alt="Interior de casa de madera en construcción"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative overflow-hidden rounded-2xl">
            <Image
              src="/proyecto2.png"
              alt="Interior con vigas de madera"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Maquinaria */}
      <section className="bg-background px-6 py-6">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-beige">
          <div className="grid md:grid-cols-2">
            <div className="flex flex-col justify-center px-10 py-20 md:px-16 lg:px-20">
              <h2 className="font-serif text-[2.5rem] leading-[1.15] md:text-[3rem] lg:text-[3.5rem]">
                Maquinaria y experiencia al servicio de la madera
              </h2>
              <p className="mt-10 text-base leading-relaxed text-muted">
                Contamos con un{" "}
                <span className="font-semibold text-foreground">
                  equipo de maquinaria profesional
                </span>{" "}
                que nos permite trabajar la madera con precisión y seguridad en
                cada etapa del proceso.
              </p>
              <p className="mt-5 text-base leading-relaxed text-muted">
                Estas herramientas complementan nuestro trabajo artesanal y nos
                ayudan a lograr cortes limpios, uniones firmes y un acabado de
                calidad en cada casa que construimos.
              </p>
            </div>
            <div className="relative min-h-[400px] md:min-h-[500px] overflow-hidden">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 h-full w-full object-cover"
              >
                <source src="/video1.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </section>
      {/* Detalles */}
      <section className="bg-background py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-serif text-[2.5rem] leading-tight md:text-[3rem]">
            Detalles que marcan la diferencia
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
            Cada casa refleja un trabajo artesanal hecho con precisión y respeto
            por la madera. Nuestros acabados destacan por su durabilidad,
            textura natural y belleza atemporal.
          </p>
        </div>
        <div className="mt-12 pl-6">
          <Carousel />
        </div>
      </section>
    </>
  );
}
