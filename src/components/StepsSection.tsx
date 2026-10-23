import type { StepItem } from "@/content/pageDefaults";

export function StepsSection({
  heading,
  steps,
}: {
  heading: string;
  steps: StepItem[];
}) {
  return (
    <section className="shell-grid mt-24 md:mt-32" data-reveal>
      <h2 className="label label-wide">{heading}</h2>

      <ol className="mt-12 grid gap-10 border-t border-rule pt-8 md:grid-cols-4 md:gap-8">
        {steps.map((item) => (
          <li key={item.title}>
            <span className="label label-mute">{item.step}</span>
            <h3 className="label mt-3">{item.title}</h3>
            <p className="copy mt-3 text-left">{item.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
