import type { Metadata } from "next";
import { contact } from "@/content/company";
import { ContactBlock } from "@/components/contact/ContactBlock";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Contact | Globus Developers",
  description: "Enquire about a Globus home, book a site visit or reach our office in Puppalguda, Hyderabad.",
};

/* Contact: centred headline, then office details on the left and the enquiry form on the right. */
export default function ContactPage() {
  return (
    <main className="bg-white">
      <section className="pt-[90px] pb-[80px] md:pt-[140px]">
        <h1 className="text-h1 px-5 text-center">{contact.heading.join(" ")}</h1>
        <div className="mt-10 md:mt-[60px]">
          <ContactBlock />
        </div>
      </section>
      <Footer />
    </main>
  );
}
