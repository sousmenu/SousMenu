"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  useDisclosure,
} from "@heroui/react";

const navigation = [
  { name: "Funzionalità", href: "#features" },
  { name: "Come funziona", href: "#value-proposition" },
  // { name: "Documentazione", href: "#" },
  // { name: "Clienti", href: "#" },
  { name: "FAQ", href: "#faqs" },
];

export default function Header() {
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <nav
        aria-label="Global"
        className="flex items-center justify-between p-6 lg:px-8"
      >
        <div className="flex lg:flex-1">
          <a href="#" className="-m-1.5 p-1.5">
            <span className="sr-only">SousMenu</span>
            <img
              alt="SousMenu"
              src="/logo_with_text.svg"
              className="h-8 w-auto"
            />
          </a>
        </div>

        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={onOpen}
            className="-m-2.5 inline-flex items-center justify-center rounded-2xl p-2.5 text-gray-200 hover:text-white"
          >
            <span className="sr-only">Open main menu</span>
            <Menu className="size-6 text-black" />
          </button>
        </div>

        <div className="hidden lg:flex lg:gap-x-12">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm/6 font-semibold"
            >
              {item.name}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <Link
            href="/login"
            className="bg-primary rounded-2xl px-3 py-2 text-sm font-semibold text-white hover:bg-primary/90 transition-colors"
          >
            Accedi
          </Link>
        </div>
      </nav>

      <Modal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        placement="top"
        size="full"
        hideCloseButton
        disableAnimation
        scrollBehavior="inside"
        className="lg:hidden"
        classNames={{
          base: "m-0 h-full max-h-full backdrop-blur-md rounded-none border-none shadow-none",
          wrapper: "p-0 max-w-full h-full",
          body: "px-6 py-4",
          header: "p-6 flex items-center justify-between border-b border-white/10",
        }}
      >
        <ModalContent>
          {() => (
            <>
              <ModalHeader>
                <a href="#" className="-m-1.5 p-1.5">
                  <span className="sr-only">SousMenu</span>
                  <img
                    alt="SousMenu"
                    src="/logo_with_text.svg"
                    className="h-8 w-auto"
                  />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="-m-2.5 rounded-2xl p-2.5"
                >
                  <span className="sr-only">Close menu</span>
                  <X className="size-6 text-black" />
                </button>
              </ModalHeader>

              <ModalBody>
                <div className="flex flex-col justify-between h-full">
                  <div className="space-y-3">
                    {navigation.map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        onClick={onClose}
                        className="block rounded-2xl pb-3 text-lg font-semibold"
                      >
                        {item.name}
                      </a>
                    ))}
                  </div>

                  <div className="pt-6">
                    <Link
                      href="/login"
                      onClick={onClose}
                      className="block w-full text-center bg-primary rounded-2xl px-4 py-3 text-base font-semibold text-white hover:bg-primary/90 transition-colors"
                    >
                      Accedi
                    </Link>
                  </div>
                </div>
              </ModalBody>
            </>
          )}
        </ModalContent>
      </Modal>
    </header>
  );
}