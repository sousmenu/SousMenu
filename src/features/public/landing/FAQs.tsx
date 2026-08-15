"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

const QUESTIONS = [
  {
    id: 0,
    question: "Cos'è SousMenu?",
    answer:
      "SousMenu è un assistente digitale che ti permette di gestire e aggiornare il menu del tuo locale in tempo reale, ovunque venga visualizzato.",
  },
  {
    id: 1,
    question: "Devo essere esperto di tecnologia per usarlo?",
    answer:
      "Assolutamente no. Pensiamo noi all'attivazione iniziale e l'interfaccia è progettata per essere semplice e immediata.",
  },
  {
    id: 2,
    question: "Quanto tempo serve per attivare il menu?",
    answer:
      "Bastano pochi minuti: ci mandi il menu e in massimo 24 ore è online con QR code pronto.",
  },
  {
    id: 3,
    question: "Cosa succede se finisce un piatto o cambia un prezzo?",
    answer:
      "Puoi aggiornare il menu con un solo click e la modifica è visibile subito ovunque.",
  },
  {
    id: 4,
    question: "Funziona anche se continuo a usare il menu cartaceo?",
    answer:
      "Sì. SousMenu non sostituisce il menu cartaceo, lo affianca per mantenerlo sempre aggiornato online.",
  },
  {
    id: 5,
    question: "Ci sono contratti o vincoli?",
    answer:
      "No. Il primo mese è gratuito e puoi disattivare il servizio in qualsiasi momento.",
  },
];

export default function FAQs() {
  return (
    <div
      id="faqs"
      className="relative overflow-hidden bg-transparent py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-base/7 font-semibold text-primary">
            Domande frequenti
          </h2>
          <p className="mt-2 text-4xl font-semibold tracking-tight text-pretty text-gray-900 sm:text-5xl">
            Tutto quello che devi sapere
          </p>
          <p className="mt-6 text-lg/8 text-gray-600">
            Hai qualche dubbio sul menu digitale? Abbiamo raccolto le risposte
            alle domande più comuni per aiutarti a capire come funziona.
          </p>
        </div>
        <div className="mt-16 flex flex-col gap-4 items-center">
          {QUESTIONS.map((question) => (
            <FAQ question={question} key={question.id} />
          ))}
        </div>
      </div>
    </div>
  );
}

interface FAQProps {
  question: { question: string; answer: string };
}

function FAQ({ question }: FAQProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      onClick={() => setIsOpen((prevState) => !prevState)}
      className="cursor-pointer bg-content2/80 border border-default p-6 rounded-2xl w-full md:w-5/7 flex flex-col z-30 transition-all duration-300"
      key={question.question}
    >
      <div className="flex justify-between gap-4 items-center">
        <p className="text-base md:text-lg font-medium">{question.question}</p>
        <div>
          <ChevronDown
            size={15}
            className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
          />
        </div>
      </div>
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen
            ? "grid-rows-[1fr] opacity-100 mt-4"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="text-sm md:text-base text-foreground/80 pb-1">
            {question.answer}
          </div>
        </div>
      </div>
    </div>
  );
}
