import { Pencil, QrCode } from "lucide-react";

const features = [
  {
    name: "Modifica il menu in pochi secondi.",
    description:
      "Aggiorna piatti, descrizioni e prezzi direttamente dal tuo account. Niente ristampe e niente modifiche manuali ai QR code.",
    icon: Pencil,
  },
  {
    name: "Un unico menu, sempre accessibile.",
    description:
      "Il tuo menu digitale è disponibile tramite QR code e link, da qualsiasi dispositivo, senza bisogno di installare app.",
    icon: QrCode,
  },
];

export default function Features() {
  return (
    <div id="features" className="relative overflow-hidden bg-transparent py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
          <div className="lg:pt-4 lg:pr-8">
            <div className="lg:max-w-lg">
              <h2 className="text-base/7 font-semibold text-primary">
                Tutto sotto controllo
              </h2>
              <p className="mt-2 text-4xl font-semibold tracking-tight text-pretty text-gray-900 sm:text-5xl">
                Un modo migliore per gestire il tuo menu
              </p>
              <p className="mt-6 text-lg/8 text-gray-600">
                Gestisci il tuo menu in modo semplice e veloce. Modifica piatti,
                prezzi e contenuti senza dover ristampare nulla.
              </p>
              <dl className="mt-10 max-w-xl space-y-8 text-base/7 text-gray-600 lg:max-w-none">
                {features.map((feature) => (
                  <div key={feature.name} className="relative pl-9">
                    <dt className="inline font-semibold text-gray-900">
                      <feature.icon
                        aria-hidden="true"
                        className="absolute top-1 left-1 size-5 text-primary"
                      />
                      {feature.name}
                    </dt>{" "}
                    <dd className="inline">{feature.description}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <img
            alt=""
            src="/landing/features_image.svg"
            width={2432}
            height={1442}
            className="w-3xl max-w-none rounded-2xl shadow-xl ring-1 ring-gray-900/10 sm:w-228 md:-ml-4 lg:ml-0"
          />
        </div>
      </div>
    </div>
  );
}
