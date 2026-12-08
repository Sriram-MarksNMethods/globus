import { contact, office } from "@/content/company";
import { Button } from "@/components/ui/Button";
import { EnquiryCard } from "@/components/contact/EnquiryCard";

/*
  The body of the Contact page: office details on the left, the enquiry form on the right.
  Used on the Contact page and, via ContactSection, above the footer on the other pages.
  `project` pre-picks that project in the form (project pages).
*/
export function ContactBlock({ project }: { project?: string }) {
  return (
    <div className="grid grid-cols-1 gap-5 px-5 md:grid-cols-12">
      {/* Office details */}
      <div className="flex flex-col gap-8 md:col-span-4">
        <p className="text-copy text-[#555] md:text-grey">{contact.details}</p>

        <dl className="flex flex-col gap-6">
          <div>
            <dt className="text-small text-grey">Our address</dt>
            <dd className="text-body mt-2">{office.address}</dd>
          </div>
          <div>
            <dt className="text-small text-grey">Call us</dt>
            {office.phones.map((phone) => (
              <dd key={phone.href} className="text-body mt-2">
                <a href={phone.href} className="hover:text-grey">{phone.label}</a>
              </dd>
            ))}
          </div>
          <div>
            <dt className="text-small text-grey">Email us</dt>
            <dd className="text-body mt-2">
              <a href={`mailto:${office.email}`} className="hover:text-grey">{office.email}</a>
            </dd>
          </div>
        </dl>

        <Button href={office.mapUrl} label="Find us on the map" variant="light" className="w-[217px]" />
      </div>

      {/* Enquiry form */}
      <EnquiryCard project={project} className="md:col-span-7 md:col-start-6" />
    </div>
  );
}
