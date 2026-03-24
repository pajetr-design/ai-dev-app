import ContactForm from "@/components/ContactForm";

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="px-6 py-24"
    >
      <div className="mx-auto max-w-2xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            Kontakt
          </p>
          <h2
            id="contact-heading"
            className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
          >
            Porozmawiajmy o projekcie
          </h2>
          <p className="mx-auto mt-4 max-w-md text-lg text-zinc-500 dark:text-zinc-400">
            Masz pomysł na produkt, potrzebujesz nowej strony lub chcesz
            przyspieszyć istniejący projekt? Napisz — chętnie pomogę.
          </p>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
