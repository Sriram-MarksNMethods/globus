import { contact } from "@/content/company";
import { OfficeMap } from "@/components/contact/OfficeMap";
import { EnquiryCard } from "@/components/contact/EnquiryCard";

/*
  The last section before the footer on every page except Contact, Career and Partner with us:
  centred headline, Google satellite map of the Globus office on the left, the shared enquiry form
  (EnquiryCard) on the right. `project` pre-picks that project in the form (project pages).
  The Contact page uses ContactBlock instead (office details + form).
*/
export function ContactSection({ project }: { project?: string }) {
  return (
    <section id="enquire" className="bg-white pt-[60px] pb-[60px] md:pt-[100px] md:pb-[100px]">
      <h2 className="text-h1 px-5 text-center">{contact.heading.join(" ")}</h2>
      <div className="mt-10 grid grid-cols-1 gap-5 px-5 md:mt-[60px] md:grid-cols-12">
        <OfficeMap className="md:col-span-5" mapClassName="aspect-[4/3] rounded-[5px] md:aspect-auto md:min-h-[480px] md:flex-1" />
        <EnquiryCard project={project} className="md:col-span-7" />
      </div>
    </section>
  );
}
