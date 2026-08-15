import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <div className="relative isolate px-6 pt-14 lg:px-8">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
      >
        <div
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
          className="relative left-[calc(50%-11rem)] aspect-1155/678 w-144.5 -translate-x-1/2 rotate-30 bg-linear-to-tr from-[#9d4722] to-[#f8ba9f] opacity-30 sm:left-[calc(50%-30rem)] sm:w-288.75"
        />
      </div>
      <div className="mx-auto max-w-2xl pt-16 sm:pt-32 lg:pt-40">
        <div className="text-center">
          <h1 className="text-5xl font-semibold tracking-tight text-balance sm:text-7xl">
            Il tuo <span className="text-primary">menu</span>, sempre{" "}
            <span className="text-primary">aggiornato</span>
          </h1>
          <p className="mt-8 text-lg font-medium text-pretty text-gray-500 sm:text-xl/8">
            Aggiorna il tuo menu in pochi secondi, direttamente da casa o dal
            tuo locale. Modifica prezzi e piatti, salva le modifiche e il nuovo
            menu sarà subito disponibile online.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link
              href="/login"
              className="bg-primary rounded-2xl px-3 py-2 font-semibold text-white hover:bg-primary/90 transition-colors"
            >
              Provalo adesso
            </Link>
            <a href="#features" className="text-sm/6 font-semibold">
              Scopri di più
            </a>
          </div>
        </div>
      </div>
      <div className="mt-8 sm:mt-16 w-100% sm:w-[70vw] max-w-none relative mx-auto">
        <Image
          src="/landing/hero_image.svg"
          alt="App screenshot"
          width={1216}
          height={721}
          priority
          className="w-full h-auto shadow-2xl rounded-2xl border border-gray-500/50 object-cover"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
      >
        <div
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
          className="relative left-[calc(50%+3rem)] aspect-1155/678 w-144.5 -translate-x-1/2 bg-linear-to-tr from-[#9d4722] to-[#f8ba9f] opacity-30 sm:left-[calc(50%+36rem)] sm:w-288.75"
        />
      </div>
    </div>
  );
}
