/*
  A big section headline, centred, the parts read as one line of text
  (wraps naturally on smaller screens).
*/
type Props = {
  parts: string[];
  as?: "h2" | "h3";
  className?: string;
};

export function SplitHeading({ parts, as: Tag = "h2", className = "" }: Props) {
  return <Tag className={`text-h1 px-5 text-center ${className}`}>{parts.join(" ")}</Tag>;
}
