import Link from "next/link";

export function SectionHeading({
  title,
  href,
  action = "View all",
}: {
  title: string;
  href?: string;
  action?: string;
}) {
  return (
    <div className="shell-grid flex items-baseline justify-between">
      <h2 className="label label-wide">{title}</h2>
      {href && (
        <Link href={href} className="label label-mute link-underline">
          {action}
        </Link>
      )}
    </div>
  );
}
