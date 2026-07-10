const domains = [
  {
    title: "Solutions Architecture",
    description: "Designing end-to-end resilient systems.",
  },
  {
    title: "Enterprise LangGraph",
    description: "Orchestrating complex, multi-agent AI workflows.",
  },
  {
    title: "Edge Architecture",
    description: "Deploying low-latency, decentralized processing.",
  },
  {
    title: "ESG in AI",
    description:
      "Building responsible, sustainable, and transparent AI governance.",
  },
] as const;

export default function Home() {
  return (
    <div className="flex min-h-full flex-col bg-white text-black">
      <header className="animate-fade-in border-b border-neutral-200">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 sm:px-10 lg:px-16">
          <p className="text-sm font-semibold tracking-[0.18em] uppercase">
            34 Core
          </p>
          <a
            href="#contact"
            className="text-sm font-medium text-neutral-600 underline-offset-4 transition-opacity hover:text-black hover:underline"
          >
            Contact
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-neutral-200">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-24 sm:px-10 sm:py-32 lg:px-16 lg:py-40">
            <div className="max-w-3xl space-y-8">
              <h1 className="animate-fade-up text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl lg:leading-[1.08]">
                Building Scalable AI &amp; Edge Foundations.
              </h1>
              <p className="animate-fade-up delay-1 max-w-2xl text-lg leading-relaxed text-neutral-600 sm:text-xl sm:leading-relaxed">
                Transforming complex requirements into robust architectures.
                Specializing in LangGraph, Edge Computing, and ESG-compliant
                Systems for enterprise scale.
              </p>
              <div className="animate-fade-up delay-2">
                <a
                  href="#contact"
                  className="inline-flex h-12 items-center justify-center bg-black px-8 text-sm font-medium tracking-wide text-white transition-opacity hover:opacity-80"
                >
                  Book a Strategy Call
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* The Core */}
        <section className="border-b border-neutral-200">
          <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-24 sm:px-10 sm:py-28 lg:grid-cols-12 lg:gap-16 lg:px-16">
            <div className="lg:col-span-4">
              <h2 className="text-sm font-semibold tracking-[0.18em] text-neutral-500 uppercase">
                The Core
              </h2>
              <p className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                The 34 Core Architecture Method
              </p>
            </div>
            <div className="lg:col-span-8">
              <p className="max-w-2xl text-lg leading-relaxed text-neutral-600 sm:text-xl sm:leading-relaxed">
                As a Senior Solutions Architect acting as an independent
                contractor, I partner with US tech companies to build the
                underlying infrastructure that makes Artificial Intelligence
                efficient, sustainable, and reliable. My approach targets the
                core of your systems, ensuring high-performance deployments that
                align with strict governance and business goals.
              </p>
            </div>
          </div>
        </section>

        {/* Specialized Domains */}
        <section className="border-b border-neutral-200">
          <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:px-10 sm:py-28 lg:px-16">
            <h2 className="text-sm font-semibold tracking-[0.18em] text-neutral-500 uppercase">
              Specialized Domains
            </h2>
            <ul className="mt-12 grid border-t border-neutral-200 sm:grid-cols-2">
              {domains.map((domain, index) => (
                <li
                  key={domain.title}
                  className={`border-b border-neutral-200 py-10 ${
                    index % 2 === 0
                      ? "sm:border-r sm:pr-10 lg:pr-16"
                      : "sm:pl-10 lg:pl-16"
                  }`}
                >
                  <p className="text-xs font-medium tracking-[0.16em] text-neutral-400 uppercase">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight sm:text-2xl">
                    {domain.title}
                  </h3>
                  <p className="mt-3 max-w-sm text-base leading-relaxed text-neutral-600">
                    {domain.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      {/* Footer / Contact */}
      <footer
        id="contact"
        className="animate-fade-in delay-3 bg-black text-white"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-16 sm:px-10 sm:py-20 lg:flex-row lg:items-end lg:justify-between lg:px-16">
          <div className="max-w-md space-y-3">
            <p className="text-sm font-semibold tracking-[0.18em] uppercase">
              34 Core
            </p>
            <p className="text-lg leading-relaxed text-neutral-300">
              Available for B2B contracts (W-8BEN compliant).
            </p>
          </div>
          <nav className="flex flex-col gap-4 sm:flex-row sm:gap-10">
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium underline-offset-4 transition-opacity hover:underline hover:opacity-70"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium underline-offset-4 transition-opacity hover:underline hover:opacity-70"
            >
              GitHub
            </a>
            <a
              href="mailto:hello@34core.dev"
              className="text-sm font-medium underline-offset-4 transition-opacity hover:underline hover:opacity-70"
            >
              Email: hello@34core.dev
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
