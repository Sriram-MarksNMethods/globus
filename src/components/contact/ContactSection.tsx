import { contact } from "@/content/company";
import { ContactBlock } from "@/components/contact/ContactBlock";

/*
  The last section before the footer on every page except Contact, Career and Partner with us:
  the Contact page itself (centred headline, details left, form right).
*/
export function ContactSection({ project }: { project?: string }) {
  return (
    <section id="enquire" className="bg-white pt-[60px] pb-[60px] md:pt-[100px] md:pb-[100px]">
      <h2 className="text-h1 px-5 text-center">{contact.heading.join(" ")}</h2>
      <div className="mt-10 md:mt-[60px]">
        <ContactBlock project={project} />
      </div>
    </section>
  );
}
