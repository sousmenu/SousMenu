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
      className="flex bg-yellow-500 flex-col-reverse md:flex-row min-h-screen md:h-[calc(100vh-80px)] w-full items-center justify-center gap-8 md:w-7/8 mx-auto pt-8 scroll-mt-8"
    >
      <div className="flex items-start justify-start relative h-screen md:h-[85%] w-9/10 md:w-4/10">
        <Image
          src="/hero_image.svg"
          fill
          className="object-contain object-left"
          alt="hero_image"
          priority
        />
      </div>
      <div className="mx-4 mt-8 md:mx-0 md:mt-0 md:w-5/10 flex flex-col gap-4 justify-center">
        <h1 className="text-3xl md:text-5xl font-bold text-center md:text-left">
          Digitalizza il tuo menu in meno di 24 ore
        </h1>
        <div className="flex flex-col h-full">
          {STEPS.map((step, index) => (
            <div
              key={step.id}
              className={`flex justify-between items-center ${index == 1 && "border-y"} border-default py-8 gap-4`}
            >
              <div className="flex flex-col gap-1">
                <p className="text-2xl font-semibold">{step.title}</p>
                <p>{step.message}</p>
              </div>
              <p className="font-bold text-4xl text-foreground/40">{step.id}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
