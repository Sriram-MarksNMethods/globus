import { contact, PROJECT_NAMES, PURPOSES } from "@/content/company";
import { Consent, Field, LeadForm, SelectField } from "@/components/forms/LeadForm";

/*
  The enquiry form card: short intro, then the form. Used by ContactBlock (Contact page) and ContactSection (other pages).
  `project` pre-picks that project in the dropdown (project pages).
*/
export function EnquiryCard({ project, className = "" }: { project?: string; className?: string }) {
  return (
    <div className={`rounded-[5px] bg-soft p-5 md:p-10 ${className}`}>
      <p className="text-copy mb-8 text-[#555] md:text-grey">{contact.intro}</p>
      <LeadForm form="contact" submitLabel="Submit enquiry">
        <Field name="name" label="Full name" autoComplete="name" />
        <Field name="phone" label="Mobile number" type="tel" autoComplete="tel" />
        <Field name="email" label="Email" type="email" autoComplete="email" />
        <SelectField name="project" label="Project" options={PROJECT_NAMES} defaultValue={project} />
        <SelectField name="purpose" label="Purpose" options={PURPOSES} wide />
        <Consent text={contact.consent} />
      </LeadForm>
    </div>
  );
}
