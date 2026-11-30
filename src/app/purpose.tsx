export function Purpose() {
  return (
    <section
      id="purpose"
      aria-labelledby="purpose-heading"
      className="border-b border-white/10 bg-[#11141A] px-6 py-20 sm:px-10 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-[#22D3EE]">
            Nuestra dirección
          </p>
          <h2
            id="purpose-heading"
            className="text-balance text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl"
          >
            Visión y misión
          </h2>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          <article className="rounded-3xl border border-white/10 bg-[#090D13] p-7 sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
              Visión
            </p>
            <p className="mt-5 text-base leading-8 text-[#c1cbcc]">
              Society . E X E aspira a consolidarse como una firma de referencia
              en seguridad bancaria y arquitectura criptográfica, reconocida
              por desarrollar soluciones de autenticación y protección
              transaccional sometidas a validación técnica independiente y
              alineadas con los estándares internacionales de certificación más
              exigentes del sector financiero.
            </p>
          </article>
          <article className="rounded-3xl border border-[#22D3EE]/20 bg-[radial-gradient(ellipse_at_100%_0%,rgba(34,211,238,0.08),transparent_45%),#090D13] p-7 sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
              Misión
            </p>
            <p className="mt-5 text-base leading-8 text-[#c1cbcc]">
              Diseñar, investigar y desarrollar soluciones de ciberseguridad
              para instituciones financieras que respondan a las amenazas
              reales del fraude digital contemporáneo, apoyándose en estándares
              consolidados de la industria de pagos y en una trayectoria de
              experiencia técnica directa, bajo un compromiso permanente de
              transparencia técnica y regulatoria.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Purpose;
