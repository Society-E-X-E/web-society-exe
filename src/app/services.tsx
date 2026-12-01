import services from "./services-data.json";

type Service = {
  title: string;
  description: string;
  image: string;
};

function ServiceCard({ service }: { service: Service }) {
  const message = encodeURIComponent(
    `Hola, quisiera conversar sobre ${service.title}.`,
  );

  return (
    <article className="group overflow-hidden rounded-2xl border border-white/10 bg-[#11141A] transition-colors hover:border-[#22D3EE]/40">
      <img
        src={service.image}
        alt=""
        aria-hidden="true"
        width="2160"
        height="2160"
        loading="lazy"
        className="aspect-square w-full object-cover"
      />
      <div className="flex h-full flex-col p-5 sm:p-6">
        <h3 className="text-balance text-lg font-semibold leading-7 text-white">
          {service.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-7 text-[#a6b0b2]">
          {service.description}
        </p>
        <a
          href={`https://wa.me/573223213752?text=${message}`}
          aria-label={`Consultar sobre ${service.title}`}
          className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#79eae4] transition-colors hover:text-white"
        >
          Consultar servicio <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#090D13] px-6 py-20 sm:px-10 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-[#22D3EE]">
            Catálogo de servicios
          </p>
          <h2
            id="services-heading"
            className="text-balance text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl"
          >
            Ciberseguridad y arquitectura financiera, en el centro.
          </h2>
          <p className="mt-5 text-base leading-8 text-[#9ca8aa]">
            Servicios profesionales organizados alrededor de la seguridad
            financiera y la arquitectura tecnológica.
          </p>
        </div>

        <div>
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#22D3EE]">
                Oferta principal
              </p>
              <h3 className="mt-2 text-xl font-semibold text-white sm:text-2xl">
                Ciberseguridad, FinTech y arquitectura financiera
              </h3>
            </div>
            <span className="hidden font-mono text-xs text-[#718083] sm:block">
              01 — {String(services.primary.length).padStart(2, "0")}
            </span>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.primary.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-10">
          <div className="mb-6 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#829093]">
              Servicio estratégico adicional
            </p>
            <h3 className="mt-2 text-xl font-semibold text-white sm:text-2xl">
              Ingeniería de software Full Stack
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#9ca8aa]">
              Diseño UI/UX, desarrollo web y móvil e ingeniería a medida como
              complemento para clientes que necesitan acompañamiento en todo el
              ciclo de sus productos digitales.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.fullStack.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
