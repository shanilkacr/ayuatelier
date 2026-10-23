import Link from "next/link";

export function StatementCta({
  body,
  buttonLabel,
  buttonHref,
}: {
  body: string;
  buttonLabel: string;
  buttonHref: string;
}) {
  return (
    <section className="shell mt-24 text-center md:mt-32" data-reveal>
      <p className="copy mx-auto max-w-[44ch]">{body}</p>
      <Link href={buttonHref} className="btn mt-10">
        {buttonLabel}
      </Link>
    </section>
  );
}
