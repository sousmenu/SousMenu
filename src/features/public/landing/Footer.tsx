import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-500/50 bg-white">
      <div className="mx-auto w-full max-w-screen-7xl p-4 md:py-8">
        <div className="sm:flex sm:items-center sm:justify-between">
          <Link
            href="/"
            className="mb-4 flex items-center space-x-3 rtl:space-x-reverse sm:mb-0"
          >
            <Image
              src="/logo_with_text.svg"
              alt="Logo with text"
              width={130}
              height={30}
              priority
              className="object-contain"
            />
          </Link>
          <ul className="mb-6 flex flex-wrap items-center text-sm font-medium text-gray-600 sm:mb-0">
            <li>
              <a
                href="#"
                className="hover:text-primary me-4 transition-colors hover:underline md:me-6"
              >
                Chi siamo
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-primary me-4 transition-colors hover:underline md:me-6"
              >
                Privacy policy
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-primary me-4 transition-colors hover:underline md:me-6"
              >
                Licenza
              </a>
            </li>
            <li>
              <Link
                href="mailto:sousmenu@gmail.com"
                className="hover:text-primary transition-colors hover:underline"
              >
                Contatti
              </Link>
            </li>
          </ul>
        </div>
        <hr className="my-6 border-gray-500/20 sm:mx-auto lg:my-8" />
        <span className="block text-sm text-gray-500 sm:text-center">
          © {new Date().getFullYear()}{" "}
          <a
            href="/"
            className="hover:text-primary transition-colors hover:underline"
          >
            SousMenu
          </a>
          . Tutti i diritti riservati.
        </span>
      </div>
    </footer>
  );
}
