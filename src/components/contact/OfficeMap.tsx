import { office } from "@/content/company";
import { Button } from "@/components/ui/Button";

/*
  Google satellite map pinned on the Globus office (Vaishnavi Cymbol, Puppalguda), with a
  "View on maps" button below it that opens the Globus Developers place in Google Maps.
  `className` sizes the outer column, `mapClassName` the map box, `buttonClassName` places the button.
  Used by ContactSection and the Contact page.
*/
export function OfficeMap({
  className = "",
  mapClassName = "",
  buttonClassName = "",
}: {
  className?: string;
  mapClassName?: string;
  buttonClassName?: string;
}) {
  return (
    <div className={`flex flex-col gap-5 ${className}`}>
      <div className={`relative overflow-hidden bg-soft ${mapClassName}`}>
        <iframe
          title="Map showing the Globus Developers office in Puppalguda"
          src={office.mapEmbed}
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 size-full border-0"
        />
      </div>
      <Button
        href={office.mapPlaceUrl}
        label="View on maps"
        variant="light"
        className={`w-[217px] ${buttonClassName}`}
      />
    </div>
  );
}
