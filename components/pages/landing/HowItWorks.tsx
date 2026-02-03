import Image from "next/image";

const STEPS = [
  {
    id: "01",
    title: "Inviaci il tuo menu",
    message: "Mandaci il menu nel formato che preferisci: foto, PDF o email.",
  },
  {
    id: "02",
    title: "Lo trasformiamo in digitale",
    message: "Entro 24 ore il tuo menu digitale è pronto, senza alcun costo.",
  },
  {
    id: "03",
    title: "Provalo gratis per 30 giorni",
    message:
      "Usalo senza impegno. Se non fa per te, puoi interrompere quando vuoi.",
  },
];

export default function HowItWorks() {
  return (
    <div
      id="how_it_works"
      className="pt-16 flex flex-col md:flex-row md:gap-16 md:h-svh md:justify-between md:items-center md:w-7/8 md:mx-auto"
    >
      <div className="flex flex-col px-4 md:gap-4 md:px-0 md:w-[75%]">
        <div className="flex flex-col gap-1">
          <p className="font-bold text-2xl md:text-4xl">
            Digitalizza il tuo menu in soli tre step
          </p>
          <p className="text-sm md:text-lg">
            Scopri quali sono i tre passaggi semplici per portare il tuo menu
            online.
          </p>
        </div>
        <div className="flex flex-col">
          {STEPS.map((step, index) => (
            <div
              key={step.id}
              className={`flex justify-between gap-4 items-center ${index == 1 && "border-y"} border-default py-4 ${index == 2 && "pb-0"}`}
            >
              <div>
                <p className="font-semibold text-lg md:text-2xl">{step.title}</p>
                <p className="text-sm md:text-base">{step.message}</p>
              </div>
              <p className="font-bold text-foreground/40 text-3xl md:text-5xl">
                {step.id}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="hidden md:block relative flex-1 h-full">
        <Image
          alt="How it works image"
          src="landing/how_it_works_image.svg"
          fill
          className="object-fill md:object-bottom"
        />
      </div>
    </div>
  );
}
