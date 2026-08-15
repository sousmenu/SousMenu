import { Users, Wrench, Trophy } from "lucide-react";

const steps = [
  {
    step: "STEP 1",
    title: "Configuriamo noi il tuo menu",
    description:
      "Ci mandi il menu così com'è: piatti, prezzi, descrizioni. Ci pensiamo noi a impostare tutto e a metterlo online, senza che tu debba toccare pannelli di amministrazione.",
    icon: Users,
    highlighted: false,
  },
  {
    step: "STEP 2",
    title: "Assistenza dedicata all'attivazione",
    description:
      "Siamo al tuo fianco durante l'attivazione: verifichiamo insieme che tutto funzioni, dal QR code alla visualizzazione su mobile, e rispondiamo a ogni dubbio in tempo reale.",
    icon: Wrench,
    highlighted: false,
  },
  {
    step: "STEP 3",
    title: "Lo provi gratis, senza vincoli",
    description:
      "Non ti chiediamo di fidarti. Ti chiediamo di provarlo per un mese, sul tuo locale, con il tuo menu vero. Se non ti convince, lo disattivi quando vuoi.",
    icon: Trophy,
    highlighted: true,
  },
];

export default function ValueProposition() {
  return (
    <section
      id="value-proposition"
      className="relative overflow-hidden bg-transparent py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-base/7 font-semibold text-primary">
            Come funziona
          </h2>
          <p className="mt-2 text-4xl font-semibold tracking-tight text-pretty text-gray-900 sm:text-5xl">
            Tu pensa al tuo locale, al menu pensiamo noi
          </p>
          <p className="mt-6 text-lg/8 text-gray-600">
            Dall'inserimento dei piatti alla pubblicazione online, ti
            accompagniamo in ogni passaggio. In pochi giorni avrai un menu
            digitale pronto per i tuoi clienti.
          </p>
        </div>

        <div className="relative mx-auto mt-16 max-w-4xl sm:mt-20">
          <div
            aria-hidden="true"
            className="absolute top-4 bottom-4 left-6 w-px bg-gray-500/20 md:left-8"
          />
          <div className="space-y-10 md:space-y-14">
            {steps.map(
              ({ step, title, description, icon: Icon, highlighted }) => (
                <div key={step} className="relative pl-20 md:pl-24">
                  <div
                    className={`absolute top-0 left-0 flex size-12 items-center justify-center rounded-2xl border shadow-lg md:size-16 ${
                      highlighted
                        ? "border-primary/40 bg-primary/10 text-primary"
                        : "border-gray-500/50 bg-white text-gray-700"
                    }`}
                  >
                    <Icon aria-hidden="true" className="size-6 md:size-7" />
                  </div>
                  <div
                    className={`relative rounded-2xl border p-6 backdrop-blur-sm md:p-8 ${
                      highlighted
                        ? "border-primary/30 bg-primary/5"
                        : "border-gray-500/50 bg-white/60"
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className={`absolute top-7 -left-6 hidden h-px w-6 md:block ${
                        highlighted ? "bg-primary/40" : "bg-gray-500/30"
                      }`}
                    />
                    <p
                      className={`mb-2 text-xs font-semibold tracking-[0.2em] uppercase ${
                        highlighted ? "text-primary" : "text-gray-500"
                      }`}
                    >
                      {step}
                    </p>
                    <h3 className="mb-3 text-2xl leading-tight font-semibold text-gray-900 md:text-3xl">
                      {title}
                    </h3>
                    <p className="text-base/7 text-gray-600 md:text-lg/8">
                      {description}
                    </p>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
